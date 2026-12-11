import React, { useState } from 'react';
import { Shield, Lock, User, ArrowRight } from 'lucide-react';

export default function OfficerLogin({ onLogin }) {
  const [officerId, setOfficerId] = useState('MHA-INSP-7741');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (officerId.trim()) {
      onLogin({
        id: officerId,
        name: 'Insp. R. K. Verma',
        badge: 'Immigration & Border Security Division',
        checkpoint: 'Indira Gandhi Intl Airport (T3 Gate 14B)'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0F] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        
        {/* Header Branding from PPT */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-white mb-2">
            <Shield className="w-6 h-6 text-white" />
          </div>

          <div className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            MINISTRY OF HOME AND AFFAIRS · PS-26188
          </div>
          
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Officer Authentication
          </h1>

          <p className="text-xs text-slate-400">
            AI Based Fake Identity And Document Screening System
          </p>

          <div className="inline-block text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 mt-1">
            Team Hacknova · "Be The Noor - Illuminate The Way"
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="sleek-card p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 block">OFFICER ID</label>
            <div className="relative">
              <input
                type="text"
                value={officerId}
                onChange={(e) => setOfficerId(e.target.value)}
                required
                className="w-full bg-[#0E121B] border border-white/[0.08] focus:border-white/30 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-slate-600 focus:outline-none"
              />
              <User className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 block">PASSWORD / TOKEN</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#0E121B] border border-white/[0.08] focus:border-white/30 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-slate-600 focus:outline-none"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
            </div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between pt-1">
            <span>OAuth2 + JWT Secure Session</span>
            <span className="text-emerald-400">● Auth Gateway Online</span>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-white hover:bg-slate-200 text-slate-950 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors mt-2 shadow-sm"
          >
            <span>Log In & Enter Home Screen</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
          </button>
        </form>

        <div className="text-center text-[10px] font-mono text-slate-600">
          SMART INDIA HACKATHON 2026 · THEME: MINISTRY OF HOME AND AFFAIRS
        </div>

      </div>
    </div>
  );
}
