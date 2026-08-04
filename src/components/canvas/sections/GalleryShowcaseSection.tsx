import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, ExternalLink } from 'lucide-react';

interface GalleryShowcaseSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
}

export const GalleryShowcaseSection: React.FC<GalleryShowcaseSectionProps> = ({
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

        {/* Gallery Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {(section.items || []).map((item, idx) => (
            <div
              key={item.id || idx}
              className="group relative rounded-2xl overflow-hidden border transition-all duration-500 hover:shadow-2xl"
              style={{
                backgroundColor: palette.cardBg,
                borderColor: palette.border,
              }}
            >
              {item.image && (
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-80" />
                  {item.tag && (
                    <span
                      className="absolute top-4 right-4 text-xs font-mono px-3 py-1 rounded-full uppercase border backdrop-blur-md"
                      style={{
                        backgroundColor: `${palette.primary}cc`,
                        borderColor: palette.accent,
                        color: palette.accent,
                      }}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className={`${headerFontClass} text-2xl font-bold`} style={{ color: palette.textPrimary }}>
                    {item.title}
                  </h3>
                  <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: palette.accent }} />
                </div>
                {item.subtitle && (
                  <div className="text-xs font-mono mb-3" style={{ color: palette.accent }}>
                    {item.subtitle}
                  </div>
                )}
                <p className="text-sm font-light leading-relaxed" style={{ color: palette.textSecondary }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
