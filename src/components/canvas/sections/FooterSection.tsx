import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';

interface FooterSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ section, palette, fontPairing }) => {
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
    <footer id={section.id} className="py-20 px-6 border-t border-white/10 relative bg-[#060608]">
      <div className="max-w-6xl mx-auto text-center">
        <h3
          className={`${headerFontClass} text-3xl sm:text-4xl font-bold tracking-wider uppercase mb-3`}
          style={{ color: palette.accent }}
        >
          {section.title}
        </h3>
        {section.subtitle && (
          <p className="text-sm font-mono tracking-widest uppercase mb-8" style={{ color: palette.textSecondary }}>
            {section.subtitle}
          </p>
        )}
        <div className="w-24 h-px mx-auto mb-8" style={{ backgroundColor: palette.border }} />
        <p className="text-xs font-mono" style={{ color: `${palette.textSecondary}80` }}>
          {section.description}
        </p>
      </div>
    </footer>
  );
};
