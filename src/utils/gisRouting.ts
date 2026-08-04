import { Facility, Ambulance, DispatchEvent, EmergencyAlert } from '../types';

/**
 * Spatial ST_Distance calculation simulation using Haversine formula (in kilometers)
 * Represents standard PostGIS ST_Distance(geography, geography)
 */
export function calculateDistanceKm(coord1: [number, number], coord2: [number, number]): number {
  const [lat1, lon1] = coord1;
  const [lat2, lon2] = coord2;
  
  const R = 6371; // Earth's mean radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
      
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 100) / 100;
}

/**
 * Finds the nearest available ambulance to a target facility using PostGIS ST_Distance logic
 */
export function findNearestAvailableAmbulance(
  facility: Facility,
  ambulances: Ambulance[]
): { ambulance: Ambulance; distanceKm: number } | null {
  // Filter ambulances in same governorate first, or any available across Syria if none in governorate
  let candidateAmbulances = ambulances.filter(
    (a) => a.status === 'available' && a.governorate === facility.governorate
  );

  if (candidateAmbulances.length === 0) {
    candidateAmbulances = ambulances.filter((a) => a.status === 'available');
  }

  if (candidateAmbulances.length === 0) {
    return null; // No available ambulance units
  }

  let nearestAmbulance: Ambulance | null = null;
  let minDistance = Infinity;

  for (const amb of candidateAmbulances) {
    const dist = calculateDistanceKm(facility.coordinates, amb.coordinates);
    if (dist < minDistance) {
      minDistance = dist;
      nearestAmbulance = amb;
    }
  }

  if (!nearestAmbulance) return null;

  return {
    ambulance: nearestAmbulance,
    distanceKm: minDistance
  };
}

/**
 * Flowchart Routing Algorithm Implementation (as specified in routing_algorithm_diagram.png)
 *
 * 1. Calculate: Available Beds = Total - Occupied
 * 2. Evaluate Condition: Occupancy > 90%
 *    - YES -> Set Status: RED & Trigger Alert -> Find Nearest Ambulance via ST_Distance() -> Assign Route & Dispatch
 *    - NO  -> Set Status: GREEN
 */
export interface EvaluationResult {
  updatedFacility: Facility;
  alertCreated: EmergencyAlert | null;
  dispatchCreated: DispatchEvent | null;
  dispatchedAmbulance: Ambulance | null;
}

export function evaluateFacilityStatus(
  facility: Facility,
  ambulances: Ambulance[]
): EvaluationResult {
  // Step 1: Calculate available beds & occupancy ratio
  const availableBeds = Math.max(0, facility.totalBeds - facility.occupiedBeds);
  const occupancyRatio = facility.totalBeds > 0 ? facility.occupiedBeds / facility.totalBeds : 0;
  
  // Step 2: Decision Box (Occupancy > 90%)
  const isRed = occupancyRatio > 0.90;
  const newStatus = isRed ? 'RED' : 'GREEN';

  const updatedFacility: Facility = {
    ...facility,
    availableBeds,
    occupancyRatio,
    status: newStatus,
    lastUpdated: new Date().toLocaleTimeString('ar-SY')
  };

  let alertCreated: EmergencyAlert | null = null;
  let dispatchCreated: DispatchEvent | null = null;
  let dispatchedAmbulance: Ambulance | null = null;

  if (isRed) {
    // Step 3 (YES path): Trigger Alert & Find Nearest Ambulance using ST_Distance
    const occupancyPercentage = (occupancyRatio * 100).toFixed(1);
    
    alertCreated = {
      id: `alert-${facility.id}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      facilityId: facility.id,
      facilityName: facility.name,
      governorate: facility.governorate,
      timestamp: new Date().toLocaleTimeString('ar-SY'),
      occupancyRatio,
      severity: 'critical',
      message: `تنبيه حرِج: نسبة إشغال أسرة ${facility.name} تجاوزت العتبة الآمنة (${occupancyPercentage}%). تم تفعيل بروتوكول توجيه الطوارئ.`
    };

    // Find nearest ambulance
    const nearestResult = findNearestAvailableAmbulance(facility, ambulances);

    if (nearestResult) {
      const { ambulance, distanceKm } = nearestResult;
      const etaMinutes = Math.ceil((distanceKm / ambulance.speedKmh) * 60) + 3; // distance / speed + handling buffer

      alertCreated.autoDispatchedAmbulanceId = ambulance.id;

      dispatchedAmbulance = {
        ...ambulance,
        status: 'dispatched',
        targetFacilityId: facility.id,
        targetFacilityName: facility.name,
        etaMinutes,
        lastUpdated: new Date().toLocaleTimeString('ar-SY')
      };

      dispatchCreated = {
        id: `dispatch-${facility.id}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        ambulanceId: ambulance.id,
        ambulanceCallsign: ambulance.callsign,
        facilityId: facility.id,
        facilityName: facility.name,
        governorate: facility.governorate,
        dispatchedAt: new Date().toLocaleTimeString('ar-SY'),
        occupancyAtDispatch: occupancyRatio,
        distanceKm,
        status: 'en_route',
        routeCoordinates: [ambulance.coordinates, facility.coordinates]
      };
    }
  }

  return {
    updatedFacility,
    alertCreated,
    dispatchCreated,
    dispatchedAmbulance
  };
}
