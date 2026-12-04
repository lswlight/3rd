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
