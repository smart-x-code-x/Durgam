import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Visitor {
  id: string;
  name: string;
  bandId: string;
  heartRate: number;
  bodyTemp: number;
  spo2: number;
  battery: number;
  signal: number; // dBm
  status: 'Normal' | 'Warning' | 'Critical' | 'Offline';
  zone: string;
  x: number; // map coordinate percentage
  y: number; // map coordinate percentage
  lastSync: string;
  emergencyContact: string;
  photoColor: string;
  details: string;
}

export interface Gateway {
  id: string;
  status: 'Online' | 'Offline';
  connectedBands: number;
  signal: number; // dBm
  lastSync: string;
  x: number;
  y: number;
}

export interface Incident {
  id: string;
  time: string;
  bandId: string;
  visitorName: string;
  type: 'SOS Trigger' | 'Heart Rate Alert' | 'Geofence Violation' | 'Low Battery' | 'Band Offline';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Unassigned' | 'Dispatched' | 'On-Scene' | 'Resolved';
  eta: string;
  details: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  bandId: string;
  visitorName: string;
  type: 'SOS Trigger' | 'Heart Rate Alert' | 'Geofence Violation' | 'Low Battery' | 'Band Offline' | 'System Check' | 'Operational Status';
  status: string;
}

export interface Thresholds {
  hrMax: number;
  hrMin: number;
  tempMax: number;
  tempMin: number;
  spo2Min: number;
  batteryMin: number;
}

interface CommandCenterContextType {
  visitors: Visitor[];
  gateways: Gateway[];
  incidents: Incident[];
  timeline: TimelineEvent[];
  thresholds: Thresholds;
  setThresholds: React.Dispatch<React.SetStateAction<Thresholds>>;
  isLoggedIn: boolean;
  login: (orgId: string, username: string, pin: string) => boolean;
  logout: () => void;
  orgId: string;
  username: string;
  activeView: string;
  setActiveView: (view: string) => void;
  resolveIncident: (id: string) => void;
  dispatchTeam: (id: string) => void;
  triggerSOS: (visitorId: string) => void;
  selectedVisitorId: string | null;
  setSelectedVisitorId: (id: string | null) => void;
}

const CommandCenterContext = createContext<CommandCenterContextType | undefined>(undefined);

