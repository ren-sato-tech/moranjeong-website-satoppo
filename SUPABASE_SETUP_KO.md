# 모란정 NEWS 관리자 게시판 연결 안내

소식 페이지의 게시물은 Supabase 데이터베이스에 저장됩니다. GitHub Pages는 정적 사이트이므로 브라우저 코드에 관리자 비밀번호를 넣지 않습니다. 관리자 비밀번호는 Supabase Edge Function의 서버 비밀값으로만 저장합니다.

## 1. Supabase 프로젝트 만들기

1. https://supabase.com 에서 계정을 만들고 새 프로젝트를 생성합니다.
2. 프로젝트의 SQL Editor를 엽니다.
3. `supabase/migrations/202612130001_news_posts.sql` 파일 전체를 복사해 실행합니다.
   - 기존 다섯 개 소식이 기본 게시물로 등록됩니다.
   - 게시물 테이블은 공개 직접 쓰기를 허용하지 않고 Edge Function을 통해서만 변경됩니다.

## 2. 관리자 비밀번호 설정 및 함수 배포

컴퓨터에 Supabase CLI를 설치한 다음 프로젝트 폴더에서 실행합니다.

```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set ADMIN_PASSWORD="관리자 비밀번호"
supabase functions deploy news-admin
```

`관리자 비밀번호`에는 사이트의 NEWS 관리자 로그인에 사용할 비밀번호를 입력합니다. 이 값은 소스 코드나 GitHub 저장소에 적지 마세요.

Supabase Edge Function에는 프로젝트 URL과 service-role 키가 서버 환경 변수로 제공됩니다. `SUPABASE_SERVICE_ROLE_KEY`는 절대 `VITE_` 환경 변수로 만들거나 브라우저에 넣지 마세요.

## 3. 프런트엔드 환경 변수 설정

프로젝트 루트의 `.env.example`을 복사해 `.env.local`로 이름을 바꾼 다음 두 값을 입력합니다.

```env
VITE_NEWS_API_URL=https://YOUR_PROJECT_REF.supabase.co/functions/v1/news-admin
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Supabase 대시보드의 Project Settings → API에서 Project URL과 anon/public key를 확인할 수 있습니다. anon/public key는 브라우저용 공개 키이며, service-role key와는 다릅니다.

`.env.local`은 GitHub에 올리지 마세요. `.gitignore`에 제외 규칙이 포함되어 있습니다.

## 4. 로컬 확인 및 GitHub Pages 배포

```bash
npm install
npm run build
npm run preview
```

NEWS 페이지에서 `관리자 로그인`을 누르고 위에서 설정한 비밀번호로 로그인합니다. 제목, 날짜, 분류, 소개, 본문, 선택 링크를 입력해 게시물을 올릴 수 있고, 기존 글은 수정하거나 삭제할 수 있습니다. 링크를 입력하면 게시물에 `보러가기` 버튼이 나타납니다.

게시물은 저장 즉시 서버에 반영되고, 열려 있는 다른 방문자 화면은 최대 약 10초 안에 새 게시물 목록을 다시 불러옵니다. HOME의 소식 목록과 NEWS 페이지가 같은 게시물 데이터를 사용합니다.

빌드할 때 `.env.local`이 있는 환경에서 `npm run build`를 실행해야 합니다. GitHub Actions에서 빌드한다면 같은 두 프런트엔드 변수(`VITE_NEWS_API_URL`, `VITE_SUPABASE_ANON_KEY`)를 Actions Variables/Secrets에 등록하고 빌드 단계에 전달해야 합니다.

## 보안 메모

- 관리자 비밀번호는 Supabase Edge Function의 `ADMIN_PASSWORD` secret에만 저장됩니다.
- 브라우저에는 Supabase anon/public key만 들어갑니다.
- service-role key는 서버 전용이며 공개 저장소나 `.env.local`에 복사하지 마세요.
- NEWS 게시물 읽기는 공개, 게시물 작성·수정·삭제는 서버에서 비밀번호를 확인한 요청만 허용합니다.
