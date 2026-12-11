import React, { useState, useRef, useEffect } from 'react';
import { SlidersHorizontal, Eye, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function ForensicSlider({ 
  originalSvg, 
  tamperSvg,
  elaImageUrl,
  isTampered = false,
  tamperConfidence = 4.2,
  tamperType = 'Physical Integrity Clean'
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleSliderChange = (e) => {
    setSliderPos(Number(e.target.value));
  };

  // Helper to render image or html
  const renderLayer = (content, isThermal = false) => {
    if (!content) return null;
    
    // Check if it's already an <img> HTML string
    if (typeof content === 'string' && content.startsWith('<')) {
      return (
        <div 
          className={`w-full h-full flex items-center justify-center ${isThermal ? 'filter invert hue-rotate-180 saturate-200 contrast-150 brightness-90' : ''}`}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }
    
    // If it's a URL or base64 dataUrl
    return (
      <img 
        src={content} 
        alt="Forensic Layer"
        className={`w-full h-full object-contain ${isThermal ? 'filter invert hue-rotate-180 saturate-200 contrast-150 brightness-90' : ''}`}
      />
    );
  };

  // If an ELA thermal heatmap is provided, use it. Otherwise, use originalSvg with thermal filter (never mix another profile's SVG)
  const backgroundContent = elaImageUrl || originalSvg || tamperSvg;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-slate-600 flex items-center gap-1.5 font-medium">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#2D5A46]" />
          <span>Interactive Split Forensics: Drag to inspect ELA compression & forgery layer</span>
        </span>
        <span className="text-[11px] text-[#61726A] font-semibold">
          Split: <strong className="text-[#192520]">{sliderPos}%</strong>
        </span>
      </div>

      {/* Comparison Frame */}
      <div 
        ref={containerRef}
        className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#D1DCD6] bg-[#0A0F0D] select-none shadow-lg"
      >
        {/* Background Layer: ELA Thermal Forensic Heatmap of THIS Document */}
        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
          {renderLayer(backgroundContent, !elaImageUrl && !tamperSvg)}

          {/* Splicing heat overlay badge */}
          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono shadow-md flex items-center gap-1.5 ${
            isTampered 
              ? 'bg-rose-950/90 border border-rose-600 text-rose-200' 
              : 'bg-emerald-950/90 border border-emerald-600 text-emerald-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isTampered ? 'bg-rose-500' : 'bg-emerald-400'}`}></span>
            <span>
              {isTampered 
                ? `Forgery Anomaly Detected: ${tamperConfidence}%` 
                : `Uniform Compression Floor (${tamperConfidence}%)`}
            </span>
          </div>
        </div>

        {/* Foreground Layer (Original Scan) - Clipped to slider position */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <div 
            className="w-full h-full absolute top-0 left-0 flex items-center justify-center bg-[#0A0F0D]"
            style={{ width: `${containerRef.current ? containerRef.current.clientWidth : 600}px` }}
          >
            {renderLayer(originalSvg, false)}
          </div>

          <div className="absolute top-3 left-3 bg-black/80 border border-white/20 text-white px-2.5 py-1 rounded-full text-[10px] font-mono shadow-md flex items-center gap-1.5">
            <Eye className="w-3 h-3 text-emerald-400" />
            <span>Visible Document Scan</span>
          </div>
        </div>

        {/* Vertical Divider Line with Draggable Handle */}
        <div 
          className="absolute top-0 bottom-0 z-20 pointer-events-none flex items-center justify-center"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="w-0.5 h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"></div>
          
          {/* Circular thumb icon */}
          <div className="absolute w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xl border border-slate-300 transform -translate-x-1/2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#2D5A46]" />
          </div>
        </div>

        {/* Range Slider for Smooth Drag Interaction */}
        <input 
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={handleSliderChange}
          className="slider-thumb"
          aria-label="Forensic split comparison slider"
        />

      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-[#61726A] px-1">
        <span>← VISIBLE DOCUMENT SCAN</span>
        <span>ERROR LEVEL ANALYSIS (ELA) FORGERY LAYER →</span>
      </div>
    </div>
  );
}
