import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import { Station } from '../../types';
import { Zap, Navigation, Clock, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface MapProps {
  stations: Station[];
  recommendedStationId?: string;
  selectedStationId?: string;
  userLat: number;
  userLng: number;
  userLocationName: string;
  onSelectStation?: (station: Station) => void;
  height?: string;
}

// Helper component to smoothly center map when coordinates update
const MapRecenter: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 13, { duration: 1.2 });
  }, [lat, lng, map]);
  return null;
};

export const InteractiveMap: React.FC<MapProps> = ({
  stations,
  recommendedStationId,
  selectedStationId,
  userLat,
  userLng,
  userLocationName,
  onSelectStation,
  height = 'h-[500px]'
}) => {
  const navigate = useNavigate();

  // Create custom marker icon generator
  const createMarkerIcon = (isRecommended: boolean, isSelected: boolean, availablePorts: number) => {
    const bgClass = isRecommended
      ? 'bg-[#7CFF3B] text-slate-950 shadow-neon scale-110 border-2 border-slate-900'
      : isSelected
      ? 'bg-slate-900 text-[#7CFF3B] border-2 border-[#7CFF3B]'
      : availablePorts > 0
      ? 'bg-emerald-500 text-white border border-white'
      : 'bg-amber-500 text-white border border-white';

    const pulseRing = isRecommended
      ? `<div class="absolute -inset-2 bg-[#7CFF3B]/30 rounded-full animate-ping pointer-events-none"></div>`
      : '';

    const badge = isRecommended
      ? `<div class="absolute -top-3 bg-slate-950 text-[#7CFF3B] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border border-[#7CFF3B]/40 whitespace-nowrap shadow-sm">AI BEST</div>`
      : '';

    return L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div class="relative flex items-center justify-center cursor-pointer">
          ${pulseRing}
          ${badge}
          <div class="w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs shadow-lg transition-transform hover:scale-110 ${bgClass}">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -20],
    });
  };

  // User location marker icon
  const userIcon = L.divIcon({
    className: 'user-location-marker',
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute -inset-3 bg-blue-500/20 rounded-full animate-pulse"></div>
        <div class="w-8 h-8 bg-blue-600 border-2 border-white text-white rounded-full flex items-center justify-center shadow-lg">
          <div class="w-3 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });

  return (
    <div className={`relative w-full ${height} rounded-3xl overflow-hidden border border-slate-200/80 shadow-md bg-slate-100`}>
      <MapContainer
        center={[userLat, userLng]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        <MapRecenter lat={userLat} lng={userLng} />

        {/* 5 km Radius range highlight circle */}
        <Circle
          center={[userLat, userLng]}
          radius={5000}
          pathOptions={{
            color: '#0284c7',
            fillColor: '#38bdf8',
            fillOpacity: 0.05,
            dashArray: '6, 8',
            weight: 1.5,
          }}
        />

        {/* User Marker */}
        <Marker position={[userLat, userLng]} icon={userIcon}>
          <Popup>
            <div className="p-1 text-center font-sans">
              <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Your Current Position</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{userLocationName}</div>
            </div>
          </Popup>
        </Marker>

        {/* Charging Stations Markers */}
        {stations.map((st) => {
          const isRec = st.id === recommendedStationId || st.isRecommended;
          const isSel = st.id === selectedStationId;
          const icon = createMarkerIcon(!!isRec, !!isSel, st.availablePorts);

          return (
            <Marker
              key={st.id}
              position={[st.lat, st.lng]}
              icon={icon}
              eventHandlers={{
                click: () => {
                  if (onSelectStation) onSelectStation(st);
                },
              }}
            >
              <Popup>
                <div className="p-2 max-w-[240px] font-sans">
                  {isRec && (
                    <div className="inline-flex items-center gap-1 bg-[#7CFF3B] text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full mb-1.5 shadow-sm">
                      <Sparkles className="w-3 h-3 fill-slate-950" /> #1 Recommended Hub
                    </div>
                  )}

                  <div className="font-extrabold text-sm text-slate-900 leading-snug">{st.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{st.area}, Pune</div>

                  <div className="grid grid-cols-2 gap-2 my-2 py-2 border-y border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Speed</span>
                      <span className="font-bold text-slate-900">{st.maxPowerKw} kW DC</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Ports</span>
                      <span className={`font-bold ${st.availablePorts > 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {st.availablePorts}/{st.totalPorts} Free
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Distance</span>
                      <span className="font-bold text-slate-900">{st.distanceKm} km ({st.driveTimeMins}m)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Cost</span>
                      <span className="font-bold text-slate-900">₹{st.pricePerKwh}/kWh</span>
                    </div>
                  </div>

                  <div className="flex gap-1.5 mt-2">
                    <button
                      onClick={() => {
                        if (onSelectStation) onSelectStation(st);
                        navigate('/recommendation');
                      }}
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-1.5 px-2 text-xs rounded-xl flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Recommend</span>
                      <ArrowRight className="w-3 h-3 text-[#7CFF3B]" />
                    </button>
                    <button
                      onClick={() => {
                        if (onSelectStation) onSelectStation(st);
                        navigate('/station-details');
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-1.5 px-2 text-xs rounded-xl transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Map Controls Legend */}
      <div className="absolute top-4 right-4 z-[500] bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-slate-200/80 shadow-lg text-xs space-y-1.5 hidden sm:block">
        <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider mb-1">Live Map Legend</div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#7CFF3B] border border-slate-900"></div>
          <span className="text-slate-600 font-medium">#1 Recommended Station</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-slate-600 font-medium">Ports Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-slate-600 font-medium">Busy / Queue Waiting</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-600"></div>
          <span className="text-slate-600 font-medium">Your EV Location</span>
        </div>
      </div>
    </div>
  );
};
