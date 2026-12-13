import type { NewsPost } from './news-data';

const API_URL = (import.meta.env.VITE_NEWS_API_URL ?? '').trim();
const PUBLIC_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export const newsBackendConfigured = Boolean(API_URL && PUBLIC_KEY);

function headers(password?: string): HeadersInit {
  return {
    apikey: PUBLIC_KEY,
    Authorization: `Bearer ${PUBLIC_KEY}`,
    'Content-Type': 'application/json',
    ...(password ? { 'x-admin-password': password } : {}),
  };
}

function fromRow(row: Record<string, unknown>): NewsPost {
  return {
    id: String(row.id ?? ''),
    category: String(row.category ?? '소식'),
    date: String(row.date ?? ''),
    title: String(row.title ?? ''),
    summary: String(row.summary ?? ''),
    paragraphs: Array.isArray(row.paragraphs) ? row.paragraphs.map(String) : [],
    image: typeof row.image === 'string' ? row.image : undefined,
    imageAlt: typeof row.image_alt === 'string' ? row.image_alt : undefined,
    detailImage: typeof row.detail_image === 'string' ? row.detail_image : undefined,
    detailImageAlt: typeof row.detail_image_alt === 'string' ? row.detail_image_alt : undefined,
    linkUrl: typeof row.link_url === 'string' ? row.link_url : undefined,
  };
}

async function request(path = '', init: RequestInit = {}) {
  if (!newsBackendConfigured) throw new Error('소식 게시판 서버 설정이 아직 완료되지 않았습니다.');
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { ...headers(), ...(init.headers ?? {}) },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(typeof payload.error === 'string' ? payload.error : '요청을 처리하지 못했습니다.');
  return payload;
}

export async function fetchNewsPosts(): Promise<NewsPost[]> {
  const rows = await request('', { method: 'GET' });
  return Array.isArray(rows) ? rows.map(fromRow) : [];
}

export async function verifyNewsAdmin(password: string): Promise<void> {
  await request('', { method: 'POST', headers: headers(password), body: JSON.stringify({ action: 'verify' }) });
}

export async function saveNewsPost(post: NewsPost, password: string): Promise<void> {
  await request('', { method: 'POST', headers: headers(password), body: JSON.stringify({ action: 'upsert', post }) });
}

export async function deleteNewsPost(id: string, password: string): Promise<void> {
  await request('', { method: 'POST', headers: headers(password), body: JSON.stringify({ action: 'delete', id }) });
}
