import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const CATEGORIES = ['image','video','text','code','audio','marketing'] as const;
const TOOLS = ['gemini','chatgpt','grok','meta-ai','muse','midjourney','veo','sora','elevenlabs','other'] as const;
const DIALECTS = ['msa','egyptian','gulf','levantine','maghrebi','any'] as const;

const prompts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prompts' }),
  schema: z.object({
    schema: z.literal(1),
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    lang: z.enum(['ar','en']),
    translationOf: z.string().optional(),
    title: z.string().min(12).max(90),
    summary: z.string().min(40).max(220),
    category: z.enum(CATEGORIES),
    useCase: z.string().min(2),
    tools: z.array(z.enum(TOOLS)).min(1),
    dialect: z.enum(DIALECTS),
    variables: z.array(z.object({
      name: z.string().regex(/^[a-z][a-z0-9_]*$/),
      label: z.string().min(2),
      example: z.string().min(1),
      required: z.boolean(),
    })).default([]),
    tags: z.array(z.string().min(2)).min(3).max(8),
    image: z.string().optional(),
    tested: z.boolean().default(false),
    example: z.object({
      model: z.string().min(2),
      version: z.string().min(1),
      date: z.coerce.date(),
      settings: z.string().min(3),
      outputPath: z.string().startsWith('/'),
      note: z.string().optional(),
    }).optional(),
    updated: z.coerce.date(),
    rank: z.number().int().positive().optional(),
    featured: z.boolean().default(false),
  }).refine(d => !d.tested || !!d.example, { message: 'tested=true requires an example block' }),
});

export const collections = { prompts };
