// ===== GRAFT 공식 홈페이지 (12/4 전면 리뉴얼) =====
// Cloudflare Worker 「graftkorea」 코드 맨 아래에 이 파일 전체를 붙여 넣고,
// route() 안 OPTIONS 줄 바로 아래에 다음 한 줄을 넣는다:
//   try { const site = typeof graftSite === 'function' ? graftSite(path, method) : null; if (site) return site; } catch (e) {}
// 맡는 주소: / · /products · /products/{moneybook|album-box|geumeum} · /about · /contact · /sitemap.xml
// 그 밖의 주소(/app · /privacy · /terms · /api · /health · /v/…)는 null 을 돌려줘 기존 코드가 그대로 처리한다.
const GRAFT_ICON = { money: 'data:image/webp;base64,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', album: 'data:image/webp;base64,UklGRsoDAABXRUJQVlA4IL4DAABwGgCdASqQAJAAPmEuk0ckIqGhIbQL2IAMCWUvvcpgoDs9/S3t8Ode04nel8h66czdX92zL2Opm4Hju+nfYA6QA/KsSL62tqTNEfssGJHUGVLKjVap7EBPYR2iW+HVVhJWITRoQ+nr+iSUk5I06SJF/Gl6S2Pq0C7qEH7eUC8OCMBOhR/oF0SI/oeDS3X45gS2H4Ei7elMKBK9UDJKeMXpBSVNtr/QVranWYhgQP7p3eR61bq+8F5h995Zh97/Ze4YcRLA18QSRK9aw87SkzyZ4uKuAeEiV524ywAAAP78nGyli7fLLSbBWkZ892SgaFsvLfyW3mc6q+SErwHxNzVRFNIzcV85bCNjiL2FIv2j6uGHtZhsE6SJ8SlH8Hm4dMp1324+rXPZmRUxAcZ2/XUD/yzz56AadsN7DANWmX00BpC979su2S5ivCOOutCO6dsG//JwLsBFEXj4rjPcraiaR9liAzkDHC3bXdCSU4YtElIHbQkcLun7DRdz1IKmWrUq7oVbXgnaEbFKqtFLr8gFZny19IToHOJSt31U19k/KdNh73dEFxrOV8lM0+ypxZBfJasEeSjKMmuJC/mOhT/t9Rf+ypa1/AhB4YMrcdcKtF/GKAXw3gYM4DxkQAC516/6Rf9zoI8bsCtQcy7LDsj4m34Fv/fKT9/qqVNXx/Ybrdnb4xauP9Y3AP9TzEutNd8wplP8vTvPO03CEAo6QvUYobGsHDFiYiJpgjYr0/M3uFYpOKmCHBKJ7UwD/h+zE2E+BuZt/1hdJEO22spbkEySbz4zoM91cMgLX7HSaJjwTDdtopZY6ZVQn6yorwP/KzTj3AR8OywW7N/21Ev9YLmVCMi3Zkc9vNxmslQtoRquO9s9UuBH01r2Af04lh8yNkWYakkAlZycgZrSoFXTxqId25ySbjb63gjt+p3hDEYO4fTIhiljIsgUTfpyMEr5WKzvFAcqvDUJooIN9pWgvCdQdfxYfjOcTIq8A04fhCdprpTV+MlQL+CAyGp8pgwLBe2RzX4lZHOyzsuIryHT2GW3yz5gwwNMCsT/aKKYudpzD5DxiIw2pHmfH8vztuLlues/ioVJzAmAhkkjUoGNberVVkHuQv1jC9Gw2xC8tmgAFsL8VMK98/d74ixDxzXFCufxO5ZTfmiZB2+sNoTttAg1Lp5bKa+Y1qkj5kKKrHIiPMltSbJN+aVWW2izN6DXcL4ZXawqII+VzHkEYFuhBkCopd/CT1K7RlNySctE1rnDkG+q/XBD1G5mq9/3IuAA', game: 'data:image/webp;base64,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' };

const G_ORIGIN = 'https://graftkorea.com';
const G_CONTACT = 'graft.korea@gmail.com';
const G_APK = 'https://github.com/lswlight/1st/releases/download/moneybook-latest/moneybook.apk';
const G_SHOT = 'https://raw.githubusercontent.com/lswlight/1st/40687aad10bc002e3649185d854fe9916907e48f/expense-app/docs/screens/';
const G_GAME = 'https://game.graftkorea.com';
const G_YEAR = 2026;

