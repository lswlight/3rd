# graftkorea.com — 「그믐: 달을 훔친 자」 소개 홈페이지

정적 사이트(HTML 한 장 + 그림). 서버 프로그램 없이 아무 정적 호스팅에 올리면 됨.
- `index.html` · `data.js`(캐릭터 39명·STAGE 30 목록) · `img/`(webp, 약 9MB)
- 내용을 바꿀 때: 캐릭터·Stage는 `data.js`, 글은 `index.html`.

## graftkorea.com 에 올리는 법 (예: GitHub Pages / Cloudflare Pages / Netlify 중 하나)
1. 이 폴더를 호스팅에 올림(Cloudflare Pages·Netlify는 폴더 끌어다 놓기로 가능).
2. 호스팅에서 사용자 도메인 `graftkorea.com` 추가.
3. 도메인을 산 곳(가비아 등)의 DNS에 호스팅이 알려 주는 값(A 또는 CNAME)을 넣음.

## game.graftkorea.com 에 이미 있는 것 (11/30 확인)
- Worker `geumeum-site`(개발방 `game/geumeum/release/web/worker_game.js`)가 `game.graftkorea.com` 에 붙어 있다.
  `/` 게임 소개·환불 안내(`/#refund`), `/privacy` 개인정보처리방침(`#delete`). Play Store 에 등록된 주소라 없애면 안 된다.
- 그래서 이 사이트에 `#refund`(환불 안내·문의)와 `privacy.html`(같은 글)을 그대로 넣었다. Cloudflare Pages 는 `/privacy` 를 `privacy.html` 로 보여 준다.
- 올리는 순서: Pages 프로젝트를 새로 만들어 `*.pages.dev` 에서 확인 → Worker 에서 `game.graftkorea.com` 도메인을 떼고 → Pages 에 붙인다. Worker 는 지우지 말고 두면 언제든 되돌릴 수 있다.

## 11/30 실제 배포 완료
- 새 Worker(정적 파일) `odd-boat-fa9a` 에 이 폴더를 올리고 `game.graftkorea.com` 을 옮겨 붙였다. `/`, `/#refund`, `/privacy` 확인함.
- 예전 Worker `geumeum-site` 는 도메인만 떼고 남겨 둠(되돌리기용).
- 앞으로 환불·개인정보 글을 고치면 이 폴더의 `index.html`(#refund)·`privacy.html` 을 고쳐 다시 올린다(odd-boat-fa9a → New deployment).
