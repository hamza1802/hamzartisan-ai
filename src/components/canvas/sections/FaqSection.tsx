import React, { useState } from 'react';
import type { SectionData, ColorPalette, FontPairing } from '../../../types/landingPage';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FaqSectionProps {
  section: SectionData;
  palette: ColorPalette;
  fontPairing: FontPairing;
  onSelectElement?: (elementId: string, currentText: string, fieldName: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  section,
  palette,
  fontPairing,
  onSelectElement
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const getHeaderFontClass = () => {
    switch (fontPairing) {
      case 'playfair-inter': return 'font-serif-header';
      case 'syne-jakarta': return 'font-syne-header';
      case 'cormorant-outfit': return 'font-cormorant-header';
      case 'space-mono': return 'font-space-header';
      case 'italiana-sans': return 'font-italiana-header';
      default: return 'font-syne-header';
    }
  };

  const defaultItems = section.items && section.items.length > 0 ? section.items : [
    {
      id: 'faq-1',
      title: 'What defines an Awwwards Site of the Day landing page?',
      description: 'Site of the Day winners combine sculptural typography, fluid bezier micro-interactions, dark luxury color depth, and zero-friction responsiveness.'
    },
    {
      id: 'faq-2',
      title: 'How does HamzArtisan AI generate unique designs each time?',
      description: 'Our engine synthesizes custom color matrixes, curated Google fonts, layout algorithms (editorial split, bento grid, marquee), and industry tone.'
    },
    {
      id: 'faq-3',
      title: 'Can I export clean standalone code from this wrapper?',
      description: 'Yes. You can export complete production HTML/CSS or React + Vite code bundles with custom CSS tokens.'
    }
  ];

  return (
    <section 
      className="py-24 px-6 md:px-16 relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: palette.primary, color: palette.textPrimary }}
    >
      {/* Background Subtle Accent */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] opacity-10 pointer-events-none"
        style={{ backgroundColor: palette.accent }}
      />

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          {section.badge && (
            <span 
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase border backdrop-blur-md"
              style={{ 
                borderColor: `${palette.accent}40`,
                color: palette.accent,
                backgroundColor: `${palette.accent}10`
              }}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {section.badge}
            </span>
          )}

          <h2 
            onClick={() => onSelectElement && onSelectElement(section.id, section.title, 'title')}
            className={`text-3xl md:text-5xl font-bold tracking-tight cursor-pointer hover:opacity-90 transition ${getHeaderFontClass()}`}
            style={{ color: palette.textPrimary }}
          >
            {section.title}
          </h2>

          {section.subtitle && (
            <p 
              onClick={() => onSelectElement && onSelectElement(section.id, section.subtitle || '', 'subtitle')}
              className="text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed cursor-pointer opacity-80"
              style={{ color: palette.textSecondary }}
            >
              {section.subtitle}
            </p>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {defaultItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id || idx}
                className="rounded-2xl border transition-all duration-300 overflow-hidden"
                style={{
                  backgroundColor: palette.cardBg,
                  borderColor: isOpen ? `${palette.accent}50` : palette.border,
                  boxShadow: isOpen ? `0 10px 30px -10px ${palette.accent}15` : 'none',
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span 
                    className={`font-semibold text-lg md:text-xl transition-colors ${getHeaderFontClass()}`}
                    style={{ color: isOpen ? palette.accent : palette.textPrimary }}
                  >
                    {item.title}
                  </span>
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-transform duration-300"
                    style={{ 
                      borderColor: isOpen ? palette.accent : palette.border,
                      backgroundColor: isOpen ? `${palette.accent}20` : 'transparent',
                      color: isOpen ? palette.accent : palette.textSecondary,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && item.description && (
                  <div 
                    className="px-6 pb-6 text-sm md:text-base font-light leading-relaxed border-t pt-4"
                    style={{ 
                      borderColor: `${palette.border}80`,
                      color: palette.textSecondary 
                    }}
                  >
                    {item.description}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
