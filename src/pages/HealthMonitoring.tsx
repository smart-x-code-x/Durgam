import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { Heart, Activity, Thermometer, UserCheck, AlertOctagon, AlertTriangle } from 'lucide-react';

export const HealthMonitoring: React.FC = () => {
  const { visitors } = useCommandCenter();
  const [selectedVisitorId, setSelectedVisitorId] = useState('v1');

  const selectedVisitor = visitors.find(v => v.id === selectedVisitorId) || visitors[0];

  // Anomaly calculation
  const criticalVitalsCount = visitors.filter(v => v.status === 'Critical' && v.heartRate > 0).length;
  const warningVitalsCount = visitors.filter(v => v.status === 'Warning' && v.heartRate > 0).length;

  return (
    <div className="space-y-6">
      {/* Overview Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-green/10 border border-eoc-green/20 flex items-center justify-center">
            <UserCheck className="w-6 h-6 text-eoc-green animate-pulse-slow" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">VISITORS MONITORED</span>
            <span className="text-lg font-mono font-bold text-white block">
              {visitors.filter(v => v.status !== 'Offline').length} Active Biometric Nodes
            </span>
          </div>
        </div>

        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-yellow/10 border border-eoc-yellow/20 flex items-center justify-center">
            <Activity className="w-6 h-6 text-eoc-yellow" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">PHYSIOLOGICAL WARNINGS</span>
            <span className="text-lg font-mono font-bold text-white block">{warningVitalsCount} Alert Flags</span>
          </div>
        </div>

        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-red/10 border border-eoc-red/20 flex items-center justify-center">
            <AlertOctagon className="w-6 h-6 text-eoc-red animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">CRITICAL ANOMALIES</span>
            <span className="text-lg font-mono font-bold text-white block text-eoc-red glow-text-red">
              {criticalVitalsCount} Urgent Cases
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Visitors Roster Selector */}
        <div className="lg:col-span-4 glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                BIOMETRIC ROSTER
              </h3>
              <Activity className="w-4 h-4 text-slate-500" />
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {visitors.filter(v => v.status !== 'Offline').map(v => (
                <div
                  key={v.id}
                  onClick={() => setSelectedVisitorId(v.id)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer flex justify-between items-center ${
                    selectedVisitorId === v.id
                      ? 'bg-slate-950/60 border-eoc-blue/30'
                      : 'bg-slate-950/20 border-slate-900 hover:border-slate-800'
                  }`}
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-slate-200 block">{v.name}</span>
                    <span className="text-[9px] font-mono text-slate-550 block">{v.bandId}</span>
                  </div>

                  <div className="text-right">
                    <span className={`text-xs font-mono font-bold block ${
                      v.status === 'Critical' ? 'text-eoc-red glow-text-red' : v.status === 'Warning' ? 'text-eoc-yellow' : 'text-eoc-green'
                    }`}>
                      {v.heartRate} BPM
                    </span>
                    <span className="text-[8px] font-mono text-slate-600 block">{v.spo2}% SpO2</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed telemetry graphs */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-panel border-white/10 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-eoc-blue/50 to-transparent"></div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  BIOMETRIC SIGNAL ANALYSIS: {selectedVisitor.name.toUpperCase()} ({selectedVisitor.bandId})
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">
                  MULTIVARIATE PHYSIOLOGICAL ANALYSIS
                </span>
              </div>
            </div>

            {/* Vital parameters cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-3 bg-slate-950 border border-slate-900 rounded flex justify-between items-center font-mono">
                <div>
                  <span className="text-[8px] text-slate-500 block uppercase">HEART RATE</span>
                  <span className={`text-xl font-bold block mt-1 ${
                    selectedVisitor.heartRate > 120 || selectedVisitor.heartRate < 50 ? 'text-eoc-red glow-text-red animate-pulse' : 'text-slate-200'
                  }`}>
                    {selectedVisitor.heartRate} <span className="text-xs font-normal text-slate-500">BPM</span>
                  </span>
                </div>
                <Heart className="w-8 h-8 text-slate-800" />
              </div>

              <div className="p-3 bg-slate-950 border border-slate-900 rounded flex justify-between items-center font-mono">
                <div>
                  <span className="text-[8px] text-slate-500 block uppercase">BLOOD OXYGENATION</span>
                  <span className={`text-xl font-bold block mt-1 ${
                    selectedVisitor.spo2 < 93 ? 'text-eoc-red' : 'text-slate-200'
                  }`}>
                    {selectedVisitor.spo2} <span className="text-xs font-normal text-slate-500">% SpO2</span>
                  </span>
                </div>
                <Activity className="w-8 h-8 text-slate-800" />
              </div>

              <div className="p-3 bg-slate-950 border border-slate-900 rounded flex justify-between items-center font-mono">
                <div>
                  <span className="text-[8px] text-slate-500 block uppercase">SKIN TEMP</span>
                  <span className="text-xl font-bold text-slate-200 block mt-1">
                    {selectedVisitor.bodyTemp} <span className="text-xs font-normal text-slate-500">°C</span>
                  </span>
                </div>
                <Thermometer className="w-8 h-8 text-slate-800" />
              </div>
            </div>

            {/* Biometric Heart Rate Trend Plot */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-wider">
                12-HOUR HEART RATE TREND (SIMULATED DATA PLOT)
              </span>
              <div className="h-44 w-full bg-slate-950 border border-slate-900 rounded p-4 overflow-hidden relative flex flex-col justify-between font-mono">
                {/* Horizontal grid lines */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex flex-col justify-between py-6">
                  <div className="h-[1px] bg-white"></div>
                  <div className="h-[1px] bg-white"></div>
                  <div className="h-[1px] bg-white"></div>
                  <div className="h-[1px] bg-white"></div>
                </div>

                {/* Plot chart */}
                <div className="flex-1 w-full relative">
                  <svg className="w-full h-full text-eoc-blue" viewBox="0 0 100 40" preserveAspectRatio="none">
                    {/* Glowing graph line */}
                    <path
                      d="M0,25 L15,22 L30,28 L45,15 L60,18 L75,26 L90,12 L100,20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="glow-text-blue"
                    />
                    <path
                      d="M0,25 L15,22 L30,28 L45,15 L60,18 L75,26 L90,12 L100,20 L100,40 L0,40 Z"
                      fill="url(#grad)"
                      opacity="0.05"
                    />
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="currentColor" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="flex justify-between items-center text-[8px] text-slate-600 mt-2 border-t border-slate-900/60 pt-2">
                  <span>06:00 AM</span>
                  <span>09:00 AM</span>
                  <span>12:00 PM</span>
                  <span>03:00 PM</span>
                  <span>06:00 PM</span>
                </div>
              </div>
            </div>

            {/* Health warnings alerts details */}
            {selectedVisitor.status === 'Critical' && (
              <div className="mt-5 p-3 bg-red-950/20 border border-eoc-red/35 rounded-lg flex items-start space-x-3.5 font-mono text-xs text-eoc-red animate-pulse">
                <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold uppercase tracking-wider block">PHYSIOLOGICAL THRESHOLD EXCEEDED</span>
                  <p className="text-[10px] text-slate-300 mt-1 leading-relaxed">
                    Vital check required. Heart rate is outside safe operating parameters. Coordinates: ({selectedVisitor.x}%, {selectedVisitor.y}%). Ensure radio contact remains active.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
