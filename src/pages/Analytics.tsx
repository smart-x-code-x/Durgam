import { TrendingUp, Radio, Battery } from 'lucide-react';

export const Analytics: React.FC = () => {
  // Mock data for graphs (EOC visual style using CSS bars)
  const signalHotspots = [
    { name: 'Valley Base Sector', lossPct: 15, color: 'bg-eoc-green' },
    { name: 'Pine Forest Sector A', lossPct: 22, color: 'bg-eoc-green' },
    { name: 'River Crossing Delta', lossPct: 48, color: 'bg-eoc-yellow' },
    { name: 'North Cliff Sector B', lossPct: 76, color: 'bg-eoc-red shadow-[0_0_8px_rgba(255,51,102,0.5)]' },
    { name: 'Deep Gorge Sector C', lossPct: 88, color: 'bg-eoc-red shadow-[0_0_8px_rgba(255,51,102,0.6)]' }
  ];

  const peakHours = [
    { hour: '08:00', visitors: 65 },
    { hour: '10:00', visitors: 94 },
    { hour: '12:00', visitors: 120 },
    { hour: '14:00', visitors: 110 },
    { hour: '16:00', visitors: 85 },
    { hour: '18:00', visitors: 40 }
  ];

  return (
    <div className="space-y-6">
      {/* Overview Analytics row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-xs">
        
        {/* Signal coverage Degradation chart */}
        <div className="glass-panel border-white/10 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
            <div className="flex items-center space-x-2">
              <Radio className="w-4 h-4 text-eoc-blue animate-pulse" />
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                RF SIGNAL LOSS DEGRADATION HOTSPOTS
              </h3>
            </div>
            <span className="text-[9px] text-slate-500 font-mono">dBm DECAY RATIO</span>
          </div>

          <div className="space-y-4 pt-2">
            {signalHotspots.map((spot, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-300 font-semibold">{spot.name}</span>
                  <span className="text-slate-500 font-semibold">{spot.lossPct}% packet drop</span>
                </div>
                {/* Custom Glass Bar */}
                <div className="h-2 w-full bg-slate-950/80 border border-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${spot.color}`} 
                    style={{ width: `${spot.lossPct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Visitor counts */}
        <div className="glass-panel border-white/10 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-eoc-green" />
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                DIURNAL PEAK VISITOR DENSITIES
              </h3>
            </div>
            <span className="text-[9px] text-slate-500 font-mono">HEADCOUNT METRIC</span>
          </div>

          {/* Vertical Bar Graph */}
          <div className="h-48 w-full flex items-end justify-between px-4 pt-6 pb-2 bg-slate-950 border border-slate-900 rounded-lg">
            {peakHours.map((data, idx) => {
              // Scale height based on max 120 visitors
              const heightPct = (data.visitors / 120) * 100;
              return (
                <div key={idx} className="flex flex-col items-center space-y-2 flex-1 group">
                  {/* Tooltip value */}
                  <span className="text-[8px] text-eoc-blue opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {data.visitors}
                  </span>
                  
                  {/* Vertical bar */}
                  <div className="w-6 bg-slate-950/80 border border-slate-900 rounded-t relative overflow-hidden flex items-end h-32">
                    <div 
                      className="w-full bg-gradient-to-t from-eoc-blue/30 to-eoc-blue shadow-[0_0_8px_rgba(0,229,255,0.2)] rounded-t transition-all duration-1000"
                      style={{ height: `${heightPct}%` }}
                    ></div>
                  </div>

                  <span className="text-[8px] text-slate-650">{data.hour}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Battery depletion analytics */}
      <div className="glass-panel border-white/10 rounded-xl p-5 font-mono text-xs">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
          <div className="flex items-center space-x-2">
            <Battery className="w-4 h-4 text-eoc-yellow" />
            <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              HARDWARE BATTERY DEPRACATION VELOCITIES
            </h3>
          </div>
          <span className="text-[9px] text-slate-500">HOURS OF CONTINUOUS COMMS</span>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-900 rounded-lg text-slate-500 text-[10px] leading-relaxed">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-slate-200 font-bold block text-sm mb-1">AVERAGE BATTERY DISCHARGE PROFILE: 28.5 Hours</span>
              <span>Continuous LoRa beacon intervals configured at 30 seconds. Biometric sensors skin humidity + heart rate active continuously. Power saving protocols active when stationary.</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded text-[8px] text-center font-bold uppercase tracking-wider space-y-1">
              <span className="text-eoc-green block">OPTIMAL POWER EFFICIENCY</span>
              <span className="text-[7px] text-slate-600">BEACON DUTY CYCLE CONFIGURED AT 2.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
