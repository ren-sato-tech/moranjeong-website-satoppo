import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-admin-password',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
});

function constantTimeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const adminPassword = Deno.env.get('ADMIN_PASSWORD') ?? '';
const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  if (!supabaseUrl || !serviceRoleKey) return json({ error: '서버 환경 변수가 설정되지 않았습니다.' }, 500);

  if (req.method === 'GET') {
    const { data, error } = await supabase.from('news_posts').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false });
    if (error) return json({ error: '소식을 불러오지 못했습니다.' }, 500);
    return json(data ?? []);
  }

  if (req.method !== 'POST') return json({ error: '지원하지 않는 요청입니다.' }, 405);
  if (!adminPassword) return json({ error: '관리자 비밀번호가 서버에 설정되지 않았습니다.' }, 500);

  const suppliedPassword = req.headers.get('x-admin-password') ?? '';
  if (!constantTimeEqual(suppliedPassword, adminPassword)) return json({ error: '비밀번호가 올바르지 않습니다.' }, 401);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: '요청 내용을 읽을 수 없습니다.' }, 400); }

  if (body.action === 'verify') return json({ ok: true });

  if (body.action === 'delete') {
    const id = typeof body.id === 'string' ? body.id : '';
    if (!id) return json({ error: '삭제할 게시물 정보가 없습니다.' }, 400);
    const { error } = await supabase.from('news_posts').delete().eq('id', id);
    if (error) return json({ error: '게시물을 삭제하지 못했습니다.' }, 500);
    return json({ ok: true });
  }

  if (body.action === 'upsert') {
    const post = (body.post && typeof body.post === 'object') ? body.post as Record<string, unknown> : {};
    const id = typeof post.id === 'string' ? post.id : '';
    const title = typeof post.title === 'string' ? post.title.trim() : '';
    const date = typeof post.date === 'string' ? post.date.trim() : '';
    if (!id || !title || !date) return json({ error: '제목과 날짜를 입력해 주세요.' }, 400);

    const { data: existing } = await supabase.from('news_posts').select('sort_order').eq('id', id).maybeSingle();
    const row = {
      id,
      category: typeof post.category === 'string' && post.category.trim() ? post.category.trim() : '소식',
      date,
      title,
      summary: typeof post.summary === 'string' ? post.summary.trim() : '',
      paragraphs: Array.isArray(post.paragraphs) ? post.paragraphs.filter((p) => typeof p === 'string') : [],
      image: typeof post.image === 'string' ? post.image : null,
      image_alt: typeof post.imageAlt === 'string' ? post.imageAlt : null,
      detail_image: typeof post.detailImage === 'string' ? post.detailImage : null,
      detail_image_alt: typeof post.detailImageAlt === 'string' ? post.detailImageAlt : null,
      link_url: typeof post.linkUrl === 'string' && post.linkUrl.trim() ? post.linkUrl.trim() : null,
      sort_order: existing?.sort_order ?? -Date.now(),
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from('news_posts').upsert(row, { onConflict: 'id' });
    if (error) return json({ error: '게시물을 저장하지 못했습니다.' }, 500);
    return json({ ok: true });
  }

  return json({ error: '알 수 없는 작업입니다.' }, 400);
});