// 제품 정보: 기존 graftkorea.com · /app · game.graftkorea.com 에 이미 있는 내용만 옮김(새로 지어낸 내용 없음).
const G_PRODUCTS = [
  {
    id: 'moneybook', name: '자동가계부', icon: 'money', status: '출시', live: true,
    platform: '안드로이드 8.0 이상',
    tagline: '결제하면 알아서 기록되는 가계부',
    card: '결제 알림을 읽어 지출을 자동으로 기록하는 가계부. 회원가입 없이 바로 시작합니다.',
    summary: '카드를 쓰면 휴대폰에 오는 결제 알림(문자·카카오톡·카드사·은행·페이 앱)을 읽어 지출을 자동으로 적어 줍니다. 회원가입 없이 바로 시작합니다.',
    tint: '#E9F0EA',
    cover: { src: G_SHOT + 'screen1-main-v2.png', w: 320, h: 640, alt: '자동가계부 메인 화면 — 이번 달 요약', phone: true },
    features: [
      ['자동 기록', '결제 알림이 오면 사용처·금액·카드를 바로 기록'],
      ['달력·그래프', '날짜별·월별로 얼마나 썼는지 한눈에'],
      ['카드별 지출', '결제 − 취소 − 혜택 = 실제 쓴 돈'],
      ['가족 가계부', '버튼 한 번, 링크로 가족과 함께 보기'],
      ['해외 결제', '환율과 수수료(기본 2%)를 반영해 원화로'],
      ['똑똑한 구분', '계좌이체·적립·광고는 빼고 결제만'],
    ],
    diffs: [
      '회원가입 없이 설치하고 알림 접근만 허용하면 바로 기록이 시작됩니다.',
      '기록은 기본적으로 휴대폰 안에만 저장됩니다. 가족 공유를 켤 때만 공유 서버에 올라가고, 공유를 끄면 서버에서 모두 지워집니다.',
      '아이폰·PC 가족은 앱 설치나 로그인 없이 받은 링크로 바로 봅니다.',
      '결제·금액과 관계없는 알림은 저장하지 않습니다.',
    ],
    shots: [
      [G_SHOT + 'screen1-main-v2.png', '메인 — 이번 달 요약', 320, 640],
      [G_SHOT + 'screen2-calendar-v2.png', '달력 — 날짜별 지출', 320, 640],
      [G_SHOT + 'screen3-graph-v2.png', '그래프 — 일별·월별', 320, 640],
    ],
    links: [
      { label: '앱 내려받기 (APK)', href: G_APK, primary: true },
      { label: '설치 방법·자주 묻는 질문', href: '/app' },
    ],
    note: 'Google Play 밖에서 받는 설치 파일(APK)입니다. 설치 중 나오는 경고와 해결 방법은 설치 안내 페이지에 있습니다.',
    legal: [['개인정보처리방침', '/privacy'], ['이용약관', '/terms']],
  },
  {
    id: 'album-box', name: '앨범 박스', icon: 'album', status: '준비 중',
    platform: '안드로이드',
    tagline: '사진을 장소와 출처별로 정리하는 앱',
    card: '갤러리 사진을 찍은 장소와 출처별로 자동으로 묶어 주는 앱.',
    summary: '갤러리 사진을 찍은 장소와 출처별로 자동으로 묶어 주는 앱입니다.',
    tint: '#EFEBE2',
    cover: { icon: 'album', alt: '앨범 박스 아이콘' },
    features: [
      ['장소별 분류', '위치(GPS)로 집·회사·지역·해외별 자동 분류'],
      ['출처별 분류', '카카오톡·스크린샷·다운로드는 출처별로'],
      ['PC로 내보내기', '분기별 폴더로 정리해 PC로 내보내기'],
    ],
    diffs: [],
    shots: [],
    links: [],
    note: '지금 준비 중인 앱입니다. 공개되면 이 페이지에서 안내합니다.',
    legal: [],
  },
  {
    id: 'geumeum', name: '그믐: 달을 훔친 자', icon: 'game', status: '개발 중',
    platform: '안드로이드 게임',
    tagline: '한국 설화 오토배틀 · 도깨비체스',
    card: '한국 설화 속 영웅과 요괴가 진을 짜고 싸우는 오토배틀 게임.',
    summary: '그믐밤, 하늘에서 달이 사라졌다. 한국 설화 속 영웅과 요괴를 모아 진을 짜고, 도깨비가 숨긴 달을 되찾는 오토배틀 게임입니다.',
    tint: '#1B1830',
    cover: { src: G_GAME + '/img/hero.webp', w: 1600, h: 897, alt: '그믐: 달을 훔친 자 대표 그림' },
    stats: [['39', '캐릭터'], ['30', 'STAGE + EX'], ['6', '진영'], ['14', '특별 짝'], ['★6', '별 단계']],
    features: [
      ['카드 사기', 'Round마다 진 엽전으로 상점의 캐릭터를 삽니다.'],
      ['진 짜기', '3열 × 5줄 진판에 앞줄·뒷줄을 놓습니다. 최대 10명.'],
      ['별 올리기', '같은 캐릭터를 모아 ★1 → ★6. ★5부터 각성2 옷이 바뀝니다.'],
      ['진영·짝 효과', '하늘·저승·용궁·도깨비·산·마을 6진영과 특별 짝 14가지.'],
      ['자동 싸움', '요괴 진과 맞붙고, 5번째 Round에는 대장이 나타납니다.'],
      ['각성', '달빛 게이지가 차면 각성 — 캐릭터마다 각성 일러스트·옷·공격.'],
    ],
    diffs: [
      '뽑기(확률형) 상품이 없습니다. 모든 상품은 내용이 정해져 있습니다.',
      '구미호, 바리공주, 홍길동, 심청, 염라 등 설화 속 인물을 「달빛 극화체」로 새로 그렸습니다.',
      '탑의 30층, 30개의 땅. 새벽 산마루에서 저승 명부전까지 층마다 다른 땅과 대장이 기다립니다.',
    ],
    shots: [
      [G_GAME + '/img/board.webp', '달빛 돌마당 진판', 1000, 560],
      [G_GAME + '/img/shop.webp', '도깨비 장터 상점', 1000, 562],
      [G_GAME + '/img/stageselect.webp', 'STAGE 고르기 화면(시안)', 1000, 469],
    ],
    links: [
      { label: '게임 소개 사이트', href: G_GAME, primary: true },
      { label: '유료 아이템·환불 안내', href: G_GAME + '/#refund' },
    ],
    note: '개발 중인 게임입니다. 화면과 내용은 바뀔 수 있습니다. 일러스트는 AI 도구로 만들고 사람이 고르고 다듬었습니다.',
    legal: [['개인정보처리방침', G_GAME + '/privacy']],
  },
];

// Worker 의 route() 맨 앞(OPTIONS 줄 바로 아래)에서 부른다. 처리할 주소가 아니면 null → 기존 처리로 넘어감.
function graftSite(path, method) {
  if (method !== 'GET' && method !== 'HEAD') return null;
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (p === '/') return gRes(gHome());
  if (p === '/products') return gRes(gProducts());
  if (p === '/about') return gRes(gAbout());
  if (p === '/contact') return gRes(gContact());
  if (p === '/sitemap.xml') return gRes(gSitemap(), 'application/xml; charset=utf-8');
  const m = p.match(/^\/products\/([a-z-]+)$/);
  if (m) { const pr = G_PRODUCTS.find(x => x.id === m[1]); if (pr) return gRes(gProduct(pr)); }
  return null;
}

function gRes(body, type = 'text/html; charset=utf-8') {
  return new Response(body, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=300',
    'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Content-Type-Options': 'nosniff' } });
}

function gSitemap() {
  const urls = ['/', '/products', ...G_PRODUCTS.map(p => '/products/' + p.id), '/about', '/contact', '/app'];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${G_ORIGIN}${u}</loc></url>`).join('\n')}
</urlset>`;
}

