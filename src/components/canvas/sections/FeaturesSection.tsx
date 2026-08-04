import React from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Sparkles, Shield, Zap, Box, Sun, Cpu, Terminal, Lock, Disc, Radio, Leaf, Droplet } from 'lucide-react';

interface FeaturesSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
  onSelectElement?: (elementId: string, currentText: string, fieldName: string) => void;
}

const ICON_MAP: Record<string, any> = {
  Sparkles, Shield, Zap, Box, Sun, Cpu, Terminal, Lock, Disc, Radio, Leaf, Droplet
};

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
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
    <section id={section.id} className="py-24 px-6 border-b border-white/5 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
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
            onClick={() => onSelectElement?.(section.id, section.title, 'title')}
            className={`${headerFontClass} text-3xl sm:text-5xl font-bold tracking-tight mb-6 cursor-pointer hover:opacity-90 transition`}
            style={{ color: palette.textPrimary }}
          >
            {section.title}
          </h2>
          {section.subtitle && (
            <p
              className="text-lg font-light leading-relaxed"
              style={{ color: palette.textSecondary }}
            >
              {section.subtitle}
            </p>
          )}
        </div>

        {/* Bento / Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(section.items || []).map((item, idx) => {
            const IconComp = (item.icon && ICON_MAP[item.icon]) ? ICON_MAP[item.icon] : Sparkles;
            return (
              <div
                key={item.id || idx}
                className="group relative rounded-2xl p-8 border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
                style={{
                  backgroundColor: palette.cardBg,
                  borderColor: palette.border,
                }}
              >
                {/* Accent glow line on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}, transparent)` }}
                />

                {item.image && (
                  <div className="mb-6 overflow-hidden rounded-xl h-48 border" style={{ borderColor: palette.border }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-colors duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${palette.accent}12`,
                    borderColor: `${palette.accent}40`,
                    color: palette.accent,
                  }}
                >
                  <IconComp className="w-6 h-6" />
                </div>

                <h3
                  className={`${headerFontClass} text-xl font-bold mb-3`}
                  style={{ color: palette.textPrimary }}
                >
                  {item.title}
                </h3>

                {item.subtitle && (
                  <div
                    className="text-xs font-semibold uppercase tracking-wider mb-3"
                    style={{ color: palette.accent }}
                  >
                    {item.subtitle}
                  </div>
                )}

                <p
                  className="text-sm font-light leading-relaxed"
                  style={{ color: palette.textSecondary }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
