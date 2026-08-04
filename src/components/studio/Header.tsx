import React from 'react';
import type { LandingPageConfig } from '../../types/landingPage';
import { calculateAwwwardsScore } from '../../services/awwwardsAuditor';
import { Download, Key, Wand2, Award } from 'lucide-react';

interface HeaderProps {
  config: LandingPageConfig;
  onOpenExport: () => void;
  onOpenApiKey: () => void;
  onOpenAudit: () => void;
  onSelectArchetype: (archetypeId: string) => void;
  hasApiKey: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onOpenExport,
  onOpenApiKey,
  onOpenAudit,
  onSelectArchetype,
  hasApiKey
}) => {
  const audit = calculateAwwwardsScore(config);
  return (
    <header className="h-16 border-b border-white/10 glass-atelier px-6 flex items-center justify-between z-40 relative">
      {/* Brand Logo & Tagline */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-300 to-amber-100 flex items-center justify-center text-zinc-950 font-bold shadow-lg shadow-amber-500/20">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-syne-header text-lg font-bold tracking-wider text-zinc-100 flex items-center gap-2">
              <span>HAMZARTISAN</span>
              <span className="text-[10px] font-mono font-normal uppercase px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 border border-amber-400/30">
                {config.vibe || 'AI STUDIO'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-zinc-400 tracking-wide">
              Awwwards-Grade Editorial Engine
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Center */}
      <div className="flex items-center gap-3">
        {/* Awwwards Telemetry Score Button */}
        <button
          onClick={onOpenAudit}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-amber-400/40 text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 transition cursor-pointer"
          title="Open Awwwards Design Telemetry Audit"
        >
          <Award className="w-4 h-4 text-amber-400" />
          <span className="font-bold">{audit.scores.overall} SOTD</span>
        </button>

        {/* API Key Modal Button */}
        <button
          onClick={onOpenApiKey}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
            hasApiKey
              ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
              : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>{hasApiKey ? 'AI KEY ACTIVE' : 'ADD AI KEY'}</span>
        </button>

        {/* Quick Archetype Selector */}
        <select
          onChange={(e) => e.target.value && onSelectArchetype(e.target.value)}
          className="bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-400/50 cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            Awwwards Archetypes...
          </option>
          <option value="maison-atelier">Maison Atelier (Luxury Architecture)</option>
          <option value="vortex-quantum">Vortex Quantum (Cyber DeepTech)</option>
          <option value="sora-studio">Sora Studio (Nordic Minimal Agency)</option>
          <option value="velour-audio">Velour Audio (Audiophile Hardware)</option>
          <option value="solstice-botanicals">Solstice Botanicals (Organic Luxury)</option>
          <option value="krypton-lab">Krypton Lab (Web3 Brutalist Art)</option>
        </select>

        {/* Code Export Button */}
        <button
          onClick={onOpenExport}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider bg-gradient-to-r from-amber-400 to-amber-200 text-zinc-950 shadow-lg shadow-amber-400/20 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>EXPORT ATELIER CODE</span>
        </button>
      </div>
    </header>
  );
};
