import React, { useState } from 'react';
import type { LandingPageConfig } from '../../types/landingPage';
import { generateStandaloneHtml, generateReactTailwindCode, downloadZipBundle } from '../../services/codeExporter';
import { X, Copy, Check, Code, FileText, Package } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: LandingPageConfig;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, config }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'react' | 'json'>('html');
  const [copied, setCopied] = useState(false);
  const [isZipping, setIsZipping] = useState(false);

  if (!isOpen) return null;

  const htmlCode = generateStandaloneHtml(config);
  const reactCode = generateReactTailwindCode(config);
  const jsonCode = JSON.stringify(config, null, 2);

  const activeCode = activeTab === 'html' ? htmlCode : activeTab === 'react' ? reactCode : jsonCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      await downloadZipBundle(config);
    } catch (err) {
      console.error('Download zip error:', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-5xl h-[85vh] rounded-2xl glass-atelier border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between bg-zinc-950">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <Code className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-syne-header text-base font-bold text-zinc-100">
                EXPORT LABORATORY
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                Awwwards Standalone HTML, React+Tailwind & Design System Schema
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-amber-400 text-zinc-950 hover:bg-amber-300 transition shadow-lg shadow-amber-400/20 cursor-pointer disabled:opacity-50"
            >
              <Package className="w-4 h-4" />
              <span>{isZipping ? 'PACKAGING ZIP...' : 'DOWNLOAD BUNDLE (.ZIP)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher & Copy Action */}
        <div className="h-12 border-b border-white/10 px-6 flex items-center justify-between bg-zinc-900/60">
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => setActiveTab('html')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'html'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>STANDALONE HTML (SINGLE FILE)</span>
            </button>

            <button
              onClick={() => setActiveTab('react')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'react'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>REACT + TAILWIND</span>
            </button>

            <button
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition ${
                activeTab === 'json'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>DESIGN SCHEMA (JSON)</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded bg-zinc-800 border border-white/10 text-zinc-200 hover:border-amber-400/50 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY TO CLIPBOARD</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content Editor Area */}
        <div className="flex-1 overflow-auto p-6 bg-[#09090b] font-mono text-xs leading-relaxed text-zinc-300 selection:bg-amber-400 selection:text-zinc-950">
          <pre className="whitespace-pre-wrap break-all">{activeCode}</pre>
        </div>
      </div>
    </div>
  );
};
