import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  section,
  palette,
  fontPairing,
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
    <section id={section.id} className="py-24 px-6 border-b border-white/5 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          {section.badge && (
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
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
            className={`${headerFontClass} text-3xl sm:text-5xl font-bold tracking-tight mb-6`}
            style={{ color: palette.textPrimary }}
          >
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="text-lg font-light leading-relaxed" style={{ color: palette.textSecondary }}>
              {section.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {(section.items || []).map((item, idx) => (
            <div
              key={item.id || idx}
              className={`relative p-10 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                item.highlight ? 'ring-2' : ''
              }`}
              style={{
                backgroundColor: item.highlight ? `${palette.accent}08` : palette.cardBg,
                borderColor: item.highlight ? palette.accent : palette.border,
                //@ts-ignore
                ringColor: item.highlight ? palette.accent : 'transparent',
              }}
            >
              {item.highlight && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold"
                  style={{ backgroundColor: palette.accent, color: palette.primary }}
                >
                  Most Requested
                </div>
              )}

              <div>
                <h3 className={`${headerFontClass} text-2xl font-bold mb-4`} style={{ color: palette.textPrimary }}>
                  {item.title}
                </h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className={`${headerFontClass} text-4xl sm:text-5xl font-extrabold`} style={{ color: palette.accent }}>
                    {item.price || '$0'}
                  </span>
                  <span className="text-sm font-mono" style={{ color: palette.textSecondary }}>
                    / {item.period || 'project'}
                  </span>
                </div>
                <p className="text-sm font-light leading-relaxed mb-8" style={{ color: palette.textSecondary }}>
                  {item.description}
                </p>
              </div>

              <a
                href={item.ctaLink || '#'}
                className="w-full py-4 rounded-xl font-semibold text-center text-sm transition-all duration-300 hover:opacity-90 active:scale-98 flex items-center justify-center gap-2"
                style={{
                  backgroundColor: item.highlight ? palette.accent : 'rgba(255,255,255,0.06)',
                  color: item.highlight ? palette.primary : palette.textPrimary,
                  border: item.highlight ? 'none' : `1px solid ${palette.border}`,
                }}
              >
                <span>{item.ctaText || 'Get Started'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
