import React, { useState } from 'react';
import type {
  LandingPageConfig,
  DesignVibe,
  FontPairing,
  SectionData,
  SectionType,
} from '../../types/landingPage';
import { ARCHETYPES } from '../../data/archetypes';
import { enhancePromptWithArtistry, calculateAwwwardsScore } from '../../services/awwwardsAuditor';
import {
  Wand2,
  Layers,
  Palette as PaletteIcon,
  Sparkles,
  Sliders,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Layout,
  Award,
  Zap,
  CheckCircle2,
} from 'lucide-react';

interface ControlPanelProps {
  config: LandingPageConfig;
  onChangeConfig: (newConfig: LandingPageConfig) => void;
  onGenerate: (params: {
    prompt: string;
    brandName: string;
    industry: string;
    vibe: DesignVibe;
    fontPairing: FontPairing;
    accentColor: string;
  }) => Promise<void>;
  isGenerating: boolean;
  onSelectArchetype: (id: string) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  config,
  onChangeConfig,
  onGenerate,
  isGenerating,
  onSelectArchetype,
}) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'sections' | 'style' | 'fx' | 'archetypes' | 'audit'>('prompt');

  // Prompt tab form states
  const [prompt, setPrompt] = useState(
    'A high-end spatial architectural studio crafting luxury concrete monoliths for private patrons'
  );
  const [brandName, setBrandName] = useState('MAISON ATELIER');
  const [industry, setIndustry] = useState('architecture');
  const [vibe, setVibe] = useState<DesignVibe>(config.vibe);
  const [fontPairing, setFontPairing] = useState<FontPairing>(config.fontPairing);
  const [accentColor, setAccentColor] = useState(config.palette.accent);

  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    const enhanced = enhancePromptWithArtistry(prompt, vibe);
    setPrompt(enhanced);
  };

  const handleRunGenerate = async () => {
    if (!prompt.trim()) return;
    await onGenerate({
      prompt,
      brandName,
      industry,
      vibe,
      fontPairing,
      accentColor,
    });
  };

  // Section Management Helpers
  const toggleSectionVisibility = (id: string) => {
    const updated = config.sections.map((s) =>
      s.id === id ? { ...s, visible: !s.visible } : s
    );
    onChangeConfig({ ...config, sections: updated });
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...config.sections];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newSections.length) return;
    const temp = newSections[index];
    newSections[index] = newSections[targetIdx];
    newSections[targetIdx] = temp;
    onChangeConfig({ ...config, sections: newSections });
  };

  const addSection = (type: SectionType) => {
    const newSec: SectionData = {
      id: `${type}-${Date.now()}`,
      type,
      visible: true,
      badge: 'New Section',
      title: `Custom ${type.charAt(0).toUpperCase() + type.slice(1)} Section`,
      subtitle: 'Sculpted with hamzartisan AI precision.',
      items: [
        {
          id: `item-${Date.now()}`,
          title: 'Custom Feature Highlight',
          description: 'Tailored content element rendered dynamically.',
        },
      ],
    };
    onChangeConfig({ ...config, sections: [...config.sections, newSec] });
  };

  const removeSection = (id: string) => {
    onChangeConfig({
      ...config,
      sections: config.sections.filter((s) => s.id !== id),
    });
  };

  return (
    <aside className="w-80 md:w-96 border-r border-white/10 glass-atelier flex flex-col h-full z-30">
      {/* Navigation Tabs */}
      <div className="flex items-center border-b border-white/10 p-2 gap-1 bg-zinc-950/60">
        <button
          onClick={() => setActiveTab('prompt')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'prompt'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="AI Prompt Architect"
        >
          <Wand2 className="w-4 h-4" />
          <span>ARCHITECT</span>
        </button>

        <button
          onClick={() => setActiveTab('sections')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'sections'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="Section Manager"
        >
          <Layers className="w-4 h-4" />
          <span>CRAFT</span>
        </button>

        <button
          onClick={() => setActiveTab('style')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'style'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="Palette & Typography"
        >
          <PaletteIcon className="w-4 h-4" />
          <span>STYLES</span>
        </button>

        <button
          onClick={() => setActiveTab('fx')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'fx'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="FX & Micro-Interactions"
        >
          <Sliders className="w-4 h-4" />
          <span>FX</span>
        </button>

        <button
          onClick={() => setActiveTab('archetypes')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'archetypes'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="Archetypes"
        >
          <Layout className="w-4 h-4" />
          <span>PRESETS</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold flex flex-col items-center gap-1 transition ${
            activeTab === 'audit'
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
          title="Awwwards Telemetry Audit"
        >
          <Award className="w-4 h-4 text-amber-400" />
          <span>AUDIT</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs text-zinc-300">
        {/* TAB 1: AI PROMPT ARCHITECT */}
        {activeTab === 'prompt' && (
          <div className="space-y-5">
            <div>
              <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-2">
                Brand or Studio Name
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. MAISON ATELIER"
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-zinc-100 font-medium focus:outline-none focus:border-amber-400/60"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
                  Concept & Vibe Description
                </label>
                <button
                  type="button"
                  onClick={handleEnhancePrompt}
                  className="text-[10px] font-mono text-amber-300 hover:text-amber-200 flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 transition cursor-pointer"
                  title="Auto-enhance prompt with Awwwards design terminology"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>ARTISAN POLISH</span>
                </button>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder="Describe your vision (e.g., A brutalist cyber-surrealist platform for generative quantum code)..."
                className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-zinc-100 font-normal leading-relaxed focus:outline-none focus:border-amber-400/60"
              />

              {/* Prompt Preset Chips */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[
                  'Parisian Haute Couture',
                  'Kyoto Spatial Monolith',
                  'Zurich Swiss Grid',
                  'DeepTech Quantum Mesh',
                  'Nordic Audio Hardware',
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setPrompt(`An award-winning platform for ${chip.toLowerCase()} with high-contrast typography and fluid micro-interactions.`)}
                    className="text-[10px] font-mono text-zinc-400 hover:text-zinc-200 bg-zinc-900 border border-white/5 px-2 py-1 rounded-lg transition hover:border-amber-400/30 cursor-pointer"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-1.5">
                  Industry / Domain
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-zinc-200 focus:outline-none"
                >
                  <option value="tech">DeepTech / AI</option>
                  <option value="architecture">Architecture</option>
                  <option value="agency">Design Agency</option>
                  <option value="fashion">Luxury Fashion</option>
                  <option value="wellness">Organic Wellness</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-1.5">
                  Design Vibe
                </label>
                <select
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value as DesignVibe)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-zinc-200 focus:outline-none"
                >
                  <option value="haute-noir">Haute Noir</option>
                  <option value="cyber-surrealist">Cyber-Surrealist</option>
                  <option value="kinfolk-minimal">Kinfolk Minimal</option>
                  <option value="swiss-grid">Swiss Grid</option>
                  <option value="organic-botanical">Organic Botanical</option>
                  <option value="neon-cyberpunk">Neon Cyberpunk</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-1.5">
                  Typography Matrix
                </label>
                <select
                  value={fontPairing}
                  onChange={(e) => setFontPairing(e.target.value as FontPairing)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-zinc-200 focus:outline-none"
                >
                  <option value="playfair-inter">Playfair + Inter</option>
                  <option value="syne-jakarta">Syne + Jakarta</option>
                  <option value="cormorant-outfit">Cormorant + Outfit</option>
                  <option value="space-mono">Space Grotesk + Mono</option>
                  <option value="italiana-sans">Italiana + Sans</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-1.5">
                  Accent Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 cursor-pointer p-0.5"
                  />
                  <span className="font-mono text-[11px] text-zinc-400 uppercase">{accentColor}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleRunGenerate}
              disabled={isGenerating}
              className="w-full py-3.5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 shadow-xl shadow-amber-400/20 hover:scale-[1.01] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-zinc-950" />
                  <span>SYNTHESIZING LANDING PAGE...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>GENERATE AWWWARDS LANDING PAGE</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* TAB 2: SECTIONS CRAFT */}
        {activeTab === 'sections' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span>ACTIVE SECTIONS ({config.sections.length})</span>
              <span className="text-amber-400 font-semibold">DRAG & REORDER</span>
            </div>

            <div className="space-y-2">
              {config.sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="p-3 rounded-xl bg-zinc-900/90 border border-white/10 flex items-center justify-between gap-3 group transition hover:border-amber-400/40"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      onClick={() => toggleSectionVisibility(sec.id)}
                      className={`p-1 rounded transition ${sec.visible ? 'text-amber-400 bg-amber-400/10' : 'text-zinc-600'}`}
                      title="Toggle Visibility"
                    >
                      {sec.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>

                    <div className="truncate">
                      <div className="font-semibold text-zinc-200 truncate capitalize text-[12px]">
                        {sec.type} — {sec.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveSection(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1 text-zinc-400 hover:text-white disabled:opacity-20"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveSection(idx, 'down')}
                      disabled={idx === config.sections.length - 1}
                      className="p-1 text-zinc-400 hover:text-white disabled:opacity-20"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeSection(sec.id)}
                      className="p-1 text-red-400/60 hover:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Custom Section */}
            <div className="pt-4 border-t border-white/10">
              <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-2">
                Add Section Craft
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['features', 'stats', 'gallery', 'testimonials', 'pricing', 'faq'] as SectionType[]).map(
                  (st) => (
                    <button
                      key={st}
                      onClick={() => addSection(st)}
                      className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-amber-400/50 text-zinc-300 text-left font-mono capitalize flex items-center justify-between"
                    >
                      <span>+ {st}</span>
                      <Plus className="w-3 h-3 text-amber-400" />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PALETTE & STYLES */}
        {activeTab === 'style' && (
          <div className="space-y-5">
            <div>
              <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-3">
                Palette Token Control
              </label>
              <div className="space-y-3">
                {Object.entries(config.palette).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between bg-zinc-900 p-2.5 rounded-xl border border-white/5">
                    <span className="font-mono text-[11px] text-zinc-300 capitalize">{key}</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={val}
                        onChange={(e) =>
                          onChangeConfig({
                            ...config,
                            palette: { ...config.palette, [key]: e.target.value },
                          })
                        }
                        className="w-7 h-7 rounded bg-transparent cursor-pointer"
                      />
                      <span className="font-mono text-[10px] text-zinc-500 uppercase">{val}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[11px] uppercase tracking-wider mb-2">
                Active Typography System
              </label>
              <div className="p-3 bg-zinc-900 rounded-xl border border-white/10 font-mono text-[11px] space-y-1">
                <div className="text-amber-300 uppercase">{config.fontPairing}</div>
                <div className="text-zinc-400">Header: {config.fontPairing.split('-')[0]}</div>
                <div className="text-zinc-500">Body: {config.fontPairing.split('-')[1]}</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FX & MICRO-INTERACTIONS */}
        {activeTab === 'fx' && (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
                  Film Grain Intensity
                </label>
                <span className="font-mono text-amber-300">{config.effects.grainIntensity}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={config.effects.grainIntensity}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    effects: { ...config.effects, grainIntensity: Number(e.target.value) },
                  })
                }
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-white/5">
              <div>
                <div className="font-semibold text-zinc-200 text-xs">Magnetic Custom Cursor</div>
                <div className="text-[10px] text-zinc-400">Fluid Awwwards circle follower</div>
              </div>
              <input
                type="checkbox"
                checked={config.effects.enableCustomCursor}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    effects: { ...config.effects, enableCustomCursor: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-white/5">
              <div>
                <div className="font-semibold text-zinc-200 text-xs">Glassmorphism Blur</div>
                <div className="text-[10px] text-zinc-400">Backdrop frosted glass strength</div>
              </div>
              <select
                value={config.effects.glassmorphismLevel}
                onChange={(e) =>
                  onChangeConfig({
                    ...config,
                    effects: { ...config.effects, glassmorphismLevel: e.target.value as any },
                  })
                }
                className="bg-zinc-950 border border-white/10 text-xs text-zinc-200 rounded px-2 py-1"
              >
                <option value="none">None</option>
                <option value="subtle">Subtle</option>
                <option value="heavy">Heavy</option>
                <option value="ultra">Ultra</option>
              </select>
            </div>
          </div>
        )}

        {/* TAB 5: ARCHETYPES HALL OF FAME */}
        {activeTab === 'archetypes' && (
          <div className="space-y-4">
            <div className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
              Awwwards Award Presets
            </div>
            {ARCHETYPES.map((arch) => (
              <div
                key={arch.id}
                onClick={() => onSelectArchetype(arch.id)}
                className="group relative rounded-xl border border-white/10 overflow-hidden bg-zinc-900 cursor-pointer transition hover:border-amber-400/60 hover:shadow-xl"
              >
                <div className="h-28 overflow-hidden relative">
                  <img
                    src={arch.thumbnail}
                    alt={arch.name}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950/80 text-amber-300 border border-amber-400/30">
                    {arch.category}
                  </span>
                </div>
                <div className="p-3">
                  <div className="font-bold text-zinc-100 text-sm group-hover:text-amber-300 transition">
                    {arch.name}
                  </div>
                  <div className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                    {arch.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: AWWWARDS AUDIT & TELEMETRY */}
        {activeTab === 'audit' && (() => {
          const audit = calculateAwwwardsScore(config);
          return (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/30 to-zinc-900 border border-amber-400/30 text-center space-y-2">
                <div className="text-3xl font-black font-syne-header text-amber-300">
                  {audit.scores.overall} / 10
                </div>
                <div className="text-[10px] font-mono text-zinc-300 uppercase px-2 py-0.5 rounded inline-block bg-amber-400/10 border border-amber-400/30">
                  🏆 {audit.badge.title}
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[11px] text-zinc-400 uppercase">Score Matrix</div>
                {Object.entries(audit.scores).filter(([k]) => k !== 'overall').map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between bg-zinc-900 p-2.5 rounded-xl border border-white/5 font-mono text-[11px]">
                    <span className="capitalize text-zinc-300">{key}</span>
                    <span className="text-amber-300 font-bold">{val}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[11px] text-amber-400 uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Strengths</span>
                </div>
                {audit.strengths.map((str, i) => (
                  <div key={i} className="text-[11px] text-zinc-300 bg-zinc-900/60 p-2 rounded-lg border border-white/5">
                    • {str}
                  </div>
                ))}
              </div>

              {audit.recommendations.length > 0 && (
                <div className="space-y-2">
                  <div className="font-mono text-[11px] text-amber-400 uppercase flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Suggestions</span>
                  </div>
                  {audit.recommendations.map((rec, i) => (
                    <div key={i} className="text-[11px] text-zinc-400 bg-zinc-900/60 p-2 rounded-lg border border-white/5">
                      • {rec}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </aside>
  );
};
