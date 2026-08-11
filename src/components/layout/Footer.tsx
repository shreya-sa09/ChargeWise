import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Cpu, Leaf, Globe, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#7CFF3B] flex items-center justify-center text-slate-950 font-bold shadow-neon">
                <Zap className="w-5 h-5 fill-slate-950" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                Charge<span className="text-[#7CFF3B]">Wise</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Intelligent EV charging recommendation and real-time queue optimization engine for electric vehicles across Pune. Reducing wait times by up to 68%.
            </p>

            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-xs text-slate-300">
              <div className="w-2 h-2 rounded-full bg-[#7CFF3B] animate-pulse"></div>
              <span className="font-semibold text-[11px]">Pune Grid Live: 10 Hubs Operational</span>
            </div>
          </div>

          {/* Column 1: Quick Navigation */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/dashboard" className="hover:text-[#7CFF3B] transition-colors">Live Map & Dashboard</Link></li>
              <li><Link to="/recommendation" className="hover:text-[#7CFF3B] transition-colors">AI Recommendation Engine</Link></li>
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Pune Charging Stations</Link></li>
              <li><Link to="/booking" className="hover:text-[#7CFF3B] transition-colors">Slot Reservation & Booking</Link></li>
              <li><Link to="/analytics" className="hover:text-[#7CFF3B] transition-colors">Grid Analytics & Peak Loads</Link></li>
            </ul>
          </div>

          {/* Column 2: Pune Stations */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Top Pune Hubs</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Baner High Street (150kW)</Link></li>
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Aundh Smart Hub (120kW)</Link></li>
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Kharadi EON Superhub (180kW)</Link></li>
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Hinjewadi Phase 1 (240kW)</Link></li>
              <li><Link to="/station-details" className="hover:text-[#7CFF3B] transition-colors">Magarpatta Cybercity (100kW)</Link></li>
            </ul>
          </div>

          {/* Column 3: Sustainability Tech */}
          <div>
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Technology</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <Cpu className="w-4 h-4 text-[#7CFF3B] shrink-0 mt-0.5" />
                <span>Multi-factor AI Queue Optimization</span>
              </div>
              <div className="flex items-start gap-2">
                <Leaf className="w-4 h-4 text-[#7CFF3B] shrink-0 mt-0.5" />
                <span>Renewable Grid Integration (85%+ Solar)</span>
              </div>
              <div className="flex items-start gap-2">
                <Globe className="w-4 h-4 text-[#7CFF3B] shrink-0 mt-0.5" />
                <span>OpenStreetMap & Leaflet Geospatial Engine</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} ChargeWise Technologies Inc. Built for Pune Smart EV City Vision.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-300 transition-colors">Terms of Service</span>
            <span className="hover:text-slate-300 transition-colors">API Access</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
