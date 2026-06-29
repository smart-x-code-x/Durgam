import React from 'react';
import { CommandCenterProvider, useCommandCenter } from './context/CommandCenterContext';
import { Login } from './pages/Login';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';

// Page imports
import { DashboardOverview } from './pages/DashboardOverview';
import { Visitors } from './pages/Visitors';
import { LiveMap } from './pages/LiveMap';
import { Bands } from './pages/Bands';
import { HealthMonitoring } from './pages/HealthMonitoring';
import { Geofencing } from './pages/Geofencing';
import { EmergencyCenter } from './pages/EmergencyCenter';
import { Analytics } from './pages/Analytics';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

const AppContent: React.FC = () => {
  const { isLoggedIn, activeView } = useCommandCenter();

  if (!isLoggedIn) {
    return <Login />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <DashboardOverview />;
      case 'Visitors':
        return <Visitors />;
      case 'Live Map':
        return <LiveMap />;
      case 'Bands':
        return <Bands />;
      case 'Health Monitoring':
        return <HealthMonitoring />;
      case 'Geofencing':
        return <Geofencing />;
      case 'Emergency Center':
        return <EmergencyCenter />;
      case 'Analytics':
        return <Analytics />;
      case 'Reports':
        return <Reports />;
      case 'Settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-dark-bg text-slate-100 font-sans">
      {/* Sidebar navigation */}
      <Sidebar />
      
      {/* Main EOC window */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Header Control */}
        <Navbar />
        
        {/* EOC Tactical Feed viewport */}
        <main className="flex-1 overflow-y-auto bg-dark-bg relative p-4 sm:p-6 cyber-grid">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <CommandCenterProvider>
      <AppContent />
    </CommandCenterProvider>
  );
}

export default App;
