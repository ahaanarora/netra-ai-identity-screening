import React from 'react';
import { Network, Database, Globe2, Fingerprint, CheckCircle2, XCircle } from 'lucide-react';

export default function CrossDocMatrix({ activeCase }) {
  const { crossDocChecks, watchlist } = activeCase;

  return (
    <div className="sleek-card p-5 space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold text-white tracking-tight">
            Cross-Document & Registry Validation
          </h2>
          <p className="text-xs text-slate-400">
            Attribute parity check against central databases and international watchlists
          </p>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded">
          INTERPOL SLTD + MHA
        </span>
      </div>

      {/* Field Consistency Rows */}
      <div className="space-y-2">
        {crossDocChecks.map((item, idx) => (
          <div 
            key={idx}
            className="p-2.5 rounded-lg bg-[#0E121B] border border-white/[0.06] text-xs font-mono flex items-center justify-between"
          >
            <div className="flex items-center space-x-2">
              <span className="text-slate-400">{item.doc}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-500">{item.field}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={item.match ? 'text-slate-200' : 'text-rose-400 font-semibold'}>
                {item.value}
              </span>
              {item.match ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Watchlist Query Cards */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        
        <div className={`p-3 rounded-lg border text-xs font-mono ${
          watchlist.interpolSltd 
            ? 'bg-rose-950/40 border-rose-800 text-rose-200' 
            : 'bg-[#0E121B] border-white/[0.08] text-slate-300'
        }`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-500 uppercase">INTERPOL SLTD</span>
            <Globe2 className={`w-3.5 h-3.5 ${watchlist.interpolSltd ? 'text-rose-400' : 'text-slate-400'}`} />
          </div>
          <div className="font-semibold text-xs">
            {watchlist.interpolSltd ? 'Flagged: Lost/Stolen' : 'Clear (No Record)'}
          </div>
        </div>

        <div className={`p-3 rounded-lg border text-xs font-mono ${
          watchlist.mhaWatchlist 
            ? 'bg-rose-950/40 border-rose-800 text-rose-200' 
            : 'bg-[#0E121B] border-white/[0.08] text-slate-300'
        }`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-500 uppercase">MHA WATCHLIST</span>
            <Fingerprint className={`w-3.5 h-3.5 ${watchlist.mhaWatchlist ? 'text-rose-400' : 'text-slate-400'}`} />
          </div>
          <div className="font-semibold text-xs">
            {watchlist.mhaWatchlist ? 'Active Red Alert' : 'Clear (No Record)'}
          </div>
        </div>

      </div>

    </div>
  );
}
