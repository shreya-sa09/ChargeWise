import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCharge } from '../context/ChargeContext';
import { InteractiveMap } from '../components/map/InteractiveMap';
import { PUNE_AREAS } from '../data/puneStations';
import { Station } from '../types';
import {
  Zap,
  MapPin,
  BatteryCharging,
  Sparkles,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Sliders,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Info,
  Terminal,
  Check
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    vehicle,
    stations,
    selectedStation,
    recommendation,
    isDevMode,
    toggleDevMode,
    setVehicleSoc,
    setTargetSoc,
    setUserLocation,
    setSelectedStation,
    bookStationSlot,
    fetchRecommendation,
  } = useCharge();

  const recommendedCardRef = useRef<HTMLDivElement>(null);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  const handleRecommendClick = async () => {
    await fetchRecommendation();

    if (recommendedCardRef.current) {
      recommendedCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleBookStation = (st: Station) => {
    setSelectedStation(st);
    bookStationSlot(st.id);
    navigate('/station-details');
  };

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      
      {/* HEADER TITLE */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#7CFF3B]"></span>
            <span>Smart Route Optimization & Live Queue Analysis</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
            Pune EV Station Recommender
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Input your location and battery level to compute the optimal charging station across Pune.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleDevMode}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all border ${
              isDevMode
                ? 'bg-slate-950 text-[#7CFF3B] border-slate-800 shadow-md ring-2 ring-[#7CFF3B]/50'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Dev Mode: {isDevMode ? 'ON' : 'OFF'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 bg-slate-950 text-white px-4 py-2.5 rounded-2xl border border-slate-800 text-xs font-bold">
            <Zap className="w-4 h-4 text-[#7CFF3B] fill-[#7CFF3B]" />
            <span>Vehicle: {vehicle.model.split(' ')[0]} {vehicle.model.split(' ')[1]}</span>
          </div>
        </div>
      </div>

      {/* DEVELOPER MODE ENGINEERING PANEL (Shown only when Dev Mode is ON) */}
      {isDevMode && (
        <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7CFF3B]">
              <Terminal className="w-4 h-4" />
              <span>[ENGINEERING SPEC] GRAPH & ALGORITHM STATE</span>
            </div>
            <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded-md">
              Visible only in Developer Mode
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] block">Road Graph Network</span>
              <span className="font-bold text-white text-sm">V = 9 Nodes | E = 24 Edges</span>
              <span className="text-[10px] text-slate-500 block">Weighted Adjacency Graph</span>
            </div>

            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] block">Dijkstra Shortest Path</span>
              <span className="font-bold text-[#7CFF3B] text-sm">d(s, t) = {recommendation.distanceKm} km</span>
              <span className="text-[10px] text-slate-500 block">Complexity: O((V + E) log V)</span>
            </div>

            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] block">Min-Heap Priority Queue</span>
              <span className="font-bold text-emerald-400 text-sm">Queue Rank #1</span>
              <span className="text-[10px] text-slate-500 block">Wait Matrix: {recommendation.estimatedWaitMins}m</span>
            </div>

            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] block">Heuristic Multi-Factor Score</span>
              <span className="font-bold text-white text-sm">Score = {recommendation.score}/100</span>
              <span className="text-[10px] text-slate-500 block">Weighted Linear Matrix</span>
            </div>
          </div>
        </div>
      )}

      {/* 1. INPUTS CONTROL PANEL ROW */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs font-extrabold text-slate-900 uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-600" />
            <span>1. Configure Search Parameters</span>
          </div>
          <span className="text-slate-400 text-[11px] font-normal normal-case">
            Location: <strong className="text-slate-900">{vehicle.currentLocationName.split(',')[0]}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          
          {/* Current Location Input */}
          <div className="md:col-span-4 space-y-2">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-900" />
              <span>Current Location in Pune</span>
            </label>
            <select
              value={vehicle.currentLocationName.split(',')[0]}
              onChange={(e) => setUserLocation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#7CFF3B] focus:border-slate-900 transition-all cursor-pointer"
            >
              {PUNE_AREAS.map((area) => (
                <option key={area.name} value={area.name}>
                  📍 {area.name}, Pune
                </option>
              ))}
            </select>
          </div>

          {/* Battery Percentage Slider */}
          <div className="md:col-span-3 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                <span>Battery Level</span>
              </span>
              <span className="font-extrabold text-slate-950 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg text-emerald-800">
                {vehicle.currentSoc}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="95"
              step="1"
              value={vehicle.currentSoc}
              onChange={(e) => setVehicleSoc(Number(e.target.value))}
              className="w-full accent-slate-950 bg-slate-200 h-2.5 rounded-lg cursor-pointer"
            />
          </div>

          {/* Desired Charge % Slider */}
          <div className="md:col-span-3 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700">
              <span>Desired Charge %</span>
              <span className="font-extrabold text-slate-950 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-lg">
                {vehicle.targetSoc}%
              </span>
            </div>
            <input
              type="range"
              min={vehicle.currentSoc + 5}
              max="100"
              step="5"
              value={vehicle.targetSoc}
              onChange={(e) => setTargetSoc(Number(e.target.value))}
              className="w-full accent-slate-950 bg-slate-200 h-2.5 rounded-lg cursor-pointer"
            />
          </div>

          {/* Recommend Button */}
          <div className="md:col-span-2">
            <button
              onClick={handleRecommendClick}
              className="w-full bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-neon transition-all hover:scale-[1.03] active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Recommend Station</span>
            </button>
          </div>

        </div>
      </div>

      {/* NEW FEATURE: COLLAPSIBLE "HOW THE RECOMMENDATION WORKS" CARD */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden transition-all">
        <button
          onClick={() => setIsHowItWorksOpen(!isHowItWorksOpen)}
          className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-950 text-[#7CFF3B] flex items-center justify-center font-bold shadow-xs">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-slate-950">
                How the Recommendation Works
              </h3>
              <p className="text-xs text-slate-500">
                A simple 6-stage breakdown of how ChargeWise selects your optimal charger
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
            <span>{isHowItWorksOpen ? 'Hide Steps' : 'View Workflow'}</span>
            {isHowItWorksOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {isHowItWorksOpen && (
          <div className="p-6 pt-2 border-t border-slate-100 bg-slate-50/50 animate-fadeIn space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
              
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-slate-950 text-[#7CFF3B] font-bold text-[10px] flex items-center justify-center">1</span>
                <span className="font-bold text-slate-900 block">Current Location</span>
                <span className="text-[11px] text-slate-500 block leading-tight">Inputs origin & battery level in Pune.</span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-slate-950 text-[#7CFF3B] font-bold text-[10px] flex items-center justify-center">2</span>
                <span className="font-bold text-slate-900 block">Nearby Stations</span>
                <span className="text-[11px] text-slate-500 block leading-tight">Scans all 9 active Pune EV hubs.</span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-slate-950 text-[#7CFF3B] font-bold text-[10px] flex items-center justify-center">3</span>
                <span className="font-bold text-slate-900 block">Route Optimization</span>
                <span className="text-[11px] text-slate-500 block leading-tight">Calculates travel distance & traffic time.</span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-slate-950 text-[#7CFF3B] font-bold text-[10px] flex items-center justify-center">4</span>
                <span className="font-bold text-slate-900 block">Queue Ranking</span>
                <span className="text-[11px] text-slate-500 block leading-tight">Evaluates live waiting times & free ports.</span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-slate-950 text-[#7CFF3B] font-bold text-[10px] flex items-center justify-center">5</span>
                <span className="font-bold text-slate-900 block">Score Calculation</span>
                <span className="text-[11px] text-slate-500 block leading-tight">Computes multi-factor match score (0-100).</span>
              </div>

              <div className="bg-slate-950 text-white p-3.5 rounded-2xl border border-slate-800 space-y-1.5">
                <span className="w-5 h-5 rounded-lg bg-[#7CFF3B] text-slate-950 font-bold text-[10px] flex items-center justify-center">6</span>
                <span className="font-bold text-[#7CFF3B] block">Best Station</span>
                <span className="text-[11px] text-slate-300 block leading-tight">Selects #1 match for instant booking.</span>
              </div>

            </div>
          </div>
        )}
      </div>

      {/* 2. LARGE INTERACTIVE MAP */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between px-2 text-xs">
          <div className="flex items-center gap-2 font-extrabold text-slate-900">
            <Navigation className="w-4 h-4 text-emerald-600" />
            <span>Optimal Route Visualization Map</span>
          </div>
          <span className="text-slate-500 font-medium">
            Travel Distance: <strong>{recommendation.distanceKm} km</strong> • Est. Travel Time: <strong>{recommendation.driveTimeMins} mins</strong>
          </span>
        </div>

        <InteractiveMap
          stations={stations}
          recommendedStationId={recommendation.station.id}
          selectedStationId={selectedStation?.id}
          userLat={vehicle.lat}
          userLng={vehicle.lng}
          userLocationName={vehicle.currentLocationName}
          onSelectStation={(st) => setSelectedStation(st)}
          height="h-[460px]"
        />
      </div>

      {/* 3. RECOMMENDED STATION CARD WITH BREAKDOWN */}
      <div ref={recommendedCardRef} className="scroll-mt-24">
        <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden space-y-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#7CFF3B]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Card Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span className="bg-[#7CFF3B] text-slate-950 text-xs font-black uppercase px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 fill-slate-950" /> #1 Recommended Station
              </span>
              <span className="text-xs font-semibold text-slate-400">
                Calculated via Smart Route & Queue Optimization
              </span>
            </div>

            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Recommendation Score:</span>
              <span className="font-display font-extrabold text-3xl text-[#7CFF3B]">
                {recommendation.score}<span className="text-sm font-bold text-slate-400">/100</span>
              </span>
            </div>
          </div>

          {/* Station Details & Key Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {recommendation.station.name}
                </h2>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7CFF3B]" />
                  <span>{recommendation.station.address}</span>
                </p>
              </div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Distance</span>
                  <span className="font-extrabold text-sm text-white">{recommendation.distanceKm} km</span>
                  <span className="text-[10px] text-slate-500 block">{recommendation.driveTimeMins} mins travel</span>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Waiting Time</span>
                  <span className="font-extrabold text-sm text-emerald-400">
                    {recommendation.estimatedWaitMins === 0 ? '0 Mins (Instant)' : `${recommendation.estimatedWaitMins} Mins`}
                  </span>
                  <span className="text-[10px] text-slate-500 block">Live Queue Status</span>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Charging Speed</span>
                  <span className="font-extrabold text-sm text-white">{recommendation.station.maxPowerKw} kW DC</span>
                  <span className="text-[10px] text-slate-500 block">{recommendation.station.availablePorts} Free Ports</span>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Charging Cost</span>
                  <span className="font-extrabold text-sm text-[#7CFF3B]">₹{recommendation.estimatedCostInr}</span>
                  <span className="text-[10px] text-slate-500 block">₹{recommendation.station.pricePerKwh}/kWh</span>
                </div>
              </div>

              {/* WHY THIS STATION SECTION */}
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-black text-[#7CFF3B] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 fill-[#7CFF3B]" /> Why this station?
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
                    <Check className="w-4 h-4 text-[#7CFF3B] shrink-0" />
                    <span>Shortest travel distance ({recommendation.distanceKm} km from {vehicle.currentLocationName.split(',')[0]})</span>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
                    <Check className="w-4 h-4 text-[#7CFF3B] shrink-0" />
                    <span>Lowest estimated waiting time ({recommendation.estimatedWaitMins === 0 ? 'Instant Plug-in' : `${recommendation.estimatedWaitMins} Mins`})</span>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
                    <Check className="w-4 h-4 text-[#7CFF3B] shrink-0" />
                    <span>Fast charger available ({recommendation.station.maxPowerKw} kW DC output)</span>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
                    <Check className="w-4 h-4 text-[#7CFF3B] shrink-0" />
                    <span>Competitive cost (₹{recommendation.station.pricePerKwh}/kWh • Est. ₹{recommendation.estimatedCostInr})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RECOMMENDATION SCORE BREAKDOWN & CTA COLUMN */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* SCORE BREAKDOWN CARD */}
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-200">Recommendation Score Breakdown</h4>
                  <span className="text-[10px] font-extrabold text-[#7CFF3B] bg-[#7CFF3B]/10 px-2 py-0.5 rounded-md">
                    Total: {recommendation.score}/100
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Travel Distance Score</span>
                      <span className="font-bold text-white">{recommendation.scoreBreakdown.distanceScore}/35</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7CFF3B] h-full" style={{ width: `${(recommendation.scoreBreakdown.distanceScore / 35) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Waiting Time Score</span>
                      <span className="font-bold text-white">{recommendation.scoreBreakdown.waitScore}/25</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7CFF3B] h-full" style={{ width: `${(recommendation.scoreBreakdown.waitScore / 25) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Charging Speed Score</span>
                      <span className="font-bold text-white">{recommendation.scoreBreakdown.speedScore}/15</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7CFF3B] h-full" style={{ width: `${(recommendation.scoreBreakdown.speedScore / 15) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Charging Cost Score</span>
                      <span className="font-bold text-white">{recommendation.scoreBreakdown.costScore}/10</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7CFF3B] h-full" style={{ width: `${(recommendation.scoreBreakdown.costScore / 10) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Clean Energy Score</span>
                      <span className="font-bold text-white">{recommendation.scoreBreakdown.availabilityScore}/15</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7CFF3B] h-full" style={{ width: `${(recommendation.scoreBreakdown.availabilityScore / 15) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* BOOKING ACTIONS */}
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3">
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#7CFF3B]" />
                    <span>Instant Slot Booking</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Reserve your charger now. Arrival in ~{recommendation.driveTimeMins} mins guaranteed.
                  </p>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={() => handleBookStation(recommendation.station)}
                    className="flex-1 bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold py-3.5 px-5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-neon transition-all hover:scale-[1.02]"
                  >
                    <Zap className="w-4 h-4 fill-slate-950" />
                    <span>Book Station Slot</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedStation(recommendation.station);
                      navigate('/station-details');
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors border border-slate-700"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 4. ALL STATIONS LIST (RECOMMENDED ORDER) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-extrabold text-xl text-slate-950">
              All Pune Charging Stations ({stations.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked in recommended order based on travel distance, queue wait, and charger speed
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-full self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#7CFF3B] animate-pulse"></span>
            <span>Recommended Order</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stations.map((st, idx) => {
            const isRec = st.id === recommendation.station.id;
            return (
              <div
                key={st.id}
                className={`bg-white p-6 rounded-3xl border transition-all space-y-4 flex flex-col justify-between ${
                  isRec
                    ? 'border-emerald-300 ring-2 ring-[#7CFF3B]/60 shadow-md bg-emerald-50/20'
                    : 'border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="bg-slate-900 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                          #{idx + 1}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          {st.area}, Pune
                        </span>
                      </div>

                      <h4 className="font-display font-extrabold text-base text-slate-950 leading-snug">
                        {st.name}
                      </h4>
                    </div>

                    {isRec && (
                      <span className="bg-[#7CFF3B] text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full shrink-0 shadow-xs">
                        #1 MATCH
                      </span>
                    )}
                  </div>

                  {/* Simple card metrics */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-slate-400 text-[10px] block">Travel Distance</span>
                      <span className="font-bold text-slate-900">{st.distanceKm} km ({st.driveTimeMins}m)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Waiting Time</span>
                      <span className={`font-bold ${st.avgWaitMins === 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {st.avgWaitMins === 0 ? '0 Mins' : `${st.avgWaitMins} Mins`}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Available Chargers</span>
                      <span className="font-bold text-slate-900">{st.availablePorts}/{st.totalPorts} Free</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Charging Cost</span>
                      <span className="font-bold text-slate-900">₹{st.pricePerKwh}/kWh</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-xl">
                    ⚡ {st.maxPowerKw} kW DC
                  </span>

                  <button
                    onClick={() => {
                      setSelectedStation(st);
                      navigate('/station-details');
                    }}
                    className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7CFF3B]" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
