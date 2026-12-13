PBR 텍스처 폴더 (3단계 건축물)

각 세트 폴더에 3장을 넣고, manifest.json 의 "enabled" 목록에 세트 이름을 추가하면 자동으로 쓰입니다.
  예) { "enabled": ["wood_old_planks", "plaster_aged"] }

파일 (세트마다)
  albedo.jpg  색 - 이음새 없는 정사각형, 채도 낮은 중성 톤 (현실/꿈 색은 게임이 입힘)
  normal.png  노멀맵 - OpenGL 방식 (초록 채널 = 위쪽)
  orm.jpg     R = 주변 차폐(AO), G = 거칠기, B = 금속도

세트 이름 / 크기 / 이미지 1장의 실제 크기 / 쓰는 곳
  wood_old_planks       2048  1.2m  정원의 문 문짝·띠장
  wood_painted_chipped  1024  1.0m  문기둥·상인방, 정자·회랑 기둥과 들보
  plaster_aged          1024  2.0m  담장 회벽, 정자 2층 벽
  stone_blocks_mossy    1024  1.0m  담장 돌 기초, 정자 기단, 문 받침돌
  roof_tile_clay        1024  1.0m  기와 줄·막새·용마루 표면
  bronze_patina          512  0.4m  경첩·징·문고리
  stone_slab_worn       1024  1.2m  정자 계단·주춧돌 (선택)

저작권: 직접 제작했거나 CC0 인 이미지만 사용하세요.
파일이 없거나 불러오지 못하면 코드로 그린 임시 질감을 그대로 씁니다.
