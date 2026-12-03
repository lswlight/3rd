# graftkorea.com 첫 화면 (회사 소개 + 앱 목록)

graftkorea.com 은 Cloudflare Worker `moneybook-sync` 가 맡는다(가계부 서버 /api, /app, /privacy, /terms 함께).
첫 화면만 바꾸려면 Worker 코드에서 `function homePage() {` 부터 `function appPage()` 바로 앞까지를 `homePage.js` 내용으로 바꾼다. 다른 함수는 건드리지 않는다.

앱 목록 순서: 자동가계부 → 앨범 박스 → 그믐: 달을 훔친 자. 새 앱이 생기면 `${app({...})}` 한 줄을 더한다.
