import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import type { Visitor } from '../context/CommandCenterContext';
import { 
  Compass, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  Heart, 
  Battery, 
  Signal, 
  Radio
} from 'lucide-react';

export const LiveMap: React.FC = () => {
  const { visitors, gateways, triggerSOS } = useCommandCenter();
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
  
  // Layer Toggles
  const [showGateways, setShowGateways] = useState(true);
  const [showSafeZones, setShowSafeZones] = useState(true);
  const [showRestricted, setShowRestricted] = useState(true);
  const [showTracks, setShowTracks] = useState(true);

  // Map scale zoom level simulation
  const [zoomLevel, setZoomLevel] = useState(1.0);

  const getStatusBorder = (status: string) => {
    switch (status) {
      case 'Critical': return 'border-eoc-red shadow-[0_0_12px_rgba(255,51,102,0.4)]';
      case 'Warning': return 'border-eoc-yellow shadow-[0_0_12px_rgba(255,204,0,0.3)]';
      case 'Offline': return 'border-slate-700';
      default: return 'border-eoc-green shadow-[0_0_12px_rgba(0,255,136,0.3)]';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'Critical': return 'bg-eoc-red';
      case 'Warning': return 'bg-eoc-yellow';
      case 'Offline': return 'bg-slate-600';
      default: return 'bg-eoc-green';
    }
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col lg:flex-row gap-6 relative select-none">
      
      {/* Map Control Sidebar */}
      <div className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        
        {/* Layer Manager */}
        <div className="glass-panel border-white/10 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-slate-900">
            <Layers className="w-4 h-4 text-eoc-blue" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase">
              HUD MAP LAYERS
            </span>
          </div>

          <div className="space-y-2.5 font-mono text-[10px]">
            {/* Safe Trails */}
            <label className="flex items-center space-x-2.5 cursor-pointer text-slate-300 hover:text-slate-100">
              <input
                type="checkbox"
                checked={showSafeZones}
                onChange={() => setShowSafeZones(!showSafeZones)}
                className="rounded border-slate-800 bg-slate-950 text-eoc-blue focus:ring-eoc-blue/20"
              />
              <span>SAFE TRAILS (ZONE A/B)</span>
            </label>

            {/* Exclusion Zones */}
            <label className="flex items-center space-x-2.5 cursor-pointer text-slate-300 hover:text-slate-100">
              <input
                type="checkbox"
                checked={showRestricted}
                onChange={() => setShowRestricted(!showRestricted)}
                className="rounded border-slate-800 bg-slate-950 text-eoc-blue focus:ring-eoc-blue/20"
              />
              <span className="text-eoc-red glow-text-red">EXCLUSION SECTORS</span>
            </label>

            {/* Gateway Towers */}
            <label className="flex items-center space-x-2.5 cursor-pointer text-slate-300 hover:text-slate-100">
              <input
                type="checkbox"
                checked={showGateways}
                onChange={() => setShowGateways(!showGateways)}
                className="rounded border-slate-800 bg-slate-950 text-eoc-blue focus:ring-eoc-blue/20"
              />
              <span className="text-eoc-blue glow-text-blue">LORA TOWER POSITION</span>
            </label>

            {/* Movement Tracks */}
            <label className="flex items-center space-x-2.5 cursor-pointer text-slate-300 hover:text-slate-100">
              <input
                type="checkbox"
                checked={showTracks}
                onChange={() => setShowTracks(!showTracks)}
                className="rounded border-slate-800 bg-slate-950 text-eoc-blue focus:ring-eoc-blue/20"
              />
              <span>VISITOR LOCATION TRACE</span>
            </label>
          </div>
        </div>

        {/* Map Legend */}
        <div className="glass-panel border-white/10 rounded-xl p-4 flex-1 overflow-y-auto">
          <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-slate-900">
            <Compass className="w-4 h-4 text-eoc-green" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase">
              STATUS LEGEND
            </span>
          </div>

          <div className="space-y-3 font-mono text-[9px]">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-eoc-green animate-pulse"></span>
              <span className="text-slate-400">NORMAL STATIONS (HEALTH OK)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-eoc-yellow animate-pulse"></span>
              <span className="text-slate-400">WARNING STATIONS (BATTERY/SIGNAL)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-eoc-red animate-ping"></span>
              <span className="text-slate-400 text-eoc-red glow-text-red">CRITICAL ALERTS (SOS / GEOLOSS)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
              <span className="text-slate-500">OFFLINE / DISCONNECTED</span>
            </div>
            
            <div className="border-t border-slate-900 pt-3 mt-3">
              <span className="text-[8px] text-slate-600 block uppercase mb-1.5">MAP CALIBRATION</span>
              <div className="bg-slate-950 border border-slate-900 rounded p-2 text-[8px] text-slate-500 space-y-1">
                <div className="flex justify-between">
                  <span>SCALE:</span>
                  <span>1:25,000 m</span>
                </div>
                <div className="flex justify-between">
                  <span>GRID PROJ:</span>
                  <span>WGS 84 / UTM 44N</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Main Map Viewport */}
      <div className="flex-1 glass-panel border-white/10 rounded-xl overflow-hidden relative bg-slate-950 flex flex-col justify-between">
        
        {/* Top Floating Map controls */}
        <div className="absolute top-4 left-4 z-10 flex space-x-2">
          <button 
            onClick={() => setZoomLevel(Math.min(2.0, zoomLevel + 0.2))}
            className="w-8 h-8 rounded bg-slate-950/80 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer hover:border-slate-600"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setZoomLevel(Math.max(0.6, zoomLevel - 0.2))}
            className="w-8 h-8 rounded bg-slate-950/80 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer hover:border-slate-600"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setZoomLevel(1.0)}
            className="px-2.5 h-8 rounded bg-slate-950/80 border border-slate-850 flex items-center justify-center text-[10px] font-mono text-slate-400 hover:text-white cursor-pointer hover:border-slate-600"
          >
            RESET
          </button>
        </div>

        {/* Map Blueprint Area */}
        <div className="flex-1 w-full h-full relative overflow-hidden cyber-grid cursor-grab active:cursor-grabbing">
          
          {/* Zoom Wrapper */}
          <div 
            className="w-full h-full absolute transition-transform duration-500 ease-out origin-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {/* SVG Topographic Layer */}
            <svg className="w-full h-full absolute inset-0 text-slate-900 pointer-events-none opacity-40" viewBox="0 0 1000 600" preserveAspectRatio="none">
              {/* Rivers */}
              <path d="M 0,100 Q 200,80 400,250 T 800,280 T 1000,500" fill="none" stroke="#005577" strokeWidth="3" opacity="0.4" />
              <path d="M 200,600 Q 300,450 400,250" fill="none" stroke="#005577" strokeWidth="1.5" opacity="0.3" />
              
              {/* Contour Elevation Lines */}
              <path d="M100,50 Q200,80 350,60 T600,100 T900,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M50,150 Q250,220 400,180 T700,220 T950,130" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M150,250 Q300,320 500,280 T800,350" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M50,380 Q350,420 550,390 T900,420" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M200,500 Q400,550 650,510 T950,490" fill="none" stroke="currentColor" strokeWidth="0.5" />

              {/* Mountains/Hills icons */}
              <polygon points="820,150 850,200 790,200" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <polygon points="850,140 885,200 815,200" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <polygon points="120,420 150,470 90,470" fill="none" stroke="currentColor" strokeWidth="0.8" />
            </svg>

            {/* Layer A: Safe Trails (Green Lines) */}
            {showSafeZones && (
              <svg className="w-full h-full absolute inset-0 pointer-events-none opacity-45" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Trail 1: Pine Forest Path */}
                <path d="M 15,85 L 30,60 L 35,45 L 38,42 Q 45,35 55,40" fill="none" stroke="#00ff88" strokeWidth="0.5" strokeDasharray="1 1" />
                {/* Trail 2: Safe Ridge Path */}
                <path d="M 20,30 L 48,65 L 75,28" fill="none" stroke="#00ff88" strokeWidth="0.5" strokeDasharray="1 1" />
              </svg>
            )}

            {/* Layer B: Exclusion/Restricted Zones (Red Glowing polygons) */}
            {showRestricted && (
              <div className="absolute inset-0 pointer-events-none">
                {/* Restricted Zone C - Deep Gorge */}
                <div 
                  className="absolute border border-eoc-red/30 bg-eoc-red/5 rounded-full flex items-center justify-center"
                  style={{ left: '50%', top: '65%', width: '220px', height: '220px', transform: 'translate(-50%, -50%)' }}
                >
                  <span className="text-[6px] font-mono text-eoc-red/30 tracking-[0.4em] uppercase">RESTRICTED SECTOR C</span>
                </div>
                {/* Restricted Zone B - North Cliff */}
                <div 
                  className="absolute border border-eoc-red/30 bg-eoc-red/5 flex items-center justify-center"
                  style={{ left: '72%', top: '35%', width: '180px', height: '140px', transform: 'rotate(15deg) translate(-50%, -50%)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
                >
                  <span className="text-[6px] font-mono text-eoc-red/30 tracking-[0.3em] uppercase">NORTH CLIFF SECTOR B</span>
                </div>
              </div>
            )}

            {/* Layer C: Gateway Nodes */}
            {showGateways && gateways.map(gw => {
              const isOnline = gw.status === 'Online';
              return (
                <div
                  key={gw.id}
                  className="absolute z-10 transition-all duration-300"
                  style={{ left: `${gw.x}%`, top: `${gw.y}%` }}
                >
                  <div className="relative group">
                    <Radio className={`w-5 h-5 -left-2.5 -top-2.5 absolute cursor-pointer ${
                      isOnline ? 'text-eoc-blue animate-pulse' : 'text-slate-650'
                    }`} />
                    {/* Tower coverage radius */}
                    {isOnline && (
                      <div className="absolute -left-10 -top-10 w-20 h-20 rounded-full border border-eoc-blue/10 pointer-events-none bg-eoc-blue/2"></div>
                    )}
                    {/* Tooltip */}
                    <div className="absolute left-4 -top-8 hidden group-hover:block z-30 pointer-events-none bg-slate-950 border border-slate-800 text-[8px] font-mono py-1 px-2 rounded whitespace-nowrap text-slate-300 shadow-2xl">
                      {gw.id} ({gw.status})
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Layer D: Visitor Pins */}
            {visitors.map(v => {
              const isSelected = selectedVisitor?.id === v.id;
              
              return (
                <div
                  key={v.id}
                  onClick={() => setSelectedVisitor(v)}
                  className="absolute z-20 cursor-pointer"
                  style={{ left: `${v.x}%`, top: `${v.y}%` }}
                >
                  {/* Pin Circle */}
                  <div className="relative flex items-center justify-center">
                    {/* Flashing pulse for warning/critical */}
                    {v.status !== 'Offline' && (
                      <span className={`absolute w-6 h-6 rounded-full opacity-60 animate-ping ${
                        v.status === 'Critical' ? 'bg-eoc-red' : v.status === 'Warning' ? 'bg-eoc-yellow' : 'bg-eoc-green'
                      }`}></span>
                    )}

                    {/* Small Core Dot */}
                    <div className={`w-3.5 h-3.5 rounded-full border-2 bg-slate-950 flex items-center justify-center transition-all ${
                      isSelected ? 'scale-135 border-white ring-2 ring-eoc-blue' : getStatusBorder(v.status)
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${getStatusDot(v.status)}`}></div>
                    </div>

                    {/* Name tag */}
                    <span className="absolute left-4 text-[7px] font-mono font-bold text-slate-400 bg-slate-950/80 px-1 rounded border border-slate-900 whitespace-nowrap shadow opacity-80 pointer-events-none">
                      {v.bandId}
                    </span>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Floating Tac Map HUD Overlay */}
          <div className="absolute bottom-4 right-4 z-10 bg-slate-950/90 border border-slate-850 p-2.5 rounded text-[8px] font-mono text-slate-400 space-y-1 shadow-2xl pointer-events-none">
            <div className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-eoc-green"></span>
              <span>GRID COMMS: STABLE</span>
            </div>
            <div className="text-[7px] text-slate-650">SIMULATION TACTICAL NODE SECTOR ACTIVE</div>
          </div>
        </div>

        {/* Detailed Popup HUD Overlay (When marker is clicked) */}
        {selectedVisitor && (
          <div className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-96 glass-panel border-white/10 rounded-xl p-5 shadow-2xl z-40 animate-slide-in relative overflow-hidden">
            {/* Top color border indicator */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-eoc-blue/60 to-transparent"></div>
            
            <button 
              onClick={() => setSelectedVisitor(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white text-xs font-mono cursor-pointer"
            >
              CLOSE [X]
            </button>

            {/* Profile summary */}
            <div className="flex items-center space-x-4 mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-tr ${selectedVisitor.photoColor} p-0.5 flex items-center justify-center shrink-0`}>
                <div className="w-full h-full rounded-[6px] bg-slate-950 flex items-center justify-center">
                  <span className="text-sm font-bold font-mono text-white">
                    {selectedVisitor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-white block uppercase tracking-wider">
                  {selectedVisitor.name}
                </span>
                <span className="text-[9px] font-mono text-slate-500 block">
                  DEVICE ID: <b className="text-slate-300">{selectedVisitor.bandId}</b>
                </span>
                <span className="text-[9px] font-mono text-slate-500 block">
                  ZONE: <b className="text-slate-300">{selectedVisitor.zone}</b>
                </span>
              </div>
            </div>

            {/* Dynamic Telemetry Metrics Grid */}
            <div className="grid grid-cols-3 gap-2.5 mb-4 text-xs font-mono">
              <div className="bg-slate-950/60 border border-slate-900 p-2 rounded text-center">
                <span className="text-[7px] text-slate-500 block uppercase">HEART RATE</span>
                {selectedVisitor.status === 'Offline' ? (
                  <span className="text-slate-650 font-bold block mt-1">-- BPM</span>
                ) : (
                  <span className={`font-bold mt-1 block flex items-center justify-center ${
                    selectedVisitor.heartRate > 120 || selectedVisitor.heartRate < 50 ? 'text-eoc-red glow-text-red' : 'text-slate-200'
                  }`}>
                    <Heart className="w-3.5 h-3.5 mr-1 shrink-0 inline text-slate-600" />
                    {selectedVisitor.heartRate}
                  </span>
                )}
              </div>

              <div className="bg-slate-950/60 border border-slate-900 p-2 rounded text-center">
                <span className="text-[7px] text-slate-500 block uppercase">BATTERY</span>
                {selectedVisitor.status === 'Offline' ? (
                  <span className="text-slate-650 font-bold block mt-1">--%</span>
                ) : (
                  <span className={`font-bold mt-1 block flex items-center justify-center ${
                    selectedVisitor.battery < 15 ? 'text-eoc-red glow-text-red' : 'text-slate-200'
                  }`}>
                    <Battery className="w-3.5 h-3.5 mr-1 shrink-0 inline text-slate-600" />
                    {selectedVisitor.battery}%
                  </span>
                )}
              </div>

              <div className="bg-slate-950/60 border border-slate-900 p-2 rounded text-center">
                <span className="text-[7px] text-slate-500 block uppercase">SIGNAL</span>
                <span className={`font-bold mt-1 block flex items-center justify-center ${
                  selectedVisitor.signal < -90 ? 'text-eoc-yellow' : 'text-slate-200'
                }`}>
                  <Signal className="w-3.5 h-3.5 mr-1 shrink-0 inline text-slate-600" />
                  {selectedVisitor.signal}dBm
                </span>
              </div>
            </div>

            {/* Vital metadata & SOS controls */}
            <div className="space-y-2 text-[9px] font-mono border-t border-slate-900 pt-3 text-slate-400">
              <div className="flex justify-between">
                <span>SKIN TEMPERATURE:</span>
                <span className="text-slate-200">{selectedVisitor.status === 'Offline' ? '--' : `${selectedVisitor.bodyTemp}°C`}</span>
              </div>
              <div className="flex justify-between">
                <span>LAST TELEMETRY SYNC:</span>
                <span className="text-slate-200">{selectedVisitor.lastSync}</span>
              </div>
              <div className="flex justify-between">
                <span>EMERGENCY ACCESS NO:</span>
                <span className="text-slate-200">{selectedVisitor.emergencyContact}</span>
              </div>

              <div className="pt-3 flex space-x-2.5">
                {selectedVisitor.status !== 'Offline' && (
                  <button 
                    onClick={() => triggerSOS(selectedVisitor.id)}
                    className="flex-1 py-1.5 bg-red-950/30 hover:bg-eoc-red hover:text-white border border-eoc-red/45 text-[9px] font-mono font-bold tracking-widest text-eoc-red uppercase rounded transition-all cursor-pointer"
                  >
                    MANUAL SOS TRIGGER
                  </button>
                )}
                <button 
                  onClick={() => alert(`Locating rangers near coordinates (${selectedVisitor.x}%, ${selectedVisitor.y}%)`)}
                  className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[9px] text-center font-mono text-eoc-blue uppercase tracking-widest rounded transition-all cursor-pointer"
                >
                  DISPATCH LOCATOR
                </button>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};
