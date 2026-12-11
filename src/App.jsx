import React, { useState } from 'react';
import Header from './components/Header';
import DealynHero from './components/DealynHero';
import StackedDeckContainer from './components/StackedDeckContainer';
import VerificationStudio from './components/VerificationStudio';
import HowItWorksView from './components/HowItWorksView';
import MethodologyView from './components/MethodologyView';
import PastScreeningsView from './components/PastScreeningsView';
import OfficialReportModal from './components/OfficialReportModal';
import TechStackModal from './components/TechStackModal';
import ModelBenchmarksModal from './components/ModelBenchmarksModal';

import { initialBlockchainLedger, createNewAuditBlock } from './services/blockchainLedger';
import { SAMPLE_DOSSIERS } from './data/sampleDossiers';
import { BORDER_CHECKPOINTS } from './data/mockCases';

export default function App() {
  // Navigation: 'VERIFY' (default) | 'HOW_IT_WORKS' | 'METHODOLOGY' | 'HISTORY'
  const [currentView, setCurrentView] = useState('VERIFY');
  const [activeCheckpoint, setActiveCheckpoint] = useState(BORDER_CHECKPOINTS[0]);
  const [blockchainLedger, setBlockchainLedger] = useState(initialBlockchainLedger);

  // Modals & Active Report Case
  const [showReportModal, setShowReportModal] = useState(false);
  const [showTechStackModal, setShowTechStackModal] = useState(false);
  const [showBenchmarksModal, setShowBenchmarksModal] = useState(false);
  const [reportCase, setReportCase] = useState(SAMPLE_DOSSIERS[1]); // Default to Vikramaditya (tampered case, rich forensic demo)

  // Officer Info (Ministry of Home Affairs / Bureau of Immigration)
  const officer = {
    id: 'MHA-INSP-7741',
    name: 'Insp. R. K. Verma',
    division: 'Bureau of Immigration (BoI) Enforcement'
  };

  // Called when officer commits a screening decision
  const handleScreeningCompleted = async (dossier, decision) => {
    const prevBlock = blockchainLedger[blockchainLedger.length - 1];
    const incidentData = {
      travellerName: dossier.travellerName,
      docNumber: dossier.docNumber,
      checkpoint: activeCheckpoint.name,
      officerId: officer.id,
      riskScore: dossier.riskScore
    };

    const newBlock = await createNewAuditBlock(
      prevBlock, 
      incidentData, 
      decision, 
      `Screening verified at ${activeCheckpoint.name}. Risk Score: ${dossier.riskScore}/100.`
    );
    
    setBlockchainLedger(prev => [...prev, newBlock]);
    setReportCase(dossier);
  };

  const handleOpenReport = (dossier) => {
    if (dossier) setReportCase(dossier);
    setShowReportModal(true);
  };

  const scrollToStudio = () => {
    const el = document.getElementById('verification-studio-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#193B2C] selection:text-white">
      
      {/* Top Navbar with Brand SIH 2026, View Navigation, Gate Selector & Official Dossier Pill */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        activeCheckpoint={activeCheckpoint}
        setActiveCheckpoint={setActiveCheckpoint}
        onOpenReport={() => setShowReportModal(true)}
        onOpenBenchmarks={() => setShowBenchmarksModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Verification Studio View with Dealyn-Inspired Display Hero */}
        {currentView === 'VERIFY' && (
          <div className="space-y-6">
            
            {/* Dealyn Dribbble-Style Hero (SIH + 3D Tilted Indian Document + 2026 + Floating Pills) */}
            <DealynHero 
              onStartVerification={scrollToStudio}
              onOpenBenchmarks={() => setShowBenchmarksModal(true)}
              onOpenReport={handleOpenReport}
              onSelectCase={(dossier) => setReportCase(dossier)}
            />

            {/* Interactive Screening Studio wrapped inside Stacked Layer Deck */}
            <div id="verification-studio-section" className="pt-4">
              <StackedDeckContainer>
                <div className="border-b border-[#D8E5DF] pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#23533E] font-bold uppercase tracking-wider block">
                      INCIDENT SCREENING WORKFLOW (SLIDE 4)
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-[#0F1F17] mt-0.5">
                      Live Document & Biometric Verification Studio
                    </h2>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowBenchmarksModal(true)}
                      className="px-3 py-1.5 rounded-full bg-[#E8EFEA] hover:bg-[#D4E2D9] text-[#193B2C] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Model Accuracy Specs
                    </button>
                    <button
                      onClick={() => handleOpenReport(reportCase)}
                      className="btn-pill-primary px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      View Report
                    </button>
                  </div>
                </div>

                <VerificationStudio
                  onScreeningCompleted={handleScreeningCompleted}
                  onOpenReport={handleOpenReport}
                />
              </StackedDeckContainer>
            </div>

          </div>
        )}

        {/* How It Works View (Slide 2 & 3 of PPT) */}
        {currentView === 'HOW_IT_WORKS' && (
          <StackedDeckContainer>
            <HowItWorksView onBack={() => setCurrentView('VERIFY')} />
          </StackedDeckContainer>
        )}

        {/* AI Methodology View (Slide 4 & 5 of PPT) */}
        {currentView === 'METHODOLOGY' && (
          <StackedDeckContainer>
            <MethodologyView onBack={() => setCurrentView('VERIFY')} />
          </StackedDeckContainer>
        )}

        {/* Past Screenings & Blockchain Ledger View (Slide 4 Step 16) */}
        {currentView === 'HISTORY' && (
          <StackedDeckContainer>
            <PastScreeningsView
              onBack={() => setCurrentView('VERIFY')}
              ledger={blockchainLedger}
              onOpenReportForTraveller={handleOpenReport}
            />
          </StackedDeckContainer>
        )}

      </main>

      {/* Clean Editorial Industry-Grade Footer */}
      <footer className="border-t border-[#D3E0D8]/80 bg-white/60 backdrop-blur-md py-6 text-xs text-[#6E8478] font-sans mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-bold text-[#0F1F17]">NETRA AI</span>
            <span>·</span>
            <span>Problem Statement ID 26188</span>
            <span>·</span>
            <span>Ministry of Home Affairs</span>
            <span>·</span>
            <span className="font-semibold text-[#193B2C]">Team Hacknova</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] text-[#6E8478]">
            <span className="italic">"Be The Noor - Illuminate The Way"</span>
            <span>·</span>
            <button
              onClick={() => setShowBenchmarksModal(true)}
              className="text-[#193B2C] hover:underline font-bold cursor-pointer"
            >
              Model Benchmarks (96.8%)
            </button>
            <span>·</span>
            <button
              onClick={() => setShowTechStackModal(true)}
              className="text-[#193B2C] hover:underline font-bold cursor-pointer"
            >
              Architecture Matrix
            </button>
          </div>

        </div>
      </footer>

      {/* Official Printable MHA Dossier Modal */}
      <OfficialReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        activeCase={reportCase}
        activeCheckpoint={activeCheckpoint}
      />

      {/* AI Model Accuracy & Benchmarks Modal (Answers User's Model Training Question!) */}
      <ModelBenchmarksModal
        isOpen={showBenchmarksModal}
        onClose={() => setShowBenchmarksModal(false)}
      />

      {/* Technical Architecture Modal */}
      <TechStackModal
        isOpen={showTechStackModal}
        onClose={() => setShowTechStackModal(false)}
      />

    </div>
  );
}