const initialVisitors: Visitor[] = [
  {
    id: 'v1',
    name: 'Arjun Mehta',
    bandId: 'DRG-501',
    heartRate: 74,
    bodyTemp: 36.8,
    spo2: 98,
    battery: 88,
    signal: -62,
    status: 'Normal',
    zone: 'Pine Forest Trail (Zone A)',
    x: 35,
    y: 45,
    lastSync: 'Just now',
    emergencyContact: 'Asha Mehta (+91 98765 43210)',
    photoColor: 'from-blue-500 to-indigo-500',
    details: 'Trekking Group Alpha. Check-in 08:30 AM.'
  },
  {
    id: 'v2',
    name: 'Rajesh Kumar',
    bandId: 'DRG-502',
    heartRate: 132,
    bodyTemp: 37.5,
    spo2: 96,
    battery: 12,
    signal: -89,
    status: 'Critical',
    zone: 'Deep Gorge Sector C (Restricted)',
    x: 62,
    y: 78,
    lastSync: '12s ago',
    emergencyContact: 'Sunita Kumar (+91 98765 43211)',
    photoColor: 'from-amber-500 to-red-500',
    details: 'Forest Department Patrol Team 2. Deployed 06:00 AM.'
  },
  {
    id: 'v3',
    name: 'Sarah Collins',
    bandId: 'DRG-503',
    heartRate: 82,
    bodyTemp: 36.5,
    spo2: 99,
    battery: 94,
    signal: -55,
    status: 'Normal',
    zone: 'Safe Ridge Path (Zone B)',
    x: 20,
    y: 30,
    lastSync: 'Just now',
    emergencyContact: 'John Collins (+1 415 555 0199)',
    photoColor: 'from-purple-500 to-pink-500',
    details: 'Foreign tourist, Solo permit #A9041.'
  },
  {
    id: 'v4',
    name: 'Priya Sharma',
    bandId: 'DRG-504',
    heartRate: 68,
    bodyTemp: 36.9,
    spo2: 97,
    battery: 65,
    signal: -70,
    status: 'Normal',
    zone: 'Valley Base (Zone C)',
    x: 48,
    y: 65,
    lastSync: '4s ago',
    emergencyContact: 'Anil Sharma (+91 98765 43212)',
    photoColor: 'from-teal-500 to-emerald-500',
    details: 'Eco-Tour Guide Group. Check-in 09:15 AM.'
  },
  {
    id: 'v5',
    name: 'Amit Patel',
    bandId: 'DRG-505',
    heartRate: 46,
    bodyTemp: 35.6,
    spo2: 94,
    battery: 40,
    signal: -82,
    status: 'Warning',
    zone: 'River Crossing (Zone A)',
    x: 55,
    y: 40,
    lastSync: '8s ago',
    emergencyContact: 'Preeti Patel (+91 98765 43213)',
    photoColor: 'from-yellow-500 to-orange-500',
    details: 'Research Intern. Active soil sampling task.'
  },
  {
    id: 'v6',
    name: 'Devendra Singh',
    bandId: 'DRG-506',
    heartRate: 78,
    bodyTemp: 36.7,
    spo2: 98,
    battery: 98,
    signal: -45,
    status: 'Normal',
    zone: 'Entrance Gate Depot',
    x: 15,
    y: 85,
    lastSync: '2s ago',
    emergencyContact: 'Vikram Singh (+91 98765 43214)',
    photoColor: 'from-sky-500 to-blue-500',
    details: 'Forest Ranger Cadet. Monitoring entrance checks.'
  },
  {
    id: 'v7',
    name: 'Vikram Aditya',
    bandId: 'DRG-507',
    heartRate: 80,
    bodyTemp: 37.1,
    spo2: 97,
    battery: 8,
    signal: -92,
    status: 'Warning',
    zone: 'Outer Rim East (Zone B)',
    x: 75,
    y: 28,
    lastSync: '15s ago',
    emergencyContact: 'Ramesh Aditya (+91 98765 43215)',
    photoColor: 'from-orange-500 to-red-500',
    details: 'Adventure operator trek leader.'
  },
  {
    id: 'v8',
    name: 'Michael Chang',
    bandId: 'DRG-508',
    heartRate: 0,
    bodyTemp: 0,
    spo2: 0,
    battery: 0,
    signal: -115,
    status: 'Offline',
    zone: 'Unknown (Offline)',
    x: 82,
    y: 50,
    lastSync: '12m ago',
    emergencyContact: 'Grace Chang (+1 212 555 0144)',
    photoColor: 'from-gray-600 to-slate-700',
    details: 'Mountaineer team member. Lost signal near North Ravine.'
  },
  {
    id: 'v9',
    name: 'Neha Reddy',
    bandId: 'DRG-509',
    heartRate: 92,
    bodyTemp: 36.6,
    spo2: 99,
    battery: 77,
    signal: -50,
    status: 'Normal',
    zone: 'Canopy Walkway',
    x: 30,
    y: 60,
    lastSync: 'Just now',
    emergencyContact: 'K. Reddy (+91 98765 43216)',
    photoColor: 'from-pink-500 to-rose-500',
    details: 'Botanist team. Canopy inspection permit.'
  },
  {
    id: 'v10',
    name: 'Sanjay Dutt',
    bandId: 'DRG-510',
    heartRate: 112,
    bodyTemp: 37.8,
    spo2: 95,
    battery: 52,
    signal: -78,
    status: 'Normal',
    zone: 'High Peak Trail',
    x: 85,
    y: 18,
    lastSync: '5s ago',
    emergencyContact: 'Priya Dutt (+91 98765 43217)',
    photoColor: 'from-cyan-500 to-teal-500',
    details: 'Pilgrimage Security Officer. High-elevation post.'
  },
  {
    id: 'v11',
    name: 'Emily Watson',
    bandId: 'DRG-511',
    heartRate: 75,
    bodyTemp: 36.4,
    spo2: 98,
    battery: 89,
    signal: -58,
    status: 'Normal',
    zone: 'Pine Forest Trail (Zone A)',
    x: 38,
    y: 42,
    lastSync: '3s ago',
    emergencyContact: 'David Watson (+44 20 7946 0192)',
    photoColor: 'from-emerald-500 to-teal-500',
    details: 'Photography group. Permit valid till Sunset.'
  },
  {
    id: 'v12',
    name: 'Rohan Verma',
    bandId: 'DRG-512',
    heartRate: 145,
    bodyTemp: 38.2,
    spo2: 91,
    battery: 34,
    signal: -74,
    status: 'Critical',
    zone: 'North Cliff Sector B (Restricted)',
    x: 70,
    y: 45,
    lastSync: 'Just now',
    emergencyContact: 'Maya Verma (+91 98765 43218)',
    photoColor: 'from-red-500 to-pink-500',
    details: 'Dispatched Research Ranger. Tripped SOS button.'
  }
];

