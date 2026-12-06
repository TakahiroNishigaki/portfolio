import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 作品（Works）：課題 → 解決 → 結果 の3点を必ず書く
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),          // 一覧に出る1行説明
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['graphics', 'pipeline', 'tool']).default('graphics'),
    thumbnail: z.string().optional(),   // /media/xxx.gif など
    youtube: z.string().optional(),     // YouTube の動画ID
    github: z.string().url().optional(),
    featured: z.boolean().default(false), // true でトップに表示
    draft: z.boolean().default(false),
  }),
});

// 技術メモ（Notes）：CG本などの学習 → 小さな実装 → 記事
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    source: z.string().optional(),      // 参考書籍・章
    thumbnail: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { works, notes };
