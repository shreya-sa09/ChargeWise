export interface Connector {
  id: string;
  type: 'CCS2' | 'Type 2' | 'GB/T' | 'CHAdeMO' | 'NACS';
  maxPowerKw: number;
  pricePerKwh: number;
  status: 'available' | 'charging' | 'reserved' | 'maintenance';
  currentVehicleSoc?: number;
  estimatedRemainingMins?: number;
}

export interface Station {
  id: string;
  name: string;
  operator: 'Tata Power EZ Charge' | 'Jio-bp pulse' | 'Ather Grid' | 'Kevlon EV' | 'Zeon Charging' | 'Statiq';
  area: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  reviewsCount: number;
  maxPowerKw: number;
  pricePerKwh: number;
  availablePorts: number;
  totalPorts: number;
  queueLength: number;
  avgWaitMins: number;
  distanceKm: number;
  driveTimeMins: number;
  renewablePercentage: number;
  isRecommended?: boolean;
  amenities: string[];
  connectors: Connector[];
  currentVehicles: {
    model: string;
    soc: number;
    targetSoc: number;
    powerKw: number;
    timeRemainingMins: number;
  }[];
}

export interface RecommendationReason {
  title: string;
  description: string;
  badge: string;
  scoreContribution: number;
}

export interface ScoreBreakdown {
  distanceScore: number;
  waitScore: number;
  speedScore: number;
  costScore: number;
  availabilityScore: number;
  finalScore: number;
}

export interface RecommendationResult {
  station: Station;
  score: number; // 0 - 100
  estimatedWaitMins: number;
  estimatedChargeMins: number;
  estimatedTotalMins: number;
  estimatedCostInr: number;
  distanceKm: number;
  driveTimeMins: number;
  reasons: RecommendationReason[];
  scoreBreakdown: ScoreBreakdown;
}

export interface UserVehicle {
  make: string;
  model: string;
  batteryCapacityKwh: number;
  currentSoc: number; // 0 - 100
  targetSoc: number;  // 0 - 100
  connectorType: 'CCS2' | 'Type 2' | 'GB/T';
  maxChargeRateKw: number;
  currentLocationName: string;
  lat: number;
  lng: number;
}

export interface Booking {
  id: string;
  stationId: string;
  stationName: string;
  stationAddress: string;
  connectorType: string;
  slotTime: string;
  status: 'Confirmed' | 'Arrived' | 'Charging' | 'Completed' | 'Cancelled';
  estimatedArrivalMins: number;
  estimatedWaitMins: number;
  estimatedCostInr: number;
  reservedPowerKw: number;
  qrCodeSeed: string;
  bookedAt: string;
}

export interface SimulationEvent {
  id: string;
  timestamp: string;
  stationName: string;
  type: 'QUEUE_JOIN' | 'CHARGING_STARTED' | 'CHARGING_COMPLETED' | 'AI_REROUTE' | 'TRAFFIC_SPIKE';
  message: string;
  severity: 'info' | 'success' | 'warning';
}

export interface SimulationState {
  isRunning: boolean;
  speed: number; // 1x, 2x, 5x
  currentTick: number;
  activeCarsInQueue: number;
  avgNetworkWaitTimeMins: number;
  gridLoadPercentage: number;
  totalReroutedToday: number;
  logs: SimulationEvent[];
}
