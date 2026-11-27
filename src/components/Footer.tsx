import React from 'react';
import { TabType } from '../types';

interface FooterProps {
  onNavigate: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, tab: TabType) => {
    e.preventDefault();
    onNavigate(tab);
  };

  return (
    <footer className="w-full bg-[#f0f3ff] border-t border-[#d8e3fb] pt-10 pb-28 md:pb-10 px-6 text-[#4a4455]">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                flare
              </span>
            </div>
            <div>
              <div className="font-bold text-base text-[#111c2d]">HueAI</div>
              <p className="text-xs text-[#4a4455]">
                AI-Powered 12-Season Personal Colour Analysis
              </p>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="hover:text-[#630ed4] transition-colors"
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, 'about')}
              className="hover:text-[#630ed4] transition-colors"
            >
              About
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-[#630ed4] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, 'terms')}
              className="hover:text-[#630ed4] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#630ed4] transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="border-t border-[#d8e3fb] pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#4a4455]">
          <p>
            &copy; {new Date().getFullYear()} HueAI. All rights reserved. Photos are processed privately without permanent storage.
          </p>
          <p>
            Contact:{' '}
            <a href="mailto:alissaosq@gmail.com" className="text-[#630ed4] font-semibold hover:underline">
              alissaosq@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
