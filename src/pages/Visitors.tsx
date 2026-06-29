import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  Search, 
  Watch, 
  Compass, 
  Heart, 
  Battery, 
  Signal, 
  Phone,
  AlertTriangle
} from 'lucide-react';

export const Visitors: React.FC = () => {
  const { visitors, triggerSOS } = useCommandCenter();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedVisitorId, setSelectedVisitorId] = useState<string>('v1');

  // Filtering
  const filteredVisitors = visitors.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.bandId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.zone.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'All') return matchesSearch;
    return matchesSearch && v.status === statusFilter;
  });

  const selectedVisitor = visitors.find(v => v.id === selectedVisitorId) || visitors[0];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Critical':
        return 'bg-eoc-red/10 border-eoc-red/35 text-eoc-red glow-text-red';
      case 'Warning':
        return 'bg-eoc-yellow/10 border-eoc-yellow/30 text-eoc-yellow glow-text-yellow';
      case 'Offline':
        return 'bg-slate-950 border-slate-800 text-slate-500';
      default:
        return 'bg-eoc-green/10 border-eoc-green/20 text-eoc-green glow-text-green';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="glass-panel border-white/5 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4.5 w-4.5 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="SEARCH BY VISITOR NAME, BAND ID, OR ACTIVE TRAIL..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono transition-all uppercase tracking-wider"
          />
        </div>

        <div className="flex space-x-2 w-full md:w-auto">
          {['All', 'Normal', 'Warning', 'Critical', 'Offline'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex-1 md:flex-none py-1.5 px-3 rounded text-[10px] font-mono tracking-wider border cursor-pointer transition-all ${
                statusFilter === status
                  ? 'bg-eoc-blue/10 border-eoc-blue/35 text-eoc-blue font-bold shadow-[0_0_10px_rgba(0,229,255,0.05)]'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {status.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Content Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Visitors Table Grid */}
        <div className="lg:col-span-8 glass-panel border-white/10 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                MONITORED VISITOR TELEMETRY ({filteredVisitors.length})
              </h3>
              <span className="text-[9px] text-slate-500 font-mono">
                TELEMETRY FEED
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-900 text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                    <th className="py-2.5 px-3">Visitor Info</th>
                    <th className="py-2.5 px-3">Telemetry ID</th>
                    <th className="py-2.5 px-3">Heart Rate</th>
                    <th className="py-2.5 px-3">Temp</th>
                    <th className="py-2.5 px-3">Battery</th>
                    <th className="py-2.5 px-3">RF Sig</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-950 text-xs font-mono">
                  {filteredVisitors.map(v => (
                    <tr 
                      key={v.id} 
                      onClick={() => setSelectedVisitorId(v.id)}
                      className={`hover:bg-slate-950/40 cursor-pointer border-l-2 transition-all ${
                        selectedVisitorId === v.id 
                          ? 'bg-slate-950/60 border-l-eoc-blue' 
                          : 'border-l-transparent'
                      }`}
                    >
                      {/* Name & Trail */}
                      <td className="py-3 px-3">
                        <span className="text-slate-200 font-semibold block">{v.name}</span>
                        <span className="text-[9px] text-slate-500 block truncate max-w-[150px]">{v.zone}</span>
                      </td>
                      {/* Band ID */}
                      <td className="py-3 px-3 text-slate-400 font-semibold">{v.bandId}</td>
                      {/* Vitals HR */}
                      <td className="py-3 px-3">
                        {v.status === 'Offline' ? (
                          <span className="text-slate-600">-- BPM</span>
                        ) : (
                          <span className={`font-semibold flex items-center ${
                            v.heartRate > 120 || v.heartRate < 50 ? 'text-eoc-red glow-text-red' : 'text-slate-200'
                          }`}>
                            <Heart className="w-3.5 h-3.5 mr-1 text-slate-600 inline" />
                            {v.heartRate}
                          </span>
                        )}
                      </td>
                      {/* Vitals Body Temp */}
                      <td className="py-3 px-3 text-slate-300">
                        {v.status === 'Offline' ? '--' : `${v.bodyTemp}°C`}
                      </td>
                      {/* Battery */}
                      <td className="py-3 px-3">
                        {v.status === 'Offline' ? (
                          <span className="text-slate-600">--</span>
                        ) : (
                          <span className={`font-semibold flex items-center ${
                            v.battery < 15 ? 'text-eoc-red glow-text-red animate-pulse' : 'text-slate-300'
                          }`}>
                            <Battery className="w-3.5 h-3.5 mr-1 text-slate-600 inline" />
                            {v.battery}%
                          </span>
                        )}
                      </td>
                      {/* Signal */}
                      <td className="py-3 px-3">
                        <span className={`font-semibold flex items-center ${
                          v.signal < -90 ? 'text-eoc-yellow' : 'text-slate-400'
                        }`}>
                          <Signal className="w-3.5 h-3.5 mr-1 text-slate-600 inline" />
                          {v.signal} dBm
                        </span>
                      </td>
                      {/* Status */}
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getStatusBadge(v.status)}`}>
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredVisitors.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-slate-600 text-[10px]">
                        NO MATCHING RECORDED VISITOR STATIONS FOUND
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Visitor Detail Side Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel border-white/10 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-eoc-blue/50 to-transparent"></div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  OPERATIONAL COMMAND PROFILE
                </h3>
                <span className="text-[9px] text-slate-500 font-mono">
                  VISITOR DETAILED DOSSIER
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase tracking-widest ${getStatusBadge(selectedVisitor.status)}`}>
                {selectedVisitor.status}
              </span>
            </div>

            {/* Avatar Profile */}
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-tr ${selectedVisitor.photoColor} p-0.5 flex items-center justify-center shadow-lg relative shrink-0`}>
                {/* Photo Placeholder EOC Avatar */}
                <div className="w-full h-full rounded-[10px] bg-slate-950 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold font-mono text-white tracking-widest">
                    {selectedVisitor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                  <span className="text-[7px] text-slate-600 font-mono font-bold mt-0.5">AV-TACTICAL</span>
                </div>
                {/* Green/Red glow dot */}
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-slate-950 ${
                  selectedVisitor.status === 'Critical' 
                    ? 'bg-eoc-red animate-ping' 
                    : selectedVisitor.status === 'Warning' 
                      ? 'bg-eoc-yellow animate-ping' 
                      : selectedVisitor.status === 'Offline' 
                        ? 'bg-slate-600' 
                        : 'bg-eoc-green animate-ping'
                }`}></div>
              </div>

              <div>
                <span className="text-sm font-mono font-bold text-white tracking-wider block">
                  {selectedVisitor.name}
                </span>
                <span className="text-[9px] font-mono text-slate-500 block uppercase">
                  BAND REF: <b className="text-slate-300 font-bold">{selectedVisitor.bandId}</b>
                </span>
                <span className="text-[8px] font-mono text-slate-500 block mt-1">
                  LAST SYNC: {selectedVisitor.lastSync}
                </span>
              </div>
            </div>

            {/* Core telemetry details */}
            <div className="space-y-3.5 mb-6">
              {/* Active Zone */}
              <div className="p-2.5 bg-slate-950/60 border border-slate-900 rounded font-mono">
                <span className="text-[8px] text-slate-500 block uppercase">Active Zone Sector</span>
                <span className="text-xs text-slate-200 font-semibold flex items-center mt-0.5">
                  <Compass className="w-3.5 h-3.5 mr-1.5 text-eoc-blue shrink-0" />
                  {selectedVisitor.zone}
                </span>
              </div>

              {/* Group info / details */}
              <div className="p-2.5 bg-slate-950/60 border border-slate-900 rounded font-mono">
                <span className="text-[8px] text-slate-500 block uppercase">Assignment Details</span>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  {selectedVisitor.details}
                </p>
              </div>

              {/* Emergency Contact */}
              <div className="p-2.5 bg-slate-950/60 border border-slate-900 rounded font-mono">
                <span className="text-[8px] text-slate-500 block uppercase">Emergency Access Contact</span>
                <span className="text-[10px] text-slate-300 font-semibold flex items-center mt-1">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-slate-500 shrink-0" />
                  {selectedVisitor.emergencyContact}
                </span>
              </div>
            </div>

            {/* Quick Action controls */}
            <div className="space-y-2.5 border-t border-slate-900 pt-4">
              {selectedVisitor.status !== 'Offline' ? (
                <>
                  <button
                    onClick={() => triggerSOS(selectedVisitor.id)}
                    className="w-full py-2 bg-red-950/30 hover:bg-eoc-red hover:text-white border border-eoc-red/45 hover:border-transparent text-[10px] font-mono font-bold tracking-widest text-eoc-red uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-[0_0_15px_rgba(255,51,102,0.02)]"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>MANUALLY TRIGGER SOS</span>
                  </button>

                  <button
                    onClick={() => alert(`Ping dispatched to band ${selectedVisitor.bandId}`)}
                    className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[10px] font-mono tracking-widest text-slate-300 uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <Watch className="w-3.5 h-3.5 text-eoc-blue" />
                    <span>PING BAND Telemetry</span>
                  </button>
                </>
              ) : (
                <div className="bg-slate-950 border border-slate-900 text-slate-600 rounded-lg p-3 text-[10px] font-mono text-center uppercase tracking-widest select-none">
                  RADIO COMMS FAILURE: PINGS DISABLED
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
