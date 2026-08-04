import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ section, palette, fontPairing }) => {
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
    <section
      id={section.id}
      className="py-28 px-6 relative overflow-hidden text-center border-b border-white/5"
      style={{
        background: `radial-gradient(ellipse at bottom, ${palette.accent}15 0%, ${palette.primary} 70%)`,
      }}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {section.badge && (
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{
              backgroundColor: `${palette.accent}15`,
              color: palette.accent,
              border: `1px solid ${palette.accent}40`,
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{section.badge}</span>
          </div>
        )}

        <h2
          className={`${headerFontClass} text-4xl sm:text-6xl font-bold tracking-tight mb-6 leading-tight`}
          style={{ color: palette.textPrimary }}
        >
          {section.title}
        </h2>

        {section.subtitle && (
          <p
            className="text-lg sm:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: palette.textSecondary }}
          >
            {section.subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          {section.primaryCtaText && (
            <a
              href={section.primaryCtaLink || '#'}
              className="inline-flex items-center gap-3 px-10 py-4 rounded-xl font-semibold text-base shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-95 group"
              style={{
                backgroundColor: palette.accent,
                color: palette.primary,
                boxShadow: `0 12px 35px ${palette.accent}40`,
              }}
            >
              <span>{section.primaryCtaText}</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
