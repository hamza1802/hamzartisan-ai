import React from 'react';
import type { LandingPageConfig } from '../../types/landingPage';
import { calculateAwwwardsScore, optimizeConfigForAwwwards } from '../../services/awwwardsAuditor';
import { X, Award, CheckCircle2, AlertCircle, Zap } from 'lucide-react';

interface AwwwardsAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: LandingPageConfig;
  onApplyOptimization: (newConfig: LandingPageConfig) => void;
}

export const AwwwardsAuditModal: React.FC<AwwwardsAuditModalProps> = ({
  isOpen,
  onClose,
  config,
  onApplyOptimization,
}) => {
  if (!isOpen) return null;

  const audit = calculateAwwwardsScore(config);
  const { scores, badge, strengths, recommendations } = audit;

  const handleAutoFix = () => {
    const optimized = optimizeConfigForAwwwards(config);
    onApplyOptimization(optimized);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0f0e15] border border-amber-400/30 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative text-zinc-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between glass-atelier">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-syne-header text-xl font-bold tracking-wide flex items-center gap-2">
                <span>AWWWARDS DESIGN TELEMETRY</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  REALTIME AUDIT
                </span>
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                Evaluated against Site of the Day award criteria
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Badge & Overall Score Monolith */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-zinc-900 to-zinc-950 border border-amber-400/30 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2 text-center md:text-left">
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest border"
                style={{ borderColor: `${badge.color}60`, color: badge.color, backgroundColor: `${badge.color}15` }}
              >
                🏆 {badge.title}
              </div>
              <h3 className="text-2xl font-bold font-syne-header text-zinc-100">
                {config.title}
              </h3>
              <p className="text-xs font-mono text-zinc-400">
                Style Archetype: <span className="text-amber-300 uppercase">{config.vibe}</span>
              </p>
            </div>

            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="w-24 h-24 rounded-full border-4 border-amber-400/40 bg-zinc-950/80 flex flex-col items-center justify-center shadow-lg shadow-amber-400/10">
                <span className="text-3xl font-black font-syne-header text-amber-300">{scores.overall}</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">OUT OF 10</span>
              </div>
            </div>
          </div>

          {/* Scores Breakdown Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { label: 'Design', score: scores.design },
              { label: 'Usability', score: scores.usability },
              { label: 'Creativity', score: scores.creativity },
              { label: 'Content', score: scores.content },
              { label: 'Developer', score: scores.developer },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-xl bg-zinc-900/80 border border-white/5 flex flex-col items-center text-center space-y-1"
              >
                <span className="text-[11px] font-mono text-zinc-400 uppercase">{item.label}</span>
                <span className="text-lg font-bold font-syne-header text-amber-200">{item.score}</span>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.score * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Strengths */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Aesthetic Strengths</span>
            </h4>
            <div className="space-y-1.5">
              {strengths.map((str, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-zinc-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{str}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Optimization Opportunities</span>
              </h4>
              <div className="space-y-1.5">
                {recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-zinc-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-white/10 glass-atelier flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-white transition"
          >
            Close Audit
          </button>

          <button
            onClick={handleAutoFix}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold font-mono tracking-wider bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 shadow-lg shadow-amber-400/20 hover:scale-[1.02] active:scale-95 transition cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            <span>AUTO-OPTIMIZE FOR 10/10 SOTD SCORE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
