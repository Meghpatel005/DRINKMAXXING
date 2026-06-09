/**
 * OpenRouter configuration for Miguel's AI bartender commentary.
 *
 * Replace the placeholder below OR set VITE_OPENROUTER_API_KEY in `.env`
 * OR paste your free OpenRouter key directly inside the game's AI Key modal.
 * Get a free key at: https://openrouter.ai/keys
 */
export const OPENROUTER_API_KEY_PLACEHOLDER = 'YOUR_OPENROUTER_API_KEY_HERE';

export const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

export const FREE_OPENROUTER_MODELS = [
  { id: 'openrouter/free', label: 'OpenRouter Free Auto-Router (Recommended)' },
  { id: 'google/gemini-2.0-flash-exp:free', label: 'Gemini 2.0 Flash Exp (Free)' },
  { id: 'meta-llama/llama-3.3-70b-instruct:free', label: 'Llama 3.3 70B Instruct (Free)' },
  { id: 'mistralai/mistral-small-3.1-24b-instruct:free', label: 'Mistral Small 3.1 24B (Free)' },
] as const;

export const DEFAULT_OPENROUTER_MODEL = FREE_OPENROUTER_MODELS[0].id;

export const STORAGE_KEYS = {
  apiKey: 'bartender_openrouter_api_key',
  model: 'bartender_openrouter_model',
  memory: 'bartender_drink_memory_v1',
} as const;

export const MAX_SHAKER_ML = 180;
/** Slower, realistic pour speed (~8.2s from empty to full) for fine control */
export const POUR_RATE_ML_PER_SEC = 22;
/** Continuous hold-to-shake accumulator: 1.0 = 1 shake cycle; >= 4.6 explodes! */
export const SHAKE_RATE_PER_SEC = 1.05;
export const EXPLOSION_SHAKE_THRESHOLD = 4.6;
export const MAX_ICE_CUBES = 8;
export const MAX_MEMORY_ITEMS = 30;