const G_CSS = `
:root{--bg:#F5F5F0;--dark:#111827;--text:#111827;--sub:#6B7280;--accent:#2563EB;--accent-h:#1D4ED8;--line:#E5E7EB;--card:#FFFFFF;
--r-sm:10px;--r:16px;--r-lg:24px;--max:1200px;--pad:24px;--ease:cubic-bezier(.2,.7,.2,1)}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@view-transition{navigation:auto}
body{font-family:Inter,Pretendard Variable,Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;
background:var(--bg);color:var(--text);line-height:1.6;word-break:keep-all;-webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11"}
body.lock{overflow:hidden}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:6px}
.skip{position:absolute;left:-999px;top:8px;background:var(--dark);color:#fff;padding:8px 14px;border-radius:8px;z-index:100}
.skip:focus{left:12px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--pad)}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--sub)}
.eyebrow::before{content:"";width:18px;height:1.5px;background:var(--accent)}
.h-xl{font-size:clamp(44px,7.4vw,92px);line-height:1.02;letter-spacing:-.045em;font-weight:700}
.h-lg{font-size:clamp(32px,4.6vw,56px);line-height:1.1;letter-spacing:-.035em;font-weight:700}
.h-md{font-size:clamp(24px,2.6vw,32px);line-height:1.25;letter-spacing:-.025em;font-weight:700}
.lede{font-size:clamp(17px,1.6vw,20px);color:var(--sub);line-height:1.65;max-width:36em}
.muted{color:var(--sub)}
/* 버튼 */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;
border:1px solid transparent;transition:background .2s,border-color .2s,color .2s,transform .2s var(--ease);white-space:nowrap}
.btn:hover{transform:translateY(-1px)}
.btn:active{transform:none}
.btn-primary{background:var(--accent);color:#fff}.btn-primary:hover{background:var(--accent-h)}
.btn-dark{background:var(--dark);color:#fff}.btn-dark:hover{background:#000}
.btn-ghost{background:transparent;border-color:#D1D5DB;color:var(--text)}.btn-ghost:hover{border-color:var(--text);background:#fff}
.btn-light{background:#fff;color:var(--dark)}.btn-light:hover{background:#F3F4F6}
.btn-sm{height:40px;padding:0 16px;font-size:14.5px}
.btn .ar{transition:transform .2s var(--ease)}.btn:hover .ar{transform:translateX(3px)}
.btn[aria-disabled=true]{opacity:.45;pointer-events:none}
/* 헤더 */
.hd{position:sticky;top:0;z-index:50;background:rgba(245,245,240,.82);backdrop-filter:saturate(180%) blur(14px);-webkit-backdrop-filter:saturate(180%) blur(14px);
border-bottom:1px solid transparent;transition:border-color .25s}
.hd.scrolled{border-bottom-color:var(--line)}
.hd .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
.logo{display:inline-flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.2em;font-size:16px}
.logo svg{width:26px;height:26px}
.nav{display:flex;align-items:center;gap:6px}
.nav a{font-size:15px;font-weight:500;color:var(--sub);padding:8px 14px;border-radius:999px;transition:color .2s,background .2s}
.nav a:hover{color:var(--text);background:rgba(17,24,39,.05)}
.nav a[aria-current=page]{color:var(--text)}
.nav .btn{margin-left:8px;color:#fff}
.menu-btn{display:none;width:44px;height:44px;border-radius:12px;align-items:center;justify-content:center}
.menu-btn span{position:relative;display:block;width:20px;height:1.5px;background:var(--text);transition:background .2s}
.menu-btn span::before,.menu-btn span::after{content:"";position:absolute;left:0;width:20px;height:1.5px;background:var(--text);transition:transform .25s var(--ease)}
.menu-btn span::before{top:-6px}.menu-btn span::after{top:6px}
.menu-btn[aria-expanded=true] span{background:transparent}
.menu-btn[aria-expanded=true] span::before{transform:translateY(6px) rotate(45deg)}
.menu-btn[aria-expanded=true] span::after{transform:translateY(-6px) rotate(-45deg)}
.mnav{position:fixed;inset:68px 0 0;background:var(--bg);z-index:49;padding:16px var(--pad) 32px;display:flex;flex-direction:column}
.mnav[hidden]{display:none}
.mnav a{font-size:28px;font-weight:600;letter-spacing:-.02em;padding:14px 0;border-bottom:1px solid var(--line)}
.mnav a[aria-current=page]{color:var(--accent)}
.mnav .btn{margin-top:28px;font-size:17px;height:54px;border-bottom:0;color:#fff}
/* 섹션 */
.sec{padding:clamp(72px,10vw,136px) 0}
.sec-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:clamp(32px,5vw,56px)}
.sec-hd .h-lg{margin-top:14px}
.link-ar{display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:15px;color:var(--text);white-space:nowrap}
.link-ar:hover{color:var(--accent)}
.link-ar .ar{transition:transform .2s var(--ease)}.link-ar:hover .ar{transform:translateX(3px)}
/* 히어로 */
.hero{padding:clamp(56px,9vw,120px) 0 clamp(64px,8vw,112px);position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(17,24,39,.09) 1px,transparent 1px);background-size:24px 24px;
mask-image:linear-gradient(to bottom,#000 30%,transparent 95%);-webkit-mask-image:linear-gradient(to bottom,#000 30%,transparent 95%);pointer-events:none}
.hero .wrap{position:relative;display:grid;grid-template-columns:1.25fr 1fr;gap:56px;align-items:center}
.hero .h-xl{margin:22px 0 24px}
.hero .ko{margin-top:12px;font-size:16px;color:var(--sub)}
.hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
/* 히어로 비주얼: 줄기 하나에 제품이 접붙어 자라는 그림 */
.graft{background:var(--card);border:1px solid var(--line);border-radius:var(--r-lg);padding:28px 26px 22px;box-shadow:0 1px 2px rgba(17,24,39,.04),0 24px 48px -24px rgba(17,24,39,.18)}
.graft-top{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:var(--sub);font-weight:500;padding-bottom:18px;border-bottom:1px solid var(--line)}
.graft-top b{color:var(--text);font-weight:600;letter-spacing:.14em}
.dots{display:flex;gap:6px}.dots i{width:9px;height:9px;border-radius:50%;background:#E5E7EB}
.tree{position:relative;padding:20px 0 4px 34px}
.tree::before{content:"";position:absolute;left:10px;top:8px;bottom:30px;width:1.5px;background:var(--line)}
.root{position:absolute;left:4px;top:2px;width:13px;height:13px;border-radius:50%;background:var(--dark);box-shadow:0 0 0 4px var(--card)}
.node{position:relative;display:flex;align-items:center;gap:14px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;margin-top:14px;background:#FCFCFA;
transition:border-color .2s,transform .25s var(--ease)}
.node:hover{border-color:#C7CCD4;transform:translateX(3px)}
.node::before{content:"";position:absolute;left:-24px;top:50%;width:24px;height:1.5px;background:var(--line)}
.node::after{content:"";position:absolute;left:-28px;top:calc(50% - 3.5px);width:8px;height:8px;border-radius:50%;background:var(--card);border:1.5px solid #9CA3AF}
.node img{width:44px;height:44px;border-radius:12px;flex:none}
.node b{display:block;font-size:15px;font-weight:600;letter-spacing:-.01em}
.node>div{min-width:0}.node small{display:block;font-size:12.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.node .pill{margin-left:auto}
.graft-ft{display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:12.5px;color:var(--sub)}
.graft-ft b{color:var(--text);font-weight:600}
.pill{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;background:#F3F4F6;color:#4B5563}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;background:#9CA3AF}
.pill.live{background:#EAF1FE;color:var(--accent)}.pill.live::before{background:var(--accent)}
/* About */
.about{border-top:1px solid var(--line)}
.split{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(32px,6vw,96px);align-items:start}
.split .h-lg{margin-top:14px}
.prose p{font-size:17.5px;line-height:1.8;color:#374151}
.prose p+p{margin-top:18px}
.prose strong{color:var(--text);font-weight:600}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:36px}
.fact{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.fact .k{font-size:13px;font-weight:600;color:var(--accent);letter-spacing:.04em}
.fact b{display:block;font-size:19px;letter-spacing:-.02em;margin:8px 0 6px}
.fact p{font-size:15px;color:var(--sub);line-height:1.65}
/* 제품 카드 */
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{position:relative;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;
transition:transform .35s var(--ease),box-shadow .35s var(--ease),border-color .35s}
.card:hover{transform:translateY(-4px);border-color:#D9DCE1;box-shadow:0 24px 48px -28px rgba(17,24,39,.28)}
.media{position:relative;aspect-ratio:4/3;overflow:hidden;display:flex;align-items:center;justify-content:center}
.media>img{transition:transform .6s var(--ease)}
.card:hover .media>img{transform:scale(1.035)}
.media .cover{width:100%;height:100%;object-fit:cover}
.media .phone{height:86%;width:auto;border-radius:18px;box-shadow:0 18px 40px -16px rgba(17,24,39,.35);border:6px solid #fff;margin-top:12%}
.media .appicon{width:34%;border-radius:22%;box-shadow:0 18px 40px -18px rgba(17,24,39,.35)}
.media .pill{position:absolute;top:16px;left:16px;background:rgba(255,255,255,.92)}
.card .bd{padding:24px 24px 26px;display:flex;flex-direction:column;flex:1}
.card .row{display:flex;align-items:center;gap:12px}
.card .row img{width:40px;height:40px;border-radius:11px}
.card h3{font-size:20px;letter-spacing:-.02em;font-weight:700;line-height:1.3}
.card .plat{font-size:13px;color:var(--sub)}
.card .desc{font-size:15.5px;color:#4B5563;line-height:1.65;margin:16px 0 22px;flex:1}
.card .acts{display:flex;flex-wrap:wrap;gap:10px}
.card .stretch::after{content:"";position:absolute;inset:0;z-index:1}
.card .acts .btn{position:relative;z-index:2}
/* 철학(어두운 칸) */
.dark{background:var(--dark);color:#F9FAFB}
.dark .eyebrow{color:#9CA3AF}
.dark .muted,.dark .lede{color:#9CA3AF}
.phil{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid rgba(255,255,255,.12);margin-top:clamp(40px,6vw,72px)}
.phil>div{padding:36px 32px 8px 0}
.phil>div+div{padding-left:32px;border-left:1px solid rgba(255,255,255,.12)}
.phil .n{font-family:Inter,sans-serif;font-size:13px;font-weight:600;color:#60A5FA;letter-spacing:.06em}
.phil h3{font-size:clamp(22px,2.2vw,28px);letter-spacing:-.025em;margin:14px 0 12px;font-weight:600}
.phil p{font-size:16px;line-height:1.75;color:#9CA3AF}
/* CTA */
.cta-box{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:clamp(36px,6vw,72px);display:grid;grid-template-columns:1.3fr 1fr;gap:40px;align-items:end}
.cta-box .h-lg{margin-top:14px}
.cta-box .acts{display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.mail{display:inline-flex;align-items:center;gap:10px;font-size:15px;color:var(--sub)}
.mail a{color:var(--text);font-weight:600;border-bottom:1px solid var(--line)}
.copy{font-size:13px;font-weight:600;color:var(--accent);padding:4px 10px;border-radius:999px;background:#EAF1FE}
.copy:hover{background:#DCE8FD}
.mbtns{display:flex;flex-wrap:wrap;gap:10px}
/* 페이지 머리 */
.page-hd{padding:clamp(56px,8vw,104px) 0 clamp(40px,5vw,64px)}
.page-hd .h-lg{margin:18px 0 18px;max-width:14em}
.crumb{display:flex;gap:8px;font-size:14px;color:var(--sub)}
.crumb a:hover{color:var(--text)}
/* 제품 목록(큰 줄) */
.plist{display:flex;flex-direction:column;gap:24px}
.prow{display:grid;grid-template-columns:1.1fr 1fr;background:var(--card);border:1px solid var(--line);border-radius:28px;overflow:hidden;
transition:box-shadow .35s var(--ease),border-color .35s}
.prow:hover{border-color:#D9DCE1;box-shadow:0 24px 48px -30px rgba(17,24,39,.28)}
.prow .media{aspect-ratio:auto;min-height:380px}
.prow .bd{padding:clamp(28px,4vw,52px);display:flex;flex-direction:column;justify-content:center}
.prow h2{font-size:clamp(26px,3vw,36px);letter-spacing:-.03em;margin:18px 0 6px;line-height:1.2}
.prow .tag{font-size:16px;color:var(--sub)}
.prow ul{list-style:none;margin:24px 0 30px;display:flex;flex-direction:column;gap:10px}
.prow li{display:flex;gap:10px;font-size:15.5px;color:#374151}
.prow li::before{content:"";flex:none;width:5px;height:5px;border-radius:50%;background:var(--accent);margin-top:10px}
/* 제품 상세 */
.p-hero{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,72px);align-items:center;padding-bottom:clamp(48px,6vw,88px)}
.p-id{display:flex;align-items:center;gap:16px;margin:26px 0 22px}
.p-id img{width:68px;height:68px;border-radius:18px;box-shadow:0 10px 24px -12px rgba(17,24,39,.35)}
.p-id .plat{font-size:14px;color:var(--sub);margin-top:4px}
.p-hero .h-lg{font-size:clamp(34px,4.4vw,54px)}
.p-hero .lede{margin-top:18px}
.p-hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.p-hero .note{font-size:13.5px;color:var(--sub);margin-top:16px;max-width:34em;line-height:1.6}
.p-media{border-radius:28px;overflow:hidden;aspect-ratio:4/3.2;display:flex;align-items:center;justify-content:center;border:1px solid var(--line)}
.p-media .cover{width:100%;height:100%;object-fit:cover}
.p-media .phone{height:88%;width:auto;border-radius:22px;border:7px solid #fff;box-shadow:0 24px 48px -20px rgba(17,24,39,.4)}
.p-media .appicon{width:32%;border-radius:22%;box-shadow:0 24px 48px -20px rgba(17,24,39,.4)}
.stats{display:grid;grid-template-columns:repeat(5,1fr);border:1px solid var(--line);border-radius:var(--r-lg);background:var(--card);margin-bottom:clamp(48px,6vw,80px)}
.stats div{padding:24px 22px}.stats div+div{border-left:1px solid var(--line)}
.stats b{display:block;font-size:clamp(26px,3vw,36px);letter-spacing:-.03em;font-weight:700}
.stats span{font-size:14px;color:var(--sub)}
.block{padding:clamp(48px,6vw,80px) 0;border-top:1px solid var(--line)}
.block-grid{display:grid;grid-template-columns:280px 1fr;gap:clamp(24px,5vw,72px)}
.block-grid h2{font-size:clamp(22px,2.2vw,26px);letter-spacing:-.02em}
.feat{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
.feat div{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.feat b{display:block;font-size:17px;letter-spacing:-.015em;margin-bottom:6px}
.feat p{font-size:15px;color:var(--sub);line-height:1.6}
.diff{list-style:none;display:flex;flex-direction:column}
.diff li{display:grid;grid-template-columns:44px 1fr;padding:18px 0;border-bottom:1px solid var(--line);font-size:16.5px;line-height:1.7;color:#374151}
.diff li:first-child{padding-top:0}
.diff li span{font-family:Inter,sans-serif;font-size:13px;font-weight:600;color:var(--accent);padding-top:4px}
.shots{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.shots figure{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px;margin:0}
.shots img{border-radius:10px;width:100%}
.shots.phone figure{padding:20px 20px 14px;display:flex;flex-direction:column;align-items:center}
.shots.phone img{max-width:200px;border-radius:14px;box-shadow:0 10px 24px -14px rgba(17,24,39,.4)}
.shots figcaption{font-size:13.5px;color:var(--sub);margin-top:12px;text-align:center}
.use{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.use .legal{width:100%;font-size:14px;color:var(--sub);margin-top:6px}
.use .legal a{text-decoration:underline;text-underline-offset:3px}
.pnav{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:clamp(48px,6vw,80px) 0;border-top:1px solid var(--line)}
.pnav a{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px 24px;transition:border-color .2s}
.pnav a:hover{border-color:var(--text)}
.pnav small{display:block;font-size:13px;color:var(--sub)}
.pnav b{font-size:18px;letter-spacing:-.02em}
.pnav .nx{text-align:right}
/* Contact 페이지 */
.ways{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
.way{background:var(--card);border:1px solid var(--line);border-radius:var(--r-lg);padding:clamp(28px,4vw,40px);display:flex;flex-direction:column}
.way h2{font-size:24px;letter-spacing:-.025em;margin:16px 0 10px}
.way p{font-size:16px;color:#4B5563;line-height:1.7;flex:1}
.way ul{list-style:none;margin:16px 0 28px;display:flex;flex-direction:column;gap:8px}
.way li{font-size:15px;color:var(--sub);padding-left:16px;position:relative}
.way li::before{content:"";position:absolute;left:0;top:11px;width:6px;height:1.5px;background:var(--sub)}
.info{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);border-radius:var(--r-lg);background:var(--card);margin-top:20px}
.info div{padding:24px 26px}.info div+div{border-left:1px solid var(--line)}
.info small{display:block;font-size:13px;color:var(--sub);margin-bottom:6px}
.info b{font-size:16.5px;font-weight:600}
.info a{border-bottom:1px solid var(--line)}
/* 푸터 */
.ft{background:var(--dark);color:#D1D5DB;padding:72px 0 40px}
.ft .top{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:40px;padding-bottom:48px;border-bottom:1px solid rgba(255,255,255,.1)}
.ft .logo{color:#fff}
.ft .top p{font-size:14.5px;color:#9CA3AF;margin-top:16px;max-width:22em;line-height:1.7}
.ft h4{font-size:13px;font-weight:600;color:#fff;letter-spacing:.06em;text-transform:uppercase;margin-bottom:16px}
.ft ul{list-style:none;display:flex;flex-direction:column;gap:10px}
.ft li a{font-size:14.5px;color:#9CA3AF;transition:color .2s}
.ft li a:hover{color:#fff}
.ft .bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:28px;font-size:13px;color:#6B7280}
.ft .bottom span{white-space:nowrap;display:inline-block}.ft .bottom span+span::before{content:"·";margin:0 8px}
@media (max-width:1024px) and (min-width:761px){.info{grid-template-columns:repeat(2,1fr)}.info div:nth-child(3){border-left:0}.info div:nth-child(n+3){border-top:1px solid var(--line)}}
/* 등장 효과 */
.js .rv{opacity:0;transform:translateY(18px);transition:opacity .8s var(--ease),transform .8s var(--ease)}
.js .rv.in{opacity:1;transform:none}
.js .rv.d1{transition-delay:.08s}.js .rv.d2{transition-delay:.16s}.js .rv.d3{transition-delay:.24s}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}.js .rv{opacity:1;transform:none}}
/* 반응형 */
@media (max-width:1024px){
.hero .wrap{grid-template-columns:1fr;gap:48px}.graft{max-width:560px}
.cards{grid-template-columns:repeat(2,1fr)}
.split,.cta-box,.p-hero{grid-template-columns:1fr}
.prow{grid-template-columns:1fr}.prow .media{min-height:300px;aspect-ratio:16/10}
.ft .top{grid-template-columns:1fr 1fr 1fr}.ft .top>div:first-child{grid-column:1/-1}
.block-grid{grid-template-columns:1fr}
.stats{grid-template-columns:repeat(3,1fr)}.stats div:nth-child(4){border-left:0}.stats div:nth-child(n+4){border-top:1px solid var(--line)}
}
@media (max-width:760px){
:root{--pad:20px}
.nav{display:none}.menu-btn{display:inline-flex}
.cards,.ways,.shots{grid-template-columns:1fr}
.shots.phone{grid-template-columns:repeat(3,1fr);gap:10px}.shots.phone figure{padding:10px 8px}
.phil{grid-template-columns:1fr}.phil>div,.phil>div+div{padding:28px 0;border-left:0;border-top:1px solid rgba(255,255,255,.12)}.phil>div:first-child{border-top:0}
.facts{grid-template-columns:1fr}
.sec-hd{flex-direction:column;align-items:flex-start}
.info{grid-template-columns:1fr}.info div+div{border-left:0;border-top:1px solid var(--line)}
.pnav{grid-template-columns:1fr}
.ft .top{grid-template-columns:1fr 1fr}
.stats{grid-template-columns:repeat(2,1fr)}.stats div{border-left:0!important;border-top:1px solid var(--line)}.stats div:nth-child(-n+2){border-top:0}.stats div:nth-child(even){border-left:1px solid var(--line)!important}
.diff li{grid-template-columns:36px 1fr;font-size:16px}
.hero .cta .btn,.p-hero .cta .btn{flex:1 1 auto}
}
`;

