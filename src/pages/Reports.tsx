import React, { useState } from 'react';
import { FileText, Download, Play, Compass, CheckSquare } from 'lucide-react';

export const Reports: React.FC = () => {
  const [drillActive, setDrillActive] = useState(false);

  const startDrill = () => {
    setDrillActive(true);
    alert('EOC ALERT: DRILL SEQUENCE INITIALIZED. SIGNAL CASCADE IN PROGRESS.');
    setTimeout(() => {
      setDrillActive(false);
      alert('DRILL COMPLETED: DIAGNOSTICS NORMAL');
    }, 3000);
  };

  const reportsList = [
    { name: 'Daily Safety Compliance Log', date: '30-Jun-2026', size: '2.4 MB', type: 'PDF' },
    { name: 'LoRa Network Coverage Integrity Survey', date: '29-Jun-2026', size: '4.8 MB', type: 'CSV' },
    { name: 'Biometric Anomalies Incident Summary', date: '28-Jun-2026', size: '1.2 MB', type: 'PDF' },
    { name: 'Geofence Breach Chronology Ledger', date: '27-Jun-2026', size: '840 KB', type: 'PDF' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Document Downloads */}
        <div className="lg:col-span-7 glass-panel border-white/10 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
            <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              EXPORTABLE SECURITY INTELLIGENCE REPORTS
            </h3>
            <FileText className="w-4 h-4 text-slate-500" />
          </div>

          <div className="space-y-3 font-mono text-xs">
            {reportsList.map((rep, idx) => (
              <div key={idx} className="p-3 bg-slate-950/60 border border-slate-900 rounded flex justify-between items-center hover:border-slate-800 transition-all">
                <div>
                  <span className="font-semibold text-slate-200 block">{rep.name}</span>
                  <span className="text-[9px] text-slate-650 block">DATE: {rep.date} • SIZE: {rep.size}</span>
                </div>
                <button
                  onClick={() => alert(`Downloading ${rep.name}...`)}
                  className="p-1.5 bg-slate-900 border border-slate-850 hover:border-eoc-blue/45 text-eoc-blue rounded transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* EOC Security Checklists & Drills */}
        <div className="lg:col-span-5 space-y-6">
          {/* Daily Checklist */}
          <div className="glass-panel border-white/10 rounded-xl p-5">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                DAILY EOC COMPLIANCE CHECKLIST
              </h3>
              <CheckSquare className="w-4 h-4 text-eoc-green" />
            </div>

            <div className="space-y-2.5 font-mono text-[10px] text-slate-350">
              <div className="flex items-center space-x-2.5">
                <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-950 text-eoc-green focus:ring-eoc-green/20" />
                <span>LoRa Core Transceiver Array online checks</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-950 text-eoc-green focus:ring-eoc-green/20" />
                <span>Physical band battery diagnostic surveys completed</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <input type="checkbox" defaultChecked className="rounded border-slate-800 bg-slate-950 text-eoc-green focus:ring-eoc-green/20" />
                <span>Geofencing warning rules synced to all sectors</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <input type="checkbox" className="rounded border-slate-800 bg-slate-950 text-eoc-green focus:ring-eoc-green/20" />
                <span>Backup satellite link battery level validation</span>
              </div>
            </div>
          </div>

          {/* Drill simulation control */}
          <div className="glass-panel border-white/10 rounded-xl p-5">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-900">
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                ALERT CASCADE DRILLS
              </h3>
              <Play className="w-4 h-4 text-eoc-red" />
            </div>

            <div className="space-y-3 font-mono text-xs">
              <button
                onClick={startDrill}
                disabled={drillActive}
                className="w-full py-2 bg-red-950/20 hover:bg-eoc-red hover:text-white border border-eoc-red/45 hover:border-transparent text-[10px] font-bold tracking-widest text-eoc-red uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <Compass className={`w-4 h-4 ${drillActive ? 'animate-spin' : ''}`} />
                <span>{drillActive ? 'RUNNING EOC ALERT DRILL...' : 'LAUNCH TACTICAL ALERT DRILL'}</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
