import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, Quote } from 'lucide-react';

interface TestimonialsSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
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
    <section id={section.id} className="py-24 px-6 border-b border-white/5 relative bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(section.items || []).map((item, idx) => (
            <div
              key={item.id || idx}
              className="relative p-10 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: palette.cardBg,
                borderColor: palette.border,
              }}
            >
              <Quote className="w-10 h-10 mb-6 opacity-30" style={{ color: palette.accent }} />
              <p
                className={`${headerFontClass} text-xl sm:text-2xl font-light italic mb-8 leading-relaxed`}
                style={{ color: palette.textPrimary }}
              >
                "{item.description}"
              </p>
              <div>
                <div className="font-bold text-base" style={{ color: palette.textPrimary }}>
                  {item.title}
                </div>
                <div className="text-xs font-mono" style={{ color: palette.textSecondary }}>
                  {item.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