// 로고: 줄기(세로선)에 가지가 접붙은 모양 + GRAFT 글자
const G_MARK = `<svg viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#111827"/><path d="M10 20V6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M10 14c0-3 2.4-5 6-5" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="17.5" cy="9" r="2" fill="#60A5FA"/></svg>`;
const gLogo = (cls = '') => `<a href="/" class="logo ${cls}" aria-label="GRAFT 홈">${G_MARK}<span>GRAFT</span></a>`;
const gAr = '<span class="ar" aria-hidden="true">→</span>';
const gPill = (p) => `<span class="pill${p.live ? ' live' : ''}">${p.status}</span>`;
const gExt = (href) => /^https?:/.test(href) && !href.startsWith(G_ORIGIN) ? ' target="_blank" rel="noopener"' : '';
const gMailto = (subject) => `mailto:${G_CONTACT}?subject=${encodeURIComponent(subject)}`;
// 웹 Gmail 쓰기 화면(받는 사람·제목 채움). PC 에 기본 메일 앱이 없어도 바로 열림.
const gGmail = (subject) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(G_CONTACT)}&su=${encodeURIComponent(subject)}`;
const gMailBtns = (subject, cls) => `<div class="mbtns"><a class="btn ${cls}" href="${gGmail(subject)}" target="_blank" rel="noopener">Gmail로 보내기 <span class="ar" aria-hidden="true">↗</span></a><a class="btn btn-ghost" href="${gMailto(subject)}">메일 앱으로 보내기</a></div>`;

function gMedia(p, big) {
  const c = p.cover;
  if (c.phone) return `<img class="phone" src="${c.src}" width="${c.w}" height="${c.h}" alt="${c.alt}" loading="${big ? 'eager' : 'lazy'}" decoding="async">`;
  if (c.icon) return `<img class="appicon" src="${GRAFT_ICON[c.icon]}" width="144" height="144" alt="${c.alt}">`;
  return `<img class="cover" src="${c.src}" width="${c.w}" height="${c.h}" alt="${c.alt}" loading="${big ? 'eager' : 'lazy'}" decoding="async"${big ? ' fetchpriority="high"' : ''}>`;
}

function gLayout({ path, title, desc, body, image }) {
  const nav = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']];
  const cur = (h) => (h === '/' ? path === '/' : path === h || path.startsWith(h + '/')) ? ' aria-current="page"' : '';
  const url = G_ORIGIN + path;
  const og = image || G_GAME + '/img/hero.webp';
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'GRAFT', url: G_ORIGIN, email: G_CONTACT,
    founder: { '@type': 'Person', name: 'SANGWOO LEE' } });
  return `<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#F5F5F0">
