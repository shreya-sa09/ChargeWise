import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, MapPin, BatteryCharging, Sparkles, Menu, X, Terminal } from 'lucide-react';
import { useCharge } from '../../context/ChargeContext';

export const Navbar: React.FC = () => {
  const { vehicle, isDevMode, toggleDevMode } = useCharge();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home', icon: Zap },
    { path: '/dashboard', label: 'Dashboard', icon: MapPin },
    { path: '/station-details', label: 'Stations', icon: Sparkles },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-[1000] bg-white/80 backdrop-blur-xl border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-[#7CFF3B] shadow-md group-hover:scale-105 transition-transform duration-300">
              <div className="w-4 h-4 bg-[#7CFF3B] rounded-sm rotate-45 animate-pulse"></div>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                ChargeWise<span className="text-[#7CFF3B] font-black">.</span>
              </span>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                Pune EV Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80 shadow-xs">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#7CFF3B]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User EV Status Pill, Dev Mode Toggle & Quick Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Developer Mode Toggle */}
            <button
              onClick={toggleDevMode}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all border ${
                isDevMode
                  ? 'bg-slate-950 text-[#7CFF3B] border-slate-800 shadow-md ring-2 ring-[#7CFF3B]/50'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
              title="Toggle Developer Mode to see graph & algorithmic data"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Dev Mode: {isDevMode ? 'ON' : 'OFF'}</span>
            </button>

            {/* Battery & Vehicle pill */}
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200/90 px-3.5 py-2 rounded-2xl text-xs font-semibold text-slate-700 transition-colors shadow-xs"
              title="Click to change vehicle battery state"
            >
              <div className="flex items-center gap-1.5 font-bold text-slate-900 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-xl">
                <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                <span>{vehicle.currentSoc}%</span>
              </div>
              <div className="text-left hidden md:block">
                <div className="text-[11px] font-extrabold text-slate-900 truncate max-w-[110px]">
                  {vehicle.model.split(' ')[0]} {vehicle.model.split(' ')[1]}
                </div>
              </div>
            </button>

            {/* Main Primary Action */}
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-[#7CFF3B] hover:bg-[#6feb30] text-slate-950 font-extrabold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-neon transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Recommend Engine</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-2xl bg-slate-100 text-slate-700 hover:text-slate-950 hover:bg-slate-200 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs">
              <BatteryCharging className="w-4 h-4 text-emerald-600" />
              <span className="font-bold text-slate-900">{vehicle.model}</span>
              <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-lg">
                {vehicle.currentSoc}% SOC
              </span>
            </div>
            <button
              onClick={toggleDevMode}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                isDevMode ? 'bg-slate-950 text-[#7CFF3B] border-slate-800' : 'bg-slate-200 text-slate-700'
              }`}
            >
              Dev Mode: {isDevMode ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    active ? 'bg-slate-950 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-[#7CFF3B]' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/dashboard');
            }}
            className="w-full mt-2 bg-[#7CFF3B] text-slate-950 font-extrabold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-neon"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Open Recommendation Engine</span>
          </button>
        </div>
      )}
    </header>
  );
};
