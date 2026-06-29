import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  Watch, 
  Battery, 
  Signal, 
  Search, 
  Cpu, 
  Database,
  Radio,
  User,
  Clock,
  ArrowUpCircle
} from 'lucide-react';

export const Bands: React.FC = () => {
  const { visitors } = useCommandCenter();
  const [searchTerm, setSearchTerm] = useState('');
  const [batteryFilter, setBatteryFilter] = useState('All');
  const [isUpdatingFirmware, setIsUpdatingFirmware] = useState(false);

  // Derive Bands fleet from the 12 visitors/bands mock data
  const bandsList = visitors.map((v, index) => {
    // Generate some static properties for the bands
    const firmware = index % 3 === 0 ? 'v2.4.8-LORA' : index % 3 === 1 ? 'v2.4.12-LORA' : 'v2.4.15-LORA';
    
    return {
      bandId: v.bandId,
      firmwareVersion: firmware,
      batteryLevel: v.battery,
      signalStrength: v.signal,
      assignedVisitor: v.name,
      currentStatus: v.status,
      lastSyncTime: v.lastSync,
      visitorId: v.id
    };
  });

  const filteredBands = bandsList.filter(b => {
    const matchesSearch = b.bandId.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.assignedVisitor.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (batteryFilter === 'All') return matchesSearch;
    if (batteryFilter === 'Low') return matchesSearch && b.batteryLevel <= 15 && b.currentStatus !== 'Offline';
    if (batteryFilter === 'Offline') return matchesSearch && b.currentStatus === 'Offline';
    return matchesSearch;
  });

  const getStatusTextClasses = (status: string) => {
    switch (status) {
      case 'Critical': return 'text-eoc-red glow-text-red font-bold';
      case 'Warning': return 'text-eoc-yellow glow-text-yellow font-bold';
      case 'Offline': return 'text-slate-600';
      default: return 'text-eoc-green glow-text-green';
    }
  };

  const getBatteryIcon = (lvl: number) => {
    if (lvl > 75) return 'text-eoc-green';
    if (lvl > 20) return 'text-slate-400';
    return 'text-eoc-red animate-pulse';
  };

  const handleOTAUpdate = () => {
    setIsUpdatingFirmware(true);
    setTimeout(() => {
      setIsUpdatingFirmware(false);
      alert('BULK OTA FIRMWARE BROADCAST COMPLETED: ALL DEVICES SYNCING');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Fleet Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-blue/10 border border-eoc-blue/20 flex items-center justify-center">
            <Watch className="w-6 h-6 text-eoc-blue" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">TOTAL FLEET SIZE</span>
            <span className="text-lg font-mono font-bold text-white block">{bandsList.length} Active Bands</span>
          </div>
        </div>

        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-green/10 border border-eoc-green/20 flex items-center justify-center">
            <Radio className="w-6 h-6 text-eoc-green" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">GRID PROTOCOL</span>
            <span className="text-lg font-mono font-bold text-white block">LoRaWAN SF9 868MHz</span>
          </div>
        </div>

        <div className="glass-panel border-white/5 rounded-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-eoc-red/10 border border-eoc-red/20 flex items-center justify-center">
            <Battery className="w-6 h-6 text-eoc-red animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-mono text-slate-500 block uppercase">CRITICAL POWER LEVEL</span>
            <span className="text-lg font-mono font-bold text-white block">
              {bandsList.filter(b => b.batteryLevel <= 15 && b.currentStatus !== 'Offline').length} Devices Low
            </span>
          </div>
        </div>
      </div>

      {/* Fleet Controls */}
      <div className="glass-panel border-white/5 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4.5 w-4.5 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="SEARCH REGISTRY BY DEVICE ID OR ASSIGNED VISITOR..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono transition-all uppercase tracking-wider"
          />
        </div>

        <div className="flex space-x-3 w-full md:w-auto">
          {/* Quick Filters */}
          <div className="flex bg-slate-950 rounded-lg border border-slate-850 p-0.5">
            {['All', 'Low', 'Offline'].map(f => (
              <button
                key={f}
                onClick={() => setBatteryFilter(f)}
                className={`py-1 px-3.5 rounded text-[9px] font-mono tracking-wider cursor-pointer transition-all ${
                  batteryFilter === f
                    ? 'bg-slate-900 border border-slate-800 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Bulk OTA Broadcast */}
          <button
            onClick={handleOTAUpdate}
            disabled={isUpdatingFirmware}
            className="px-4 py-2 bg-eoc-blue/15 hover:bg-eoc-blue hover:text-slate-950 border border-eoc-blue/35 hover:border-transparent text-[9px] font-mono font-bold tracking-widest text-eoc-blue uppercase rounded-lg transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <ArrowUpCircle className={`w-3.5 h-3.5 ${isUpdatingFirmware ? 'animate-spin' : ''}`} />
            <span>{isUpdatingFirmware ? 'BROADCASTING OTA...' : 'BULK OTA BROADCAST'}</span>
          </button>
        </div>
      </div>

      {/* Registry Table */}
      <div className="glass-panel border-white/10 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
            PHYSICAL HARDWARE FLEET REGISTRY ({filteredBands.length})
          </h3>
          <Database className="w-4 h-4 text-slate-500" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900 text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                <th className="py-2.5 px-3">Band Telemetry ID</th>
                <th className="py-2.5 px-3">Firmware Build</th>
                <th className="py-2.5 px-3">Assigned visitor</th>
                <th className="py-2.5 px-3 text-center">Battery Level</th>
                <th className="py-2.5 px-3">Signal Strength</th>
                <th className="py-2.5 px-3">Last Sync telemetry</th>
                <th className="py-2.5 px-3">Hardware status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-950 text-xs font-mono">
              {filteredBands.map(b => (
                <tr key={b.bandId} className="hover:bg-slate-950/40 border-l-2 border-l-transparent hover:border-l-eoc-blue/50 transition-all">
                  
                  {/* Band ID */}
                  <td className="py-3.5 px-3 font-semibold text-slate-200 flex items-center space-x-2">
                    <Watch className="w-4 h-4 text-slate-650" />
                    <span>{b.bandId}</span>
                  </td>

                  {/* Firmware */}
                  <td className="py-3.5 px-3 text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Cpu className="w-3.5 h-3.5 text-slate-600" />
                      <span>{b.firmwareVersion}</span>
                    </span>
                  </td>

                  {/* Assigned Visitor */}
                  <td className="py-3.5 px-3">
                    <span className="font-semibold text-slate-300 flex items-center space-x-1.5">
                      <User className="w-3.5 h-3.5 text-slate-600" />
                      <span>{b.assignedVisitor}</span>
                    </span>
                  </td>

                  {/* Battery */}
                  <td className="py-3.5 px-3 text-center">
                    {b.currentStatus === 'Offline' ? (
                      <span className="text-slate-650">--</span>
                    ) : (
                      <span className={`font-semibold inline-flex items-center ${getBatteryIcon(b.batteryLevel)}`}>
                        <Battery className="w-3.5 h-3.5 mr-1" />
                        {b.batteryLevel}%
                      </span>
                    )}
                  </td>

                  {/* Signal Strength */}
                  <td className="py-3.5 px-3">
                    <span className="flex items-center space-x-1 text-slate-400">
                      <Signal className="w-3.5 h-3.5 text-slate-600" />
                      <span>{b.signalStrength} dBm</span>
                    </span>
                  </td>

                  {/* Last Sync */}
                  <td className="py-3.5 px-3 text-slate-500">
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-600" />
                      <span>{b.lastSyncTime}</span>
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3">
                    <span className={`uppercase tracking-widest text-[9px] font-bold ${getStatusTextClasses(b.currentStatus)}`}>
                      {b.currentStatus}
                    </span>
                  </td>

                </tr>
              ))}
              {filteredBands.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-600 text-[10px]">
                    NO Durgam WEARABLE BANDS MATCHING FILTER FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
