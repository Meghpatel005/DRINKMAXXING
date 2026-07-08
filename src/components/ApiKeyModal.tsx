import React, { useState } from 'react';
import {
  DEFAULT_OPENROUTER_MODEL,
  FREE_OPENROUTER_MODELS,
  OPENROUTER_API_KEY_PLACEHOLDER,
  STORAGE_KEYS,
} from '../config/aiConfig';
import { resolveConfiguredApiKey, resolveConfiguredModel } from '../engine/openRouterService';

interface ApiKeyModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ open, onClose, onSaved }) => {
  const [apiKey, setApiKey] = useState(() => resolveConfiguredApiKey());
  const [model, setModel] = useState(() => resolveConfiguredModel());

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = apiKey.trim();
    if (!trimmed || trimmed === OPENROUTER_API_KEY_PLACEHOLDER) {
      window.localStorage.removeItem(STORAGE_KEYS.apiKey);
    } else {
      window.localStorage.setItem(STORAGE_KEYS.apiKey, trimmed);
    }
    window.localStorage.setItem(STORAGE_KEYS.model, model || DEFAULT_OPENROUTER_MODEL);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border-2 border-[#E6B84C] bg-[#21070A] p-5 text-[#FFF6DC] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6B84C]/30 pb-3">
          <h2 className="m-0 text-lg font-bold text-[#FFE270]">
            OpenRouter Free AI Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded bg-white/10 px-2.5 py-1 text-xs font-bold text-white hover:bg-white/20"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-4 flex flex-col gap-3.5 text-sm">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-amber-200/80">
              OpenRouter API Key (Free Tier Works!)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={OPENROUTER_API_KEY_PLACEHOLDER}
              className="w-full rounded-lg border border-amber-500/40 bg-[#120305] px-3 py-2 text-sm text-white placeholder-amber-200/35 focus:border-amber-400 focus:outline-none"
            />
            <p className="mt-1.5 text-xs text-amber-100/70">
              Leave blank to use the built-in bartender roast engine, or paste any free key from{' '}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noreferrer"
                className="text-amber-300 underline"
              >
                openrouter.ai/keys
              </a>{' '}
              (or edit <code className="rounded bg-black/50 px-1">.env</code>).
            </p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-amber-200/80">
              Free Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-lg border border-amber-500/40 bg-[#120305] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            >
              {FREE_OPENROUTER_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-white/20 bg-transparent px-4 py-2 text-xs font-bold text-amber-100 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-gradient-to-b from-[#FFE270] to-[#D49724] px-4 py-2 text-xs font-extrabold text-[#241303] shadow hover:brightness-105"
            >
              Save Key & Model
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
