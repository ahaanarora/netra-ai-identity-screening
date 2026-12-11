import React from 'react';
import { Shield, FileText, ChevronDown, Activity } from 'lucide-react';
import { BORDER_CHECKPOINTS } from '../data/mockCases';

export default function Header({ 
  currentView, 
  setCurrentView, 
  activeCheckpoint, 
  setActiveCheckpoint, 
  onOpenReport,
  onOpenBenchmarks
}) {
  return (
    <div className="w-full sticky top-0 z-40 backdrop-blur-md bg-[#F6F9F7]/90 border-b border-[#D3E0D8]/80 transition-all">
      
      {/* Top Eyebrow Strip - Only Show TEAM HACKNOVA */}
      <div className="bg-[#193B2C] text-[#E8EFEA] text-[11px] font-mono py-1.5 px-4 text-center tracking-widest flex items-center justify-center">
        <span className="font-black text-white tracking-widest">TEAM HACKNOVA</span>
      </div>

      {/* Main Navbar */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Brand: NETRA AI (matching DL in Dealyn shot) */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setCurrentView('VERIFY')}
              className="flex items-center space-x-2 text-left group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-[#193B2C] text-emerald-300 flex items-center justify-center font-bold text-xs shadow-sm group-hover:scale-105 transition-transform">
                <Shield className="w-4 h-4 text-emerald-300" />
              </div>
              <span className="text-xl font-black tracking-tight text-[#0F1F17]">
                NETRA <span className="text-[#23533E]">AI</span>
              </span>
            </button>
          </div>

          {/* Center Navigation Links (Matching Dealyn shot: DEALS, SALES, INSIGHTS) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-xs font-semibold text-[#3E5247]">
            <button
              onClick={() => setCurrentView('VERIFY')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                currentView === 'VERIFY' 
                  ? 'bg-white text-[#0F1F17] shadow-sm font-bold border border-[#D3E0D8]' 
                  : 'hover:text-[#0F1F17] hover:bg-black/5'
              }`}
            >
              Verification Studio
            </button>

            <button
              onClick={onOpenBenchmarks}
              className="px-3 py-1.5 rounded-full transition-all hover:text-[#0F1F17] hover:bg-black/5 flex items-center space-x-1 cursor-pointer text-[#23533E]"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Model Accuracy</span>
            </button>

            <button
              onClick={() => setCurrentView('HOW_IT_WORKS')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                currentView === 'HOW_IT_WORKS' 
                  ? 'bg-white text-[#0F1F17] shadow-sm font-bold border border-[#D3E0D8]' 
                  : 'hover:text-[#0F1F17] hover:bg-black/5'
              }`}
            >
              How It Works
            </button>

            <button
              onClick={() => setCurrentView('METHODOLOGY')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                currentView === 'METHODOLOGY' 
                  ? 'bg-white text-[#0F1F17] shadow-sm font-bold border border-[#D3E0D8]' 
                  : 'hover:text-[#0F1F17] hover:bg-black/5'
              }`}
            >
              AI Methodology
            </button>

            <button
              onClick={() => setCurrentView('HISTORY')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                currentView === 'HISTORY' 
                  ? 'bg-white text-[#0F1F17] shadow-sm font-bold border border-[#D3E0D8]' 
                  : 'hover:text-[#0F1F17] hover:bg-black/5'
              }`}
            >
              Audit Trail
            </button>
          </nav>

          {/* Right Controls: MHA Report Action */}
          <div className="flex items-center space-x-3">
            {/* MHA Report Pill (Matching "Get in touch" black pill in Dealyn shot) */}
            <button
              onClick={onOpenReport}
              className="btn-pill-dark px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-300" />
              <span>Official Dossier</span>
            </button>
          </div>

        </div>
      </header>

    </div>
  );
}