const initialGateways: Gateway[] = [
  { id: 'GW-NORTH-01', status: 'Online', connectedBands: 3, signal: -45, lastSync: 'Just now', x: 72, y: 32 },
  { id: 'GW-VALLEY-02', status: 'Online', connectedBands: 4, signal: -58, lastSync: '1s ago', x: 42, y: 58 },
  { id: 'GW-CANOPY-03', status: 'Online', connectedBands: 3, signal: -50, lastSync: 'Just now', x: 32, y: 48 },
  { id: 'GW-RIVER-04', status: 'Offline', connectedBands: 0, signal: -110, lastSync: '28m ago', x: 55, y: 30 },
  { id: 'GW-PEAK-05', status: 'Online', connectedBands: 2, signal: -62, lastSync: 'Just now', x: 80, y: 20 }
];

const initialIncidents: Incident[] = [
  {
    id: 'inc-01',
    time: '12:04:15',
    bandId: 'DRG-512',
    visitorName: 'Rohan Verma',
    type: 'SOS Trigger',
    priority: 'Critical',
    status: 'Unassigned',
    eta: '8 mins',
    details: 'SOS Manual Button Pressed. GPS tracks show static position near North Cliff Restricted Zone boundary.'
  },
  {
    id: 'inc-02',
    time: '12:01:30',
    bandId: 'DRG-502',
    visitorName: 'Rajesh Kumar',
    type: 'Geofence Violation',
    priority: 'High',
    status: 'Dispatched',
    eta: '5 mins',
    details: 'Entered Forbidden Zone: Deep Gorge Sector C. Biometrics warning active (HR: 132 BPM, Battery: 12%).'
  },
  {
    id: 'inc-03',
    time: '11:55:00',
    bandId: 'DRG-508',
    visitorName: 'Michael Chang',
    type: 'Band Offline',
    priority: 'Medium',
    status: 'Unassigned',
    eta: 'N/A',
    details: 'RF connection lost. Last known coordinates near High Altitude North Ravine. Device battery was at 3% during last sync.'
  }
];

const initialTimeline: TimelineEvent[] = [
  { id: 't-1', time: '12:04:15', bandId: 'DRG-512', visitorName: 'Rohan Verma', type: 'SOS Trigger', status: 'Pending Rescue Dispatch' },
  { id: 't-2', time: '12:01:30', bandId: 'DRG-502', visitorName: 'Rajesh Kumar', type: 'Geofence Violation', status: 'Ranger Team Alpha Dispatched' },
  { id: 't-3', time: '11:55:00', bandId: 'DRG-508', visitorName: 'Michael Chang', type: 'Band Offline', status: 'Lost Radio Contact' },
  { id: 't-4', time: '11:50:12', bandId: 'DRG-507', visitorName: 'Vikram Aditya', type: 'Low Battery', status: 'Warning Issued' },
  { id: 't-5', time: '11:45:00', bandId: 'DRG-505', visitorName: 'Amit Patel', type: 'Heart Rate Alert', status: 'Bradycardia Flagged (46 BPM)' },
  { id: 't-6', time: '11:30:22', bandId: 'DRG-501', visitorName: 'Arjun Mehta', type: 'System Check', status: 'Band Normal Operational State' }
];

