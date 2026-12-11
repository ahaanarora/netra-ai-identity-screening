import React from 'react';
import { ArrowLeft, Cpu, ShieldCheck, Database, Layers, Network, Lock } from 'lucide-react';

export default function MethodologyView({ onBack }) {
  const gears = [
    { name: 'Data Intake', desc: 'User inputs or reports are captured' },
    { name: 'Data Preprocessing', desc: 'Data is cleaned, encoded, and anonymized' },
    { name: 'AI Analysis Layer', desc: 'AI models analyze data for threats' },
    { name: 'Decision Engine', desc: 'Severity is assigned and anomalies are flagged' },
    { name: 'Blockchain Audit Layer', desc: 'Records are stored in a tamper-proof chain' },
    { name: 'Reporting & Dashboard', desc: 'Real-time status and investigation history are displayed' },
    { name: 'Secure Communication & Sync', desc: 'Secure communication and synchronization are ensured' }
  ];

  const architectures = [
    {
      model: 'DocTamper (DTD) & SegFormer',
      task: 'Text Tampering',
      desc: 'Pixel-level semantic segmentation identifying altered digits, baseline jitter, forged expiry dates, and inpainting artifacts.'
    },
    {
      model: 'YOLOv8-Seg',
      task: 'Stamp Forgery',
      desc: 'Instance segmentation verifying consular stamp sharpness, ink dispersion gradients, and rosette guilloche pattern consistency.'
    },
    {
      model: 'ArcFace / InsightFace',
      task: 'Face Match',
      desc: 'Additive Angular Margin Loss mapping facial features to invariant 512-dimensional unit hyperspheres for cosine similarity.'
    },
    {
      model: 'MiniFASNet',
      task: 'Anti-Spoofing Liveness',
      desc: '3D passive liveness detector capturing high-frequency Moire screen reflection, photo print texture boundaries, and eye motion.'
    },
    {
      model: 'ELA & SRM Filters',
      task: 'Splicing Detection',
      desc: 'Error Level Analysis and Spatial Rich Model high-pass filters quantifying compression variance to expose copy-paste seams.'
    }
  ];

  const techStack = [
    { name: 'Python', role: 'Core engine for ICAO 9303 checksum validation, OCR parsing, forensic image analysis (ELA/SRM), and biometric verification.' },
    { name: 'Flutter', role: 'Lightweight mobile app for on-ground patrol and remote land border personnel to scan documents offline/online.' },
    { name: 'React', role: 'High-speed, responsive command console for border security officers displaying real-time risk scores and forensic heatmaps.' },
    { name: 'Hyperledger Fabric', role: 'Private, permissioned blockchain for secure, decentralized synchronization of revoked visas, blacklists, and forensic audit trails.' },
    { name: 'PyTorch + OpenCV + Whisper', role: 'Document preprocessing, perspective correction, MRZ/VIZ text extraction, and forensic deep learning pipelines.' },
    { name: 'FastAPI', role: 'Ultra-low latency (<2s) async REST API orchestrating OCR, validation, tampering detection, and biometric matching.' },
    { name: 'CVAT', role: 'Tool for data labeling and annotation for training YOLOv8 models.' },
    { name: 'OAuth2 + JWT', role: 'For authentication and secure user sessions.' },
    { name: 'PostgreSQL', role: 'Secure, stable, scalable relational DB.' },
    { name: 'Docker + K3s', role: 'Containerization and packages backend and AI models securely.' }
  ];

  return (
    <div className="space-y-8">
      
      {/* Back button */}
      <div className="flex items-center space-x-3 border-b border-[#D8E5DF] pb-4">
        <button
          onClick={onBack}
          className="p-2 rounded-full bg-white border border-[#D1DCD6] hover:bg-slate-100 text-[#4A5B53] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-serif text-[#192520]">Methodology & Technical Approach</h1>
          <p className="text-xs text-[#61726A]">Team Hacknova · Problem Statement ID 26188 (Slide 4 & 5)</p>
        </div>
      </div>

      {/* Methodology (Gears Pipeline from Slide 4) */}
      <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D1DCD6] space-y-6">
        <div>
          <span className="text-[10px] font-mono text-[#2D5A46] uppercase tracking-wider block font-bold">SLIDE 4 METHODOLOGY</span>
          <h2 className="text-xl font-serif text-[#192520] mt-1">Seven-Stage Methodology Pipeline</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {gears.map((g, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white border border-[#D1DCD6] text-xs font-sans flex flex-col justify-between">
              <div className="font-bold text-[#192520] text-xs mb-1">{g.name}</div>
              <p className="text-[11px] text-[#61726A] leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI & Forensic Architectures from Slide 5 */}
      <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D1DCD6] space-y-6">
        <div>
          <span className="text-[10px] font-mono text-[#2D5A46] uppercase tracking-wider block font-bold">SLIDE 5 ARCHITECTURES</span>
          <h2 className="text-xl font-serif text-[#192520] mt-1">Deep Learning & Computer Vision Models</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {architectures.map((arch, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-[#D1DCD6] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#192520]">{arch.model}</span>
                <span className="text-[10px] font-mono bg-[#E8EFEA] text-[#2D5A46] px-2.5 py-0.5 rounded-full font-semibold">{arch.task}</span>
              </div>
              <p className="text-xs text-[#4A5B53] leading-relaxed">{arch.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Approach Stack from Slide 5 */}
      <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D1DCD6] space-y-6">
        <div>
          <span className="text-[10px] font-mono text-[#2D5A46] uppercase tracking-wider block font-bold">SLIDE 5 FULL STACK</span>
          <h2 className="text-xl font-serif text-[#192520] mt-1">Core Technology Stack</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {techStack.map((tech, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white border border-[#D1DCD6] flex items-start space-x-3">
              <span className="font-bold text-[#192520] shrink-0 min-w-[120px]">{tech.name}:</span>
              <span className="text-[#4A5B53] text-xs leading-relaxed">{tech.role}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
