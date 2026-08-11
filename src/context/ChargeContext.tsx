import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { PUNE_STATIONS, PUNE_AREAS } from '../data/puneStations';
import { Station, UserVehicle, Booking, RecommendationResult, SimulationState, SimulationEvent } from '../types';
import { getRecommendation, RecommendationRequest as BackendRecommendationRequest, RecommendationResponse as BackendRecommendationResponse } from '../api/recommendationApi';

interface ChargeContextType {
  vehicle: UserVehicle;
  stations: Station[];
  selectedStation: Station;
  recommendation: RecommendationResult;
  activeBooking: Booking | null;
  simulation: SimulationState;
  isDevMode: boolean;
  
  // Actions
  setVehicleSoc: (soc: number) => void;
  setTargetSoc: (soc: number) => void;
  setUserLocation: (areaName: string) => void;
  setSelectedStation: (station: Station) => void;
  bookStationSlot: (stationId: string) => Booking;
  cancelActiveBooking: () => void;
  toggleDevMode: () => void;
  fetchRecommendation: () => Promise<void>;
  
  // Simulation actions
  toggleSimulation: () => void;
  resetSimulation: () => void;
  stepSimulationTick: () => void;
  setSimulationSpeed: (speed: number) => void;
}

const ChargeContext = createContext<ChargeContextType | undefined>(undefined);

