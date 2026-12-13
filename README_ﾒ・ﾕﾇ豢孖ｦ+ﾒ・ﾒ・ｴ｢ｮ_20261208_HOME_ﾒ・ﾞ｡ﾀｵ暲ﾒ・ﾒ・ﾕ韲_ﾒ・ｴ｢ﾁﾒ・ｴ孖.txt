모란정 홈페이지 수정 11번 — HOME / GAME / 전 페이지 표시 통일
기반 프로젝트: Moranjeong_수정10_HOME_페이지카드_장번호.zip

1) HOME 게임플레이 중복 설명 섹션(기존 巻５: 서로 다른 시선으로 하나의 문을 열다 및 세 개 카드)을 HOME에서만 삭제했습니다.
   GAME 페이지의 실제 게임플레이 설명 섹션은 그대로 유지했습니다.
2) 모든 페이지 히어로 하단 왼쪽의 '序章 · THE BEGINNING OF A DREAM'을 삭제했습니다.
3) 페이지 내 섹션 번호를 NEWS 글목록의 01, 02... 스타일로 통일했습니다.
   HOME: 01 NEWS, 02 STORY, 03 CHARACTERS, 04 WORLDS, 05 VIDEO, 06 DEMO, 07 EXPLORE.
   GAME: 01 STORY, 02 WORLDS, 03 CHARACTERS, 04 GAMEPLAY, 05 DEMO.
   MEDIA: 01 TEASER, 02 GALLERY. ABOUT: 01~04. CONTACT: 01.
   기존 '巻', '卷' 표기와 숫자 옆 영어 장 제목을 제거했습니다.
4) 모든 페이지 히어로 하단 SCROLL TO EXPLORE를 SCROLL로 교체하고 천천히 점멸하도록 했습니다.
   이용자 설정에서 모션 감소를 선택하면 점멸하지 않습니다.
5) GAME 페이지의 꿈/현실 비교 구간에서 드래그 슬라이더를 제거했습니다.
   동일한 두 배경 이미지가 18초 주기로 자동 교차하며 무한 반복됩니다.
   HOME의 스크롤 연동 꿈/현실 전환은 기존대로 유지합니다.
6) HOME 히어로 왼쪽 아래에 공유 아이콘(Facebook, Instagram, X, 이메일, 링크 복사)을 배치했습니다.
   Facebook/X 버튼은 공유 창을 열고, 이메일은 기본 메일 앱을 엽니다.
   Instagram은 브라우저에서 URL 직접 공유를 지원하지 않아 인스타그램 페이지를 열면서 홈페이지 주소를 복사합니다.
   복사 버튼은 현재 HOME 주소를 클립보드에 복사합니다.
   중요: 개발 서버 localhost 주소는 외부 사용자가 접속할 수 없습니다. GitHub Pages 등 공개 배포 후 공유가 가능합니다.

변경 파일: src/App.tsx, src/index.css, 이 안내문.
기존 리소스, 게임 데모, 네비게이션, 뉴스 내용 및 캐릭터/몽몽 챗봇은 수정하지 않았습니다.

검사: TypeScript tsc --noEmit 통과.
이 환경은 ZIP에 포함된 Windows용 RollDown/Vite 네이티브 패키지가 Linux에서 동작하지 않아 전체 Vite 빌드는 수행하지 못했습니다.
Windows에서 실행_Windows.bat로 실행 후 실제 화면을 확인해 주세요.
