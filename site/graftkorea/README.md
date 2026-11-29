# graftkorea.com — 「그믐: 달을 훔친 자」 소개 홈페이지

정적 사이트(HTML 한 장 + 그림). 서버 프로그램 없이 아무 정적 호스팅에 올리면 됨.
- `index.html` · `data.js`(캐릭터 39명·STAGE 30 목록) · `img/`(webp, 약 9MB)
- 내용을 바꿀 때: 캐릭터·Stage는 `data.js`, 글은 `index.html`.

## graftkorea.com 에 올리는 법 (예: GitHub Pages / Cloudflare Pages / Netlify 중 하나)
1. 이 폴더를 호스팅에 올림(Cloudflare Pages·Netlify는 폴더 끌어다 놓기로 가능).
2. 호스팅에서 사용자 도메인 `graftkorea.com` 추가.
3. 도메인을 산 곳(가비아 등)의 DNS에 호스팅이 알려 주는 값(A 또는 CNAME)을 넣음.
