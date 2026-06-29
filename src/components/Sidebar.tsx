import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { 
  LayoutDashboard, 
  Users, 
  Map, 
  Watch, 
  Activity, 
  Grid, 
  AlertTriangle, 
  BarChart3, 
  FileText, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Radio
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeView, setActiveView, incidents, logout, orgId } = useCommandCenter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Count active non-resolved incidents
  const activeIncidentsCount = incidents.filter(inc => inc.status !== 'Resolved').length;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'Dashboard' },
    { name: 'Visitors', icon: Users, view: 'Visitors' },
    { name: 'Live Map', icon: Map, view: 'Live Map' },
    { name: 'Bands', icon: Watch, view: 'Bands' },
    { name: 'Health Monitoring', icon: Activity, view: 'Health Monitoring' },
    { name: 'Geofencing', icon: Grid, view: 'Geofencing' },
    { 
      name: 'Emergency Center', 
      icon: AlertTriangle, 
      view: 'Emergency Center',
      badge: activeIncidentsCount > 0 ? activeIncidentsCount : undefined,
      badgeColor: 'bg-eoc-red text-white glow-text-red border-eoc-red/30'
    },
    { name: 'Analytics', icon: BarChart3, view: 'Analytics' },
    { name: 'Reports', icon: FileText, view: 'Reports' },
    { name: 'Settings', icon: Settings, view: 'Settings' }
  ];

  return (
    <aside 
      className={`glass-panel border-r border-white/5 flex flex-col transition-all duration-300 relative z-30 shrink-0 select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Sidebar header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-900 overflow-hidden">
        {!isCollapsed && (
          <div className="flex items-center space-x-2.5 animate-pulse-slow">
            <Radio className="w-5 h-5 text-eoc-green" />
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-white block">DURGAM</span>
              <span className="text-[8px] font-mono tracking-widest text-slate-500 block uppercase max-w-[170px] truncate">
                {orgId || 'EOC DIRECTORY'}
              </span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-full flex justify-center">
            <Radio className="w-6 h-6 text-eoc-green animate-pulse" />
          </div>
        )}
      </div>

      {/* Collapse toggle button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-20 -right-3 w-6 h-6 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-eoc-blue hover:border-eoc-blue/50 cursor-pointer shadow-lg z-50 transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Menu List */}
      <nav className="flex-1 px-2.5 py-4 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.view;
          
          return (
            <button
              key={item.name}
              onClick={() => setActiveView(item.view)}
              className={`w-full flex items-center py-2.5 px-3 rounded-lg text-xs font-mono tracking-wider transition-all relative group cursor-pointer ${
                isActive 
                  ? 'bg-eoc-blue/10 border border-eoc-blue/20 text-eoc-blue shadow-[0_0_15px_rgba(0,229,255,0.05)]' 
                  : 'border border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {/* Left active line glow */}
              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-md bg-eoc-blue shadow-[0_0_8px_rgba(0,229,255,0.8)]"></div>
              )}

              <Icon className={`w-4.5 h-4.5 shrink-0 ${isCollapsed ? 'mx-auto' : 'mr-3'} ${
                isActive ? 'text-eoc-blue' : 'text-slate-400 group-hover:text-slate-200'
              }`} />

              {!isCollapsed && (
                <span className="truncate">{item.name}</span>
              )}

              {/* Badge overlay */}
              {item.badge !== undefined && (
                isCollapsed ? (
                  <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-eoc-red border border-slate-900 animate-ping"></div>
                ) : (
                  <span className={`ml-auto text-[9px] px-1.5 py-0.5 rounded-full font-bold border ${item.badgeColor} animate-pulse`}>
                    {item.badge}
                  </span>
                )
              )}

              {/* Hover tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-16 pl-2 hidden group-hover:block z-50">
                  <div className="bg-slate-950 border border-slate-800 text-slate-200 text-[10px] font-mono py-1.5 px-3 rounded-md shadow-2xl whitespace-nowrap">
                    {item.name}
                    {item.badge !== undefined && ` (${item.badge})`}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout button */}
      <div className="p-3 border-t border-slate-900">
        <button
          onClick={logout}
          className={`w-full flex items-center py-2 px-3 rounded-lg text-xs font-mono tracking-wider text-slate-500 hover:text-eoc-red hover:bg-red-500/5 transition-all group cursor-pointer ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut className="w-4.5 h-4.5 shrink-0 group-hover:text-eoc-red" />
          {!isCollapsed && <span className="ml-3">SYSTEM EXIT</span>}
          {isCollapsed && (
            <div className="absolute left-16 pl-2 hidden group-hover:block z-50">
              <div className="bg-slate-950 border border-slate-800 text-eoc-red text-[10px] font-mono py-1.5 px-3 rounded-md shadow-2xl whitespace-nowrap">
                SYSTEM EXIT
              </div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
