import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  ShieldAlert, 
  Send,
  Loader,
  LifeBuoy
} from 'lucide-react';

export const EmergencyCenter: React.FC = () => {
  const { incidents, dispatchTeam, resolveIncident } = useCommandCenter();
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);

  // Active (non-resolved) incidents sorted by priority
  // Priority order: Critical > High > Medium > Low
  const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  const activeIncidents = incidents
    .filter(inc => inc.status !== 'Resolved')
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  const selectedIncident = incidents.find(inc => inc.id === (selectedIncidentId || (activeIncidents[0]?.id)));

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-eoc-red/20 border-eoc-red/45 text-eoc-red glow-text-red';
      case 'High': return 'bg-orange-500/20 border-orange-500/35 text-orange-500';
      case 'Medium': return 'bg-eoc-yellow/20 border-eoc-yellow/35 text-eoc-yellow';
      default: return 'bg-eoc-blue/20 border-eoc-blue/35 text-eoc-blue';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Unassigned': return 'bg-red-500/10 border-red-500/20 text-eoc-red animate-pulse';
      case 'Dispatched': return 'bg-eoc-blue/10 border-eoc-blue/20 text-eoc-blue';
      case 'On-Scene': return 'bg-eoc-green/10 border-eoc-green/20 text-eoc-green';
      default: return 'bg-slate-900 border-slate-800 text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header banner */}
      <div className="glass-panel border-white/5 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-eoc-red shadow-[0_0_10px_rgba(255,51,102,0.8)]"></div>
        <div>
          <h2 className="text-sm font-mono font-bold tracking-[0.25em] text-white uppercase block">
            EOC EMERGENCY DISPATCH ROOM
          </h2>
          <span className="text-[9px] text-slate-500 font-mono tracking-wider block uppercase">
            LIVE SEARCH-AND-RESCUE DIRECTIVES
          </span>
        </div>

        <div className="flex space-x-3.5 bg-red-950/25 border border-eoc-red/20 py-1.5 px-4 rounded font-mono text-[10px] text-eoc-red animate-pulse">
          <span className="w-2 h-2 rounded-full bg-eoc-red shrink-0 self-center"></span>
          <span>{activeIncidents.length} ACTIVE UNRESOLVED INCIDENTS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Incident Queue */}
        <div className="lg:col-span-7 glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                ACTIVE INCIDENT QUEUE
              </h3>
              <ShieldAlert className="w-4 h-4 text-eoc-red animate-pulse" />
            </div>

            <div className="space-y-3.5">
              {activeIncidents.map(inc => (
                <div 
                  key={inc.id}
                  onClick={() => setSelectedIncidentId(inc.id)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col sm:flex-row justify-between sm:items-center gap-3 ${
                    (selectedIncidentId || activeIncidents[0]?.id) === inc.id
                      ? 'bg-slate-950/60 border-eoc-blue/30 shadow-[0_0_15px_rgba(0,229,255,0.05)]'
                      : 'bg-slate-950/20 border-slate-900 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                      inc.priority === 'Critical' ? 'bg-red-950/20 border-eoc-red/40 text-eoc-red animate-pulse' : 'bg-slate-900 border-slate-850 text-slate-500'
                    }`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-200">{inc.visitorName}</span>
                        <span className="text-[9px] text-slate-500 font-mono">({inc.bandId})</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{inc.type}</span>
                      <span className="text-[8px] text-slate-600 font-mono block mt-0.5">TRIGGERED AT {inc.time}</span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2 shrink-0">
                    <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getPriorityBadge(inc.priority)}`}>
                      {inc.priority} PRIORITY
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getStatusBadge(inc.status)}`}>
                      {inc.status}
                    </span>
                  </div>
                </div>
              ))}

              {activeIncidents.length === 0 && (
                <div className="text-center py-12 bg-slate-950/40 border border-slate-900 rounded-lg">
                  <CheckCircle className="w-10 h-10 text-eoc-green mx-auto mb-3.5 animate-pulse-slow" />
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                    ALL SECTORS SECURE: NO ACTIVE INCIDENTS
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dispatch Console Card */}
        <div className="lg:col-span-5">
          {selectedIncident ? (
            <div className="glass-panel border-white/10 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
              {/* Glowing header bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-eoc-red/60 to-transparent"></div>

              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                      TACTICAL DISPATCH CONSOLE
                    </h3>
                    <span className="text-[9px] text-slate-500 font-mono">
                      ACTIVE INCIDENT COORDINATION
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getPriorityBadge(selectedIncident.priority)}`}>
                    {selectedIncident.priority}
                  </span>
                </div>

                {/* Details HUD */}
                <div className="space-y-4 font-mono">
                  {/* Visitor details */}
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded">
                    <span className="text-[8px] text-slate-500 block uppercase">TARGET TELEMETRY</span>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs font-semibold text-slate-200">{selectedIncident.visitorName}</span>
                      <span className="text-[10px] text-slate-400 font-semibold">{selectedIncident.bandId}</span>
                    </div>
                  </div>

                  {/* Description logs */}
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded">
                    <span className="text-[8px] text-slate-500 block uppercase">INCIDENT DETAILS</span>
                    <p className="text-[10px] text-slate-300 mt-1.5 leading-relaxed">
                      {selectedIncident.details}
                    </p>
                  </div>

                  {/* Operational parameters */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-3 bg-slate-950 border border-slate-900 rounded">
                      <span className="text-[8px] text-slate-500 block uppercase">DISPATCH STATUS</span>
                      <span className="text-[10px] text-slate-200 font-semibold block mt-1.5 uppercase">
                        {selectedIncident.status}
                      </span>
                    </div>
                    <div className="p-3 bg-slate-950 border border-slate-900 rounded">
                      <span className="text-[8px] text-slate-500 block uppercase">ESTIMATED ETA</span>
                      <span className="text-[10px] text-slate-200 font-semibold block mt-1.5 flex items-center">
                        <Clock className="w-3.5 h-3.5 text-slate-550 mr-1 shrink-0" />
                        {selectedIncident.eta}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Command Action Buttons */}
              <div className="mt-8 pt-4 border-t border-slate-900 space-y-3.5">
                {selectedIncident.status === 'Unassigned' && (
                  <button
                    onClick={() => dispatchTeam(selectedIncident.id)}
                    className="w-full py-2.5 bg-eoc-blue/20 hover:bg-eoc-blue hover:text-slate-950 border border-eoc-blue/45 hover:border-transparent text-[10px] font-mono font-bold tracking-widest text-eoc-blue uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>DISPATCH RESPONSE UNIT</span>
                  </button>
                )}

                {selectedIncident.status === 'Dispatched' && (
                  <button
                    onClick={() => dispatchTeam(selectedIncident.id)}
                    className="w-full py-2.5 bg-eoc-yellow/20 hover:bg-eoc-yellow hover:text-slate-950 border border-eoc-yellow/45 hover:border-transparent text-[10px] font-mono font-bold tracking-widest text-eoc-yellow uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>MARK RESPONDERS ON-SCENE</span>
                  </button>
                )}

                {(selectedIncident.status === 'Dispatched' || selectedIncident.status === 'On-Scene') && (
                  <div className="bg-slate-950 border border-slate-900 p-2.5 rounded text-[9px] font-mono text-center uppercase tracking-widest text-slate-500 mb-2">
                    Comms links active: Monitoring field audio
                  </div>
                )}

                <button
                  onClick={() => resolveIncident(selectedIncident.id)}
                  className="w-full py-2.5 bg-emerald-950/40 hover:bg-eoc-green hover:text-slate-950 border border-emerald-500/35 hover:border-transparent text-[10px] font-mono font-bold tracking-widest text-eoc-green uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>RESOLVE & CLOSE INCIDENT LOG</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel border-white/10 rounded-xl p-5 h-full flex flex-col justify-center items-center text-center text-slate-650 min-h-[300px]">
              <LifeBuoy className="w-12 h-12 mb-4 animate-spin-slow" />
              <span className="text-[10px] font-mono uppercase tracking-widest">
                SELECT AN ACTIVE ALARM IN QUEUE TO ACCESS DISPATCH
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
