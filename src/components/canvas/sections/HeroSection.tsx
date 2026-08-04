import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
  onSelectElement?: (elementId: string, currentText: string, fieldName: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  section,
  palette,
  fontPairing,
  onSelectElement
}) => {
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
      className="relative overflow-hidden py-24 md:py-36 px-6 border-b border-white/5 bg-gradient-to-b from-transparent via-[#121118]/40 to-transparent"
    >
      {/* Background ambient lighting glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[140px] opacity-20"
        style={{ background: `radial-gradient(circle, ${palette.accent} 0%, transparent 70%)` }}
      />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        {/* Badge */}
        {section.badge && (
          <div
            onClick={() => onSelectElement?.(section.id, section.badge || '', 'badge')}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8 cursor-pointer transition hover:scale-105"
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

        {/* Hero Title */}
        <h1
          onClick={() => onSelectElement?.(section.id, section.title, 'title')}
          className={`${headerFontClass} text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.08] cursor-pointer hover:opacity-90 transition`}
          style={{ color: palette.textPrimary }}
        >
          {section.title}
        </h1>

        {/* Hero Subtitle */}
        {section.subtitle && (
          <p
            onClick={() => onSelectElement?.(section.id, section.subtitle || '', 'subtitle')}
            className="max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl font-light mb-10 leading-relaxed cursor-pointer hover:opacity-80 transition"
            style={{ color: palette.textSecondary }}
          >
            {section.subtitle}
          </p>
        )}

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {section.primaryCtaText && (
            <a
              href={section.primaryCtaLink || '#'}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-semibold text-base shadow-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 group"
              style={{
                backgroundColor: palette.accent,
                color: palette.primary,
                boxShadow: `0 10px 30px ${palette.accent}30`,
              }}
            >
              <span>{section.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          )}

          {section.secondaryCtaText && (
            <a
              href={section.secondaryCtaLink || '#'}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-medium text-base border transition-all duration-300 hover:bg-white/5 active:scale-95"
              style={{
                borderColor: palette.border,
                color: palette.textPrimary,
              }}
            >
              <span>{section.secondaryCtaText}</span>
            </a>
          )}
        </div>

        {/* Hero Heroic Imagery / Showcase */}
        {section.image && (
          <div className="relative rounded-2xl p-2 border shadow-2xl backdrop-blur-xl group overflow-hidden" style={{ borderColor: palette.border, backgroundColor: palette.cardBg }}>
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-40 z-10 pointer-events-none" />
            <img
              src={section.image}
              alt={section.title}
              className="w-full h-[360px] sm:h-[500px] md:h-[620px] object-cover rounded-xl transition-transform duration-700 group-hover:scale-[1.01]"
            />
          </div>
        )}
      </div>
    </section>
  );
};
