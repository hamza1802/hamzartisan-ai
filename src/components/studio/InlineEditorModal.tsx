import React, { useState, useEffect } from 'react';
import { X, Edit3, Check } from 'lucide-react';

interface InlineEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  elementId: string;
  fieldName: string;
  initialText: string;
  onSave: (elementId: string, fieldName: string, newText: string) => void;
}

export const InlineEditorModal: React.FC<InlineEditorModalProps> = ({
  isOpen,
  onClose,
  elementId,
  fieldName,
  initialText,
  onSave,
}) => {
  const [text, setText] = useState(initialText);

  useEffect(() => {
    setText(initialText);
  }, [initialText]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(elementId, fieldName, text);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg rounded-2xl glass-atelier border border-white/10 overflow-hidden shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
            <Edit3 className="w-4 h-4" />
            <span className="uppercase font-bold">LIVE INLINE EDITOR — {fieldName}</span>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3.5 text-sm font-sans text-zinc-100 focus:outline-none focus:border-amber-400/60 leading-relaxed"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-400 text-zinc-950 font-mono font-bold text-xs hover:bg-amber-300 transition"
          >
            <Check className="w-4 h-4" />
            <span>SAVE TO CANVAS</span>
          </button>
        </div>
      </div>
    </div>
  );
};
