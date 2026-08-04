export type Governorate =
  | 'دمشق'
  | 'ريف دمشق'
  | 'حلب'
  | 'حمص'
  | 'حماة'
  | 'اللاذقية'
  | 'طرطوس'
  | 'إدلب'
  | 'درعا'
  | 'دير الزور'
  | 'الرقة'
  | 'الحسكة'
  | 'السويداء'
  | 'القنيطرة';

export type FacilityType = 'hospital' | 'clinic' | 'field_point';

export type FacilityStatus = 'RED' | 'GREEN';

export interface Facility {
  id: string;
  name: string;
  type: FacilityType;
  governorate: Governorate;
  coordinates: [number, number]; // [lat, lng]
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  occupancyRatio: number; // occupied / total
  status: FacilityStatus;
  phone: string;
  director: string;
  lastUpdated: string;
}

export type AmbulanceStatus = 'available' | 'dispatched' | 'maintenance';

export interface Ambulance {
  id: string;
  callsign: string;
  governorate: Governorate;
  coordinates: [number, number]; // [lat, lng]
  status: AmbulanceStatus;
  targetFacilityId?: string;
  targetFacilityName?: string;
  etaMinutes?: number;
  speedKmh: number;
  driverName: string;
  paramedicName: string;
  lastUpdated: string;
}

export interface DispatchEvent {
  id: string;
  ambulanceId: string;
  ambulanceCallsign: string;
  facilityId: string;
  facilityName: string;
  governorate: Governorate;
  dispatchedAt: string;
  occupancyAtDispatch: number;
  distanceKm: number;
  status: 'active' | 'en_route' | 'resolved' | 'cancelled';
  routeCoordinates?: [number, number][];
}

export interface EmergencyAlert {
  id: string;
  facilityId: string;
  facilityName: string;
  governorate: Governorate;
  timestamp: string;
  occupancyRatio: number;
  message: string;
  severity: 'critical' | 'warning' | 'info';
  autoDispatchedAmbulanceId?: string;
}

export interface HistoricalSnapshot {
  id: string;
  timestamp: string;
  label: string; // e.g., "الآن (مباشر)", "منذ ساعة", "منذ 3 ساعات"
  facilities: Facility[];
  ambulances: Ambulance[];
  activeAlertsCount: number;
  overallOccupancyPercent: number;
}

export interface SystemStats {
  totalFacilities: number;
  redFacilitiesCount: number;
  greenFacilitiesCount: number;
  totalBeds: number;
  totalOccupiedBeds: number;
  totalAvailableBeds: number;
  averageOccupancy: number;
  totalAmbulances: number;
  availableAmbulances: number;
  dispatchedAmbulances: number;
}
