/**
 * NEWS 편집 파일 — 이 파일의 제목/날짜/본문만 바꿔도 소식 페이지와 HOME에 함께 반영돼요.
 * HOME의 대표 글/이미지는 이 목록의 첫 번째 항목입니다.
 * 날짜는 YYYY.MM.DD 형태로 작성하고, 본문은 paragraphs 안에 한 문단씩 적어주세요.
 * 사진은 public/assets 폴더에 넣고 image: '사진이름.jpg'로 지정해 주세요.
 */
export type NewsPost = {
  id: string; // 고유한 영문 ID. 이미 사용 중이라면 바꾸지 않는 게 안전해요.
  category: string;
  date: string;
  title: string;
  summary: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  detailImage?: string; // NEWS 상세 글의 이미지. 없으면 HOME 대표 이미지와 동일합니다.
  detailImageAlt?: string;
  linkUrl?: string; // 관리자가 등록한 외부/내부 링크. 값이 있으면 '보러가기' 버튼을 표시합니다.
};

export const newsPosts: NewsPost[] = [
  {
    id: 'blue-bird',
    category: '소식',
    date: '2026.11.30',
    title: '파란 새가 가져와준 정원의 소식',
    summary: '파란 새가 전해 온 편지처럼, 모란정에 새로운 이야기들이 하나둘 도착합니다.',
    image: 'news-blue-bird.webp',
    imageAlt: '달빛 아래 모란꽃 정원에서 편지를 전하는 파란 새',
    detailImage: 'news-blue-bird.webp',
    detailImageAlt: '달빛 아래 모란꽃 정원에서 편지를 전하는 파란 새',
    paragraphs: [
      '꽃잎이 흩날리는 정원에 작은 파란 새가 편지를 가져왔습니다. 《모란정: 두 개의 꿈》의 풍경과 이야기들을 이 공간에서 차근차근 전해드릴게요.',
      '새로운 이미지와 티저, 게임 소개에 관한 소식이 준비될 때마다 이 페이지에 한 장씩 기록하겠습니다.'
    ]
  },
  {
    id: 'chapter-one',
    category: '체험판',
    date: '2026.11.30',
    title: '제1장 체험판 · 정원의 문 — 꽃과 석등',
    summary: '브라우저에서 제1장 퍼즐을 체험해 보세요.',
    paragraphs: [
      '제1장 「정원의 문 — 꽃과 석등」에서는 유몽매가 되어 정원의 단서를 살펴볼 수 있습니다.',
      'GAME 페이지의 체험판 플레이를 눌러 정원의 첫 장을 열어 보세요.'
    ]
  },
  {
    id: 'teaser',
    category: '미디어',
    date: '2026.11.30',
    title: '티저 영상과 콘셉트 아트',
    summary: '정원의 영상과 이미지들을 모아 소개합니다.',
    paragraphs: [
      '꿈과 현실을 표현한 이미지와 티저 영상은 MEDIA 페이지에서 감상할 수 있습니다.',
      '꽃이 만개한 정원과 색이 사라진 정원이 하나의 공간에서 어떻게 달라지는지 비교해 보세요.'
    ]
  },
  {
    id: 'two-worlds',
    category: '세계관',
    date: '2026.11.30',
    title: '하나의 정원, 서로 다른 두 세계',
    summary: '꽃이 피어난 꿈과 색을 잃은 현실의 풍경을 소개합니다.',
    paragraphs: [
      '두여낭과 유몽매는 같은 장소에 서 있지만 서로 다른 정원을 바라봅니다.',
      'HOME의 TWO WORLDS 화면을 아래로 스크롤해 두 세계가 바뀌는 순간을 만나 보세요.'
    ]
  },
  {
    id: 'original-story',
    category: '작품 이야기',
    date: '2026.11.30',
    title: '원작 《모란정》과 게임의 세계',
    summary: '중국 고전 희곡에서 이어진 꿈과 인연의 이야기를 소개합니다.',
    paragraphs: [
      '《모란정: 두 개의 꿈》은 탕현조의 고전 희곡 《모란정》에서 영감을 받은 게임 기획입니다.',
      '원작과 프로젝트 기획에 관한 설명은 ABOUT US에서 살펴볼 수 있습니다.'
    ]
  }
];
