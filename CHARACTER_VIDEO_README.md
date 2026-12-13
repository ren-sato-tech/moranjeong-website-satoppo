# HOME 캐릭터 시네마틱 업데이트 (2026-12-01)

## 변경된 부분
- HOME의 卷 三 CHARACTERS 소개를 영상 배경 + 전신 투명 PNG 인물 방식으로 바꾸었습니다.
- HOME의 중복된 긴 설명과 '자세히 보기' 버튼은 제거했으며, 두여낭·유몽매 선택과 夢/現 글자는 유지합니다.
- GAME 페이지의 캐릭터 상세 소개, 그 외 페이지와 게임은 변경하지 않았습니다.
- 스크롤 진입 시 선택된 캐릭터 영상이 음소거 상태로 자동 재생됩니다. 영역을 벗어나거나 다른 탭으로 이동하면 일시정지합니다.
- 자동 재생이 차단되거나 움직임 줄이기 설정이 켜져 있을 때는 포스터(정지 이미지)가 표시됩니다.

## 파일 교체 방법
- 시연용 영상 (8초, 무음, 정원 사진에 미세한 카메라 움직임을 적용한 동영상):
  - `public/assets/videos/character-dream-loop.mp4` : 두여낭
  - `public/assets/videos/character-reality-loop.mp4` : 유몽매
- 실제 제작한 영상을 위 두 파일과 같은 이름으로 교체하면 적용됩니다. MP4(H.264) 권장.
- 배경 정지 이미지:
  - `public/assets/character-dream-poster.jpg`
  - `public/assets/character-reality-poster.jpg`
- 캐릭터 투명 이미지:
  - `public/assets/character-duyeonang-transparent.png`
  - `public/assets/character-yumongmae-transparent.png`
  - 인물 배경을 자동 분리해 만든 것이므로 확대 시 일부 옷자락 경계가 부자연스러울 수 있습니다. 원본 인물 파일은 그대로 남아 있습니다.

## 실행
- ZIP 압축을 완전히 풀고 이 폴더에서 `npm install`, `npm run dev`를 실행하세요.
- 기존 프로젝트에 수정본을 적용하는 경우 전체 폴더를 백업하고, PATCH에 있는 파일의 폴더 구조를 유지하여 덮어쓰세요.
- 화면 미리보기를 위한 별도 샘플 렌더링에서는 비디오 반복·전환과 PC·모바일 레이아웃을 확인했지만, 본 React 프로젝트의 전체 빌드는 실행 환경상 완료하지 못했습니다.