<meta property="og:type" content="website"><meta property="og:site_name" content="GRAFT"><meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${og}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(G_MARK.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'))}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<script type="application/ld+json">${ld}</script>
<script>document.documentElement.classList.add('js')</script>
<style>${G_CSS}</style>
</head><body>
<a class="skip" href="#main">본문으로 건너뛰기</a>
<header class="hd" id="hd"><div class="wrap">
${gLogo()}
<nav class="nav" aria-label="주 메뉴">${nav.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join('')}<a class="btn btn-dark btn-sm" href="/contact">문의하기</a></nav>
<button class="menu-btn" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
</div></header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴" hidden>${nav.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join('')}<a class="btn btn-primary" href="/contact">문의하기</a></nav>
<main id="main">${body}</main>
<footer class="ft"><div class="wrap">
<div class="top">
<div>${gLogo()}<p>아이디어를 매일 쓰는 디지털 제품으로 만듭니다. 생활을 편하게 하는 앱과 한국 설화를 담은 게임을 기획하고 개발합니다.</p></div>
<div><h4>Products</h4><ul>${G_PRODUCTS.map(p => `<li><a href="/products/${p.id}">${p.name}</a></li>`).join('')}</ul></div>
<div><h4>Company</h4><ul><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li><li><a href="mailto:${G_CONTACT}">${G_CONTACT}</a></li></ul></div>
<div><h4>Legal</h4><ul><li><a href="/terms">이용약관</a></li><li><a href="/privacy">개인정보처리방침</a></li><li><a href="${G_GAME}/#refund"${gExt(G_GAME)}>그믐 환불 안내</a></li></ul></div>
</div>
<div class="bottom"><div><span>상호 GRAFT</span><span>대표 SANGWOO LEE</span><span>CFO KWON SU HYUN</span><span>${G_CONTACT}</span></div><div>© ${G_YEAR} GRAFT. All rights reserved.</div></div>
</div></footer>
<script>
(function(){
var hd=document.getElementById('hd');function sc(){hd.classList.toggle('scrolled',window.scrollY>8)}sc();window.addEventListener('scroll',sc,{passive:true});
var b=document.querySelector('.menu-btn'),m=document.getElementById('mnav');
function setMenu(o){b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');m.hidden=!o;document.body.classList.toggle('lock',o)}
b.addEventListener('click',function(){setMenu(b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){setMenu(false);b.focus()}});
m.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
window.addEventListener('resize',function(){if(window.innerWidth>760&&!m.hidden)setMenu(false)});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add('in')})}
document.querySelectorAll('[data-copy]').forEach(function(btn){btn.addEventListener('click',function(){var t=btn.getAttribute('data-copy'),o=btn.textContent;
function done(){btn.textContent='복사됨';setTimeout(function(){btn.textContent=o},1600)}
if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){})}})});
})();
</script>
</body></html>`;
}

function gCard(p, i) {
  const ext = p.links.find(l => /^https?:/.test(l.href));
  return `<article class="card rv d${i + 1}">
