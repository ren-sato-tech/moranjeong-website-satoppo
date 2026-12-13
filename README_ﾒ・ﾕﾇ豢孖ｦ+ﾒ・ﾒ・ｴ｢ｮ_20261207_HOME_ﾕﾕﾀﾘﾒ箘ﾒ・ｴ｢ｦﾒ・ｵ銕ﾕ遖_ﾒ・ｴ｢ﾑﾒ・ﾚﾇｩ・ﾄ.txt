모란정 공식 홈페이지 - 수정 10 (HOME 탐색 카드와 장 번호)

기준 프로젝트: Moranjeong_수정9_히어로이미지_문구수정.zip
수정 파일: src/App.tsx
추가 문서: 이 README

[1] 홈 하단 '다음 장을 펼치다' 카드
- 기존 4개 카드에서 NEWS를 추가하여 5개 카드로 변경했습니다.
- 카드 순서: NEWS → GAME → MEDIA → ABOUT US → CONTACT
- 각 카드 이미지: 연결된 실제 페이지의 히어로 이미지와 동일한 이미지입니다.
  NEWS: news-hero-blue-bird.png
  GAME: game-hero-gates.png
  MEDIA: hero-media-shattered-memories.webp
  ABOUT US: hero-about-bird-garden.webp
  CONTACT: hero-contact-writing-letter.webp
- 링크: news.html, game.html, media.html, about.html, contact.html
- 큰 화면 5열, 작은 화면 1~2열로 자동 조정됩니다.
- 사진 위 글자를 읽기 쉽도록 어두운 투명 그라데이션을 유지했습니다.

[2] 홈 섹션 상단 번호 (영어 제거)
- 巻１: 정원에 닿은 새 소식 (NEWS)
- 巻２: 꿈에서 만난 인연은 두 세계를 가로지른다 (STORY)
- 巻３: 서로를 향한 두 사람 (인물)
- 巻４: 하나의 정원, 두 개의 세계
- 巻５: 서로 다른 시선으로 하나의 문을 열다 (게임플레이)
- 巻６: 꿈과 현실의 경계 (영상)
- 巻７: 정원의 문 — 꽃과 석등 (체험판 안내)
- 巻８: 다음 장을 펼치다 (페이지 이동 카드)
- 홈의 장 번호 옆 영어 표기를 삭제했습니다.

주의:
- GAME/NEWS 등 하위 페이지의 섹션 문구는 수정하지 않았습니다.
- 기존 히어로, 몽몽, 게임 링크, 뉴스 목록, 영상 및 콘텐츠의 작동 코드를 수정하지 않았습니다.
- 새 이미지 파일은 불필요합니다. 수정 9에 포함된 이미지를 그대로 사용합니다.

검증:
- TypeScript 프로젝트 전체 검사 통과.
- 코드로 카드 순서, 이미지 존재, 링크 대상, 번호 순서 확인.
- 이 작업 환경은 Linux이므로 Windows용으로 설치된 기존 node_modules의 네이티브 번들러를 실행할 수 없어서 Vite 최종 빌드는 미실시.
- Windows에서 기존처럼 실행_Windows.bat를 실행하여 화면을 확인하세요.