export const CommandCenterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visitors, setVisitors] = useState<Visitor[]>(initialVisitors);
  const [gateways, setGateways] = useState<Gateway[]>(initialGateways);
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(initialTimeline);
  
  const [thresholds, setThresholds] = useState<Thresholds>({
    hrMax: 120,
    hrMin: 50,
    tempMax: 38.0,
    tempMin: 35.8,
    spo2Min: 93,
    batteryMin: 15
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('durgam_auth') === 'true';
  });
  const [orgId, setOrgId] = useState<string>(() => localStorage.getItem('durgam_org') || '');
  const [username, setUsername] = useState<string>(() => localStorage.getItem('durgam_user') || '');
  const [activeView, setActiveView] = useState<string>('Dashboard');
  const [selectedVisitorId, setSelectedVisitorId] = useState<string | null>(null);

  const login = (org: string, user: string, pin: string): boolean => {
    // Basic EOC authentication simulation (PIN 1234 or 0000 or anything valid)
    if (org.trim() !== '' && user.trim() !== '' && pin.length >= 4) {
      localStorage.setItem('durgam_auth', 'true');
      localStorage.setItem('durgam_org', org);
      localStorage.setItem('durgam_user', user);
      setIsLoggedIn(true);
      setOrgId(org);
      setUsername(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('durgam_auth');
    localStorage.removeItem('durgam_org');
    localStorage.removeItem('durgam_user');
    setIsLoggedIn(false);
    setOrgId('');
    setUsername('');
    setActiveView('Dashboard');
  };

  const resolveIncident = (id: string) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status: 'Resolved', eta: 'N/A' } : inc));
    
    // Find incident visitor and change their status back to normal if safety metrics are ok
    const incident = incidents.find(inc => inc.id === id);
    if (incident) {
      setVisitors(prev => prev.map(v => {
        if (v.name === incident.visitorName) {
          // If we resolved it, return to Normal (or Warning if battery is still low)
          const finalStatus = v.battery <= thresholds.batteryMin ? 'Warning' : 'Normal';
          return { ...v, status: finalStatus };
        }
        return v;
      }));

      // Add to timeline
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      setTimeline(prev => [
        {
          id: `t-res-${Date.now()}`,
          time: timeStr,
          bandId: incident.bandId,
          visitorName: incident.visitorName,
          type: incident.type,
          status: 'Resolved & Closed by EOC Operator'
        },
        ...prev
      ]);
    }
  };

  const dispatchTeam = (id: string) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === id) {
        let nextStatus: 'Dispatched' | 'On-Scene' = 'Dispatched';
        if (inc.status === 'Dispatched') nextStatus = 'On-Scene';
        return {
          ...inc,
          status: nextStatus,
          eta: nextStatus === 'On-Scene' ? 'Active' : '3 mins'
        };
      }
      return inc;
    }));

    const incident = incidents.find(inc => inc.id === id);
    if (incident) {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const newStatusText = incident.status === 'Unassigned' ? 'Response Team Dispatched' : 'Response Team On-Scene';
      setTimeline(prev => [
        {
          id: `t-disp-${Date.now()}`,
          time: timeStr,
          bandId: incident.bandId,
          visitorName: incident.visitorName,
          type: incident.type,
          status: newStatusText
        },
        ...prev
      ]);
    }
  };

  const triggerSOS = (visitorId: string) => {
    const visitor = visitors.find(v => v.id === visitorId);
    if (!visitor) return;

    // Check if incident already exists
    const exists = incidents.some(inc => inc.bandId === visitor.bandId && inc.status !== 'Resolved' && inc.type === 'SOS Trigger');
    if (exists) return;

    // Create incident
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    const newInc: Incident = {
      id: `inc-sos-${Date.now()}`,
      time: timeStr,
      bandId: visitor.bandId,
      visitorName: visitor.name,
      type: 'SOS Trigger',
      priority: 'Critical',
      status: 'Unassigned',
      eta: '5 mins',
      details: `SOS manual alert requested by operator for ${visitor.name}. Heart Rate: ${visitor.heartRate} BPM, position: (${visitor.x}%, ${visitor.y}%).`
    };

    setIncidents(prev => [newInc, ...prev]);
    setVisitors(prev => prev.map(v => v.id === visitorId ? { ...v, status: 'Critical' } : v));
    setTimeline(prev => [
      {
        id: `t-sos-${Date.now()}`,
        time: timeStr,
        bandId: visitor.bandId,
        visitorName: visitor.name,
        type: 'SOS Trigger',
        status: 'Manual SOS Issued'
      },
      ...prev
    ]);
  };

  // Dynamic EOC Simulation Loop: ticks every 5 seconds
  useEffect(() => {
    if (!isLoggedIn) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];

      // 1. Update visitors' vitals and location
      setVisitors(prevVisitors => {
        return prevVisitors.map(v => {
          if (v.status === 'Offline') {
            // Keep offline visitor offline, but maybe change signal strength slightly
            return {
              ...v,
              signal: -110 - Math.floor(Math.random() * 8),
              lastSync: '12m ago' // keep it old
            };
          }

          // Heart Rate fluctuation
          let hrDiff = Math.floor(Math.random() * 7) - 3; // -3 to +3
          let hr = v.heartRate + hrDiff;
          
          // Constrain heart rate based on current health profile
          if (v.id === 'v2') {
            // Rajesh (Critical High HR)
            hr = Math.min(145, Math.max(125, hr));
          } else if (v.id === 'v5') {
            // Amit (Warning Low HR)
            hr = Math.min(54, Math.max(42, hr));
          } else if (v.id === 'v12') {
            // Rohan (SOS Triggered)
            hr = Math.min(155, Math.max(135, hr));
          } else {
            // Normal visitors (stay between 60 and 95)
            hr = Math.min(95, Math.max(60, hr));
          }

          // SpO2 fluctuation
          let spo2 = v.spo2;
          if (v.id === 'v12' || v.id === 'v5') {
            spo2 = Math.min(96, Math.max(90, v.spo2 + (Math.random() > 0.5 ? 1 : -1)));
          } else {
            spo2 = Math.min(100, Math.max(95, v.spo2 + (Math.random() > 0.8 ? 1 : Math.random() > 0.8 ? -1 : 0)));
          }

          // Skin Temperature fluctuation
          let tempDiff = (Math.random() * 0.2 - 0.1);
          let temp = parseFloat((v.bodyTemp + tempDiff).toFixed(1));
          if (v.id === 'v5') {
            temp = Math.max(35.2, Math.min(36.0, temp));
          } else {
            temp = Math.max(36.2, Math.min(38.4, temp));
          }

          // Slow Battery drain (10% chance to drop 1%)
          let battery = v.battery;
          if (Math.random() > 0.9 && battery > 0) {
            battery -= 1;
          }

          // Signal strength fluctuation
          let signalDiff = Math.floor(Math.random() * 9) - 4; // -4 to +4
          let signal = Math.min(-30, Math.max(-105, v.signal + signalDiff));

          // Location tracking coordinates movement
          // Make them wander slightly around the map
          let xDiff = (Math.random() * 2 - 1); // -1% to +1%
          let yDiff = (Math.random() * 2 - 1);
          let x = parseFloat((v.x + xDiff).toFixed(1));
          let y = parseFloat((v.y + yDiff).toFixed(1));

          // Contain boundaries
          x = Math.max(5, Math.min(95, x));
          y = Math.max(5, Math.min(95, y));

          // Determine safety status based on vitals, battery and zone rules
          let status: 'Normal' | 'Warning' | 'Critical' = 'Normal';
          
          const isSOSActive = incidents.some(inc => inc.visitorName === v.name && inc.type === 'SOS Trigger' && inc.status !== 'Resolved');

          if (isSOSActive) {
            status = 'Critical';
          } else if (
            hr > thresholds.hrMax || 
            hr < thresholds.hrMin || 
            spo2 < thresholds.spo2Min || 
            v.zone.includes('Restricted')
          ) {
            status = 'Critical';
          } else if (
            battery <= thresholds.batteryMin || 
            temp > thresholds.tempMax || 
            temp < thresholds.tempMin || 
            signal < -90
          ) {
            status = 'Warning';
          }

          return {
            ...v,
            heartRate: hr,
            spo2,
            bodyTemp: temp,
            battery,
            signal,
            x,
            y,
            status,
            lastSync: 'Just now'
          };
        });
      });

      // 2. Telemetry update for LoRa Gateways
      setGateways(prev => {
        return prev.map(gw => {
          if (gw.id === 'GW-RIVER-04') {
            // Keep river gateway offline (simulating structural failure / battery dead)
            return gw;
          }
          // Slight connection fluctuates, last sync stays fresh
          let signalDiff = Math.floor(Math.random() * 7) - 3;
          let signal = Math.min(-40, Math.max(-95, gw.signal + signalDiff));
          return {
            ...gw,
            signal,
            lastSync: 'Just now'
          };
        });
      });

      // 3. System checking: dynamically spawn new minor alerts (Low battery or high heart rate alerts)
      // Check if we should auto-trigger some timeline events or incidents
      // Chance of a random event (e.g. low battery alert)
      if (Math.random() > 0.85) {
        // Pick a random normal visitor
        setVisitors(prev => {
          const normals = prev.filter(v => v.status === 'Normal');
          if (normals.length > 0) {
            const victim = normals[Math.floor(Math.random() * normals.length)];
            // trigger low battery alert if battery is low, or heart rate warning
            const choice = Math.random();
            if (choice > 0.6) {
              // low battery warning
              const updated = prev.map(v => v.id === victim.id ? { ...v, battery: 14, status: 'Warning' as const } : v);
              
              setTimeline(t => [
                {
                  id: `t-auto-${Date.now()}`,
                  time: timeStr,
                  bandId: victim.bandId,
                  visitorName: victim.name,
                  type: 'Low Battery',
                  status: 'Telemetry Alert: Battery dropped below 15%'
                },
                ...t
              ]);

              return updated;
            } else if (choice > 0.3) {
              // Geofence violation warning
              const updated = prev.map(v => v.id === victim.id ? { ...v, zone: 'Deep Gorge Sector C (Restricted)', status: 'Critical' as const } : v);

              // Add warning incident
              const newInc: Incident = {
                id: `inc-auto-${Date.now()}`,
                time: timeStr,
                bandId: victim.bandId,
                visitorName: victim.name,
                type: 'Geofence Violation',
                priority: 'High',
                status: 'Unassigned',
                eta: '10 mins',
                details: `Visitor entered restricted geofence zone: Deep Gorge Sector C. Safety check recommended.`
              };

              setIncidents(inc => [newInc, ...inc]);
              setTimeline(t => [
                {
                  id: `t-auto-${Date.now()}`,
                  time: timeStr,
                  bandId: victim.bandId,
                  visitorName: victim.name,
                  type: 'Geofence Violation',
                  status: 'Exclusion zone entry detected'
                },
                ...t
              ]);

              return updated;
            }
          }
          return prev;
        });
      }

    }, 5000);

    return () => clearInterval(interval);
  }, [isLoggedIn, incidents, thresholds]);

  return (
    <CommandCenterContext.Provider value={{
      visitors,
      gateways,
      incidents,
      timeline,
      thresholds,
      setThresholds,
      isLoggedIn,
      login,
      logout,
      orgId,
      username,
      activeView,
      setActiveView,
      resolveIncident,
      dispatchTeam,
      triggerSOS,
      selectedVisitorId,
      setSelectedVisitorId
    }}>
      {children}
    </CommandCenterContext.Provider>
  );
};

export const useCommandCenter = () => {
  const context = useContext(CommandCenterContext);
  if (context === undefined) {
    throw new Error('useCommandCenter must be used within a CommandCenterProvider');
  }
  return context;
};
