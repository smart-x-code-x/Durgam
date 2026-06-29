import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { Shield, Radio, KeyRound, User, Lock, AlertTriangle } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useCommandCenter();
  const [org, setOrg] = useState('');
  const [user, setUser] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!org.trim()) {
      setError('ORGANIZATION ID REQUIRED');
      return;
    }
    if (!user.trim()) {
      setError('OPERATOR USERNAME REQUIRED');
      return;
    }
    if (pin.length < 4) {
      setError('SECURITY PIN MUST BE AT LEAST 4 DIGITS');
      return;
    }

    setIsLoading(true);

    // Simulate EOC verification check
    setTimeout(() => {
      const success = login(org, user, pin);
      setIsLoading(false);
      if (!success) {
        setError('AUTHENTICATION FAILED: INVALID CREDENTIALS');
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-dark-bg overflow-hidden cyber-grid">
      {/* Background glowing ambient elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-eoc-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-eoc-green/5 blur-[120px] pointer-events-none"></div>

      {/* Dynamic scanlines for retro-tactical monitor feel */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <div className="w-full h-1 bg-white animate-scanline"></div>
      </div>

      {/* Radar scanning background decor */}
      <div className="absolute right-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full border border-eoc-blue/10 pointer-events-none hidden md:flex items-center justify-center">
        <div className="w-[400px] h-[400px] rounded-full border border-eoc-blue/5 flex items-center justify-center">
          <div className="w-[250px] h-[250px] rounded-full border border-eoc-blue/5 flex items-center justify-center">
            {/* Pulsing core */}
            <div className="w-4 h-4 rounded-full bg-eoc-blue/20 animate-ping"></div>
          </div>
        </div>
        {/* Sweeping line */}
        <div className="absolute w-[250px] h-[1px] bg-gradient-to-r from-transparent to-eoc-blue/30 origin-left left-1/2 top-1/2 animate-radar-scan"></div>
      </div>

      {/* Main glass card container */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-panel border-white/10 rounded-xl p-8 relative overflow-hidden">
          {/* EOC top glowing border */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-eoc-blue/60 to-transparent"></div>

          {/* Heading Logo & Brand */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-lg bg-eoc-blue/10 border border-eoc-blue/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(0,229,255,0.15)]">
              <Shield className="w-8 h-8 text-eoc-blue animate-pulse-slow" />
            </div>
            <h1 className="text-2xl font-bold tracking-[0.2em] text-white text-center glow-text-blue uppercase m-0">
              DURGAM
            </h1>
            <p className="text-xs tracking-[0.3em] text-slate-400 font-semibold uppercase mt-1">
              COMMAND CENTER
            </p>
            <div className="flex items-center space-x-1.5 mt-3 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[10px] text-eoc-green font-mono uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-eoc-green animate-pulse"></span>
              <span>SYSTEM SECURE: ONLINE</span>
            </div>
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-eoc-red rounded p-3 text-xs font-mono flex items-start space-x-2 animate-pulse">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Org ID */}
            <div>
              <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                Organization ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Radio className="h-4.5 w-4.5 text-slate-500" />
                </div>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="e.g. IN-FOR-CORBETT-01"
                  className="block w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono transition-all"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                Operator ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4.5 w-4.5 text-slate-500" />
                </div>
                <input
                  type="text"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  placeholder="e.g. RANGER_SMITH"
                  className="block w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono transition-all"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Safety PIN */}
            <div>
              <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                Security PIN
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4.5 w-4.5 text-slate-500" />
                </div>
                <input
                  type="password"
                  maxLength={12}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="block w-full pl-10 pr-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-eoc-blue focus:ring-1 focus:ring-eoc-blue/20 font-mono tracking-[0.4em] transition-all"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="relative w-full overflow-hidden group py-3 px-4 rounded-lg bg-gradient-to-r from-eoc-blue/80 to-indigo-600 hover:from-eoc-blue hover:to-indigo-500 text-white text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,229,255,0.15)] hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  ESTABLISHING COMMS LINK...
                </span>
              ) : (
                'INITIALIZE CONTROL SHELL'
              )}
            </button>
          </form>

          {/* Footer security labels */}
          <div className="mt-8 pt-4 border-t border-slate-900 flex justify-between items-center text-[9px] font-mono text-slate-500">
            <span className="flex items-center">
              <KeyRound className="w-3.5 h-3.5 mr-1" />
              AES-256 ENCRYPTED
            </span>
            <span>SECURE HOST: 127.0.0.1</span>
          </div>
        </div>
      </div>
    </div>
  );
};
