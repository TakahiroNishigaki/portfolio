import { getCollection } from 'astro:content';

const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

// 本番ビルドでは draft: true を除外（開発サーバーでは表示）
const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

export async function getWorks() {
  return (await getCollection('works', visible)).sort(byDateDesc);
}

export async function getNotes() {
  return (await getCollection('notes', visible)).sort(byDateDesc);
}

export const formatDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
