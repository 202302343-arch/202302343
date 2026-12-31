/* 메인 타이틀 인터랙션 (원본 Wix 타이틀 이미지를 그대로 쓰는 버전)
   - 타이틀 스티커가 마우스 쪽으로 살짝 기울고, 빛이 마우스를 따라 스친다
   - 누르면 꾹 눌렸다가 통 하고 돌아온다
   - 처음 들어오면 살며시 떠오르며 나타난다
   initHeroTitle(heroElement) → 정리 함수 반환 */
window.initHeroTitle = function initHeroTitle(hero) {
  'use strict';
  const title = hero.querySelector('.hero-title');
  const tiltEl = hero.querySelector('.ht-tilt');
  const titleImg = hero.querySelector('.ht-img');
  if (!title || !tiltEl) return () => {};

  // 이미지가 준비되면 등장
  const show = () => hero.classList.add('is-ready');
  if (titleImg && !titleImg.complete) {
    titleImg.addEventListener('load', show, { once: true });
    titleImg.addEventListener('error', show, { once: true });
  } else requestAnimationFrame(show);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const MAX_Y = 9;   // 좌우로 기우는 최대 각도
  const MAX_X = 7;   // 위아래로 기우는 최대 각도
  const t = { rx: 0, ry: 0, trx: 0, try: 0, mx: 50, my: 30, tmx: 50, tmy: 30, glow: 0, tglow: 0 };
  const sp = { s: 1, v: 0, ts: 1 };   // 누르기용 스프링
  let raf = 0, alive = true;

  function step() {
    raf = 0;
    if (!alive) return;
    t.rx += (t.trx - t.rx) * 0.1;
    t.ry += (t.try - t.ry) * 0.1;
    t.mx += (t.tmx - t.mx) * 0.15;
    t.my += (t.tmy - t.my) * 0.15;
    t.glow += (t.tglow - t.glow) * 0.12;
    sp.v = (sp.v + (sp.ts - sp.s) * 0.2) * 0.72;
    sp.s += sp.v;

    tiltEl.style.transform =
      `rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg) scale(${sp.s.toFixed(4)})`;
    tiltEl.style.setProperty('--mx', t.mx.toFixed(1) + '%');
    tiltEl.style.setProperty('--my', t.my.toFixed(1) + '%');
    tiltEl.style.setProperty('--glow', t.glow.toFixed(3));

    const busy = Math.abs(t.trx - t.rx) + Math.abs(t.try - t.ry) > 0.02
      || Math.abs(t.tmx - t.mx) + Math.abs(t.tmy - t.my) > 0.1
      || Math.abs(t.tglow - t.glow) > 0.003
      || Math.abs(sp.ts - sp.s) + Math.abs(sp.v) > 0.0005;
    if (busy) raf = requestAnimationFrame(step);
  }
  const wake = () => { if (!raf && alive) raf = requestAnimationFrame(step); };

  function aim(e) {
    const r = title.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    t.try = nx * MAX_Y;
    t.trx = -ny * MAX_X;
    t.tmx = ((e.clientX - r.left) / r.width) * 100;
    t.tmy = ((e.clientY - r.top) / r.height) * 100;
    t.tglow = 1;
    wake();
  }
  function rest() {
    t.trx = t.try = 0; t.tglow = 0;
    wake();
  }

  const onMove = e => { if (e.pointerType === 'mouse') aim(e); };
  const onLeave = () => rest();
  const onDown = e => {
    if (e.button > 0) return;
    sp.ts = 0.95;
    if (e.pointerType !== 'mouse') aim(e);
    wake();
  };
  const onUp = e => {
    if (sp.ts === 1) return;
    sp.ts = 1;
    sp.v += 0.035;           // 통 하고 튀어 오르기
    if (e.pointerType !== 'mouse') rest();
    wake();
  };

  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', onLeave);
  title.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  return function cleanup() {
    alive = false;
    if (raf) cancelAnimationFrame(raf);
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
  };
};