<div class="media" style="background:${p.tint}">${gMedia(p)}${gPill(p)}</div>
<div class="bd">
<div class="row"><img src="${GRAFT_ICON[p.icon]}" width="40" height="40" alt=""><div><h3><a class="stretch" href="/products/${p.id}">${p.name}</a></h3><div class="plat">${p.platform}</div></div></div>
<p class="desc">${p.card}</p>
<div class="acts"><a class="btn btn-dark btn-sm" href="/products/${p.id}">자세히 보기 ${gAr}</a>${ext ? `<a class="btn btn-ghost btn-sm" href="${ext.href}"${gExt(ext.href)}>${ext.label}</a>` : ''}</div>
</div></article>`;
}

const G_PHIL = [
  ['Innovation', '이미 휴대폰에 쌓이는 알림과 사진에 새로운 기능을 접붙여, 익숙한 것에서 새로운 쓰임을 만듭니다.'],
  ['Simplicity', '회원가입이나 복잡한 설정 없이, 설치하면 바로 쓸 수 있게 만듭니다. 꼭 필요한 기능만 남깁니다.'],
  ['User Experience', '내 정보는 내 휴대폰에 둡니다. 광고 없이, 쓰는 사람의 의견으로 작고 꾸준하게 다듬습니다.'],
];

function gPhilSection(head) {
  return `<section class="sec dark" aria-labelledby="phil-h"><div class="wrap">
