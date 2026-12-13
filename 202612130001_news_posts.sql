create table if not exists public.news_posts (
  id text primary key,
  category text not null default '소식',
  date text not null,
  title text not null,
  summary text not null default '',
  paragraphs jsonb not null default '[]'::jsonb,
  image text,
  image_alt text,
  detail_image text,
  detail_image_alt text,
  link_url text,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.news_posts enable row level security;
revoke all on table public.news_posts from anon, authenticated;
grant all on table public.news_posts to service_role;

insert into public.news_posts
  (id, category, date, title, summary, paragraphs, image, image_alt, detail_image, detail_image_alt, sort_order)
values
  ('blue-bird', '소식', '2026.11.30', '파란 새가 가져와준 정원의 소식', '파란 새가 전해 온 편지처럼, 모란정에 새로운 이야기들이 하나둘 도착합니다.',
   '["꽃잎이 흩날리는 정원에 작은 파란 새가 편지를 가져왔습니다. 《모란정: 두 개의 꿈》의 풍경과 이야기들을 이 공간에서 차근차근 전해드릴게요.", "새로운 이미지와 티저, 게임 소개에 관한 소식이 준비될 때마다 이 페이지에 한 장씩 기록하겠습니다."]'::jsonb,
   'news-blue-bird.webp', '달빛 아래 모란꽃 정원에서 편지를 전하는 파란 새', 'news-blue-bird.webp', '달빛 아래 모란꽃 정원에서 편지를 전하는 파란 새', 1),
  ('chapter-one', '체험판', '2026.11.30', '제1장 체험판 · 정원의 문 — 꽃과 석등', '브라우저에서 제1장 퍼즐을 체험해 보세요.',
   '["제1장 「정원의 문 — 꽃과 석등」에서는 유몽매가 되어 정원의 단서를 살펴볼 수 있습니다.", "GAME 페이지의 체험판 플레이를 눌러 정원의 첫 장을 열어 보세요."]'::jsonb,
   null, null, null, null, 2),
  ('teaser', '미디어', '2026.11.30', '티저 영상과 콘셉트 아트', '정원의 영상과 이미지들을 모아 소개합니다.',
   '["꿈과 현실을 표현한 이미지와 티저 영상은 MEDIA 페이지에서 감상할 수 있습니다.", "꽃이 만개한 정원과 색이 사라진 정원이 하나의 공간에서 어떻게 달라지는지 비교해 보세요."]'::jsonb,
   null, null, null, null, 3),
  ('two-worlds', '세계관', '2026.11.30', '하나의 정원, 서로 다른 두 세계', '꽃이 피어난 꿈과 색을 잃은 현실의 풍경을 소개합니다.',
   '["두여낭과 유몽매는 같은 장소에 서 있지만 서로 다른 정원을 바라봅니다.", "HOME의 TWO WORLDS 화면을 아래로 스크롤해 두 세계가 바뀌는 순간을 만나 보세요."]'::jsonb,
   null, null, null, null, 4),
  ('original-story', '작품 이야기', '2026.11.30', '원작 《모란정》과 게임의 세계', '중국 고전 희곡에서 이어진 꿈과 인연의 이야기를 소개합니다.',
   '["《모란정: 두 개의 꿈》은 탕현조의 고전 희곡 《모란정》에서 영감을 받은 게임 기획입니다.", "원작과 프로젝트 기획에 관한 설명은 ABOUT US에서 살펴볼 수 있습니다."]'::jsonb,
   null, null, null, null, 5)
on conflict (id) do nothing;
