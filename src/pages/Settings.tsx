import React from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { Sliders, Heart, Radio } from 'lucide-react';

export const Settings: React.FC = () => {
  const { thresholds, setThresholds } = useCommandCenter();

  const handleThresholdChange = (key: keyof typeof thresholds, value: number) => {
    setThresholds(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Vital limits config */}
        <div className="lg:col-span-8 glass-panel border-white/10 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-eoc-blue" />
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                BIOMETRIC CRITICAL ALARMS THRESHOLDS
              </h3>
            </div>
            <Heart className="w-4 h-4 text-eoc-red animate-pulse" />
          </div>

          <div className="space-y-6 font-mono text-xs pt-2">
            
            {/* Heart Rate High Threshold */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3.5">
              <div>
                <span className="text-[10px] text-slate-350 font-bold block uppercase">Maximum Heart Rate Alert</span>
                <span className="text-[8px] text-slate-550">CRITICAL FLAG WHEN EXCEEDED</span>
              </div>
              <div className="flex items-center space-x-3.5 col-span-2">
                <input
                  type="range"
                  min={100}
                  max={160}
                  value={thresholds.hrMax}
                  onChange={(e) => handleThresholdChange('hrMax', parseInt(e.target.value))}
                  className="flex-1 accent-eoc-blue bg-slate-950 border border-slate-900 h-1 rounded-lg"
                />
                <span className="w-16 text-right font-bold text-slate-200">{thresholds.hrMax} BPM</span>
              </div>
            </div>

            {/* Heart Rate Low Threshold */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3.5">
              <div>
                <span className="text-[10px] text-slate-350 font-bold block uppercase">Minimum Heart Rate Alert</span>
                <span className="text-[8px] text-slate-550">BRADYCARDIA RISK WARNING</span>
              </div>
              <div className="flex items-center space-x-3.5 col-span-2">
                <input
                  type="range"
                  min={40}
                  max={65}
                  value={thresholds.hrMin}
                  onChange={(e) => handleThresholdChange('hrMin', parseInt(e.target.value))}
                  className="flex-1 accent-eoc-blue bg-slate-950 border border-slate-900 h-1 rounded-lg"
                />
                <span className="w-16 text-right font-bold text-slate-200">{thresholds.hrMin} BPM</span>
              </div>
            </div>

            {/* Temperature Max Threshold */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3.5">
              <div>
                <span className="text-[10px] text-slate-350 font-bold block uppercase">Maximum Skin Temperature</span>
                <span className="text-[8px] text-slate-550">HYPERTHERMIA OR FEVER FEEDS</span>
              </div>
              <div className="flex items-center space-x-3.5 col-span-2">
                <input
                  type="range"
                  min={37.0}
                  max={39.5}
                  step={0.1}
                  value={thresholds.tempMax}
                  onChange={(e) => handleThresholdChange('tempMax', parseFloat(e.target.value))}
                  className="flex-1 accent-eoc-blue bg-slate-950 border border-slate-900 h-1 rounded-lg"
                />
                <span className="w-16 text-right font-bold text-slate-200">{thresholds.tempMax}°C</span>
              </div>
            </div>

            {/* Battery Minimum Threshold */}
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3.5">
              <div>
                <span className="text-[10px] text-slate-350 font-bold block uppercase">Low Battery Warning</span>
                <span className="text-[8px] text-slate-550">BATTERY POWER THRESHOLD WARNING</span>
              </div>
              <div className="flex items-center space-x-3.5 col-span-2">
                <input
                  type="range"
                  min={5}
                  max={30}
                  value={thresholds.batteryMin}
                  onChange={(e) => handleThresholdChange('batteryMin', parseInt(e.target.value))}
                  className="flex-1 accent-eoc-blue bg-slate-950 border border-slate-900 h-1 rounded-lg"
                />
                <span className="w-16 text-right font-bold text-slate-200">{thresholds.batteryMin}%</span>
              </div>
            </div>

          </div>
        </div>

        {/* Network & Comms config */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel border-white/10 rounded-xl p-5">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <div className="flex items-center space-x-2">
                <Radio className="w-4 h-4 text-eoc-green" />
                <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  RADIO TRANSCIEVER SETTINGS
                </h3>
              </div>
            </div>

            <div className="space-y-4 font-mono text-[10px] text-slate-400">
              <div>
                <span className="text-[8px] text-slate-600 block uppercase mb-1">RADIO POWER LEVEL</span>
                <select className="w-full bg-slate-950 border border-slate-900 rounded p-2 text-slate-300 focus:outline-none focus:border-eoc-blue">
                  <option>+14 dBm (Medium Range)</option>
                  <option>+20 dBm (Maximum Penetration)</option>
                  <option>+10 dBm (Low Energy/Short Path)</option>
                </select>
              </div>

              <div>
                <span className="text-[8px] text-slate-600 block uppercase mb-1">BEACON TRANSMISSION RATE</span>
                <select className="w-full bg-slate-950 border border-slate-900 rounded p-2 text-slate-300 focus:outline-none focus:border-eoc-blue">
                  <option>30 Seconds (Default Interval)</option>
                  <option>10 Seconds (Emergency Search Tracking)</option>
                  <option>60 Seconds (Conservation Mode)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
