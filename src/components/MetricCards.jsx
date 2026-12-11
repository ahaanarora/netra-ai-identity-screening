import React from 'react';
import { 
  FileCheck2, 
  ShieldAlert, 
  UserX, 
  Zap, 
  Blocks,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';

export default function MetricCards({ 
  totalScreened = 1482, 
  forgeriesDetected = 47, 
  impersonationsBlocked = 19, 
  avgLatency = '1.38s',
  blockchainBlocks = 3
}) {
  const cards = [
    {
      title: 'TOTAL SCREENINGS',
      value: totalScreened.toLocaleString(),
      subtext: '+124 today across active terminals',
      icon: FileCheck2,
      color: 'cyan',
      glow: 'glow-cyan',
      border: 'border-cyan-500/30',
      badge: 'LIVE FLOW',
      badgeColor: 'text-cyan-400 bg-cyan-950/70 border-cyan-800'
    },
    {
      title: 'FORGERIES INTERCEPTED',
      value: forgeriesDetected,
      subtext: 'DocTamper / ELA noise detection',
      icon: ShieldAlert,
      color: 'rose',
      glow: 'glow-crimson',
      border: 'border-rose-500/30',
      badge: '3.17% INTERCEPT',
      badgeColor: 'text-rose-400 bg-rose-950/70 border-rose-800'
    },
    {
      title: 'IMPERSONATIONS BLOCKED',
      value: impersonationsBlocked,
      subtext: 'ArcFace < 50% & MiniFASNet 3D spoof',
      icon: UserX,
      color: 'amber',
      glow: 'glow-amber',
      border: 'border-amber-500/30',
      badge: 'BIOMETRIC DEFENSE',
      badgeColor: 'text-amber-400 bg-amber-950/70 border-amber-800'
    },
    {
      title: 'AVG INFERENCE LATENCY',
      value: avgLatency,
      subtext: 'FastAPI async pipeline (<2.0s target)',
      icon: Zap,
      color: 'emerald',
      glow: 'glow-emerald',
      border: 'border-emerald-500/30',
      badge: 'HIGH SPEED',
      badgeColor: 'text-emerald-400 bg-emerald-950/70 border-emerald-800'
    },
    {
      title: 'BLOCKCHAIN AUDIT TRAIL',
      value: `${blockchainBlocks} BLOCKS`,
      subtext: 'Hyperledger Fabric SHA-256 Ledger',
      icon: Blocks,
      color: 'indigo',
      glow: 'glow-cyan',
      border: 'border-indigo-500/30',
      badge: 'TAMPER PROOF',
      badgeColor: 'text-indigo-400 bg-indigo-950/70 border-indigo-800'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={idx}
            className={`glass-panel rounded-xl p-4 border ${card.border} transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                  {card.title}
                </span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${card.badgeColor}`}>
                  {card.badge}
                </span>
              </div>
              <div className="flex items-baseline space-x-2 my-1">
                <span className="text-2xl font-black text-white font-mono tracking-tight">
                  {card.value}
                </span>
              </div>
            </div>
            
            <div className="pt-2 mt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span className="truncate">{card.subtext}</span>
              <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-1" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
