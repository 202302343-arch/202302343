/* 메인 타이틀 인터랙션 (차분한 버전)
   - 글자 스티커가 아래에서 살며시 올라와 자리를 잡는다
   - 마우스를 가까이 대면 글자가 살짝 비켜나고, 멀어지면 부드럽게 돌아온다
   - 글자를 끌어서 놓을 수 있고, 톡 치면 가볍게 한 번 뛴다
   - 주사위를 굴리면 글자들이 한 번 차례로 뛰어오른다
   initHeroTitle(heroElement) → 정리 함수 반환 */
window.initHeroTitle = function initHeroTitle(hero) {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const title = hero.querySelector('.kt');
  const fx = hero.querySelector('.kt-fx');
  const dice = hero.querySelector('.dice-btn');
  const cube = hero.querySelector('.dice-cube');
  const diceLabel = hero.querySelector('.dice-label');
  const paper = hero.querySelector('.paper');
  const COLORS = ['#0b4ea2', '#f0a8bc', '#dce447', '#f2e22a', '#111111', '#ffffff'];

  const bodies = [...hero.querySelectorAll('.kt-b')].map((el, i) => ({
    el, i, hx: 0, hy: 0, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, s: 1, ts: 1,
    active: false, drag: null,
  }));

  let raf = 0, alive = true, visible = true;
  let fs = 60;
  const P = { x: -1e4, y: -1e4, inside: false };
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

  /* ---------- 위치 재기 ---------- */
  function measure() {
    const tr = title.getBoundingClientRect();
    fs = parseFloat(getComputedStyle(title).fontSize) || 60;
    bodies.forEach(b => {
      const r = b.el.getBoundingClientRect();
      b.hx = r.left + r.width / 2 - tr.left - b.x;
      b.hy = r.top + r.height / 2 - tr.top - b.y;
      b.w = r.width; b.h = r.height;
    });
  }

  function render(b) {
    b.el.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${b.r.toFixed(2)}deg) scale(${b.s.toFixed(3)})`;
  }

  /* ---------- 반응 없이 정지 (움직임 줄이기 설정) ---------- */
  if (reduce) {
    bodies.forEach(b => { b.el.style.opacity = 1; });
    paper?.remove();
    hero.classList.add('is-ready');
    if (dice) dice.addEventListener('click', () => rollDice(true));
    return () => {};
  }

  /* ---------- 물리 ---------- */
  const K = 0.06;       // 제자리로 돌아가는 힘
  const DAMP = 0.76;    // 감속 (클수록 오래 출렁임)
  const REPEL = 0.9;    // 마우스가 미는 힘

  function step() {
    raf = 0;
    if (!alive) return;
    const tr = title.getBoundingClientRect();
    const R = fs * 0.95;
    let moving = false;

    for (const b of bodies) {
      if (!b.active) continue;
      if (b.drag) {
        const nx = P.x - tr.left - b.hx - b.drag.ox;
        const ny = P.y - tr.top - b.hy - b.drag.oy;
        b.vx = nx - b.x; b.vy = ny - b.y;
        b.x = nx; b.y = ny;
        b.r += (Math.max(-12, Math.min(12, b.vx * 0.8)) - b.r) * 0.2;
        moving = true;
      } else {
        let ax = -b.x * K, ay = -b.y * K;
        if (P.inside) {
          const cx = tr.left + b.hx + b.x, cy = tr.top + b.hy + b.y;
          const dx = cx - P.x, dy = cy - P.y;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.5) {
            const f = (1 - d / R) ** 2 * REPEL * (fs / 60);
            ax += (dx / d) * f; ay += (dy / d) * f;
            b.ts = 1.03;
          } else b.ts = 1;
        } else b.ts = 1;
        b.vx = (b.vx + ax) * DAMP;
        b.vy = (b.vy + ay) * DAMP;
        b.x += b.vx; b.y += b.vy;
        b.vr = (b.vr - b.r * 0.08 + b.vx * 0.03) * 0.78;
        b.r += b.vr;
      }
      b.s += (b.ts - b.s) * 0.18;
      if (Math.abs(b.x) + Math.abs(b.y) + Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.r) > 0.05 || Math.abs(b.s - b.ts) > 0.002 || b.drag) moving = true;
      render(b);
    }

    // 제목 전체가 마우스 쪽으로 살짝 기울기
    tilt.x += (tilt.tx - tilt.x) * 0.08;
    tilt.y += (tilt.ty - tilt.y) * 0.08;
    if (Math.abs(tilt.x - tilt.tx) + Math.abs(tilt.y - tilt.ty) > 0.01) moving = true;
    title.style.transform = `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`;

    if (moving || P.inside) wake();
  }
  function wake() { if (!raf && alive && visible) raf = requestAnimationFrame(step); }

  /* ---------- 등장: 백지가 펼쳐지고 글자가 떨어진다 ---------- */
  function drop(delayBase) {
    bodies.forEach((b, k) => {
      setTimeout(() => {
        if (!alive) return;
        b.y = fs * 0.35; b.x = 0; b.r = 0; b.vx = 0; b.vy = 0;
        b.active = true;
        b.el.style.opacity = 1;
        render(b);
        wake();
      }, delayBase + k * 45);
    });
  }

  measure();
  paper?.remove();
  drop(100);
  setTimeout(() => hero.classList.add('is-ready'), 500);

  /* ---------- 마우스·터치 ---------- */
  function onMove(e) {
    P.x = e.clientX; P.y = e.clientY;
    if (e.pointerType === 'mouse') {
      P.inside = true;
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / Math.min(r.height, window.innerHeight) - 0.5;
      tilt.ty = nx * 2;
      tilt.tx = -ny * 1.5;
    }
    wake();
  }
  function onLeave() {
    P.inside = false; P.x = P.y = -1e4;
    tilt.tx = tilt.ty = 0;
    wake();
  }
  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', onLeave);

  bodies.forEach(b => {
    b.el.addEventListener('pointerdown', e => {
      if (!b.active || e.button > 0) return;
      e.preventDefault();
      const tr = title.getBoundingClientRect();
      P.x = e.clientX; P.y = e.clientY;
      b.drag = {
        ox: e.clientX - (tr.left + b.hx + b.x),
        oy: e.clientY - (tr.top + b.hy + b.y),
        sx: e.clientX, sy: e.clientY, t: performance.now(),
      };
      b.ts = 1.18;
      b.el.classList.add('is-grab');
      try { b.el.setPointerCapture(e.pointerId); } catch { /* 포인터가 이미 사라짐 */ }
      wake();
    });
    const release = e => {
      if (!b.drag) return;
      const moved = Math.hypot(e.clientX - b.drag.sx, e.clientY - b.drag.sy);
      const quick = performance.now() - b.drag.t < 350;
      b.drag = null;
      b.ts = 1;
      b.el.classList.remove('is-grab');
      if (moved < 6 && quick) hop(b, true);
      if (e.pointerType !== 'mouse') { P.inside = false; P.x = P.y = -1e4; }
      wake();
    };
    b.el.addEventListener('pointerup', release);
    b.el.addEventListener('pointercancel', release);
    b.el.addEventListener('lostpointercapture', release);
  });

  /* ---------- 톡 치기: 통통 + 색종이 ---------- */
  function hop(b, burst) {
    b.vy -= fs * 0.16;
    b.vr += (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 4);
    b.s = 1.06;
    if (burst) confetti(b);
    wake();
  }

  function confetti(b) {
    const tr = title.getBoundingClientRect();
    const fr = fx.getBoundingClientRect();
    const cx = tr.left + b.hx + b.x - fr.left;
    const cy = tr.top + b.hy + b.y - fr.top;
    const n = 6;
    for (let k = 0; k < n; k++) {
      const p = document.createElement('i');
      const shape = ['sq', 'ci', 'tr', 'st'][k % 4];
      p.className = 'cf cf-' + shape;
      const size = 5 + Math.random() * 5;
      p.style.cssText = `left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;--c:${COLORS[k % COLORS.length]}`;
      fx.appendChild(p);
      const a = (Math.PI * 2 * k) / n + Math.random() * 0.5;
      const dist = fs * (0.5 + Math.random() * 0.4);
      const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist - fs * 0.4;
      p.animate([
        { transform: 'translate(-50%,-50%) rotate(0deg) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${(Math.random() - 0.5) * 540}deg) scale(1)`, opacity: 1, offset: 0.7 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + fs * 0.6}px)) rotate(${(Math.random() - 0.5) * 720}deg) scale(.4)`, opacity: 0 },
      ], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
    }
  }

  /* ---------- 주사위 ---------- */
  // 각 눈이 정면으로 오는 회전값
  const FACE = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
  let spins = 0, rolling = false;
  function rollDice(staticOnly) {
    if (rolling) return;
    const n = 1 + Math.floor(Math.random() * 6);
    spins += 2;
    const [rx, ry] = FACE[n];
    if (cube) cube.style.transform = `rotateX(${rx + 360 * spins}deg) rotateY(${ry + 360 * spins}deg)`;
    if (staticOnly) { if (diceLabel) diceLabel.textContent = `${n}!`; return; }
    rolling = true;
    dice.classList.add('is-rolling');
    setTimeout(() => {
      rolling = false;
      dice.classList.remove('is-rolling');
      if (diceLabel) diceLabel.textContent = `${n}! 다시 굴리기`;
      // 글자들이 한 번 차례로 뛴다
      bodies.forEach((b, k) => setTimeout(() => alive && hop(b, false), k * 60));
    }, 950);
  }
  dice?.addEventListener('click', () => rollDice(false));

  /* ---------- 크기 변화·화면 밖 ---------- */
  const ro = new ResizeObserver(() => { measure(); wake(); });
  ro.observe(title);
  document.fonts?.ready.then(() => { if (alive) { measure(); wake(); } });
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  });
  io.observe(hero);

  return function cleanup() {
    alive = false;
    if (raf) cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
  };
};
