import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  Users, 
  AlertOctagon, 
  ShieldAlert, 
  WifiOff, 
  Radio, 
  Heart, 
  ShieldCheck,
  Compass,
  ChevronsRight
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const { visitors, gateways, incidents, timeline, setActiveView } = useCommandCenter();
  const [selectedHealthVisitorId, setSelectedHealthVisitorId] = useState<string>('v1');

  // Vitals & Stats calculations
  const totalBands = visitors.length;
  const activePersonnel = visitors.filter(v => v.status !== 'Offline').length;
  const activeIncidents = incidents.filter(inc => inc.status !== 'Resolved');
  const emergencyCases = activeIncidents.length;
  const restrictedZoneViolations = activeIncidents.filter(inc => inc.type === 'Geofence Violation').length;
  const offlineBands = visitors.filter(v => v.status === 'Offline').length;
  const activeGateways = gateways.filter(gw => gw.status === 'Online').length;

  const activeVitals = visitors.filter(v => v.status !== 'Offline' && v.heartRate > 0);
  const avgHeartRate = activeVitals.length > 0 
    ? Math.round(activeVitals.reduce((acc, curr) => acc + curr.heartRate, 0) / activeVitals.length)
    : 0;

  // Selected visitor for live health widget
  const liveVisitor = visitors.find(v => v.id === selectedHealthVisitorId) || visitors[0];

  // Helper for status borders and text glows
  const getStatusClasses = (status: string) => {
    switch (status) {
      case 'Critical':
        return { border: 'border-eoc-red/30', bg: 'bg-eoc-red/10', text: 'text-eoc-red glow-text-red', dot: 'bg-eoc-red' };
      case 'Warning':
        return { border: 'border-eoc-yellow/30', bg: 'bg-eoc-yellow/10', text: 'text-eoc-yellow glow-text-yellow', dot: 'bg-eoc-yellow' };
      case 'Offline':
        return { border: 'border-slate-800', bg: 'bg-slate-950/40', text: 'text-slate-500', dot: 'bg-slate-600' };
      default:
        return { border: 'border-eoc-green/20', bg: 'bg-eoc-green/5', text: 'text-eoc-green glow-text-green', dot: 'bg-eoc-green' };
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. TOP OVERVIEW GRID (7 Telemetry Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {/* Active Personnel */}
        <div className="glass-panel rounded-lg p-3.5 border-white/5 flex flex-col justify-between h-24">
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">ACTIVE TEAMS</span>
            <Users className="w-4 h-4 text-eoc-blue" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-mono font-bold text-white tracking-tight">{activePersonnel}</span>
            <span className="text-[9px] text-slate-600 block">/ {totalBands} TOTAL BANDS</span>
          </div>
        </div>

        {/* Emergency Cases */}
        <div className={`glass-panel rounded-lg p-3.5 flex flex-col justify-between h-24 transition-all duration-350 border-white/5 ${
          emergencyCases > 0 ? 'glass-panel-red' : ''
        }`}>
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">EMERGENCY CASES</span>
            <AlertOctagon className={`w-4 h-4 ${emergencyCases > 0 ? 'text-eoc-red animate-pulse' : 'text-slate-500'}`} />
          </div>
          <div className="mt-2">
            <span className={`text-xl font-mono font-bold tracking-tight ${emergencyCases > 0 ? 'text-eoc-red glow-text-red' : 'text-white'}`}>
              {emergencyCases}
            </span>
            <span className="text-[9px] text-slate-600 block">ACTIVE ALARMS</span>
          </div>
        </div>

        {/* Restricted Zone Violations */}
        <div className={`glass-panel rounded-lg p-3.5 flex flex-col justify-between h-24 border-white/5 ${
          restrictedZoneViolations > 0 ? 'glass-panel-red border-eoc-red/35' : ''
        }`}>
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">ZONE VIOLATIONS</span>
            <ShieldAlert className={`w-4 h-4 ${restrictedZoneViolations > 0 ? 'text-eoc-red animate-bounce' : 'text-slate-500'}`} />
          </div>
          <div className="mt-2">
            <span className={`text-xl font-mono font-bold tracking-tight ${restrictedZoneViolations > 0 ? 'text-eoc-red glow-text-red' : 'text-white'}`}>
              {restrictedZoneViolations}
            </span>
            <span className="text-[9px] text-slate-600 block">GEOFENCE BREACHES</span>
          </div>
        </div>

        {/* Offline Bands */}
        <div className="glass-panel rounded-lg p-3.5 border-white/5 flex flex-col justify-between h-24">
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">OFFLINE BANDS</span>
            <WifiOff className="w-4 h-4 text-slate-600" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-mono font-bold text-white tracking-tight">{offlineBands}</span>
            <span className="text-[9px] text-slate-600 block">RADIO SIGNAL DROP</span>
          </div>
        </div>

        {/* Active LoRa Gateways */}
        <div className="glass-panel rounded-lg p-3.5 border-white/5 flex flex-col justify-between h-24">
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">LORA GATEWAYS</span>
            <Radio className="w-4 h-4 text-eoc-green" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-mono font-bold text-white tracking-tight">{activeGateways}</span>
            <span className="text-[9px] text-slate-600 block">/ {gateways.length} OPERATIONAL</span>
          </div>
        </div>

        {/* Average Heart Rate */}
        <div className="glass-panel rounded-lg p-3.5 border-white/5 flex flex-col justify-between h-24">
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">AVG HEART RATE</span>
            <Heart className="w-4 h-4 text-eoc-green" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-mono font-bold text-white tracking-tight">{avgHeartRate} <span className="text-xs text-slate-500">BPM</span></span>
            <span className="text-[9px] text-slate-600 block">ACTIVE USERS MEAN</span>
          </div>
        </div>

        {/* System Status */}
        <div className="glass-panel rounded-lg p-3.5 border-white/5 flex flex-col justify-between h-24">
          <div className="flex justify-between items-start text-slate-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">SYSTEM STATUS</span>
            {emergencyCases > 0 ? (
              <AlertOctagon className="w-4 h-4 text-eoc-red animate-pulse" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-eoc-green" />
            )}
          </div>
          <div className="mt-2">
            {emergencyCases > 0 ? (
              <span className="text-xs font-mono font-bold text-eoc-red glow-text-red tracking-wider block uppercase animate-pulse">
                ALERT WARNING
              </span>
            ) : (
              <span className="text-xs font-mono font-bold text-eoc-green glow-text-green tracking-wider block uppercase">
                OPERATIONAL
              </span>
            )}
            <span className="text-[9px] text-slate-600 block">HEALTH PROTOCOLS</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HUB ACTIONS (Health Widget, Tact-Map Preview, Gateways, Timeline) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Live Health Tracker + LoRa Status */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* A. Live Health Widget */}
          <div className="glass-panel border-white/10 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-eoc-green/50 to-transparent"></div>
            
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  BIOMETRIC LIVE TELEMETRY
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">
                  REAL-TIME ECG SIMULATOR
                </span>
              </div>
              {/* Visitor Select dropdown */}
              <select
                value={selectedHealthVisitorId}
                onChange={(e) => setSelectedHealthVisitorId(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-300 py-1 px-2.5 rounded focus:outline-none focus:border-eoc-blue"
              >
                {visitors.filter(v => v.status !== 'Offline').map(v => (
                  <option key={v.id} value={v.id}>{v.name} ({v.bandId})</option>
                ))}
              </select>
            </div>

            {/* Vital stats HUD panel */}
            <div className="glass-panel-blue rounded-lg p-4 mb-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Heartrate Pulse Circle */}
                <div className="relative w-16 h-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                  <Heart className={`w-8 h-8 text-eoc-green ${
                    liveVisitor.status === 'Critical' 
                      ? 'text-eoc-red animate-heartbeat' 
                      : liveVisitor.status === 'Warning' 
                        ? 'text-eoc-yellow animate-heartbeat' 
                        : 'animate-heartbeat'
                  }`} />
                  {/* Status Ring */}
                  <div className={`absolute inset-0 rounded-full border border-dashed animate-pulse-slow ${
                    liveVisitor.status === 'Critical' 
                      ? 'border-eoc-red/40' 
                      : liveVisitor.status === 'Warning' 
                        ? 'border-eoc-yellow/40' 
                        : 'border-eoc-green/30'
                  }`}></div>
                </div>

                <div>
                  <div className="text-2xl font-mono font-bold text-white tracking-tight flex items-baseline">
                    {liveVisitor.heartRate}
                    <span className="text-xs text-slate-500 font-normal ml-1">BPM</span>
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider mt-0.5 flex items-center">
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getStatusClasses(liveVisitor.status).dot}`}></span>
                    <span className={getStatusClasses(liveVisitor.status).text}>
                      {liveVisitor.status} STATUS
                    </span>
                  </div>
                </div>
              </div>

              {/* SpO2 / Temp Vitals */}
              <div className="space-y-1.5 text-right border-l border-slate-800 pl-4">
                <div>
                  <span className="text-[8px] text-slate-500 font-mono block">BLOOD OXYGEN</span>
                  <span className="text-xs font-mono font-semibold text-slate-200">{liveVisitor.spo2}% SpO2</span>
                </div>
                <div>
                  <span className="text-[8px] text-slate-500 font-mono block">SKIN TEMP</span>
                  <span className="text-xs font-mono font-semibold text-slate-200">{liveVisitor.bodyTemp}°C</span>
                </div>
              </div>
            </div>

            {/* Custom Heartbeat ECG Line Graphic */}
            <div className="h-16 w-full bg-slate-950/80 border border-slate-900 rounded p-1.5 overflow-hidden relative">
              {/* Graticule lines */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.05] flex flex-col justify-between">
                <div className="h-[1px] bg-white"></div>
                <div className="h-[1px] bg-white"></div>
                <div className="h-[1px] bg-white"></div>
              </div>
              {/* ECG Vector Wave */}
              <svg className="w-full h-full text-eoc-green" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path 
                  d="M0,15 L30,15 L33,12 L36,15 L39,15 L42,5 L45,28 L48,12 L51,15 L54,15 L57,15 L90,15" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  className={`heartbeat-line ${liveVisitor.status === 'Critical' ? 'text-eoc-red' : ''}`}
                />
              </svg>
            </div>

            {/* Micro visitor metadata */}
            <div className="mt-4 flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-slate-900 pt-3">
              <span>BAND: <b className="text-slate-300">{liveVisitor.bandId}</b></span>
              <span>ZONE: <b className="text-slate-300 truncate max-w-[120px] inline-block align-bottom">{liveVisitor.zone}</b></span>
            </div>
          </div>

          {/* B. LoRa Gateway Status Panel */}
          <div className="glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                    LORA GATEWAY ARRAY
                  </h3>
                  <span className="text-[9px] text-slate-500 font-mono">
                    RF TRANSCEIVER MATRIX
                  </span>
                </div>
                <Radio className="w-4 h-4 text-eoc-blue" />
              </div>

              <div className="space-y-2">
                {gateways.map(gw => (
                  <div key={gw.id} className="p-2.5 bg-slate-950/60 border border-slate-900 rounded flex justify-between items-center">
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-2 h-2 rounded-full ${
                        gw.status === 'Online' ? 'bg-eoc-green animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.6)]' : 'bg-red-500'
                      }`}></div>
                      <div>
                        <span className="text-[10px] font-mono font-semibold text-slate-300 block">{gw.id}</span>
                        <span className="text-[8px] font-mono text-slate-600 block">SYNC: {gw.lastSync}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-right">
                      <div>
                        <span className="text-[8px] text-slate-500 font-mono block">CONNECTED</span>
                        <span className="text-[10px] font-mono font-bold text-slate-300">
                          {gw.connectedBands} Bands
                        </span>
                      </div>
                      <div>
                        <span className="text-[8px] text-slate-500 font-mono block">RF SIGNAL</span>
                        <span className="text-[10px] font-mono font-semibold text-slate-300">
                          {gw.signal} dBm
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Map preview and Incident Timeline */}
        <div className="lg:col-span-8 space-y-6 flex flex-col">
          
          {/* C. Interactive Map Preview Panel */}
          <div className="glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between flex-1 relative min-h-[300px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  TACTICAL LIVE RADAR MAP
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">
                  SIMULATED RF POSITION LOGS
                </span>
              </div>
              <button 
                onClick={() => setActiveView('Live Map')}
                className="flex items-center space-x-1.5 py-1 px-2.5 bg-slate-900 border border-slate-800 hover:border-eoc-blue/40 text-[9px] font-mono text-eoc-blue rounded transition-all cursor-pointer"
              >
                <span>OPEN FULL tactical MAP</span>
                <ChevronsRight className="w-3 h-3" />
              </button>
            </div>

            {/* Tactical Grid Map Body Preview */}
            <div 
              onClick={() => setActiveView('Live Map')}
              className="flex-1 bg-slate-950/80 border border-slate-900 rounded-lg relative overflow-hidden cyber-grid flex items-center justify-center cursor-pointer group"
            >
              {/* Map overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/40 to-transparent pointer-events-none z-10"></div>
              
              {/* Exclusion sector C background glow */}
              <div className="absolute top-[60%] left-[55%] w-32 h-32 rounded-full bg-red-500/5 border border-red-500/10 flex items-center justify-center pointer-events-none">
                <span className="text-[7px] font-mono text-eoc-red/40 tracking-widest uppercase">RESTRICTED C</span>
              </div>

              {/* Dynamic visitor markers */}
              {visitors.map(v => {
                const isCritical = v.status === 'Critical';
                const isWarning = v.status === 'Warning';
                const isOffline = v.status === 'Offline';
                
                return (
                  <div
                    key={v.id}
                    className="absolute transition-all duration-1000 z-20"
                    style={{ left: `${v.x}%`, top: `${v.y}%` }}
                  >
                    {/* Pulsing indicator */}
                    <span className="absolute -left-2 -top-2 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                      <span className={`absolute w-full h-full rounded-full opacity-60 ${
                        isCritical ? 'bg-eoc-red animate-ping' : isWarning ? 'bg-eoc-yellow animate-ping' : isOffline ? '' : 'bg-eoc-green animate-ping'
                      }`}></span>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isCritical ? 'bg-eoc-red' : isWarning ? 'bg-eoc-yellow' : isOffline ? 'bg-slate-600' : 'bg-eoc-green'
                      } shadow-[0_0_8px_rgba(0,255,136,0.6)]`}></span>
                    </span>
                  </div>
                );
              })}

              {/* Gateway Towers */}
              {gateways.map(gw => (
                <div
                  key={gw.id}
                  className="absolute z-10"
                  style={{ left: `${gw.x}%`, top: `${gw.y}%` }}
                >
                  <Radio className={`w-4 h-4 -left-2 -top-2 absolute ${gw.status === 'Online' ? 'text-eoc-blue/40' : 'text-slate-700'}`} />
                </div>
              ))}

              <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-30 pointer-events-none">
                <div className="bg-slate-950/90 border border-eoc-blue/40 py-2.5 px-5 rounded-md text-[10px] font-mono text-eoc-blue tracking-widest uppercase shadow-2xl">
                  GO TO FULLSCREEN TACTICAL VIEW
                </div>
              </div>
            </div>
          </div>

          {/* D. Incident Timeline Panel */}
          <div className="glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  OPERATIONS INCIDENT TIMELINE
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">
                  LIVE CHRONOLOGICAL SECURITY EVENTS
                </span>
              </div>
              <Compass className="w-4 h-4 text-eoc-green animate-spin-slow" />
            </div>

            {/* Scrollable list */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {timeline.map((event, idx) => {
                let badgeStyle = 'border-slate-800 text-slate-400 bg-slate-950/60';
                if (event.type === 'SOS Trigger') badgeStyle = 'border-eoc-red/30 text-eoc-red bg-eoc-red/10';
                else if (event.type === 'Geofence Violation') badgeStyle = 'border-eoc-red/20 text-eoc-red bg-red-950/15';
                else if (event.type === 'Low Battery') badgeStyle = 'border-eoc-yellow/30 text-eoc-yellow bg-eoc-yellow/10';
                else if (event.type === 'Band Offline') badgeStyle = 'border-slate-700 text-slate-500 bg-slate-950/50';

                return (
                  <div key={event.id || idx} className="p-3 bg-slate-950/40 border border-slate-900 rounded flex flex-col sm:flex-row justify-between sm:items-center text-xs font-mono gap-2">
                    <div className="flex items-center space-x-3.5">
                      <span className="text-[10px] text-slate-600 font-bold shrink-0">{event.time}</span>
                      
                      <div className="flex flex-col">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-slate-200">{event.visitorName}</span>
                          <span className="text-[9px] text-slate-500">({event.bandId})</span>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-0.5">{event.status}</span>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${badgeStyle}`}>
                        {event.type}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
