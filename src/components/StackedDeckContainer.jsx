import React from 'react';

export default function StackedDeckContainer({ children }) {
  return (
    <div className="stacked-card-wrapper pt-6 pb-12 px-2 sm:px-4">
      {/* Background Layer 2 (as seen in DoseIQ screenshot) */}
      <div className="stacked-card-layer-2 hidden sm:flex items-center justify-center text-[11px] font-sans text-[#72847B] tracking-wider uppercase font-medium">
        Ministry of Home Affairs · Safe. Sovereign. Scientific.
      </div>

      {/* Background Layer 1 (as seen in DoseIQ screenshot) */}
      <div className="stacked-card-layer-1 hidden sm:flex items-center justify-between px-8 text-[11px] font-sans text-[#4A5B53] font-semibold">
        <span>Bureau of Immigration · IVFRT Integrated</span>
        <span>ICAO 9303 Compliant Machine Readable Travel Document (MRTD)</span>
      </div>

      {/* Main Foreground White Glass Card */}
      <div className="stacked-card-main p-6 sm:p-10">
        {children}
      </div>
    </div>
  );
}
