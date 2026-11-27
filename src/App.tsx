import React, { useState, useEffect, useCallback } from 'react';
import { TabType, AnalysisResult, SamplePhoto, ColorSwatch } from './types';
import { Navigation } from './components/Navigation';
import { HomeScreen } from './components/HomeScreen';
import { AiToolScreen } from './components/AiToolScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { VirtualTryOnModal } from './components/VirtualTryOnModal';
import { DisqusComments } from './components/DisqusComments';
import { LegalPages } from './components/LegalPages';
import { Footer } from './components/Footer';
import { SEASONAL_PALETTES } from './data/seasonalPalettes';

const PATH_TO_TAB: Record<string, TabType> = {
  '/': 'home',
  '/ai-tool': 'aitool',
  '/results': 'results',
  '/privacy': 'privacy',
  '/privacy-policy': 'privacy',
  '/terms': 'terms',
  '/terms-of-service': 'terms',
  '/about': 'about',
  '/contact': 'contact',
};

const TAB_TO_PATH: Record<TabType, string> = {
  home: '/',
  aitool: '/ai-tool',
  results: '/results',
  privacy: '/privacy',
  terms: '/terms',
  about: '/about',
  contact: '/contact',
};

const TAB_TITLES: Record<TabType, string> = {
  home: 'AI Colour Analysis | Discover Your Personal Colour Season | HueAI',
  aitool: 'AI Colour Analysis Tool | HueAI',
  results: 'Your Seasonal Colour Palette Results | HueAI',
  privacy: 'Privacy Policy | HueAI',
  terms: 'Terms of Service | HueAI',
  about: 'About HueAI | AI Colour Analysis',
  contact: 'Contact | HueAI',
};

function getInitialTabFromUrl(): TabType {
  if (typeof window === 'undefined') return 'home';
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_TAB[normalizedPath] || 'home';
}

export default function App() {
  const [activeTab, setActiveTabState] = useState<TabType>(getInitialTabFromUrl);
  const [selectedSample, setSelectedSample] = useState<SamplePhoto | null>(null);
  const [hasCompletedAnalysis, setHasCompletedAnalysis] = useState<boolean>(false);

  // Default initial analysis state
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>(
    SEASONAL_PALETTES['Warm Autumn']
  );

  // Modals state
  const [activeTryOnSwatch, setActiveTryOnSwatch] = useState<ColorSwatch | null>(null);

  const navigateToTab = useCallback((tab: TabType) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      const targetPath = TAB_TO_PATH[tab] || '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab }, '', targetPath);
      }
      document.title = TAB_TITLES[tab];
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.title = TAB_TITLES[activeTab];

    const handlePopState = () => {
      const nextTab = getInitialTabFromUrl();
      setActiveTabState(nextTab);
      document.title = TAB_TITLES[nextTab];
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab]);

  // Selecting a sample from home
  const handleSelectSampleFromHome = (sample: SamplePhoto) => {
    setSelectedSample(sample);
    navigateToTab('aitool');
  };

  // Complete analysis from AI Tool screen
  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setHasCompletedAnalysis(true);
    navigateToTab('results');
  };

  const isLegalPage =
    activeTab === 'privacy' ||
    activeTab === 'terms' ||
    activeTab === 'about' ||
    activeTab === 'contact';

  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#111c2d] flex flex-col font-body selection:bg-[#7c3aed] selection:text-white">
      {/* Top Header Navigation */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={navigateToTab}
        hasCompletedAnalysis={hasCompletedAnalysis}
      />

      {/* View Screens */}
      <div className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeScreen
            setActiveTab={navigateToTab}
            onSelectSamplePhoto={handleSelectSampleFromHome}
          />
        )}

        {activeTab === 'aitool' && (
          <AiToolScreen
            onAnalysisComplete={handleAnalysisComplete}
            selectedSample={selectedSample}
          />
        )}

        {activeTab === 'results' && (
          <ResultsScreen
            analysis={analysisResult}
            onOpenVirtualTryOn={(swatch) => setActiveTryOnSwatch(swatch)}
            setActiveTab={navigateToTab}
          />
        )}

        {isLegalPage && (
          <LegalPages page={activeTab} onNavigate={navigateToTab} />
        )}
      </div>

      {/* Disqus Comments Section (shown on tool/content views) */}
      {!isLegalPage && <DisqusComments />}

      {/* Site Footer with Privacy Policy, Terms, About, Contact */}
      <Footer onNavigate={navigateToTab} />

      {/* Interactive Modals */}
      {activeTryOnSwatch && (
        <VirtualTryOnModal
          swatch={activeTryOnSwatch}
          onClose={() => setActiveTryOnSwatch(null)}
          photoUrl={analysisResult.photoUrl}
        />
      )}
    </div>
  );
}
