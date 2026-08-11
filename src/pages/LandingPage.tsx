import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Sparkles, MapPin, Clock, ArrowRight, Navigation, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCharge } from '../context/ChargeContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { recommendation, vehicle } = useCharge();

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 sm:pt-14 overflow-hidden">
        
        {/* Glow ambient background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#7CFF3B]/20 via-emerald-400/10 to-transparent blur-3xl -z-10 pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="inline-flex items-center gap-2 bg-slate-900 text-white p-1.5 pr-4 rounded-full border border-slate-800 shadow-md">
                <span className="bg-[#7CFF3B] text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                  Intelligent EV Engine
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  Pune EV Network Recommender
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-slate-950 tracking-tight leading-[1.1]">
                ChargeWise<span className="text-[#7CFF3B]">.</span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-slate-800 to-emerald-600">
                  Intelligent EV Recommendation
                </span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Find the fastest and most efficient EV charging station using intelligent route optimization and live queue analysis across Pune.
              </p>

              {/* Single CTA */}
              <div className="pt-2">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold px-8 py-4 rounded-2xl text-base flex items-center justify-center gap-3 shadow-neon transition-all hover:scale-[1.03] active:scale-95"
                >
                  <Sparkles className="w-5 h-5 fill-slate-950" />
                  <span>Start Recommendation</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Pune Network Quick Stats */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-6">
                <div>
                  <div className="font-display font-extrabold text-2xl text-slate-900">Pune Network</div>
                  <div className="text-xs text-slate-500 font-medium">9 Active Charging Hubs</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-slate-900">Smart Routes</div>
                  <div className="text-xs text-slate-500 font-medium">Traffic & Travel Analysis</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-slate-900">Live Queues</div>
                  <div className="text-xs text-slate-500 font-medium">Zero-Wait Priority Match</div>
                </div>
              </div>

            </div>

            {/* Right Hero Illustration / Interactive Card */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-950 text-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-800 space-y-6 overflow-hidden relative">
                
                {/* Visual Route Illustration */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold text-[#7CFF3B] uppercase tracking-widest block">
                      TOP RECOMMENDATION
                    </span>
                    <h3 className="font-display font-bold text-lg text-white mt-0.5">
                      {recommendation.station.name.split('–')[0]}
                    </h3>
                  </div>
                  <span className="bg-[#7CFF3B] text-slate-950 text-xs font-black px-3 py-1 rounded-full">
                    {recommendation.score}/100 Score
                  </span>
                </div>

                {/* Graph Node Route Diagram */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-bold text-slate-200">
                      <MapPin className="w-4 h-4 text-blue-400" /> Origin: {vehicle.currentLocationName.split(',')[0]}
                    </span>
                    <span className="text-[#7CFF3B] font-bold flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5" /> Best Match
                    </span>
                  </div>

                  <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Optimal Travel Route:</span>
                      <span className="font-bold text-white">{recommendation.distanceKm} km ({recommendation.driveTimeMins} mins)</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Estimated Waiting Time:</span>
                      <span className="font-bold text-[#7CFF3B]">0 Mins (Instant)</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Max Charger Speed:</span>
                      <span className="font-bold text-white">{recommendation.station.maxPowerKw} kW DC</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-[#7CFF3B] font-extrabold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 border border-slate-800 transition-colors"
                >
                  <span>Run Recommendation Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="max-w-7xl mx-auto pt-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Smart Capabilities
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950">
            Engineered for Stress-Free EV Charging
          </h2>
          <p className="text-slate-600 text-sm">
            How ChargeWise evaluates travel distance, charger occupancy, and speed to match you with the best charger.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-[#7CFF3B] flex items-center justify-center shadow-md">
              <Navigation className="w-6 h-6" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-slate-950">Smart Route Optimization</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Analyzes live distance, traffic flow, and road conditions across Pune to calculate the single shortest travel path.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-[#7CFF3B] flex items-center justify-center shadow-md">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-slate-950">Real-Time Queue Analysis</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Monitors live connector occupancy and queue build-ups so you never arrive at a congested station.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-[#7CFF3B] flex items-center justify-center shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-slate-950">Intelligent Station Match</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Combines travel time, queue wait, charger kW power, and pricing into a single transparent recommendation score.
            </p>
          </div>

        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-slate-950 text-white rounded-[2.5rem] p-8 sm:p-14 my-10 border border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-[#7CFF3B] bg-[#7CFF3B]/10 border border-[#7CFF3B]/30 px-3 py-1 rounded-full uppercase tracking-wider">
              Simple 4-Step Process
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              How ChargeWise Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] text-slate-950 font-black flex items-center justify-center text-lg">
                1
              </div>
              <h4 className="font-extrabold text-base text-white">Input Location & SOC</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Select your Pune location (e.g., Baner, Aundh, Shivajinagar) and battery percentage.
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] text-slate-950 font-black flex items-center justify-center text-lg">
                2
              </div>
              <h4 className="font-extrabold text-base text-white">Smart Route Analysis</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Engine evaluates travel times and queue delays across all candidate hubs.
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] text-slate-950 font-black flex items-center justify-center text-lg">
                3
              </div>
              <h4 className="font-extrabold text-base text-white">Score Matching</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ranks all Pune stations with a weighted match score (0-100) and identifies the #1 station.
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] text-slate-950 font-black flex items-center justify-center text-lg">
                4
              </div>
              <h4 className="font-extrabold text-base text-white">Reserve & Navigate</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Lock your charger slot, receive queue confirmation, and launch turn-by-turn navigation.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHY CHARGEWISE */}
      <section className="max-w-7xl mx-auto">
        <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Why ChargeWise?
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950">
              Optimal Choice over Simple Distance Sorting
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Standard map apps only show the nearest station, often routing drivers directly into 30-minute queue bottlenecks. ChargeWise factors in queue length, charger power, and drive times to eliminate wait anxiety in Pune.
            </p>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="shrink-0 bg-slate-950 hover:bg-slate-800 text-white font-extrabold px-8 py-4 rounded-2xl text-sm flex items-center gap-3 shadow-xl transition-all hover:scale-105"
          >
            <span>Try Dashboard Engine</span>
            <ArrowRight className="w-4 h-4 text-[#7CFF3B]" />
          </button>
        </div>
      </section>

    </div>
  );
};
