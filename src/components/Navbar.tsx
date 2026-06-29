import React, { useState, useEffect } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  Bell, 
  Search, 
  Clock, 
  ShieldCheck, 
  AlertTriangle,
  User, 
  Power,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { orgId, username, logout, incidents, activeView, setActiveView } = useCommandCenter();
  const [localTime, setLocalTime] = useState('');
  const [utcTime, setUtcTime] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Filter non-resolved incidents
  const unresolvedIncidents = incidents.filter(inc => inc.status !== 'Resolved');
  const hasCriticalIncidents = unresolvedIncidents.some(inc => inc.priority === 'Critical' || inc.priority === 'High');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format local time e.g. 12:45:08 PM
      setLocalTime(now.toLocaleTimeString([], { hour12: false }));
      // Format UTC time e.g. 07:15:08 UTC
      setUtcTime(now.toISOString().split('T')[1].slice(0, 8) + ' UTC');
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 w-full glass-panel border-b border-white/5 flex items-center justify-between px-6 z-20 shrink-0 relative select-none">
      {/* Left side: Search & Context Path */}
      <div className="flex items-center space-x-6 flex-1 max-w-md">
        <div className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase hidden sm:block">
          {activeView}
        </div>
        
        {/* Search HUD */}
        <div className="relative w-full max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="TACTICAL SEARCH [visitors, bands...]"
            className="block w-full pl-9 pr-3 py-1.5 bg-slate-950/60 border border-slate-800 rounded-md text-[10px] text-slate-300 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono transition-all uppercase tracking-wider"
          />
        </div>
      </div>

      {/* Middle side: Flash EOC System Status Ticker */}
      <div className="hidden lg:flex items-center space-x-3.5 mx-4">
        {hasCriticalIncidents ? (
          <div className="flex items-center space-x-2 bg-red-950/80 border border-eoc-red/35 px-4 py-1.5 rounded-md text-[10px] font-mono text-eoc-red font-bold animate-pulse shadow-[0_0_15px_rgba(255,51,102,0.1)]">
            <AlertTriangle className="w-4 h-4 text-eoc-red" />
            <span className="glow-text-red uppercase tracking-[0.15em]">
              WARNING: {unresolvedIncidents.length} CRITICAL ALERTS TRIGGERED
            </span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 bg-emerald-950/40 border border-emerald-500/20 px-4 py-1.5 rounded-md text-[10px] font-mono text-eoc-green font-bold shadow-[0_0_10px_rgba(0,255,136,0.05)]">
            <ShieldCheck className="w-4 h-4 text-eoc-green animate-pulse-slow" />
            <span className="glow-text-green uppercase tracking-[0.15em]">
              EOC STATUS: SECURE & OPERATIONAL
            </span>
          </div>
        )}
      </div>

      {/* Right side: Clock, Notifications & User */}
      <div className="flex items-center space-x-4">
        {/* Double Clock (Local + UTC) */}
        <div className="hidden md:flex items-center space-x-3.5 bg-slate-950/50 border border-slate-900 px-3.5 py-1.5 rounded-md text-[10px] font-mono text-slate-400">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <div className="flex space-x-3 divide-x divide-slate-800">
            <div>
              <span className="text-[8px] text-slate-600 mr-1.5 uppercase">LCL</span>
              <span className="text-slate-300 font-semibold tracking-wider">{localTime}</span>
            </div>
            <div className="pl-3">
              <span className="text-[8px] text-slate-600 mr-1.5 uppercase">UTC</span>
              <span className="text-slate-300 font-semibold tracking-wider">{utcTime}</span>
            </div>
          </div>
        </div>

        {/* Flashing Notification Center */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className={`w-9 h-9 rounded-md bg-slate-950/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 cursor-pointer transition-all ${
              unresolvedIncidents.length > 0 ? 'border-eoc-red/30 text-eoc-red hover:border-eoc-red/50' : ''
            }`}
          >
            <Bell className={`w-4 h-4 ${unresolvedIncidents.length > 0 ? 'animate-bounce' : ''}`} />
            {unresolvedIncidents.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-eoc-red rounded-full shadow-[0_0_8px_rgba(255,51,102,0.8)]"></span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 glass-panel border-white/10 rounded-lg shadow-2xl p-4 z-50">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-900">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 uppercase">
                  INCIDENT FEED
                </span>
                <span className="text-[9px] font-mono text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded">
                  {unresolvedIncidents.length} ACTIVE
                </span>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {unresolvedIncidents.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-[10px] font-mono">
                    NO ACTIVE INCIDENTS REPORTED
                  </div>
                ) : (
                  unresolvedIncidents.map(inc => (
                    <div 
                      key={inc.id} 
                      onClick={() => {
                        setActiveView('Emergency Center');
                        setShowNotifications(false);
                      }}
                      className="p-2.5 bg-red-950/15 hover:bg-red-950/25 border border-eoc-red/10 hover:border-eoc-red/30 rounded cursor-pointer transition-all"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold text-eoc-red uppercase tracking-wider font-mono">
                          {inc.type}
                        </span>
                        <span className="text-[8px] font-mono text-slate-500">
                          {inc.time}
                        </span>
                      </div>
                      <p className="text-[9px] font-mono text-slate-300 truncate">
                        Visitor: {inc.visitorName} ({inc.bandId})
                      </p>
                      <div className="flex items-center justify-between mt-1 text-[8px] font-mono text-slate-400">
                        <span>PRIORITY: <b className="text-eoc-red glow-text-red">{inc.priority}</b></span>
                        <span className="text-[7px] px-1 bg-red-500/20 text-eoc-red rounded uppercase tracking-widest">
                          {inc.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              <button 
                onClick={() => {
                  setActiveView('Emergency Center');
                  setShowNotifications(false);
                }}
                className="w-full mt-3.5 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[9px] font-mono text-center text-eoc-blue hover:text-cyan-300 uppercase tracking-widest rounded transition-all cursor-pointer"
              >
                OPEN INCIDENT QUEUE
              </button>
            </div>
          )}
        </div>

        {/* Profile Dropdown Hub */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2.5 bg-slate-950/60 border border-slate-800 py-1.5 px-3 rounded-md hover:border-slate-700 cursor-pointer transition-all"
          >
            <div className="w-6 h-6 rounded-full bg-eoc-blue/20 border border-eoc-blue/30 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-eoc-blue" />
            </div>
            <span className="text-[10px] font-mono font-semibold text-slate-300 tracking-wider hidden sm:block">
              {username || 'OPERATOR'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2.5 w-52 glass-panel border-white/10 rounded-lg shadow-2xl p-3.5 z-50">
              <div className="mb-2 pb-2 border-b border-slate-900">
                <span className="text-[10px] font-mono font-bold text-white block uppercase">
                  {username || 'EOC Operator'}
                </span>
                <span className="text-[8px] font-mono text-slate-500 block uppercase">
                  Role: Duty Officer
                </span>
              </div>
              <div className="space-y-1">
                <div className="text-[9px] font-mono text-slate-400 py-1 flex justify-between">
                  <span>Duty Station:</span>
                  <span className="text-slate-200">Main Console</span>
                </div>
                <div className="text-[9px] font-mono text-slate-400 py-1 flex justify-between">
                  <span>Enclosure:</span>
                  <span className="text-slate-200 uppercase font-semibold">{orgId || 'EOC'}</span>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full mt-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 border border-eoc-red/20 text-[9px] font-mono text-eoc-red hover:text-white uppercase tracking-widest rounded flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
              >
                <Power className="w-3 h-3" />
                <span>TERMINATE SESSION</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
