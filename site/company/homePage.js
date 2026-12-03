// graftkorea.com 첫 화면 — moneybook-sync Worker 의 function homePage() { ... } 를 이 함수로 통째로 바꾼다.
// (나머지 코드: /app, /privacy, /terms, /api 는 건드리지 않음)
function homePage() {
  const app = (o) => `<div class="card" style="padding:0;overflow:hidden">
${o.img ? `<img src="${o.img}" alt="${o.name}" style="width:100%;height:${o.fit === 'contain' ? 240 : 170}px;object-fit:${o.fit || 'cover'};display:block;background:${o.bg}">` : `<div style="height:120px;display:flex;align-items:center;justify-content:center;font-size:56px;background:${o.bg}">${o.icon}</div>`}
<div style="padding:16px 18px 18px">
<h3 style="margin:0 0 4px">${o.icon} ${o.name} <span class="sub">${o.sub}</span></h3>
<p>${o.desc}</p>
<ul style="margin-top:8px">${o.pts.map(t => `<li>${t}</li>`).join('')}</ul>
${o.btn ? `<a class="btn" href="${o.href}">${o.btn}</a>` : ''}
</div></div>`;
  return shell('GRAFT — 생활을 편하게 만드는 작은 앱',
    'GRAFT 는 일상의 번거로운 일을 자동으로 정리해 주는 모바일 앱과 게임을 만듭니다. 자동가계부 · 앨범 박스 · 그믐: 달을 훔친 자',
    `<span class="tag">GRAFT</span>
<h1>생활을 편하게 만드는<br>작은 앱을 만듭니다</h1>
<p>GRAFT 는 매일 반복되는 번거로운 일을 자동으로 정리해 주는 모바일 앱, 그리고 한국 설화를 담은 게임을 만드는 팀입니다. 회원가입 없이 바로 쓰고, 내 정보는 내 휴대폰에 두는 앱을 지향합니다.</p>

<h2>회사 소개</h2>
<div class="card">
<p>GRAFT(그래프트)는 「접붙이다」라는 뜻처럼, 이미 쓰고 있는 휴대폰의 알림·사진 같은 정보에 작은 기능을 붙여 생활을 편하게 만듭니다.</p>
<ul style="margin-top:8px">
<li><b>내 정보는 내 휴대폰에</b> — 회원가입·광고 없이, 꼭 필요한 것만 저장</li>
<li><b>설치하면 바로</b> — 복잡한 설정 없이 알아서 정리</li>
<li><b>작고 꾸준하게</b> — 쓰는 사람의 의견으로 계속 다듬음</li>
</ul>
</div>

<h2>앱</h2>
${app({ icon: '📒', name: '자동가계부', sub: '안드로이드', bg: '#DFF3E8',
  img: IMG + 'screens/screen1-main-v2.png', fit: 'contain',
  desc: '카드 결제 알림을 읽어 지출을 자동으로 기록하는 가계부.',
  pts: ['문자·카카오톡·카드사·은행·페이 알림을 읽어 자동 기록', '달력·그래프·카드별 정리', '가족과 링크 하나로 함께 보기'],
  btn: '자동가계부 자세히 보기', href: '/app' })}
${app({ icon: '🗂️', name: '앨범 박스', sub: '안드로이드 · 준비 중', bg: '#E8EEF9',
  desc: '갤러리 사진을 찍은 장소와 출처별로 자동으로 묶어 보여 주는 앱.',
  pts: ['사진·동영상의 위치(GPS)로 집·회사·지역·해외별 자동 분류', '카카오톡·스크린샷·다운로드는 출처별로 따로', '분기별 폴더로 정리해 PC로 내보내기'] })}
${app({ icon: '🌙', name: '그믐: 달을 훔친 자', sub: '안드로이드 게임 · 준비 중', bg: '#1f1830',
  img: 'https://game.graftkorea.com/img/hero.webp',
  desc: '한국 설화 속 영웅과 요괴가 진을 짜고 싸우는 오토배틀 게임.',
  pts: ['캐릭터 39명 · 6진영 · STAGE 30', '별 ★6 · 짝 합체 · 진법 장비', '뽑기(확률형) 상품 없음'],
  btn: '게임 소개 보기', href: 'https://game.graftkorea.com' })}

<h2>회사 정보</h2>
<div class="card">
<p>상호: GRAFT<br>대표: SANGWOO LEE<br>이메일: <a href="mailto:${CONTACT}">${CONTACT}</a></p>
</div>`);
}
