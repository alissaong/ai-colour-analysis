import React, { useState } from 'react';
import { TabType, SamplePhoto } from '../types';
import { AdSenseBanner } from './AdSenseBanner';
import { SEASON_GROUPS, SEASONAL_PALETTES } from '../data/seasonalPalettes';

interface HomeScreenProps {
  setActiveTab: (tab: TabType) => void;
  onSelectSamplePhoto?: (sample: SamplePhoto) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  setActiveTab,
}) => {
  const [previewSeason, setPreviewSeason] = useState<string>('Warm Autumn');
  const selectedPalette = SEASONAL_PALETTES[previewSeason] || SEASONAL_PALETTES['Warm Autumn'];

  return (
    <div className="w-full pb-24 md:pb-12">
      {/* Hero Section */}
      <header className="relative w-full min-h-[75vh] flex flex-col items-center justify-center px-6 pt-8 pb-12 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0 bg-[#F8FAFC]">
          <img
            src="https://lh3.googleusercontent.com/aida/AP1WRLv5PhwyEAXx5JBy7r1ErMkmGzQLO1iqP958mEd4ZHCLzratg9BEb5et6ImpQw_MtcxuVBG-v9ryDDX7XgqPRE5AUMeWzLsBJBVkR1_Ux751ozss3VryBDGtBNOUFuSWATXDSfZLXpAyybeWOBmOvxeoTXnHB2YSenvkiLqdf3Mx0Yp5_PsGYK8q6L6OfIS9T6mi3cXaquYPfOsNUusKFzob8tI6PdchaE29Tm1aagfLMfXbn7HcQSS9Bow"
            alt="HueAI AI 12-Season Personal Colour Analysis Showcase"
            className="w-full h-full object-cover opacity-70 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f9f9ff]/40 via-[#f9f9ff]/80 to-[#f9f9ff]"></div>
        </div>

        <div className="relative z-10 w-full max-w-lg mx-auto text-center flex flex-col items-center gap-6 mt-4">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-[#630ed4] font-bold text-xs tracking-wider shadow-sm border border-[#7c3aed]/20">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              flare
            </span>
            The #1 Free AI Color Analysis Tool
          </div>

          {/* Main Heading */}
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#111c2d] leading-tight tracking-tight">
            AI Colour Analysis | Discover Your Personal Colour Season
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#4a4455] max-w-md leading-relaxed font-normal">
            Get your instant 12-season personal colour palette and tailored wardrobe swatches in less than 60 seconds.
          </p>

          {/* Action CTA */}
          <div className="flex flex-col w-full gap-3.5 mt-2">
            <button
              onClick={() => setActiveTab('aitool')}
              className="w-full h-14 bg-[#630ed4] text-white rounded-full font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-[#630ed4]/25 hover:shadow-xl hover:bg-[#5209b5] transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Find My Colors Free
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </header>

      {/* Google AdSense Banner */}
      <div className="max-w-3xl mx-auto px-6 mb-8">
        <AdSenseBanner slotId="8827163821" className="bg-white/60 p-2 rounded-xl border border-[#ede0ff]" />
      </div>

      {/* How it Works Section */}
      <section className="py-8 px-6 w-full max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-center text-[#111c2d] mb-8">Your Personal Color Journey</h2>

        <div className="grid grid-cols-1 gap-6 relative">
          {/* Step 1 */}
          <div className="flex items-start gap-5 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shrink-0 font-bold text-lg shadow-md border-2 border-[#f9f9ff]">
              1
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-base text-[#111c2d] mb-1">Take a Selfie</h3>
              <p className="text-sm text-[#4a4455] leading-relaxed">Upload a clear photo in natural lighting</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-5 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#e7eeff] text-[#7c3aed] flex items-center justify-center shrink-0 font-bold text-lg shadow-sm border-2 border-[#f9f9ff]">
              2
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-base text-[#111c2d] mb-1">AI Analysis</h3>
              <p className="text-sm text-[#4a4455] leading-relaxed">Our AI identifies your unique skin undertone and contrast</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-5 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#e7eeff] text-[#7c3aed] flex items-center justify-center shrink-0 font-bold text-lg shadow-sm border-2 border-[#f9f9ff]">
              3
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-base text-[#111c2d] mb-1">Get Your Palette</h3>
              <p className="text-sm text-[#4a4455] leading-relaxed">Receive your seasonal color type and custom palettes</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start gap-5 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#e7eeff] text-[#7c3aed] flex items-center justify-center shrink-0 font-bold text-lg shadow-sm border-2 border-[#f9f9ff]">
              4
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-base text-[#111c2d] mb-1">Shop &amp; Style Confidently</h3>
              <p className="text-sm text-[#4a4455] leading-relaxed">Use your palette for perfect outfit and makeup matches</p>
            </div>
          </div>
        </div>
      </section>

      {/* Season-Matched Outfit Ideas Explorer Section */}
      <section className="py-10 px-6 w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ede0ff] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ede0ff] text-[#630ed4] text-xs font-bold uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-[16px]">checkroom</span> Outfit Inspiration
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#111c2d]">
                Browse Season-Matched Outfit Ideas
              </h2>
              <p className="text-xs sm:text-sm text-[#4a4455] mt-1">
                Explore curated clothing color combinations and styling ideas for all 12 seasons
              </p>
            </div>

            <button
              onClick={() => setActiveTab('aitool')}
              className="self-start md:self-auto px-5 py-2.5 bg-[#630ed4] text-white rounded-full font-bold text-xs shadow-sm hover:bg-[#5209b5] transition-all flex items-center gap-1.5"
            >
              Get My Custom Outfit Match →
            </button>
          </div>

          {/* Season Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 hide-scrollbar border-b border-[#f0f3ff]">
            {Object.keys(SEASONAL_PALETTES).map((seasonKey) => (
              <button
                key={seasonKey}
                onClick={() => setPreviewSeason(seasonKey)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  previewSeason === seasonKey
                    ? 'bg-[#7c3aed] text-white shadow-xs'
                    : 'bg-[#f0f3ff] text-[#4a4455] hover:bg-[#ede0ff] hover:text-[#630ed4]'
                }`}
              >
                {seasonKey}
              </button>
            ))}
          </div>

          {/* Selected Season Outfit Ideas Display */}
          <div className="bg-[#f8f6ff] p-5 rounded-2xl border border-[#ede0ff]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#111c2d] flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#7c3aed]"></span>
                {selectedPalette.season} Outfit Styling Guide
              </h3>
              <a
                href={`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(selectedPalette.season + ' outfit ideas palette')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#7c3aed] hover:underline flex items-center gap-1"
              >
                View on Pinterest <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>

            {selectedPalette.outfitIdeas && selectedPalette.outfitIdeas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {selectedPalette.outfitIdeas.map((idea, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl shadow-2xs border border-[#ede0ff]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#630ed4]">{idea.style}</span>
                      <div className="flex gap-1">
                        {idea.colors.map((c, i) => (
                          <span
                            key={i}
                            className="w-4 h-4 rounded-full border border-black/10 inline-block"
                            style={{ backgroundColor: c }}
                          ></span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#4a4455] font-medium">{idea.tip}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#666] mb-4">Harmonious color combinations curated for {selectedPalette.season}.</p>
            )}

            {/* Best Palette Swatch Row */}
            <div className="bg-white p-3 rounded-xl border border-[#ede0ff]">
              <span className="block text-[11px] font-bold text-[#666] uppercase tracking-wider mb-2">
                Recommended Palette Swatches:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedPalette.bestColors.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="flex items-center gap-1.5 bg-[#f8f9fc] px-2.5 py-1 rounded-lg border border-black/5"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full inline-block border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    ></span>
                    <span className="text-[11px] font-bold text-[#111c2d]">{swatch.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crawlable SEO Content Section */}
      <section className="py-12 px-6 w-full max-w-4xl mx-auto border-t border-[#ede0ff]/60 mt-8">
        <div className="flex flex-col gap-10 text-[#111c2d]">
          {/* Article Header */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111c2d] mb-3">
              Understanding AI 12-Season Personal Colour Analysis
            </h2>
            <p className="text-sm sm:text-base text-[#4a4455] leading-relaxed">
              Discover how AI technology decodes your unique skin undertone, facial contrast, and natural features to deliver instant 12-season color recommendations.
            </p>
          </div>

          {/* Grid: What is HueAI & How it Works */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#ede0ff] shadow-xs">
              <h3 className="text-lg font-bold text-[#630ed4] mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                What is HueAI Colour Analysis?
              </h3>
              <p className="text-xs sm:text-sm text-[#4a4455] leading-relaxed">
                HueAI is an advanced personal styling tool that classifies your portrait into one of the 12 classic seasonal color types (Spring, Summer, Autumn, and Winter variations). By analyzing your facial photograph using deep learning neural networks, HueAI determines whether your natural coloring is warm, cool, muted, or vibrant.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#ede0ff] shadow-xs">
              <h3 className="text-lg font-bold text-[#630ed4] mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">palette</span>
                What is a Personal Colour Season?
              </h3>
              <p className="text-xs sm:text-sm text-[#4a4455] leading-relaxed">
                A personal colour season defines the palette of shades that naturally harmonize with your skin’s undertones, eyes, and hair. Wearing your seasonal palette enhances your complexion, brightens your gaze, and minimizes facial shadows without relying on heavy makeup.
              </p>
            </div>
          </div>

          {/* 12 Seasons Overview */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#ede0ff] shadow-xs">
            <h3 className="text-xl font-bold text-[#111c2d] mb-4">
              The 12 Seasonal Colour Archetypes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#fffaf0] border border-[#f7d19c]">
                <h4 className="font-bold text-sm text-[#8c4b00] mb-1">Spring Seasons</h4>
                <p className="text-xs text-[#5c3e18]">Light Spring, Warm Spring, Clear Spring. Characterized by warm, luminous, and bright undertones.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#f0f7ff] border border-[#b8daff]">
                <h4 className="font-bold text-sm text-[#004085] mb-1">Summer Seasons</h4>
                <p className="text-xs text-[#1c3d5a]">Light Summer, Cool Summer, Soft Summer. Gentle, cool, and soft muted tones that complement delicate complexions.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#fff7f5] border border-[#f5c6cb]">
                <h4 className="font-bold text-sm text-[#721c24] mb-1">Autumn Seasons</h4>
                <p className="text-xs text-[#491217]">Soft Autumn, Warm Autumn, Deep Autumn. Rich, golden, and earthy shades inspired by warm autumn leaves.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#d6d8db]">
                <h4 className="font-bold text-sm text-[#1b1e21] mb-1">Winter Seasons</h4>
                <p className="text-xs text-[#383d41]">Clear Winter, Cool Winter, Deep Winter. High contrast, cool, and vivid tones like icy blue, emerald, and dark plum.</p>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#ede0ff] shadow-xs">
            <h3 className="text-xl font-bold text-[#111c2d] mb-6 text-center">
              Frequently Asked Questions (FAQ)
            </h3>
            <div className="flex flex-col gap-4">
              <div className="border-b border-[#f0f3ff] pb-4">
                <h4 className="font-bold text-sm text-[#111c2d] mb-1">
                  How accurate is AI photo colour analysis?
                </h4>
                <p className="text-xs sm:text-sm text-[#4a4455] leading-relaxed">
                  HueAI uses Google Teachable Machine neural networks trained on expert color analysis standards. When taking or uploading a photo in natural daylight without filters, the classification delivers high fidelity results matching professional in-person drapes.
                </p>
              </div>

              <div className="border-b border-[#f0f3ff] pb-4">
                <h4 className="font-bold text-sm text-[#111c2d] mb-1">
                  Are my uploaded photos stored or kept private?
                </h4>
                <p className="text-xs sm:text-sm text-[#4a4455] leading-relaxed">
                  Your privacy is our priority. Photos are processed entirely client-side and temporary in-memory during analysis. No uploaded selfies are permanently stored or shared.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-sm text-[#111c2d] mb-1">
                  What recommendations will I receive?
                </h4>
                <p className="text-xs sm:text-sm text-[#4a4455] leading-relaxed">
                  Your result report includes your primary season, skin undertone, contrast level, best and worst clothing color swatches with hex codes, makeup recommendations (lipstick, blush, eyeshadow), outfit styling ideas, and digital virtual try-on drapes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

