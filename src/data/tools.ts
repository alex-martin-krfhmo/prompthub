export const tools = {
  gemini: 'Gemini', chatgpt: 'ChatGPT', grok: 'Grok', 'meta-ai': 'Meta AI', muse: 'Muse',
  midjourney: 'Midjourney', veo: 'Veo', sora: 'Sora', elevenlabs: 'ElevenLabs', other: 'أدوات أخرى',
} as const;
export type ToolKey = keyof typeof tools;