<div class="rv"><span class="eyebrow">Our Philosophy</span><h2 class="h-lg" id="phil-h" style="margin-top:14px;max-width:16em">${head}</h2></div>
<div class="phil">${G_PHIL.map(([t, d], i) => `<div class="rv d${i + 1}"><span class="n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>`;
}

function gCtaSection() {
  return `<section class="sec" aria-labelledby="cta-h"><div class="wrap"><div class="cta-box rv">
<div><span class="eyebrow">Contact</span><h2 class="h-lg" id="cta-h">함께 만들 아이디어가<br>있으신가요?</h2>
<p class="lede" style="margin-top:18px">제휴·협업 제안과 서비스 문의를 이메일로 받습니다. 보내 주신 내용을 확인한 뒤 답장드립니다.</p></div>
<div class="acts">${gMailBtns('[GRAFT] 제휴·협업 문의', 'btn-primary')}
<span class="mail"><a href="mailto:${G_CONTACT}">${G_CONTACT}</a><button class="copy" type="button" data-copy="${G_CONTACT}">복사</button></span></div>
</div></div></section>`;
}

function gHome() {
  const body = `
<section class="hero" aria-labelledby="hero-h"><div class="wrap">
<div>
<span class="eyebrow rv">GRAFT · Digital Products</span>
<h1 class="h-xl rv d1" id="hero-h">Ideas become<br>Digital Experiences.</h1>
<p class="lede rv d2">We create meaningful digital products that make everyday life better.</p>
<p class="ko rv d2">일상을 더 편하게 만드는 앱과 게임을 기획하고 개발합니다.</p>
<div class="cta rv d3"><a class="btn btn-primary" href="/products">Products 보기 ${gAr}</a><a class="btn btn-ghost" href="/about">About GRAFT</a></div>
</div>
<div class="graft rv d2" aria-label="GRAFT 제품 구성">
<div class="graft-top"><b>GRAFT</b><span>Products</span><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
<div class="tree"><span class="root" aria-hidden="true"></span>
${G_PRODUCTS.map(p => `<a class="node" href="/products/${p.id}"><img src="${GRAFT_ICON[p.icon]}" width="44" height="44" alt=""><div><b>${p.name}</b><small>${p.platform}</small></div>${gPill(p)}</a>`).join('\n')}
</div>
<div class="graft-ft"><span>Idea → Product</span><span><b>${G_PRODUCTS.length}</b> products</span></div>
</div>
</div></section>

<section class="sec about" aria-labelledby="about-h"><div class="wrap split">
<div class="rv"><span class="eyebrow">About GRAFT</span><h2 class="h-lg" id="about-h">아이디어를<br>실제로 쓰이는<br>제품으로.</h2></div>
<div class="prose rv d1">
<p><strong>GRAFT(그래프트)는 「접붙이다」라는 뜻입니다.</strong> 이미 쓰고 있는 휴대폰의 알림·사진 같은 정보에 꼭 필요한 기능을 붙여, 매일 반복되는 번거로운 일을 덜어 주는 제품을 만듭니다.</p>
<p>생각에서 멈추지 않고, 직접 기획하고 개발해 사람들이 내려받아 쓰는 제품으로 완성합니다.</p>
<div class="facts">
<div class="fact"><span class="k">Apps</span><b>생활 앱</b><p>결제 알림, 갤러리 사진처럼 휴대폰에 쌓이는 정보를 알아서 정리합니다.</p></div>
<div class="fact"><span class="k">Games</span><b>게임</b><p>한국 설화 속 영웅과 요괴를 새롭게 그린 모바일 게임을 만듭니다.</p></div>
</div>
<p style="margin-top:28px"><a class="link-ar" href="/about">GRAFT 더 알아보기 ${gAr}</a></p>
</div>
</div></section>

<section class="sec" style="padding-top:0" aria-labelledby="prod-h"><div class="wrap">
<div class="sec-hd rv"><div><span class="eyebrow">Our Products</span><h2 class="h-lg" id="prod-h">GRAFT가 만든 제품</h2></div><a class="link-ar" href="/products">전체 보기 ${gAr}</a></div>
<div class="cards">${G_PRODUCTS.map(gCard).join('')}</div>
</div></section>

${gPhilSection('작게 시작해서, 매일 쓰는 제품으로.')}
${gCtaSection()}`;
  return gLayout({ path: '/', title: 'GRAFT — Ideas become Digital Experiences',
    desc: 'GRAFT는 일상을 더 편하게 만드는 디지털 제품을 기획하고 개발합니다. 자동가계부 · 앨범 박스 · 그믐: 달을 훔친 자', body });
}

function gProducts() {
  const body = `
<section class="page-hd"><div class="wrap">
<span class="eyebrow rv">Products</span>
<h1 class="h-lg rv d1">매일의 불편함에서 시작한 제품들</h1>
<p class="lede rv d2">생활을 편하게 하는 앱과 한국 설화를 담은 게임. GRAFT가 기획하고 개발한 제품을 소개합니다.</p>
</div></section>
<section style="padding-bottom:clamp(72px,10vw,136px)"><div class="wrap plist">
${G_PRODUCTS.map(p => `<article class="prow rv">
<div class="media" style="background:${p.tint}">${gMedia(p)}</div>
<div class="bd">
<div class="row" style="display:flex;align-items:center;gap:12px"><img src="${GRAFT_ICON[p.icon]}" width="44" height="44" alt="" style="border-radius:12px">${gPill(p)}<span class="muted" style="font-size:14px">${p.platform}</span></div>
<h2>${p.name}</h2><p class="tag">${p.tagline}</p>
<ul>${p.features.slice(0, 3).map(f => `<li>${f[1]}</li>`).join('')}</ul>
<div style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn btn-dark" href="/products/${p.id}">자세히 보기 ${gAr}</a>${p.links[0] ? `<a class="btn btn-ghost" href="${p.links[0].href}"${gExt(p.links[0].href)}>${p.links[0].label}</a>` : ''}</div>
</div></article>`).join('\n')}
</div></section>
${gCtaSection()}`;
  return gLayout({ path: '/products', title: 'Products — GRAFT',
    desc: 'GRAFT의 제품: 자동가계부(결제하면 알아서 기록되는 가계부), 앨범 박스(사진 자동 정리), 그믐: 달을 훔친 자(한국 설화 오토배틀 게임).', body });
}

function gProduct(p) {
  const i = G_PRODUCTS.indexOf(p);
  const prev = G_PRODUCTS[(i + G_PRODUCTS.length - 1) % G_PRODUCTS.length], next = G_PRODUCTS[(i + 1) % G_PRODUCTS.length];
  const isPhone = p.shots.length && p.shots[0][2] < p.shots[0][3];
  const linkBtns = p.links.map(l => `<a class="btn ${l.primary ? 'btn-primary' : 'btn-ghost'}" href="${l.href}"${gExt(l.href)}>${l.label}${l.primary ? ' ' + gAr : ''}</a>`).join('');
  const body = `
<section class="page-hd" style="padding-bottom:0"><div class="wrap">
<nav class="crumb rv" aria-label="위치"><a href="/products">Products</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span></nav>
<div class="p-hero">
<div>
<div class="p-id rv d1"><img src="${GRAFT_ICON[p.icon]}" width="68" height="68" alt="${p.name} 아이콘"><div>${gPill(p)}<div class="plat">${p.platform}</div></div></div>
<h1 class="h-lg rv d1">${p.name}</h1>
<p class="lede rv d2" style="color:var(--text);font-weight:500">${p.tagline}</p>
<p class="lede rv d2">${p.summary}</p>
<div class="cta rv d3">${linkBtns || `<a class="btn btn-ghost" aria-disabled="true">곧 공개</a>`}</div>
<p class="note rv d3">${p.note}</p>
</div>
<div class="p-media rv d2" style="background:${p.tint}">${gMedia(p, true)}</div>
</div>
${p.stats ? `<div class="stats rv">${p.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>` : ''}
</div></section>
<div class="wrap">
<section class="block" aria-labelledby="f-h"><div class="block-grid">
<div class="rv"><span class="eyebrow">Features</span><h2 id="f-h" style="margin-top:12px">주요 기능</h2></div>
<div class="feat">${p.features.map((f, k) => `<div class="rv d${(k % 3) + 1}"><b>${f[0]}</b><p>${f[1]}</p></div>`).join('')}</div>
</div></section>
${p.diffs.length ? `<section class="block" aria-labelledby="d-h"><div class="block-grid">
<div class="rv"><span class="eyebrow">Why ${p.name.split(':')[0]}</span><h2 id="d-h" style="margin-top:12px">차별점</h2></div>
<ol class="diff">${p.diffs.map((d, k) => `<li class="rv"><span>0${k + 1}</span>${d}</li>`).join('')}</ol>
</div></section>` : ''}
${p.shots.length ? `<section class="block" aria-labelledby="s-h"><div class="block-grid">
<div class="rv"><span class="eyebrow">Screens</span><h2 id="s-h" style="margin-top:12px">화면 미리보기</h2></div>
<div class="shots${isPhone ? ' phone' : ''}">${p.shots.map((s, k) => `<figure class="rv d${k + 1}"><img src="${s[0]}" width="${s[2]}" height="${s[3]}" alt="${s[1]}" loading="lazy" decoding="async"><figcaption>${s[1]}</figcaption></figure>`).join('')}</div>
</div></section>` : ''}
<section class="block" aria-labelledby="u-h"><div class="block-grid">
<div class="rv"><span class="eyebrow">Get it</span><h2 id="u-h" style="margin-top:12px">이용하기</h2></div>
<div class="use rv">${linkBtns || `<p class="muted" style="font-size:16px">${p.note}</p>`}
${p.legal.length ? `<p class="legal">${p.legal.map(l => `<a href="${l[1]}"${gExt(l[1])}>${l[0]}</a>`).join(' · ')}</p>` : ''}</div>
</div></section>
<nav class="pnav" aria-label="다른 제품"><a href="/products/${prev.id}"><small>← 이전 제품</small><b>${prev.name}</b></a><a class="nx" href="/products/${next.id}"><small>다음 제품 →</small><b>${next.name}</b></a></nav>
</div>
${gCtaSection()}`;
  return gLayout({ path: '/products/' + p.id, title: `${p.name} — ${p.tagline} | GRAFT`, desc: p.summary, body,
    image: p.cover.src || undefined });
}

function gAbout() {
  const body = `
<section class="page-hd"><div class="wrap">
<span class="eyebrow rv">About</span>
<h1 class="h-lg rv d1">아이디어를 접붙여<br>제품으로 키웁니다.</h1>
<p class="lede rv d2">GRAFT는 일상을 더 편하게 만드는 디지털 제품을 기획하고 개발합니다.</p>
</div></section>
<section class="sec about" aria-labelledby="who-h"><div class="wrap split">
<div class="rv"><span class="eyebrow">Who we are</span><h2 class="h-md" id="who-h" style="margin-top:14px">GRAFT 소개</h2></div>
<div class="prose rv d1">
<p><strong>GRAFT(그래프트)는 「접붙이다」라는 뜻입니다.</strong> 나무에 새 가지를 접붙여 키우듯, 이미 쓰고 있는 휴대폰의 알림·사진 같은 정보에 꼭 필요한 기능을 붙여 생활을 편하게 만듭니다.</p>
<p>떠오른 아이디어를 직접 기획하고, 개발하고, 사람들이 실제로 내려받아 쓰는 제품으로 완성합니다.</p>
</div>
</div></section>
<section class="sec about" aria-labelledby="vision-h"><div class="wrap split">
<div class="rv"><span class="eyebrow">Vision</span><h2 class="h-md" id="vision-h" style="margin-top:14px">브랜드 비전</h2></div>
<div class="prose rv d1">
<p style="font-size:clamp(22px,2.4vw,30px);line-height:1.45;letter-spacing:-.02em;color:var(--text);font-weight:600">Ideas become Digital Experiences.</p>
<p>매일 반복되는 번거로운 일을 덜어 주고, 사람들이 매일 쓰고 싶어지는 디지털 제품을 만드는 것. GRAFT가 만드는 모든 제품의 출발점입니다.</p>
</div>
</div></section>
${gPhilSection('GRAFT가 제품을 만드는 세 가지 기준')}
<section class="sec" aria-labelledby="biz-h"><div class="wrap">
<div class="sec-hd rv"><div><span class="eyebrow">What we do</span><h2 class="h-lg" id="biz-h">주요 사업과 서비스</h2></div><a class="link-ar" href="/products">제품 전체 보기 ${gAr}</a></div>
<div class="ways">
<div class="way rv d1"><span class="eyebrow">Apps</span><h2>생활 앱</h2><p>결제 알림, 갤러리 사진처럼 휴대폰에 쌓이는 정보를 알아서 정리해 주는 안드로이드 앱을 만듭니다.</p>
<ul><li><a href="/products/moneybook">자동가계부</a> — 출시</li><li><a href="/products/album-box">앨범 박스</a> — 준비 중</li></ul></div>
<div class="way rv d2"><span class="eyebrow">Games</span><h2>게임</h2><p>한국 설화 속 영웅과 요괴를 새롭게 그린 모바일 게임을 만듭니다.</p>
<ul><li><a href="/products/geumeum">그믐: 달을 훔친 자</a> — 개발 중</li></ul></div>
</div>
<div class="info rv"><div><small>상호</small><b>GRAFT</b></div><div><small>대표</small><b>SANGWOO LEE</b></div><div><small>CFO</small><b>KWON SU HYUN</b></div><div><small>이메일</small><b><a href="mailto:${G_CONTACT}">${G_CONTACT}</a></b></div></div>
</div></section>
${gCtaSection()}`;
  return gLayout({ path: '/about', title: 'About — GRAFT', desc: 'GRAFT(그래프트)는 「접붙이다」라는 뜻입니다. 휴대폰 속 정보에 꼭 필요한 기능을 붙여 생활을 편하게 만드는 앱과, 한국 설화를 담은 게임을 만듭니다.', body });
}

function gContact() {
  const body = `
<section class="page-hd"><div class="wrap">
<span class="eyebrow rv">Contact</span>
<h1 class="h-lg rv d1">무엇이든 편하게<br>문의해 주세요.</h1>
<p class="lede rv d2">모든 문의는 이메일로 받습니다. 「Gmail로 보내기」를 누르면 받는 사람과 제목이 채워진 메일 쓰기 화면이 새 탭으로 열립니다. 다른 메일을 쓰신다면 주소를 복사해 보내 주세요.</p>
</div></section>
<section style="padding-bottom:clamp(72px,10vw,136px)"><div class="wrap">
<div class="ways">
<div class="way rv d1"><span class="eyebrow">Partnership</span><h2>제휴·협업 문의</h2><p>함께 만들고 싶은 아이디어나 제휴 제안이 있다면 알려 주세요.</p>
<ul><li>제안 내용과 원하는 일정</li><li>회사(또는 이름)와 답장받을 연락처</li></ul>
${gMailBtns('[GRAFT] 제휴·협업 문의', 'btn-primary')}</div>
<div class="way rv d2"><span class="eyebrow">Support</span><h2>서비스 문의</h2><p>앱 사용 중 불편한 점, 기록되지 않는 알림, 환불 관련 문의를 받습니다.</p>
<ul><li>제품 이름(자동가계부 · 앨범 박스 · 그믐)</li><li>휴대폰 기종과 겪은 문제</li></ul>
${gMailBtns('[GRAFT] 서비스 문의', 'btn-dark')}</div>
</div>
<div class="info rv"><div><small>이메일</small><b><a href="mailto:${G_CONTACT}">${G_CONTACT}</a></b> <button class="copy" type="button" data-copy="${G_CONTACT}">복사</button></div><div><small>상호</small><b>GRAFT</b></div><div><small>대표</small><b>SANGWOO LEE</b></div><div><small>CFO</small><b>KWON SU HYUN</b></div></div>
<p class="muted rv" style="font-size:14px;margin-top:20px">그믐 유료 아이템 환불은 <a href="${G_GAME}/#refund"${gExt(G_GAME)} style="text-decoration:underline;text-underline-offset:3px">환불 안내</a>, 자동가계부 사용법은 <a href="/app" style="text-decoration:underline;text-underline-offset:3px">설치 안내</a>에서 먼저 확인할 수 있습니다.</p>
</div></section>`;
  return gLayout({ path: '/contact', title: 'Contact — GRAFT', desc: 'GRAFT 제휴·협업 문의와 서비스 문의는 이메일(graft.korea@gmail.com)로 받습니다.', body });
}
