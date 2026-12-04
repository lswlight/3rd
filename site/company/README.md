# graftkorea.com 첫 화면 (회사 소개 + 앱 목록)

graftkorea.com 은 Cloudflare Worker `moneybook-sync` 가 맡는다(가계부 서버 /api, /app, /privacy, /terms 함께).
첫 화면만 바꾸려면 Worker 코드에서 `function homePage() {` 부터 `function appPage()` 바로 앞까지를 `homePage.js` 내용으로 바꾼다. 다른 함수는 건드리지 않는다.

앱 목록 순서: 자동가계부 → 앨범 박스 → 그믐: 달을 훔친 자. 새 앱이 생기면 `${app({...})}` 한 줄을 더한다.

## 12/4 Worker 이름 변경
- `moneybook-sync` → **`graftkorea`** (사용자가 Cloudflare 대시보드에서 변경). graftkorea.com 연결·데이터베이스는 그대로.
- 1st 저장소 `sync-server/wrangler.toml` 의 `name = "moneybook-sync"` 를 `graftkorea` 로 바꿔야 함(가계부 방에 알릴 것). 안 바꾸고 wrangler 로 배포하면 Worker 가 하나 더 생김.

## 12/4 반영 확인
- 사용자가 graftkorea Worker 의 homePage 를 바꿔 Deploy. graftkorea.com 첫 화면에 회사 소개·자동가계부·앨범 박스·그믐 카드 확인, /app·/privacy·/terms 모두 200.
- 남은 것: 아래 꼬리말이 「GRAFT · 자동가계부 · 문의」로 가계부 전용(shell 함수) → 회사 공통으로 바꾸면 좋음. PC 화면이 좁은 한 줄(640px).

## 12/4 리뉴얼
- `homePage.js`: 맨 위 `const HOME_ICON`(앱 아이콘 3개, 작은 webp 그림을 코드 안에 넣음) + 새 homePage. PC에서는 앱 카드 3칸 가로, 휴대폰은 세로. 첫 화면에만 쓰는 꾸밈(<style>)을 함께 넣어 다른 페이지 모양은 그대로.
- `footer.txt`: shell 함수 안 `<p class="foot">…</p>` 한 줄을 이 줄로 바꿈(회사 공통 꼬리말: 문의 · 자동가계부 · 그믐 · 개인정보처리방침 · 이용약관).
- 아이콘 출처: 자동가계부 1st/expense-app/docs/store/icon-512.png, 앨범 박스 1st/photo-location-app/tools/icon_source.png, 그믐 game/geumeum/release/android_patch/res/mipmap-xxxhdpi/ic_launcher.png.
- 12/4 반영 확인: 리뉴얼 첫 화면(PC 3칸·아이콘) 정상, 그림 깨짐·오류 없음, /app·/privacy·/terms 200. 꼬리말도 바뀜(회사 공통: 문의 · 자동가계부 · 그믐 · 개인정보처리방침 · 이용약관), 네 페이지 모두 확인.

## 12/4 개편: 회사 소개 먼저 → 앱
- 첫 화면 순서를 「회사 소개(이름 뜻·하는 일·일하는 방식) → 만든 앱과 게임 → 회사 정보」로 바꿈. 맨 위는 회사 소개 큰 상자(PC: 왼쪽 글 + 오른쪽 앱 아이콘 3개).
- 바꾼 곳은 `homePage.js` 의 `function homePage()` 만. `HOME_ICON` 줄·꼬리말·다른 함수는 그대로.
- 가독성 보강: 소개 글을 짧게 끊고 글씨를 키움(17.5px)·진하게, 「하는 일」「일하는 방식」 카드 글씨·제목 크게, 앱 이름은 초록 꼬리표로. 이모지 아이콘은 빼고 「하는 일」엔 실제 앱 아이콘, 「일하는 방식」엔 01·02·03 번호.

## 12/4 전면 리뉴얼 (graft_site.js) — Minimal Technology × Premium SaaS
`homePage.js` 대신 **`graft_site.js`** 를 쓴다(반영되면 `homePage.js` 는 예전 기록).

