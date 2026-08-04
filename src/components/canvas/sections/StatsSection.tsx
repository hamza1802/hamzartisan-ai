import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';

interface StatsSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ section, palette, fontPairing }) => {
  const getHeaderFontClass = () => {
    switch (fontPairing) {
      case 'playfair-inter': return 'font-serif-header';
      case 'syne-jakarta': return 'font-syne-header';
      case 'cormorant-outfit': return 'font-cormorant-header';
      case 'space-mono': return 'font-space-header';
      case 'italiana-sans': return 'font-italiana-header';
      default: return 'font-serif-header';
    }
  };

  const headerFontClass = getHeaderFontClass();

  return (
    <section id={section.id} className="py-20 px-6 border-b border-white/5 relative bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {(section.items || []).map((item, idx) => (
            <div key={item.id || idx} className="pt-6 md:pt-0 md:px-8 text-center first:pt-0 first:px-0">
              <div
                className={`${headerFontClass} text-4xl sm:text-6xl font-extrabold tracking-tight mb-2`}
                style={{ color: palette.accent }}
              >
                {item.statNumber || '100%'}
              </div>
              <div
                className="text-base font-semibold mb-1"
                style={{ color: palette.textPrimary }}
              >
                {item.title}
              </div>
              <div
                className="text-xs uppercase tracking-widest font-mono"
                style={{ color: palette.textSecondary }}
              >
                {item.statLabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
