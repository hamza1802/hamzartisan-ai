import React, { useState } from 'react';
import type { LandingPageConfig, ViewportMode } from '../../types/landingPage';
import { HeroSection } from './sections/HeroSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { StatsSection } from './sections/StatsSection';
import { GalleryShowcaseSection } from './sections/GalleryShowcaseSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { PricingSection } from './sections/PricingSection';
import { FaqSection } from './sections/FaqSection';
import { CtaSection } from './sections/CtaSection';
import { FooterSection } from './sections/FooterSection';
import { Monitor, Tablet, Smartphone, ZoomIn, ZoomOut, Grid } from 'lucide-react';

interface CanvasContainerProps {
  config: LandingPageConfig;
  viewport: ViewportMode;
  onViewportChange: (mode: ViewportMode) => void;
  onSelectElement?: (elementId: string, currentText: string, fieldName: string) => void;
}

export const CanvasContainer: React.FC<CanvasContainerProps> = ({
  config,
  viewport,
  onViewportChange,
  onSelectElement
}) => {
  const [zoom, setZoom] = useState<number>(100);
  const [showGrid, setShowGrid] = useState<boolean>(false);

  const getViewportWidth = () => {
    switch (viewport) {
      case 'tablet': return 'w-[768px]';
      case 'mobile': return 'w-[375px]';
      default: return 'w-full max-w-[1440px]';
    }
  };

  return (
    <div className="relative flex-1 flex flex-col h-full overflow-hidden bg-[#09090b]">
      {/* Top Canvas Bar */}
      <div className="h-12 border-b border-white/10 glass-atelier flex items-center justify-between px-6 z-30">
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="font-semibold text-zinc-200">LIVE CANVAS</span>
          <span className="text-zinc-600">|</span>
          <span className="uppercase text-amber-200">{config.vibe}</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400">{config.fontPairing}</span>
        </div>

        {/* Viewport Switcher */}
        <div className="flex items-center gap-1 bg-zinc-900/80 p-1 rounded-lg border border-white/10">
          <button
            onClick={() => onViewportChange('desktop')}
            className={`p-1.5 rounded transition ${viewport === 'desktop' ? 'bg-amber-400/20 text-amber-300' : 'text-zinc-400 hover:text-white'}`}
            title="Desktop View"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewportChange('tablet')}
            className={`p-1.5 rounded transition ${viewport === 'tablet' ? 'bg-amber-400/20 text-amber-300' : 'text-zinc-400 hover:text-white'}`}
            title="Tablet View"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewportChange('mobile')}
            className={`p-1.5 rounded transition ${viewport === 'mobile' ? 'bg-amber-400/20 text-amber-300' : 'text-zinc-400 hover:text-white'}`}
            title="Mobile View"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Zoom & Grid Controls */}
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`flex items-center gap-1 px-2 py-1 rounded border transition ${showGrid ? 'border-amber-400/40 text-amber-300 bg-amber-400/10' : 'border-white/10 hover:border-white/20'}`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>GRID</span>
          </button>

          <div className="flex items-center gap-1 bg-zinc-900/80 p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setZoom(Math.max(50, zoom - 10))}
              className="p-1 text-zinc-400 hover:text-white transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center text-[11px] text-zinc-300 font-mono">{zoom}%</span>
            <button
              onClick={() => setZoom(Math.min(150, zoom + 10))}
              className="p-1 text-zinc-400 hover:text-white transition"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Render Frame */}
      <div className={`flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 flex justify-center items-start ${showGrid ? 'bg-grid-pattern' : ''}`}>
        <div
          className={`transition-all duration-300 shadow-2xl rounded-2xl overflow-hidden border border-white/10 relative bg-[#09090b] ${getViewportWidth()}`}
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)',
          }}
        >
          {config.sections
            .filter((s) => s.visible)
            .map((section) => {
              switch (section.type) {
                case 'hero':
                  return (
                    <HeroSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                      onSelectElement={onSelectElement}
                    />
                  );
                case 'features':
                  return (
                    <FeaturesSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                      onSelectElement={onSelectElement}
                    />
                  );
                case 'stats':
                  return (
                    <StatsSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                case 'gallery':
                  return (
                    <GalleryShowcaseSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                case 'testimonials':
                  return (
                    <TestimonialsSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                case 'pricing':
                  return (
                    <PricingSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                case 'faq':
                  return (
                    <FaqSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                      onSelectElement={onSelectElement}
                    />
                  );
                case 'cta':
                  return (
                    <CtaSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                case 'footer':
                  return (
                    <FooterSection
                      key={section.id}
                      section={section}
                      palette={config.palette}
                      fontPairing={config.fontPairing}
                    />
                  );
                default:
                  return null;
              }
            })}
        </div>
      </div>
    </div>
  );
};
