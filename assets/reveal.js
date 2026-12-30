/* 스크롤 등장 효과 (홈, /lawyer/, 분야 페이지, 칼럼·승소사례 글의 관련 글과 상담 상자)
 * - 숨기는 스타일은 이 파일이 실행될 때만 생긴다. 자바스크립트가 꺼지거나 이 파일을 못 읽으면 모든 내용이 그대로 보인다.
 * - 처음 화면에 이미 보이는 것은 숨기지 않는다. 화면 아래에 있는 것만 숨겼다가 한 번 나타내고 끝낸다.
 * - 화면 위로 지나간 것(# 링크 이동, 빠른 스크롤)은 효과 없이 바로 보인다.
 * - 움직임 줄이기 설정과 인쇄에서는 아래 스타일이 적용되지 않는다.
 */
(() => {
  if (!('IntersectionObserver' in window) || !window.matchMedia) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 제목과 문단: 아래에서 위로
  const TEXT = [
    '.section-label', '.section-title', '.section-body', '.about-name', '.about-office', '.about-role', '.about-desc',
    '.career-section-title', '.about-grid a.practice-more', '.cases-filter', '.prep-box',   // 홈
    '.p-sec > h2', '.p-sec > h3',                                                           // 변호사 소개
    '.sec > h2', '.sec > h3', '.sec > .more', '.call .sec > div:first-child',               // 분야
    '.related > h2', '.cta > p', '.cta > small',                                            // 글 아래, 상담 상자
  ].join(',');
  // 카드와 목록: 차례로
  const ITEM = [
    '.career-item', '.practice-card', '.case-row', '.contact-item', '.map-box',
    '.p-areas > a', '.p-list > li', '.p-faq > div',
    '.ways > div', '.types > li', '.cases > a', '.faq > details',
    '.related > a',
  ].join(',');
  const PHOTO = '.about-portrait';   // 홈 변호사 사진: 위에서 아래로 천천히 드러남
  // 상담 버튼이 든 것은 투명하게 만들지 않고 움직이기만 한다 (늘 보이고 눌리게)
  const CONSULT = 'a[href^="tel:"],a[href*="pf.kakao.com"],a[href*="booking.naver.com"]';

  const EDGE = 64;        // 화면 아래 끝에서 이만큼 올라오면 나타남 (가장 짧은 바닥글보다 작아야 함)
  const STEP = 80;        // 차례로 나타나는 간격(ms)
  const MAX_WAIT = 480;   // 한꺼번에 많이 나타날 때 기다리는 최대 시간(ms)
  const TIME = 850, PHOTO_TIME = 1500;
  const CLASSES = ['rv', 'rv-item', 'rv-solid', 'rv-photo', 'rv-in'];

  const style = document.createElement('style');
  style.textContent = `@media screen and (prefers-reduced-motion: no-preference){
.rv{opacity:0;transform:translateY(28px);transition:none}
.rv.rv-item{transform:translateY(40px) scale(.98)}
.rv.rv-solid{opacity:1;transform:translateY(20px)}
.rv.rv-in{opacity:1;transform:none;transition:opacity ${TIME}ms cubic-bezier(.22,.8,.3,1),transform ${TIME}ms cubic-bezier(.16,1,.3,1);transition-delay:var(--rv-wait,0ms)}
.rv-photo{position:relative}
.rv-photo::after{content:'';position:absolute;inset:-1px;background:#fff;transform-origin:center bottom}
.rv-photo img{transform:scale(1.12)}
.rv-photo.rv-in::after{transform:scaleY(0);transition:transform ${PHOTO_TIME}ms cubic-bezier(.65,0,.2,1)}
.rv-photo.rv-in img{transform:none;transition:transform ${PHOTO_TIME}ms cubic-bezier(.2,.7,.2,1)}
}`;

  const done = new WeakSet();   // 한 번 보인 요소
  const seenRows = new Set();   // 한 번 보인 사례 줄 (목록을 다시 그려도 또 숨기지 않게)
  const rowKey = (el) => (el.matches('.case-row') ? el.getAttribute('href') || el.dataset.id : null);
  const markSeen = (el) => { done.add(el); const k = rowKey(el); if (k) seenRows.add(k); };
  const clear = (el) => { el.classList.remove(...CLASSES); el.style.removeProperty('--rv-wait'); };

  let nextAt = 0;
  function show(el, animate) {
    io.unobserve(el);
    photoIo.unobserve(el);
    markSeen(el);
    if (!animate) { clear(el); return; }
    const isPhoto = el.classList.contains('rv-photo');
    let wait = 0;
    if (!isPhoto) {
      const now = performance.now();
      wait = Math.min(Math.max(nextAt - now, 0), MAX_WAIT);
      nextAt = now + wait + STEP;
      el.style.setProperty('--rv-wait', `${Math.round(wait)}ms`);
    }
    el.classList.add('rv-in');
    // 끝나면 흔적을 지워 원래의 마우스 올림 효과 등이 그대로 동작하게 한다
    setTimeout(() => clear(el), wait + (isPhoto ? PHOTO_TIME : TIME) + 60);
  }

  // 위쪽 여백을 크게 두어, 한 번에 지나친 요소도 빠짐없이 알림을 받는다
  const watch = (edge) => new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) show(e.target, e.boundingClientRect.bottom > 0);
  }, { rootMargin: `1000000px 0px -${edge} 0px` });
  const io = watch(`${EDGE}px`);
  const photoIo = watch('18%');   // 사진은 조금 더 올라온 뒤에 시작해야 드러나는 모습이 보인다

  function scan(root) {
    const found = [...root.querySelectorAll(`${TEXT},${ITEM},${PHOTO}`)].filter((el) => !done.has(el) && !el.classList.contains('rv') && !el.classList.contains('rv-photo'));
    // 위치를 먼저 모두 잰 뒤에 숨긴다
    const below = found.map((el) => el.getBoundingClientRect().top >= innerHeight);
    found.forEach((el, i) => {
      if (!below[i] || seenRows.has(rowKey(el))) { markSeen(el); return; }
      if (el.matches(PHOTO)) { el.classList.add('rv-photo'); photoIo.observe(el); return; }
      el.classList.add('rv');
      if (el.querySelector(CONSULT)) el.classList.add('rv-solid');
      else if (el.matches(ITEM)) el.classList.add('rv-item');
      io.observe(el);
    });
  }

  try {
    document.head.append(style);
    scan(document);
    // 홈 승소사례 목록은 노션에서 새로 받거나 분야를 고르면 다시 그려진다
    const grid = document.getElementById('casesGrid');
    if (grid) new MutationObserver(() => scan(grid)).observe(grid, { childList: true });
    // 키보드로 이동해 온 것은 바로 보인다
    document.addEventListener('focusin', (e) => {
      const el = e.target.closest('.rv:not(.rv-in)');
      if (el) show(el, false);
    });
  } catch (err) {
    style.remove();   // 문제가 생기면 숨기는 스타일을 없애 모두 보이게 한다
    throw err;
  }
})();
