import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Facility,
  Ambulance,
  DispatchEvent,
  EmergencyAlert,
  HistoricalSnapshot,
  SystemStats,
  Governorate,
  FacilityType
} from '../types';
import { INITIAL_FACILITIES, INITIAL_AMBULANCES } from '../data/syrianMedicalData';
import { evaluateFacilityStatus, findNearestAvailableAmbulance, calculateDistanceKm } from '../utils/gisRouting';

/**
 * Custom State Streamer Hook adhering to `geo-med-react-streamer` (v2.1) specification.
 * Manages WebSocket state, dynamic spatial updates, time-machine historical records,
 * and feedback-loop emergency responses.
 */
export function useGeoMedStream() {
  const [facilities, setFacilities] = useState<Facility[]>(INITIAL_FACILITIES);
  const [ambulances, setAmbulances] = useState<Ambulance[]>(INITIAL_AMBULANCES);
  const [dispatchLogs, setDispatchLogs] = useState<DispatchEvent[]>([]);
  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1); // 1x, 2x, 5x
  
  // Time Machine snapshot state
  const [historicalSnapshots, setHistoricalSnapshots] = useState<HistoricalSnapshot[]>([]);
  const [selectedSnapshotIndex, setSelectedSnapshotIndex] = useState<number | null>(null); // null = Live state

  // Filters state
  const [selectedGovernorate, setSelectedGovernorate] = useState<Governorate | 'ALL'>('ALL');
  const [selectedFacilityType, setSelectedFacilityType] = useState<FacilityType | 'ALL'>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'RED' | 'GREEN' | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const lastAlertTimeRef = useRef<number>(0);

  // Initialize historical snapshots seed
  useEffect(() => {
    const now = new Date();
    const createSnapshot = (hoursAgo: number, label: string) => {
      const pastTime = new Date(now.getTime() - hoursAgo * 3600 * 1000);
      return {
        id: `snap-${hoursAgo}h`,
        timestamp: pastTime.toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }),
        label,
        facilities: INITIAL_FACILITIES.map((f, idx) => {
          // Add realistic variance for past historical view
          const shift = (idx % 3 === 0 ? -12 : idx % 2 === 0 ? 8 : -5) * (hoursAgo * 0.5);
          const occupied = Math.max(10, Math.min(f.totalBeds - 2, Math.round(f.occupiedBeds + shift)));
          const ratio = occupied / f.totalBeds;
          return {
            ...f,
            occupiedBeds: occupied,
            availableBeds: f.totalBeds - occupied,
            occupancyRatio: ratio,
            status: ratio > 0.9 ? 'RED' : 'GREEN'
          };
        }),
        ambulances: INITIAL_AMBULANCES.map((a, idx) => ({
          ...a,
          status: idx % 4 === 0 ? 'dispatched' : 'available'
        })),
        activeAlertsCount: 3 + Math.floor(hoursAgo * 0.8),
        overallOccupancyPercent: 82 + Math.floor(hoursAgo * 0.5)
      };
    };

    setHistoricalSnapshots([
      createSnapshot(1, 'منذ ساعة'),
      createSnapshot(3, 'منذ 3 ساعات'),
      createSnapshot(6, 'منذ 6 ساعات'),
      createSnapshot(12, 'منذ 12 ساعة'),
      createSnapshot(24, 'منذ 24 ساعة')
    ]);
  }, []);

  // Dispatch Manual Ambulance action
  const dispatchAmbulanceManually = useCallback((facilityId: string, ambulanceId: string) => {
    setFacilities((prevFacilities) => {
      const targetFacility = prevFacilities.find((f) => f.id === facilityId);
      if (!targetFacility) return prevFacilities;

      setAmbulances((prevAmbulances) => {
        const targetAmbulance = prevAmbulances.find((a) => a.id === ambulanceId);
        if (!targetAmbulance) return prevAmbulances;

        const distanceKm = calculateDistanceKm(targetFacility.coordinates, targetAmbulance.coordinates);
        const etaMinutes = Math.ceil((distanceKm / targetAmbulance.speedKmh) * 60) + 2;

        const newDispatch: DispatchEvent = {
          id: `dispatch-manual-${facilityId}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          ambulanceId: targetAmbulance.id,
          ambulanceCallsign: targetAmbulance.callsign,
          facilityId: targetFacility.id,
          facilityName: targetFacility.name,
          governorate: targetFacility.governorate,
          dispatchedAt: new Date().toLocaleTimeString('ar-SY'),
          occupancyAtDispatch: targetFacility.occupancyRatio,
          distanceKm,
          status: 'en_route',
          routeCoordinates: [targetAmbulance.coordinates, targetFacility.coordinates]
        };

        setDispatchLogs((logs) => {
          const existing = new Set(logs.map((l) => l.id));
          if (existing.has(newDispatch.id)) return logs;
          return [newDispatch, ...logs].slice(0, 30);
        });

        return prevAmbulances.map((a) =>
          a.id === ambulanceId
            ? {
                ...a,
                status: 'dispatched' as const,
                targetFacilityId: targetFacility.id,
                targetFacilityName: targetFacility.name,
                etaMinutes,
                lastUpdated: new Date().toLocaleTimeString('ar-SY')
              }
            : a
        );
      });

      return prevFacilities;
    });
  }, []);

  // Automatic feedback loop (as specified in Flowchart Step 5) & Ambulances spatial movement ticker
  useEffect(() => {
    if (!isStreaming || selectedSnapshotIndex !== null) return;

    const intervalTime = 3000 / simulationSpeed;

    const interval = setInterval(() => {
      let newAlertsList: EmergencyAlert[] = [];
      let newDispatchesList: DispatchEvent[] = [];

      setFacilities((prevFacilities) => {
        let updatedAmbsList: Ambulance[] = [];

        setAmbulances((prevAmbs) => {
          updatedAmbsList = [...prevAmbs];
          return prevAmbs;
        });

        // 1. Move dispatched ambulances slightly along route to destination
        updatedAmbsList = updatedAmbsList.map((amb) => {
          if (amb.status === 'dispatched' && amb.targetFacilityId) {
            const targetFac = prevFacilities.find((f) => f.id === amb.targetFacilityId);
            if (targetFac) {
              const [currLat, currLng] = amb.coordinates;
              const [destLat, destLng] = targetFac.coordinates;

              const stepLat = currLat + (destLat - currLat) * 0.08;
              const stepLng = currLng + (destLng - currLng) * 0.08;

              const remainingDistance = calculateDistanceKm([stepLat, stepLng], [destLat, destLng]);

              if (remainingDistance < 0.2) {
                return {
                  ...amb,
                  coordinates: targetFac.coordinates,
                  status: 'available' as const,
                  targetFacilityId: undefined,
                  targetFacilityName: undefined,
                  etaMinutes: undefined,
                  lastUpdated: new Date().toLocaleTimeString('ar-SY')
                };
              }

              const newEta = Math.max(1, Math.ceil((remainingDistance / amb.speedKmh) * 60));

              return {
                ...amb,
                coordinates: [stepLat, stepLng],
                etaMinutes: newEta,
                lastUpdated: new Date().toLocaleTimeString('ar-SY')
              };
            }
          }
          return amb;
        });

        // 2. Dynamic fluctuation of patient beds & evaluation
        const updatedFacilitiesList = prevFacilities.map((fac) => {
          const delta = Math.floor(Math.random() * 7) - 3;
          const newOccupied = Math.max(5, Math.min(fac.totalBeds, fac.occupiedBeds + delta));

          const tempFacility: Facility = {
            ...fac,
            occupiedBeds: newOccupied
          };

          const evalResult = evaluateFacilityStatus(tempFacility, updatedAmbsList);

          if (evalResult.alertCreated && evalResult.dispatchedAmbulance) {
            newAlertsList.push(evalResult.alertCreated);
            if (evalResult.dispatchCreated) {
              newDispatchesList.push(evalResult.dispatchCreated);
            }
            updatedAmbsList = updatedAmbsList.map((a) =>
              a.id === evalResult.dispatchedAmbulance!.id ? evalResult.dispatchedAmbulance! : a
            );
          }

          return evalResult.updatedFacility;
        });

        setAmbulances(updatedAmbsList);

        return updatedFacilitiesList;
      });

      if (newAlertsList.length > 0) {
        setAlerts((prevAlerts) => {
          const existingIds = new Set(prevAlerts.map((a) => a.id));
          const uniqueNew = newAlertsList.filter((a) => !existingIds.has(a.id));
          if (uniqueNew.length === 0) return prevAlerts;
          return [...uniqueNew, ...prevAlerts].slice(0, 30);
        });
      }

      if (newDispatchesList.length > 0) {
        setDispatchLogs((prevLogs) => {
          const existingIds = new Set(prevLogs.map((d) => d.id));
          const uniqueNew = newDispatchesList.filter((d) => !existingIds.has(d.id));
          if (uniqueNew.length === 0) return prevLogs;
          return [...uniqueNew, ...prevLogs].slice(0, 30);
        });
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isStreaming, simulationSpeed, selectedSnapshotIndex]);

  // Trigger Emergency Disaster Simulation (e.g. Mass Casualty or Highway Crash)
  const triggerDisasterScenario = useCallback((governorate: Governorate, description: string) => {
    const timestampStr = new Date().toLocaleTimeString('ar-SY');
    const randomSuffix = Math.random().toString(36).substring(2, 7);

    setFacilities((prevFacilities) => {
      const governorateFacs = prevFacilities.filter((f) => f.governorate === governorate);
      if (governorateFacs.length === 0) return prevFacilities;

      const disasterAlert: EmergencyAlert = {
        id: `alert-disaster-${governorate}-${Date.now()}-${randomSuffix}`,
        facilityId: governorateFacs[0].id,
        facilityName: governorateFacs[0].name,
        governorate,
        timestamp: timestampStr,
        occupancyRatio: 0.96,
        severity: 'critical',
        message: `🚨 سيناريو طوارئ طارئ (${description}) في محافظة ${governorate}. تم الإعلان عن حالة الاستنفار القصوى (كود أحمر).`
      };

      setAlerts((prev) => {
        const existing = new Set(prev.map((a) => a.id));
        if (existing.has(disasterAlert.id)) return prev;
        return [disasterAlert, ...prev].slice(0, 30);
      });

      setAmbulances((prevAmbulances) => {
        const availableInGov = prevAmbulances.filter(
          (a) => a.status === 'available' && a.governorate === governorate
        );

        if (availableInGov.length > 0) {
          const firstAmb = availableInGov[0];
          const dist = calculateDistanceKm(governorateFacs[0].coordinates, firstAmb.coordinates);

          const newDispatch: DispatchEvent = {
            id: `dispatch-disaster-${governorate}-${Date.now()}-${randomSuffix}`,
            ambulanceId: firstAmb.id,
            ambulanceCallsign: firstAmb.callsign,
            facilityId: governorateFacs[0].id,
            facilityName: governorateFacs[0].name,
            governorate,
            dispatchedAt: timestampStr,
            occupancyAtDispatch: 0.96,
            distanceKm: dist,
            status: 'en_route',
            routeCoordinates: [firstAmb.coordinates, governorateFacs[0].coordinates]
          };

          setDispatchLogs((logs) => {
            const existing = new Set(logs.map((d) => d.id));
            if (existing.has(newDispatch.id)) return logs;
            return [newDispatch, ...logs].slice(0, 30);
          });

          return prevAmbulances.map((a) =>
            a.id === firstAmb.id
              ? {
                  ...a,
                  status: 'dispatched' as const,
                  targetFacilityId: governorateFacs[0].id,
                  targetFacilityName: governorateFacs[0].name,
                  etaMinutes: Math.ceil((dist / a.speedKmh) * 60) + 2
                }
              : a
          );
        }
        return prevAmbulances;
      });

      return prevFacilities.map((fac) => {
        if (fac.governorate === governorate) {
          const surgeOccupied = Math.min(fac.totalBeds, Math.round(fac.totalBeds * 0.96));
          return {
            ...fac,
            occupiedBeds: surgeOccupied,
            availableBeds: fac.totalBeds - surgeOccupied,
            occupancyRatio: 0.96,
            status: 'RED' as const,
            lastUpdated: timestampStr
          };
        }
        return fac;
      });
    });
  }, []);

  // Compute active displayed data based on Time Machine snapshot selection
  const activeFacilities = selectedSnapshotIndex !== null
    ? historicalSnapshots[selectedSnapshotIndex]?.facilities || facilities
    : facilities;

  const activeAmbulances = selectedSnapshotIndex !== null
    ? historicalSnapshots[selectedSnapshotIndex]?.ambulances || ambulances
    : ambulances;

  // Filter facilities
  const filteredFacilities = activeFacilities.filter((fac) => {
    if (selectedGovernorate !== 'ALL' && fac.governorate !== selectedGovernorate) return false;
    if (selectedFacilityType !== 'ALL' && fac.type !== selectedFacilityType) return false;
    if (selectedStatus !== 'ALL' && fac.status !== selectedStatus) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = fac.name.toLowerCase().includes(q);
      const matchGov = fac.governorate.toLowerCase().includes(q);
      const matchDirector = fac.director.toLowerCase().includes(q);
      if (!matchName && !matchGov && !matchDirector) return false;
    }
    return true;
  });

  // Filter ambulances
  const filteredAmbulances = activeAmbulances.filter((amb) => {
    if (selectedGovernorate !== 'ALL' && amb.governorate !== selectedGovernorate) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchCall = amb.callsign.toLowerCase().includes(q);
      const matchDriver = amb.driverName.toLowerCase().includes(q);
      if (!matchCall && !matchDriver) return false;
    }
    return true;
  });

  // Calculated Aggregate Stats
  const systemStats: SystemStats = {
    totalFacilities: activeFacilities.length,
    redFacilitiesCount: activeFacilities.filter((f) => f.status === 'RED').length,
    greenFacilitiesCount: activeFacilities.filter((f) => f.status === 'GREEN').length,
    totalBeds: activeFacilities.reduce((sum, f) => sum + f.totalBeds, 0),
    totalOccupiedBeds: activeFacilities.reduce((sum, f) => sum + f.occupiedBeds, 0),
    totalAvailableBeds: activeFacilities.reduce((sum, f) => sum + f.availableBeds, 0),
    averageOccupancy: Math.round(
      (activeFacilities.reduce((sum, f) => sum + f.occupancyRatio, 0) / (activeFacilities.length || 1)) * 100
    ),
    totalAmbulances: activeAmbulances.length,
    availableAmbulances: activeAmbulances.filter((a) => a.status === 'available').length,
    dispatchedAmbulances: activeAmbulances.filter((a) => a.status === 'dispatched').length
  };

  return {
    facilities: filteredFacilities,
    allFacilities: activeFacilities,
    ambulances: filteredAmbulances,
    allAmbulances: activeAmbulances,
    dispatchLogs,
    alerts,
    isStreaming,
    setIsStreaming,
    simulationSpeed,
    setSimulationSpeed,
    historicalSnapshots,
    selectedSnapshotIndex,
    setSelectedSnapshotIndex,
    selectedGovernorate,
    setSelectedGovernorate,
    selectedFacilityType,
    setSelectedFacilityType,
    selectedStatus,
    setSelectedStatus,
    searchQuery,
    setSearchQuery,
    systemStats,
    dispatchAmbulanceManually,
    triggerDisasterScenario
  };
}