### 기존 사이트 분석 (12/4 접속)
- graftkorea.com: `/` 첫 화면(앱 소개 위주), `/app` 자동가계부 안내(APK 내려받기·설치·FAQ), `/privacy`, `/terms`, `/api/*` 가족 공유 서버, `/health`. `/products`·`/about`·`/contact` 는 없음(404).
- game.graftkorea.com: 그믐 소개(이야기·게임 방식·캐릭터·STAGE·각성·개발 현황·환불 안내), `/privacy`.
- 로고 그림은 없음(글자 「GRAFT」만). 새 로고는 줄기에 가지가 접붙은 모양 + GRAFT 글자.
- 제품 이름·기능·설명은 위 페이지에 있는 내용만 옮김. 연혁·실적·전화번호 등 확인 안 된 내용은 넣지 않음.

### 구조
- 주소: `/` Home · `/products` · `/products/moneybook` · `/products/album-box` · `/products/geumeum` · `/about` · `/contact` · `/sitemap.xml`
- `graftSite(path, method)` 가 위 주소만 처리하고 나머지는 null → 기존 route() 가 그대로 처리(/app·/privacy·/terms·/api 안전).
- 제품 내용은 맨 위 `G_PRODUCTS` 배열 한 곳에서 고침. 새 제품은 배열에 하나 더하면 목록·상세·푸터·사이트맵에 다 반영.
- 기술: 기존 Worker(빌드 없는 JS) 유지. Next.js 로 옮기면 /api·/app 과 같은 주소를 나눠야 해서 위험 → 같은 디자인을 순수 HTML/CSS/JS 로 구현. 글꼴 Inter + Pretendard(CDN), 스크롤 등장 효과는 IntersectionObserver(움직임 줄이기 설정 존중), 페이지 이동은 View Transitions.
- 디자인 값: 배경 #F5F5F0 · 어두운 칸 #111827 · 글자 #111827/#6B7280 · 강조 #2563EB · 선 #E5E7EB · 카드 #FFFFFF.
- 문의: 실제 서버 기능 없음 → 이메일(mailto, 제목 미리 채움)과 주소 복사 버튼만.

### Worker 에 넣는 법
1. 전체 코드 백업.
2. `graft_site.js` 내용을 코드 맨 아래에 붙여 넣기.
3. `async function route(` 안 `if (method === 'OPTIONS') …` 줄 바로 아래에 한 줄:
   `  try { const site = typeof graftSite === 'function' ? graftSite(path, method) : null; if (site) return site; } catch (e) {}`
4. Deploy. (기존 homePage 함수는 남아 있어도 쓰이지 않음)
- 12/4 시험: 1st 저장소 sync-server/worker.js 에 합쳐 돌려 봄 → 새 주소 200, /app·/privacy·/terms·/health 그대로, 없는 주소 404 그대로.
- 12/4 첫 반영 사고: 한 줄만 들어가고 graftSite 덩어리가 빠져 사이트 전체 500(/app·/api 포함). 한 줄 지워 복구.
  → 넣는 한 줄을 안전한 형태로 바꿈(함수가 없거나 오류가 나도 기존 화면으로 넘어감).
- 12/4 반영 확인(재시도 성공): 새 페이지 7개 + /sitemap.xml 200, /app·/privacy·/terms·/health 200, /api OPTIONS 200, 없는 주소 404 그대로. game.graftkorea.com 200. PC·휴대폰 화면 정상, 깨진 그림 0, 가로 넘침 없음.
- 12/4 문의 버튼: PC 에 기본 메일 앱이 없으면 mailto 가 「앱 선택」 창을 띄움 → 「Gmail로 보내기」(웹 Gmail 쓰기 화면, 새 탭) 버튼을 앞에 두고 「메일 앱으로 보내기」는 옆에 남김(Contact 두 카드 + 문의 칸).
- 12/4 CFO 추가: 푸터 아래 줄 · About/Contact 회사 정보 칸에 「CFO KWON SU HYUN」(정보 칸 PC 4칸, 태블릿 2×2, 휴대폰 1줄씩).
- 12/4 반영 확인: Gmail 버튼·CFO 표시 실제 사이트에서 확인, 모든 주소 정상.