export const ChargeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Developer Mode Toggle
  const [isDevMode, setIsDevMode] = useState<boolean>(false);

  const toggleDevMode = () => {
    setIsDevMode((prev) => !prev);
  };

  // 1. Initial User Vehicle State
  const [vehicle, setVehicle] = useState<UserVehicle>({
    make: 'Tata',
    model: 'Nexon EV Max (40.5 kWh)',
    batteryCapacityKwh: 40.5,
    currentSoc: 24,
    targetSoc: 85,
    connectorType: 'CCS2',
    maxChargeRateKw: 60,
    currentLocationName: 'Shivajinagar, Pune',
    lat: 18.5308,
    lng: 73.8474,
  });

  // 2. Stations State
  const [stations, setStations] = useState<Station[]>(PUNE_STATIONS);

  // 3. Selected Station
  const [selectedStation, setSelectedStationState] = useState<Station>(PUNE_STATIONS[0]);

  // 4. Active Booking State
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [backendRecommendation, setBackendRecommendation] = useState<RecommendationResult | null>(null);

  // 5. Simulation State
  const [simulation, setSimulation] = useState<SimulationState>({
    isRunning: false,
    speed: 1,
    currentTick: 0,
    activeCarsInQueue: 6,
    avgNetworkWaitTimeMins: 4.2,
    gridLoadPercentage: 68,
    totalReroutedToday: 142,
    logs: [
      {
        id: 'log-0',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        stationName: 'Tata Power EZ Charge – Baner High Street Hub',
        type: 'AI_REROUTE',
        message: 'Engine load-balanced 2 incoming EVs from crowded Aundh hub to Baner 150kW Ultra-Fast station (0 min queue).',
        severity: 'success',
      },
      {
        id: 'log-1',
        timestamp: new Date(Date.now() - 300000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        stationName: 'Jio-bp pulse Smart Charging – Aundh West',
        type: 'QUEUE_JOIN',
        message: 'Hyundai IONIQ 5 joined queue at Aundh West. Est. wait time: 12 mins.',
        severity: 'info',
      }
    ],
  });

  // Calculate Distance Helper (Haversine formula in KM)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Number((R * c).toFixed(1));
  };

  // Recalculate station distance and score based on vehicle location & battery state
  const updatedStations = useMemo(() => {
    const energyNeededKwh = ((vehicle.targetSoc - vehicle.currentSoc) / 100) * vehicle.batteryCapacityKwh;
    const requiredKwh = Math.max(1, energyNeededKwh);

    const calculated = stations.map((s) => {
      const dist = calculateDistance(vehicle.lat, vehicle.lng, s.lat, s.lng);
      const driveTime = Math.max(3, Math.round(dist * 2.2));
      const effectiveSpeedKw = Math.min(s.maxPowerKw, vehicle.maxChargeRateKw);
      const chargeTimeMins = Math.round((requiredKwh / effectiveSpeedKw) * 60) + 5;
      const queueWaitMins = s.availablePorts > 0 ? 0 : (s.queueLength * 12);
      const totalTimeMins = driveTime + queueWaitMins + chargeTimeMins;

      // Component scores
      const distanceScore = Math.max(0, Math.round(35 - totalTimeMins * 0.4));
      const availabilityScore = s.availablePorts > 0 ? 25 : Math.max(0, Math.round(15 - s.queueLength * 5));
      const speedScore = Math.round((effectiveSpeedKw / 180) * 15);
      const costScore = Math.max(0, Math.round(10 - (s.pricePerKwh - 14)));
      const greenScore = Math.round((s.renewablePercentage / 100) * 15);

      const totalScore = Math.min(99, Math.max(40, distanceScore + availabilityScore + speedScore + costScore + greenScore));

      return {
        ...s,
        distanceKm: dist,
        driveTimeMins: driveTime,
        computedScore: totalScore,
      };
    });

    // Sort by computed score descending (Recommended Order)
    return calculated.sort((a, b) => b.computedScore - a.computedScore);
  }, [stations, vehicle.lat, vehicle.lng, vehicle.targetSoc, vehicle.currentSoc, vehicle.batteryCapacityKwh, vehicle.maxChargeRateKw]);

  // Intelligent Recommendation Engine Result
  const localRecommendation: RecommendationResult = useMemo(() => {
    const energyNeededKwh = ((vehicle.targetSoc - vehicle.currentSoc) / 100) * vehicle.batteryCapacityKwh;
    const requiredKwh = Math.max(1, energyNeededKwh);

    const bestStation = updatedStations[0] || stations[0];
    const effectiveSpeedKw = Math.min(bestStation.maxPowerKw, vehicle.maxChargeRateKw);
    const chargeTimeMins = Math.round((requiredKwh / effectiveSpeedKw) * 60) + 5;
    const queueWaitMins = bestStation.availablePorts > 0 ? 0 : (bestStation.queueLength * 12);
    const driveMins = bestStation.driveTimeMins;
    const totalTimeMins = driveMins + queueWaitMins + chargeTimeMins;
    const costInr = Math.round(requiredKwh * bestStation.pricePerKwh);

    const distanceScore = Math.max(0, Math.round(35 - totalTimeMins * 0.4));
    const availabilityScore = bestStation.availablePorts > 0 ? 25 : Math.max(0, Math.round(15 - bestStation.queueLength * 5));
    const speedScore = Math.round((effectiveSpeedKw / 180) * 15);
    const costScore = Math.max(0, Math.round(10 - (bestStation.pricePerKwh - 14)));
    const greenScore = Math.round((bestStation.renewablePercentage / 100) * 15);
    const finalScore = Math.min(99, Math.max(40, distanceScore + availabilityScore + speedScore + costScore + greenScore));

    const reasons = [
      {
        title: bestStation.availablePorts > 0 ? 'Shortest Travel Distance & Time' : 'Minimal Travel Delay',
        description: `Only ${bestStation.distanceKm} km drive from your location with optimal road conditions.`,
        badge: `${bestStation.driveTimeMins} Mins Travel`,
        scoreContribution: distanceScore,
      },
      {
        title: bestStation.availablePorts > 0 ? 'Zero Waiting Queue' : 'Fast Queue Clearance',
        description: `${bestStation.availablePorts} of ${bestStation.totalPorts} high-speed ports available for instant plug-in.`,
        badge: 'Instant Access',
        scoreContribution: availabilityScore,
      },
      {
        title: `High Speed Charging (${bestStation.maxPowerKw} kW DC)`,
        description: `Charges your ${vehicle.model} from ${vehicle.currentSoc}% to ${vehicle.targetSoc}% in ~${chargeTimeMins} mins.`,
        badge: `${effectiveSpeedKw} kW Max Rate`,
        scoreContribution: speedScore,
      },
      {
        title: 'Competitive Charging Rates',
        description: `Priced at ₹${bestStation.pricePerKwh}/kWh with clean ${bestStation.renewablePercentage}% green energy integration.`,
        badge: `₹${costInr} Total Est.`,
        scoreContribution: costScore + greenScore,
      },
    ];

    return {
      station: { ...bestStation, isRecommended: true },
      score: finalScore,
      estimatedWaitMins: queueWaitMins,
      estimatedChargeMins: chargeTimeMins,
      estimatedTotalMins: totalTimeMins,
      estimatedCostInr: costInr,
      distanceKm: bestStation.distanceKm,
      driveTimeMins: bestStation.driveTimeMins,
      reasons: reasons,
      scoreBreakdown: {
        distanceScore,
        waitScore: availabilityScore,
        speedScore,
        costScore,
        availabilityScore: greenScore,
        finalScore,
      },
    };
  }, [updatedStations, vehicle]);

  const mapBackendResponseToRecommendation = useCallback(
    (response: BackendRecommendationResponse, fallback: RecommendationResult): RecommendationResult => {
      const matchedStation =
        updatedStations.find((s) => s.name === response.stationName || s.address === response.address) ||
        fallback.station;

      const mergedStation: Station = {
        ...matchedStation,
        name: response.stationName || matchedStation.name,
        address: response.address || matchedStation.address,
        availablePorts:
          typeof response.availableChargers === 'number'
            ? response.availableChargers
            : matchedStation.availablePorts,
        queueLength:
          typeof response.queueLength === 'number' ? response.queueLength : matchedStation.queueLength,
        maxPowerKw:
          typeof response.chargingSpeed === 'number' ? response.chargingSpeed : matchedStation.maxPowerKw,
        pricePerKwh:
          typeof response.pricePerUnit === 'number' ? response.pricePerUnit : matchedStation.pricePerKwh,
      };

      return {
        station: mergedStation,
        score:
          typeof response.recommendationScore === 'number'
            ? response.recommendationScore
            : fallback.score,
        estimatedWaitMins:
          typeof response.estimatedWaitTime === 'number'
            ? response.estimatedWaitTime
            : fallback.estimatedWaitMins,
        distanceKm:
          typeof response.distance === 'number'
            ? Number(response.distance.toFixed(1))
            : fallback.distanceKm,
        driveTimeMins: fallback.driveTimeMins,
        estimatedChargeMins: fallback.estimatedChargeMins,
        estimatedTotalMins: fallback.estimatedTotalMins,
        estimatedCostInr: fallback.estimatedCostInr,
        reasons: fallback.reasons,
        scoreBreakdown: fallback.scoreBreakdown,
      };
    },
    [updatedStations]
  );

  const recommendation: RecommendationResult = useMemo(() => {
    return backendRecommendation || localRecommendation;
  }, [backendRecommendation, localRecommendation]);

  const fetchRecommendation = async (): Promise<void> => {
    const request: BackendRecommendationRequest = {
      latitude: vehicle.lat,
      longitude: vehicle.lng,
      batteryPercentage: vehicle.currentSoc,
    };

    try {
      const response = await getRecommendation(request);
      const mergedRecommendation = mapBackendResponseToRecommendation(response, localRecommendation);
      setBackendRecommendation(mergedRecommendation);
    } catch (error) {
      console.error('Backend recommendation fetch failed', error);
    }
  };

  // Set selected station safely
  const setSelectedStation = (st: Station) => {
    setSelectedStationState(st);
  };

  // Actions
  const setVehicleSoc = (soc: number) => {
    setVehicle((prev) => ({ ...prev, currentSoc: Math.min(100, Math.max(5, soc)) }));
  };

  const setTargetSoc = (soc: number) => {
    setVehicle((prev) => ({ ...prev, targetSoc: Math.min(100, Math.max(prev.currentSoc + 5, soc)) }));
  };

  const setUserLocation = (areaName: string) => {
    const area = PUNE_AREAS.find((a) => a.name === areaName) || PUNE_AREAS[0];
    setVehicle((prev) => ({
      ...prev,
      currentLocationName: `${area.name}, Pune`,
      lat: area.lat,
      lng: area.lng,
    }));
  };

  const bookStationSlot = (stationId: string): Booking => {
    const st = updatedStations.find((s) => s.id === stationId) || recommendation.station;
    const newBooking: Booking = {
      id: `CW-RES-${Math.floor(100000 + Math.random() * 900000)}`,
      stationId: st.id,
      stationName: st.name,
      stationAddress: st.address,
      connectorType: vehicle.connectorType,
      slotTime: new Date(Date.now() + st.driveTimeMins * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Confirmed',
      estimatedArrivalMins: st.driveTimeMins,
      estimatedWaitMins: st.availablePorts > 0 ? 0 : st.avgWaitMins,
      estimatedCostInr: recommendation.estimatedCostInr,
      reservedPowerKw: Math.min(st.maxPowerKw, vehicle.maxChargeRateKw),
      qrCodeSeed: `CHARGEWISE-${st.id}-${Date.now()}`,
      bookedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setActiveBooking(newBooking);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7CFF3B', '#10B981', '#0284C7', '#F59E0B'],
      });
    } catch {
      // ignore
    }

    // Add log
    setSimulation((prev) => ({
      ...prev,
      totalReroutedToday: prev.totalReroutedToday + 1,
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          stationName: st.name,
          type: 'CHARGING_STARTED',
          message: `Slot reserved for ${vehicle.model} (${vehicle.connectorType}) at ${st.name}. ETA: ${st.driveTimeMins} mins.`,
          severity: 'success',
        },
        ...prev.logs,
      ],
    }));

    return newBooking;
  };

  const cancelActiveBooking = () => {
    if (activeBooking) {
      setActiveBooking(null);
      setSimulation((prev) => ({
        ...prev,
        logs: [
          {
            id: `log-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            stationName: activeBooking.stationName,
            type: 'AI_REROUTE',
            message: `Reservation ${activeBooking.id} cancelled. Port auto-released to queue.`,
            severity: 'warning',
          },
          ...prev.logs,
        ],
      }));
    }
  };

  // Simulation controls
  const toggleSimulation = () => {
    setSimulation((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  };

  const resetSimulation = () => {
    setSimulation((prev) => ({
      ...prev,
      isRunning: false,
      currentTick: 0,
      activeCarsInQueue: 4,
      avgNetworkWaitTimeMins: 3.8,
      gridLoadPercentage: 62,
    }));
  };

  const setSimulationSpeed = (speed: number) => {
    setSimulation((prev) => ({ ...prev, speed }));
  };

  const stepSimulationTick = () => {
    setSimulation((prev) => {
      const nextTick = prev.currentTick + 1;
      const randomStation = updatedStations[Math.floor(Math.random() * updatedStations.length)];
      
      const eventTypes: ('QUEUE_JOIN' | 'CHARGING_STARTED' | 'CHARGING_COMPLETED' | 'AI_REROUTE')[] = [
        'QUEUE_JOIN',
        'CHARGING_STARTED',
        'CHARGING_COMPLETED',
        'AI_REROUTE'
      ];
      const selectedType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      
      let msg = '';
      let severity: 'info' | 'success' | 'warning' = 'info';

      if (selectedType === 'QUEUE_JOIN') {
        msg = `New Tata Nexon EV joined queue at ${randomStation.area}. Est. queue length: ${randomStation.queueLength + 1}.`;
        severity = 'info';
      } else if (selectedType === 'CHARGING_STARTED') {
        msg = `Charging initialized on Port 2 (120 kW CCS2) at ${randomStation.name}.`;
        severity = 'success';
      } else if (selectedType === 'CHARGING_COMPLETED') {
        msg = `Charging finished at ${randomStation.area}. 32.4 kWh delivered. Connector unplugged.`;
        severity = 'success';
      } else {
        msg = `AI Engine load-balanced traffic away from overloaded ${randomStation.area} to high-capacity hub.`;
        severity = 'warning';
      }

      const newEvent: SimulationEvent = {
        id: `sim-${nextTick}-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        stationName: randomStation.name,
        type: selectedType,
        message: msg,
        severity,
      };

      return {
        ...prev,
        currentTick: nextTick,
        activeCarsInQueue: Math.max(1, prev.activeCarsInQueue + (Math.random() > 0.5 ? 1 : -1)),
        gridLoadPercentage: Math.min(95, Math.max(45, prev.gridLoadPercentage + Math.floor(Math.random() * 5 - 2))),
        logs: [newEvent, ...prev.logs.slice(0, 25)],
      };
    });
  };

  // Timer loop for simulation when active
  useEffect(() => {
    if (!simulation.isRunning) return;
    const interval = setInterval(() => {
      stepSimulationTick();
    }, 3000 / simulation.speed);

    return () => clearInterval(interval);
  }, [simulation.isRunning, simulation.speed]);

  return (
    <ChargeContext.Provider
      value={{
        vehicle,
        stations: updatedStations,
        selectedStation,
        recommendation,
        activeBooking,
        simulation,
        isDevMode,
        setVehicleSoc,
        setTargetSoc,
        setUserLocation,
        setSelectedStation,
        bookStationSlot,
        cancelActiveBooking,
        toggleDevMode,
        fetchRecommendation,
        toggleSimulation,
        resetSimulation,
        stepSimulationTick,
        setSimulationSpeed,
      }}
    >
      {children}
    </ChargeContext.Provider>
  );
};

export const useCharge = () => {
  const context = useContext(ChargeContext);
  if (!context) {
    throw new Error('useCharge must be used within a ChargeProvider');
  }
  return context;
};
