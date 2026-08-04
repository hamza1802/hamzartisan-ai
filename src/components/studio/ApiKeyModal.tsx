import React, { useState } from 'react';
import type { ApiConfig } from '../../types/landingPage';
import { X, Key } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiConfig: ApiConfig;
  onSave: (config: ApiConfig) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  apiConfig,
  onSave,
}) => {
  const [provider, setProvider] = useState<'gemini' | 'openai' | 'openrouter'>(apiConfig.provider || 'gemini');
  const [apiKey, setApiKey] = useState(apiConfig.apiKey || '');
  const [model, setModel] = useState(apiConfig.model || 'gemini-1.5-flash');

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({ provider, apiKey: apiKey.trim(), model });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md rounded-2xl glass-atelier border border-white/10 overflow-hidden shadow-2xl p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-syne-header text-base font-bold text-zinc-100">
                LIVE AI ENGINE CONFIGURATION
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                Optional AI provider key for live copywriting
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs font-mono">
          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-2">
              AI Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as any)}
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-400/60"
            >
              <option value="gemini">Google Gemini (Recommended)</option>
              <option value="openai">OpenAI (GPT-4o)</option>
              <option value="openrouter">OpenRouter (Claude 3.5 / Llama 3)</option>
            </select>
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-2">
              API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your API key here..."
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400/60"
            />
            <p className="mt-1 text-[10px] text-zinc-500">
              Key is saved only in browser session memory. Leave blank to use built-in offline engine.
            </p>
          </div>

          <div>
            <label className="block text-zinc-400 uppercase tracking-wider mb-2">
              Model Name
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="gemini-1.5-flash / gpt-4o"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2.5 text-zinc-200 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-white/10 text-zinc-300 font-mono text-xs hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 rounded-xl bg-amber-400 text-zinc-950 font-mono font-bold text-xs hover:bg-amber-300 transition"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};
