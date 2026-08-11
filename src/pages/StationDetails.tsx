import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCharge } from '../context/ChargeContext';
import { InteractiveMap } from '../components/map/InteractiveMap';
import {
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Sparkles,
  CalendarCheck,
  XCircle,
  ChevronRight,
  ExternalLink,
  Check,
  Award
} from 'lucide-react';

export const StationDetails: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedStation,
    stations,
    setSelectedStation,
    bookStationSlot,
    activeBooking,
    cancelActiveBooking,
    recommendation,
  } = useCharge();

  // Fallback to first station if none explicitly selected
  const station = selectedStation || stations[0];

  const isBookedForThisStation = activeBooking && activeBooking.stationId === station.id;

  const handleBook = () => {
    bookStationSlot(station.id);
  };

  const handleNavigate = () => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      
      {/* 1. BOOKING SUCCESSFUL CONFIRMATION MODAL / SECTION (Shown after booking) */}
      {isBookedForThisStation && (
        <div className="bg-emerald-950 text-white p-6 sm:p-8 rounded-3xl border border-emerald-500/50 shadow-2xl relative overflow-hidden animate-fadeIn space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#7CFF3B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] text-slate-950 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <span className="text-[10px] font-black text-[#7CFF3B] uppercase tracking-widest block">
                  RESERVATION CONFIRMED
                </span>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Booking Successful!
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-emerald-900/80 border border-emerald-700 px-4 py-2 rounded-2xl text-xs font-mono font-bold text-[#7CFF3B]">
              <span>ID: {activeBooking.id}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-emerald-900/60 border border-emerald-800 p-4 rounded-2xl space-y-1">
              <span className="text-emerald-300 text-[10px] uppercase font-bold block">Queue Position</span>
              <span className="font-display font-extrabold text-xl text-white">Position #1</span>
              <span className="text-[10px] text-emerald-400 block">Next in line for charger</span>
            </div>

            <div className="bg-emerald-900/60 border border-emerald-800 p-4 rounded-2xl space-y-1">
              <span className="text-emerald-300 text-[10px] uppercase font-bold block">Estimated Waiting Time</span>
              <span className="font-display font-extrabold text-xl text-[#7CFF3B]">
                {activeBooking.estimatedWaitMins === 0 ? '0 Mins (Instant Port)' : `${activeBooking.estimatedWaitMins} Mins`}
              </span>
              <span className="text-[10px] text-emerald-400 block">Arrive in ~{activeBooking.estimatedArrivalMins} mins</span>
            </div>

            <div className="bg-emerald-900/60 border border-emerald-800 p-4 rounded-2xl space-y-1">
              <span className="text-emerald-300 text-[10px] uppercase font-bold block">Reserved Power</span>
              <span className="font-display font-extrabold text-xl text-white">{activeBooking.reservedPowerKw} kW DC</span>
              <span className="text-[10px] text-emerald-400 block">Type: {activeBooking.connectorType}</span>
            </div>
          </div>

          {/* Action Buttons inside Confirmation */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleNavigate}
              className="flex-1 bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-neon transition-transform hover:scale-[1.02]"
            >
              <Navigation className="w-4 h-4 fill-slate-950" />
              <span>Start Navigation in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={cancelActiveBooking}
              className="bg-emerald-900 hover:bg-emerald-800 text-rose-300 font-bold py-3.5 px-6 rounded-2xl text-xs flex items-center justify-center gap-2 transition-colors border border-emerald-700"
            >
              <XCircle className="w-4 h-4" />
              <span>Cancel Booking</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. MAIN STATION DETAILS CARD */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-slate-950 text-[#7CFF3B] text-[10px] font-black uppercase px-3 py-1 rounded-full">
                {station.operator}
              </span>
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                {station.area}, Pune
              </span>
              <span className="bg-slate-100 text-slate-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                Match Score: {recommendation.score}/100
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-950">
              {station.name}
            </h1>

            <p className="text-slate-600 text-xs sm:text-sm flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{station.address}</span>
            </p>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {!isBookedForThisStation && (
              <button
                onClick={handleBook}
                className="bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold px-6 py-4 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-neon transition-transform hover:scale-105"
              >
                <CalendarCheck className="w-5 h-5 fill-slate-950" />
                <span>Book Station Slot</span>
              </button>
            )}

            <button
              onClick={handleNavigate}
              className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-6 py-4 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#7CFF3B]" />
              <span>Navigate</span>
            </button>
          </div>
        </div>

        {/* 7 Required Metrics Display Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Charging Speed</span>
            <span className="font-display font-extrabold text-xl text-slate-950">{station.maxPowerKw} kW</span>
            <span className="text-[10px] text-slate-500 block">DC Fast Charger</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Charging Cost</span>
            <span className="font-display font-extrabold text-xl text-slate-950">₹{station.pricePerKwh}</span>
            <span className="text-[10px] text-slate-500 block">per kWh</span>
          </div>

          <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200">
            <span className="text-emerald-800 block text-[10px] font-bold uppercase">Available Chargers</span>
            <span className="font-display font-extrabold text-xl text-emerald-950">{station.availablePorts} / {station.totalPorts}</span>
            <span className="text-[10px] text-emerald-700 block">Free Ports</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Est. Waiting Time</span>
            <span className="font-display font-extrabold text-xl text-slate-950">
              {station.queueLength === 0 ? '0 Mins' : `${station.avgWaitMins} Mins`}
            </span>
            <span className="text-[10px] text-slate-500 block">Live Queue</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Distance</span>
            <span className="font-display font-extrabold text-xl text-slate-950">{station.distanceKm} km</span>
            <span className="text-[10px] text-slate-500 block">{station.driveTimeMins} mins drive</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Clean Energy</span>
            <span className="font-display font-extrabold text-xl text-slate-950">{station.renewablePercentage}%</span>
            <span className="text-[10px] text-slate-500 block">Solar/Wind Grid</span>
          </div>

          <div className="bg-slate-950 text-white p-4 rounded-2xl border border-slate-800">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Match Score</span>
            <span className="font-display font-extrabold text-xl text-[#7CFF3B]">{recommendation.score}/100</span>
            <span className="text-[10px] text-slate-400 block">Smart Recommendation</span>
          </div>

        </div>

        {/* RECOMMENDATION BREAKDOWN CARD */}
        <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#7CFF3B]" />
              <h3 className="font-display font-extrabold text-lg text-white">
                Recommendation Breakdown
              </h3>
            </div>
            <span className="bg-[#7CFF3B] text-slate-950 text-xs font-black px-3 py-1 rounded-full">
              Score: {recommendation.score}/100
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Travel Distance</span>
              <span className="font-bold text-white text-sm">{station.distanceKm} km ({station.driveTimeMins} mins)</span>
              <span className="text-[11px] text-[#7CFF3B] block">Score: {recommendation.scoreBreakdown.distanceScore}/35</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Queue Wait Time</span>
              <span className="font-bold text-white text-sm">{station.queueLength === 0 ? '0 Mins Wait' : `${station.avgWaitMins} Mins Wait`}</span>
              <span className="text-[11px] text-[#7CFF3B] block">Score: {recommendation.scoreBreakdown.waitScore}/25</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Charger Speed</span>
              <span className="font-bold text-white text-sm">{station.maxPowerKw} kW DC</span>
              <span className="text-[11px] text-[#7CFF3B] block">Score: {recommendation.scoreBreakdown.speedScore}/15</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Charging Rate</span>
              <span className="font-bold text-white text-sm">₹{station.pricePerKwh}/kWh</span>
              <span className="text-[11px] text-[#7CFF3B] block">Score: {recommendation.scoreBreakdown.costScore}/10</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Green Grid</span>
              <span className="font-bold text-white text-sm">{station.renewablePercentage}% Renewable</span>
              <span className="text-[11px] text-[#7CFF3B] block">Score: {recommendation.scoreBreakdown.availabilityScore}/15</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. MAP LOCATION & OTHER STATIONS SELECTOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Map Preview */}
        <div className="lg:col-span-8 bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-display font-extrabold text-base text-slate-950 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-600" />
              <span>Location in {station.area}, Pune</span>
            </h3>
            <button
              onClick={handleNavigate}
              className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <InteractiveMap
            stations={[station]}
            recommendedStationId={station.id}
            userLat={station.lat}
            userLng={station.lng}
            userLocationName={station.address}
            height="h-[320px]"
          />
        </div>

        {/* Switch Station Selector */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-display font-extrabold text-base text-slate-950">
            Select Other Pune Station
          </h3>

          <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
            {stations.map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStation(st)}
                className={`w-full text-left p-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-between ${
                  st.id === station.id
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <div>
                  <div className="font-extrabold truncate max-w-[180px]">{st.name}</div>
                  <div className="text-[10px] text-slate-400 font-medium">{st.area} • {st.distanceKm} km</div>
                </div>
                <ChevronRight className={`w-4 h-4 ${st.id === station.id ? 'text-[#7CFF3B]' : 'text-slate-400'}`} />
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
