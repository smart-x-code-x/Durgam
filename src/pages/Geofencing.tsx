import React from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { ShieldAlert, Plus, MapPin } from 'lucide-react';

export const Geofencing: React.FC = () => {
  const { incidents } = useCommandCenter();

  // Active geofence list
  const fences = [
    { id: 'F-01', name: 'Safe Trail Perimeter A', type: 'Inclusion (Safe)', radius: '1500m', activeVisitors: 6, status: 'Active' },
    { id: 'F-02', name: 'Safe Ridge Corridor B', type: 'Inclusion (Safe)', radius: '800m', activeVisitors: 2, status: 'Active' },
    { id: 'F-03', name: 'Deep Gorge Exclusion Zone C', type: 'Exclusion (Forbidden)', radius: '500m', activeVisitors: 1, status: 'Breached' },
    { id: 'F-04', name: 'North Cliff Exclusion Zone B', type: 'Exclusion (Forbidden)', radius: '300m', activeVisitors: 1, status: 'Breached' },
    { id: 'F-05', name: 'River Crossing Delta Zone', type: 'Inclusion (Safe)', radius: '400m', activeVisitors: 2, status: 'Active' }
  ];

  // Filter geofence violations
  const violations = incidents.filter(inc => inc.type === 'Geofence Violation');

  const getFenceStatusBadge = (status: string) => {
    if (status === 'Breached') return 'bg-eoc-red/10 border-eoc-red/35 text-eoc-red glow-text-red';
    return 'bg-eoc-green/10 border-eoc-green/20 text-eoc-green glow-text-green';
  };

  return (
    <div className="space-y-6">
      {/* Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Geofence Zones Config */}
        <div className="lg:col-span-8 glass-panel border-white/10 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
            <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              ACTIVE GEOFENCE ZONES ({fences.length})
            </h3>
            <button
              onClick={() => alert('New geofence tool initialized: Draw on map')}
              className="py-1 px-2.5 bg-eoc-blue/15 hover:bg-eoc-blue hover:text-slate-950 border border-eoc-blue/35 hover:border-transparent text-[9px] font-mono font-bold tracking-widest text-eoc-blue uppercase rounded transition-all cursor-pointer flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>DEFINE NEW GEOFENCE</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-xs">
              <thead>
                <tr className="border-b border-slate-900 text-[9px] text-slate-500 uppercase tracking-widest">
                  <th className="py-2.5 px-3">Fence ID</th>
                  <th className="py-2.5 px-3">Zone Sector Name</th>
                  <th className="py-2.5 px-3">Fence Type</th>
                  <th className="py-2.5 px-3">Radius</th>
                  <th className="py-2.5 px-3 text-center">Active Bands</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-950">
                {fences.map(f => (
                  <tr key={f.id} className="hover:bg-slate-950/40 border-l border-l-transparent hover:border-l-eoc-blue/50 transition-all">
                    <td className="py-3.5 px-3 font-semibold text-slate-400">{f.id}</td>
                    <td className="py-3.5 px-3 font-semibold text-slate-200">{f.name}</td>
                    <td className="py-3.5 px-3 text-slate-400">
                      <span className={f.type.includes('Exclusion') ? 'text-eoc-red' : 'text-eoc-blue'}>
                        {f.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">{f.radius}</td>
                    <td className="py-3.5 px-3 text-center text-slate-300 font-semibold">{f.activeVisitors}</td>
                    <td className="py-3.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getFenceStatusBadge(f.status)}`}>
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Geofence Breaches Alerts */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  ZONE VIOLATION WARNINGS
                </h3>
                <ShieldAlert className="w-4 h-4 text-eoc-red" />
              </div>

              <div className="space-y-3">
                {violations.map(violation => (
                  <div key={violation.id} className="p-3 bg-red-950/15 border border-eoc-red/25 rounded font-mono text-xs text-eoc-red">
                    <div className="flex justify-between mb-1.5 font-bold">
                      <span>{violation.visitorName} ({violation.bandId})</span>
                      <span className="text-[9px] text-slate-500">{violation.time}</span>
                    </div>
                    <p className="text-[10px] text-slate-300 leading-normal mb-2">
                      Target entered Restricted Zone sector. Immediate ranger checkpoint check dispatch recommended.
                    </p>
                    <div className="flex items-center space-x-1.5 text-[8px] text-slate-500 bg-slate-950 p-1.5 rounded border border-slate-900">
                      <MapPin className="w-3 h-3 text-eoc-red shrink-0" />
                      <span>VIOLATION ACTIVE IN SECTOR C</span>
                    </div>
                  </div>
                ))}

                {violations.length === 0 && (
                  <div className="text-center py-8 text-slate-550 font-mono text-[9px] uppercase tracking-widest">
                    NO ACTIVE GEOFENCE BREACHES REPORTED
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
