/* 미디어출판 온라인전시 2026 — 해시 라우터 기반 단일 페이지 사이트
   내용은 data.js (window.SITE)에 있고, 이 파일은 화면만 그린다. */
(() => {
  'use strict';

  const S = window.SITE;
  const app = document.getElementById('app');
  const SITE_NAME = '미디어출판 온라인전시 2026';
  const INSTAGRAM = 'https://www.instagram.com/seoil.mpge26/';

  const NAV = [
    ['HOME', '#/'],
    ['ABOUT', '#/about'],
    ['EXHIBITION', '#/exhibition'],
    ['PROJECT', '#/project'],
    ['STUDENTS', '#/students'],
    ['책만사', '#/book'],
    ['INSTAGRAM', INSTAGRAM],
    ['GUEST BOOK', '#/guestbook'],
  ];

  // 작품 라벨 색 (원본 사이트 PROJECT 페이지와 같은 순서)
  const PILL = [
    'rgba(223,49,49,.68)', 'rgb(191,191,191)', 'rgb(190,227,212)',
    'rgba(0,87,225,.65)', 'rgba(139,0,0,.45)', 'rgba(186,218,85,.66)',
    'rgba(124,79,162,.65)', 'rgba(64,64,64,.45)', 'rgba(191,191,191,.66)',
    'rgba(167,15,27,.65)', 'rgba(119,97,172,.45)', 'rgba(136,211,233,.66)',
    'rgba(91,167,255,.66)', 'rgba(102,46,145,.66)', 'rgb(191,191,191)',
    'rgba(241,118,72,.66)', 'rgba(173,212,211,.66)', 'rgba(191,191,191,.66)',
    'rgba(227,43,53,.66)', 'rgba(233,104,160,.66)',
  ];

  /* ---------- helpers ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = id => `assets/img/${id}.webp`;
  const vsrc = id => `assets/video/${id}.mp4`;
  const link = (...parts) => '#/' + parts.map(encodeURIComponent).join('/');
  const img = (id, alt = '', cls = '', eager = false) =>
    `<img class="${cls}" src="${src(id)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const projectBySlug = slug => S.projects.find(p => p.slug === slug);
  const studentByName = name => S.students.find(s => s.name === name);
  const pill = (text, color) => `<span class="pill" style="--pill:${color}">${esc(text)}</span>`;

  /* ---------- nav ---------- */
  function buildNav() {
    const items = NAV.map(([label, href]) => {
      const ext = href.startsWith('http');
      return `<a href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''} data-nav="${href}">${label}</a>`;
    }).join('');
    document.getElementById('gnb').innerHTML = items;
    document.querySelector('.footer-nav').innerHTML = items;
  }

  function markNav(section) {
    document.querySelectorAll('[data-nav]').forEach(a => {
      const on = a.dataset.nav === '#/' + section || (section === '' && a.dataset.nav === '#/');
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* 타이틀 한 줄: 글자마다 스티커 하나 (colors: 글자 위치 → 색 이름) */
  function ktLine(text, colors, row) {
    const spark = row === 1 ? '<span class="kt-b kt-spark"><svg viewBox="0 0 40 40"><path d="M20 1c2 11 8 17 19 19-11 2-17 8-19 19-2-11-8-17-19-19C12 18 18 12 20 1z"/></svg></span>' : '';
    return `<span class="kt-row kt-row-${row}" aria-hidden="true">${[...text].map((ch, i) =>
      `<span class="kt-b kt-ch${colors[i] ? ' is-' + colors[i] : ''}" data-ch="${ch}"><span>${ch}</span></span>`).join('')}${spark}</span>`;
  }

  /* ---------- pages ---------- */
  function pageHome() {
    const h = S.home;
    return `
    <section class="hero" aria-label="제33회 미디어출판학과 졸업작품전">
      <div class="hero-stage">
        <div class="hero-bg" aria-hidden="true">${img(h.board, '', 'hero-board', true)}</div>
        <h1 class="kt" aria-label="제33회 미디어출판학과 졸업작품전">
          <span class="kt-row kt-row-0" aria-hidden="true"><span class="kt-b kt-bubble">제33회</span></span>
          ${ktLine('미디어', { 0: 'blue' }, 1)}
          ${ktLine('출판학과', { 2: 'pink' }, 2)}
          ${ktLine('졸업작품전', { 1: 'lime' }, 3)}
        </h1>
        <div class="kt-fx" aria-hidden="true"></div>
        <p class="kt-hint" aria-hidden="true"><span>✦</span> 글자에 마우스를 대거나 끌어 보세요</p>
        <div class="hero-date">
          <p class="hd-range"><span class="hd-year">2026</span><small>FRI</small><b>11.20</b><i aria-hidden="true"></i><small>MON</small><b>11.23</b></p>
          <p class="hd-place">호천관 1F 다목적 무빙홀</p>
          <p class="hd-open">개막식<br>11.20 (금) 오후 2:00</p>
          <p class="hd-uni"><b>SEOIL UNIVERSITY</b><br>MEDIA &amp; PUBLISHING<br>GRADUATION EXHIBITION</p>
          <button class="dice-btn" type="button" aria-label="주사위 굴리기: 글자들이 차례로 뛰어올라요">
            <span class="dice-scene" aria-hidden="true"><span class="dice-cube">
              ${[1, 2, 3, 4, 5, 6].map(n => `<span class="dice-face f${n}">${'<i></i>'.repeat(n)}</span>`).join('')}
            </span></span>
            <span class="dice-label" aria-live="polite">주사위 굴리기</span>
          </button>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">
      ${Array(2).fill('<span>백지전</span><span>✦</span><span>제33회 미디어출판학과 졸업작품전</span><span>✦</span><span>2026. 11. 20 — 11. 23</span><span>✦</span><span>호천관 1F 다목적 무빙홀</span><span>✦</span><span>SEOIL UNIVERSITY MEDIA &amp; PUBLISHING</span><span>✦</span>').join('')}
    </div></div>

    <section class="wrap baekji reveal">
      <h2 class="sr-only">백지전</h2>
      ${img(h.baekji, '백지전 — 백지는 무엇이든 자유롭게 펼쳐낼 수 있는 무한한 전개(展開)의 공간입니다. 모든 창작이 시작되는 가장 순수한 공간에서, 미디어출판학과 학생들이 지난 3년동안 쌓아온 생각과 기록을 하나의 가능성으로 펼쳐 보이고자 합니다.')}
    </section>

    <section class="wrap poster-sec reveal">
      <button class="poster zoomable" type="button" data-zoom="${h.poster}" aria-label="포스터 크게 보기">${img(h.poster, '제33회 미디어출판학과 졸업작품전 포스터')}</button>
      <div class="poster-text">
        <p class="poster-no">제33회</p>
        <h2 class="poster-title">미디어출판학과<br>졸업작품전</h2>
        <p class="poster-meta"><span>2026. 11. 20 (금) - 11. 23 (월)</span><span>서일대학교 호천관 1F 다목적 무빙홀</span></p>
      </div>
    </section>

    <section class="wrap center-sec reveal">
      <h2 class="sec-title">교수진</h2>
      ${img(h.faculty, '교수진', 'faculty')}
    </section>

    <section class="wrap center-sec reveal">
      <h2 class="sec-title">졸업전시준비위원회 조직도</h2>
      <button class="zoomable org" type="button" data-zoom="${h.org}" aria-label="조직도 크게 보기">${img(h.org, '졸업전시준비위원회 조직도')}</button>
    </section>`;
  }

  function pageAbout() {
    const a = S.about;
    const circle = it => `<a class="circle" href="${link('about', it.slug)}">${img(it.thumb, it.title)}<span class="circle-label">${esc(it.title)}</span></a>`;
    return `
    <section class="about-intro reveal">
      <h1 class="sr-only">ABOUT — 미디어출판학과</h1>
      ${img(a.intro, '미디어출판학과는 미디어출판분야 국내 최고의 학과로 자리매김하기 위하여 학과 비전으로 ‘기술융합출판 미디어출판분야 최고의 미래 전문가 양성 학과’로 삼는다. 2022년부터 3년제 과정을 운영하고 있으며, ICT-AI 기반 미디어출판 분야 전문인재 양성을 목표로 한다.', '', true)}
    </section>

    <section class="wrap center-sec reveal">
      <h2 class="sec-title">산학협력업체 프로젝트</h2>
      <div class="carousel">
        <button class="car-btn prev" type="button" aria-label="이전">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
        </button>
        <div class="car-track">${a.industry.map(circle).join('')}</div>
        <button class="car-btn next" type="button" aria-label="다음">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </section>

    <section class="wrap center-sec reveal">
      <h2 class="sec-title">동아리</h2>
      <div class="clubs">
        ${a.clubs.map(c => `<a class="club" href="${link('about', c.slug)}">${img(c.thumb, c.title)}<span class="sr-only">${esc(c.title)}</span></a>`).join('')}
      </div>
    </section>`;
  }

  function pageAboutSub(slug) {
    const all = [...S.about.industry, ...S.about.clubs];
    const it = all.find(x => x.slug === slug);
    if (!it) return null;
    return {
      title: it.title,
      html: `
      <article class="wrap detail">
        <h1 class="detail-title">${esc(it.title)}</h1>
        <div class="stack">${it.images.map((id, i) => img(id, `${it.title} ${i + 1}`, '', i === 0)).join('')}</div>
        <p class="back"><a href="#/about">← ABOUT으로</a></p>
      </article>`,
    };
  }

  function pageExhibition() {
    const e = S.exhibition;
    const zoneTitle = z => `${z.id} 구역 · ${z.name}`;
    return `
    <h1 class="sr-only">EXHIBITION</h1>
    <section class="wrap baekji reveal">
      ${img(e.baekji, '백지전 — 백지는 무엇이든 자유롭게 펼쳐낼 수 있는 무한한 전개(展開)의 공간입니다.', '', true)}
    </section>
    <section class="wrap center-sec reveal">
      <h2 class="sec-title">전시장 배치도</h2>
      <p class="map-guide">구역 표시를 누르면 그 구역의 실사 이미지를 볼 수 있어요.</p>
      <div class="floor">
        ${img(e.map, '호천관 1F 다목적 무빙홀 전시장 배치도', 'floor-img')}
        ${e.zones.map((z, i) => `
        <button class="zone-pin" type="button" style="left:${z.x}%;top:${z.y}%" data-zone="${i}" aria-label="${esc(zoneTitle(z))} 실사 보기">
          <span class="zone-tip" aria-hidden="true">${img(z.img, '')}<b>${esc(z.id)}</b> ${esc(z.name)}</span>
        </button>`).join('')}
      </div>
      <ul class="zone-list">
        ${e.zones.map((z, i) => `<li><button type="button" data-zone="${i}"><b>${esc(z.id)}</b>${esc(z.name)}</button></li>`).join('')}
      </ul>
    </section>
    <dialog class="zone-view" aria-labelledby="zone-title">
      <div class="zv-head">
        <h2 id="zone-title"></h2>
        <button type="button" class="zv-close" aria-label="닫기">×</button>
      </div>
      <img class="zv-img" alt="">
      <div class="zv-nav">
        <button type="button" class="zv-prev" aria-label="이전 구역">←</button>
        <span class="zv-count"></span>
        <button type="button" class="zv-next" aria-label="다음 구역">→</button>
      </div>
    </dialog>`;
  }

  function initFloor() {
    const zones = S.exhibition.zones;
    const dlg = app.querySelector('.zone-view');
    if (!dlg) return;
    const title = dlg.querySelector('#zone-title');
    const im = dlg.querySelector('.zv-img');
    const count = dlg.querySelector('.zv-count');
    let cur = 0, opener = null;
    const show = i => {
      cur = (i + zones.length) % zones.length;
      const z = zones[cur];
      title.textContent = `${z.id} 구역 · ${z.name}`;
      im.src = src(z.img);
      im.alt = `${z.id} 구역 ${z.name} 실사 이미지`;
      count.textContent = `${cur + 1} / ${zones.length}`;
      app.querySelectorAll('[data-zone]').forEach(b => b.classList.toggle('is-on', +b.dataset.zone === cur));
    };
    app.querySelectorAll('[data-zone]').forEach(b => b.addEventListener('click', () => {
      opener = b;
      show(+b.dataset.zone);
      if (!dlg.open) dlg.showModal();
    }));
    dlg.querySelector('.zv-prev').onclick = () => show(cur - 1);
    dlg.querySelector('.zv-next').onclick = () => show(cur + 1);
    dlg.querySelector('.zv-close').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    dlg.addEventListener('close', () => {
      app.querySelectorAll('[data-zone]').forEach(b => b.classList.remove('is-on'));
      opener?.focus();
    });
  }

  function pageProjects() {
    const card = (p, i) => `
      <a class="work-card" href="${link('project', p.slug)}">
        <span class="work-thumb">${img(p.thumb, `${p.name} 포스터`)}</span>
        ${pill(p.name, PILL[i % PILL.length])}
        <span class="work-members">${esc(p.members)}</span>
      </a>`;
    const team = S.projects.filter(p => p.team);
    const solo = S.projects.filter(p => !p.team);
    const idx = p => S.projects.indexOf(p);
    return `
    <section class="wrap center-sec">
      <h1 class="sec-title">팀별 작품</h1>
      <div class="work-grid">${team.map(p => card(p, idx(p))).join('')}</div>
    </section>
    <section class="wrap center-sec">
      <h2 class="sec-title">개인 작품</h2>
      <div class="work-grid">${solo.map(p => card(p, idx(p))).join('')}</div>
    </section>`;
  }

  function pageProject(slug) {
    const p = projectBySlug(slug);
    if (!p) return null;
    const i = S.projects.indexOf(p);
    const prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
    const next = S.projects[(i + 1) % S.projects.length];
    const members = p.members.split(' · ').map(n => studentByName(n)
      ? `<a href="${link('students', n)}">${esc(n)}</a>` : esc(n)).join(' · ');
    return {
      title: p.title || p.name,
      html: `
      <article class="detail">
        <header class="wrap detail-head sr-only">
          <h1 class="detail-title">${esc(p.name)}${p.title && p.title !== p.name ? ` <small>${esc(p.title)}</small>` : ''}</h1>
          <p class="detail-members">${members}</p>
        </header>
        <div class="stack project-stack">
          ${p.images.map((id, k) => img(id, `${p.name} 작품 이미지 ${k + 1}`, k === 0 ? 'wide' : '', k === 0)).join('')}
          ${p.videos.map(v => `<video src="${vsrc(v)}" poster="assets/video/${v}.jpg" controls playsinline preload="none"></video>`).join('')}
        </div>
        <nav class="wrap pager" aria-label="다른 작품">
          <a href="${link('project', prev.slug)}"><span>이전 작품</span><b>${esc(prev.name)}</b></a>
          <a class="to-list" href="#/project">목록</a>
          <a href="${link('project', next.slug)}"><span>다음 작품</span><b>${esc(next.name)}</b></a>
        </nav>
      </article>`,
    };
  }

  const FILTERS = ['전체', '마케팅', '기획', '디자인', '편집'];
  function pageStudents(filter = '전체') {
    const list = S.students.filter(s => filter === '전체' || s.roles.includes(filter));
    return `
    <section class="wrap center-sec students">
      <h1 class="sr-only">STUDENTS</h1>
      <div class="filters" role="tablist" aria-label="분야별 보기">
        ${FILTERS.map(f => `<button type="button" role="tab" class="filter${f === filter ? ' is-on' : ''}" aria-selected="${f === filter}" data-filter="${f}">${f}</button>`).join('')}
      </div>
      <div class="student-grid">
        ${list.map(s => `
        <a class="student-card" href="${link('students', s.name)}">
          <span class="student-photo">${img(s.photo, `${s.name} 사진`)}</span>
          <span class="student-name">${esc(s.name)}</span>
          <span class="student-role">${esc(s.roles.join(' · '))}</span>
        </a>`).join('')}
      </div>
    </section>`;
  }

  function pageStudent(name) {
    const s = studentByName(name);
    if (!s) return null;
    const projs = s.projects.map(projectBySlug).filter(Boolean);
    return {
      title: s.name,
      html: `
      <article class="wrap student">
        <div class="student-top">
          ${img(s.photo, `${s.name} 사진`, 'student-big', true)}
          <div class="student-info">
            <p class="student-intro">${esc(s.intro).replace(/\n/g, '<br>')}</p>
            <h1 class="student-h">${esc(s.name)}</h1>
            <p class="student-roles">${esc(s.roles.join(' · '))}</p>
            ${s.email ? `<p class="student-mail"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p>` : ''}
          </div>
        </div>
        ${s.portfolio ? `
        <section class="student-link">
          <h2>${pill('포트폴리오', 'rgb(220,232,235)')}</h2>
          <a class="banner" href="${link('portfolio', s.portfolio)}">${img(s.pfBanner, `${s.name} 포트폴리오 보기`)}</a>
        </section>` : ''}
        ${projs.length ? `
        <section class="student-link">
          <h2>${pill('팀/개인 작품', 'rgb(220,232,235)')}</h2>
          ${projs.map(p => `<a class="banner" href="${link('project', p.slug)}">${img(s.projBanner, `${p.name} 작품 보기`)}</a>`).join('')}
        </section>` : ''}
        <p class="back"><a href="#/students">← STUDENTS로</a></p>
      </article>`,
    };
  }

  function pagePortfolio(key) {
    const pf = S.portfolios[key];
    if (!pf) return null;
    const owner = key.replace(/portfolio.*$/, '');
    const sub = key.includes('-') ? key.split('-').pop() : '';
    const parent = sub ? key.slice(0, key.lastIndexOf('-')) : '';
    let body;
    if (pf.subs.length) {
      body = `<div class="pf-hub">${pf.subs.map(x => `
        <a class="pf-sub" href="${link('portfolio', x.slug)}">
          ${pill(x.label, 'rgb(220,232,235)')}
          <span class="pf-sub-img">${img(x.thumb, `${owner} ${x.label} 포트폴리오`)}</span>
        </a>`).join('')}</div>`;
    } else {
      body = `<div class="stack pf-stack">
        ${pf.images.map((id, k) => img(id, `${owner} 포트폴리오 ${k + 1}`, '', k === 0)).join('')}
        ${pf.videos.map(v => `<video src="${vsrc(v)}" poster="assets/video/${v}.jpg" controls playsinline preload="metadata"></video>`).join('')}
      </div>`;
    }
    return {
      title: `${owner} 포트폴리오${sub ? ' · ' + sub : ''}`,
      html: `
      <article class="detail">
        <header class="wrap detail-head">
          <h1 class="detail-title">${esc(owner)} <small>포트폴리오${sub ? ' · ' + esc(sub) : ''}</small></h1>
        </header>
        ${body}
        <p class="wrap back">
          ${parent ? `<a href="${link('portfolio', parent)}">← ${esc(owner)} 포트폴리오</a>` : ''}
          <a href="${link('students', owner)}">← ${esc(owner)} 소개로</a>
        </p>
      </article>`,
    };
  }

  function pageBook() {
    return `
    <section class="wrap book">
      <div class="book-cover">
        <h1 class="sr-only">책만사 — 2026 책을 만드는 사람들</h1>
        ${img(S.book.cover, '2026 책을 만드는 사람들 — 사람 인. 하나의 뿌리, 사람을 품고 뻗어간 여섯 갈래의 발자취. 서일대학교 미디어출판학과 34기 졸업작품집', '', true)}
      </div>
      <div class="flipbook" aria-label="책만사 졸업작품집 보기">
        <div class="fb-stage"><p class="fb-status">책을 불러오는 중…</p></div>
        <div class="fb-bar">
          <button type="button" class="fb-prev" aria-label="이전 쪽" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <span class="fb-count" aria-live="polite"></span>
          <button type="button" class="fb-next" aria-label="다음 쪽" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
          </button>
          <button type="button" class="fb-full" aria-label="전체 화면">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
          </button>
          <a class="fb-dl" href="assets/book.pdf" download aria-label="PDF 내려받기">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>
          </a>
        </div>
      </div>
    </section>`;
  }

  const GB_KEY = 'mediapub2026-guestbook';
  const gbLoad = () => { try { return JSON.parse(localStorage.getItem(GB_KEY)) || []; } catch { return []; } };
  function pageGuestbook() {
    return `
    <section class="wrap guestbook">
      <h1 class="gb-title">응원의 한마디를 남겨주세요.</h1>
      <form class="gb-form">
        <label class="sr-only" for="gb-name">이름(소속)</label>
        <input id="gb-name" name="name" placeholder="이름(소속)" maxlength="40" required autocomplete="name">
        <label class="sr-only" for="gb-msg">내용</label>
        <textarea id="gb-msg" name="msg" placeholder="내용" maxlength="500" rows="3" required></textarea>
        <button type="submit">+ 게시</button>
      </form>
      <div class="gb-list" aria-live="polite"></div>
    </section>`;
  }
  function renderGuestbook() {
    const list = document.querySelector('.gb-list');
    if (!list) return;
    const mine = gbLoad();
    const all = [...mine.slice().reverse(), ...S.guestbookSeed];
    list.innerHTML = all.map(m => `
      <article class="gb-card">
        <h2>${esc(m.name)}</h2>
        <p>${esc(m.msg).replace(/\n/g, '<br>')}</p>
        ${m.at ? `<time>${esc(m.at)}</time>` : ''}
      </article>`).join('');
  }

  function pageNotFound() {
    return `<section class="wrap center-sec notfound"><h1 class="sec-title">페이지를 찾을 수 없어요</h1><p><a href="#/">HOME으로 가기</a></p></section>`;
  }

  /* ---------- router ---------- */
  let heroCleanup = null;
  function route() {
    if (heroCleanup) { heroCleanup(); heroCleanup = null; }
    const raw = location.hash.replace(/^#\/?/, '');
    const [section = '', a, b] = raw.split('/').map(x => { try { return decodeURIComponent(x); } catch { return x; } });
    let html, title = '';
    let r;
    switch (section) {
      case '': html = pageHome(); title = 'HOME'; break;
      case 'about':
        if (a) { r = pageAboutSub(a); } else { html = pageAbout(); title = 'ABOUT'; }
        break;
      case 'exhibition': html = pageExhibition(); title = 'EXHIBITION'; break;
      case 'project':
        if (a) r = pageProject(a); else { html = pageProjects(); title = 'PROJECT'; }
        break;
      case 'students':
        if (a) r = pageStudent(a); else { html = pageStudents(); title = 'STUDENTS'; }
        break;
      case 'portfolio': r = pagePortfolio(a); break;
      case 'book': html = pageBook(); title = '책만사'; break;
      case 'guestbook': html = pageGuestbook(); title = 'GUEST BOOK'; break;
      default: r = null;
    }
    if (r !== undefined) {
      if (r) { html = r.html; title = r.title; } else { html = pageNotFound(); title = '없는 페이지'; }
    }
    app.innerHTML = html;
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    document.title = `${title} | ${SITE_NAME}`;
    markNav(section === 'portfolio' ? 'students' : section);
    closeMenu();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    afterRender(section);
  }

  /* ---------- per-page behaviour ---------- */
  function afterRender(section) {
    // 등장 애니메이션
    const io = 'IntersectionObserver' in window && new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    app.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

    if (section === 'about') {
      const track = app.querySelector('.car-track');
      if (track) {
        const step = () => (track.querySelector('.circle')?.offsetWidth || 260) + 30;
        app.querySelector('.car-btn.prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
        app.querySelector('.car-btn.next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
      }
    }
    if (section === 'students') {
      app.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
        const y = window.scrollY;
        app.innerHTML = pageStudents(btn.dataset.filter);
        window.scrollTo(0, y);
        afterRender('students');
        app.querySelector(`.filter[data-filter="${btn.dataset.filter}"]`)?.focus();
      }));
    }
    if (section === 'guestbook') {
      renderGuestbook();
      app.querySelector('.gb-form').addEventListener('submit', e => {
        e.preventDefault();
        const f = e.currentTarget;
        const name = f.name.value.trim(), msg = f.msg.value.trim();
        if (!name || !msg) return;
        const d = new Date();
        const at = `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}`;
        const mine = gbLoad(); mine.push({ name, msg, at });
        localStorage.setItem(GB_KEY, JSON.stringify(mine));
        f.reset();
        renderGuestbook();
      });
    }
    if (section === 'book') initFlipbook();
    if (section === 'exhibition') initFloor();
    if (section === '' && window.initHeroTitle) {
      const hero = app.querySelector('.hero');
      if (hero) heroCleanup = window.initHeroTitle(hero);
    }
    // 카드 기울기
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      app.querySelectorAll('.work-card, .student-card, .circle, .pf-sub, .gb-card').forEach(card => {
        card.addEventListener('pointermove', e => {
          if (e.pointerType !== 'mouse') return;
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--rx', (-y * 3).toFixed(2) + 'deg');
          card.style.setProperty('--ry', (x * 4).toFixed(2) + 'deg');
          card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
          card.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
        });
        card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
      });
    }
  }

  /* ---------- 책만사 PDF 뷰어 (pdf.js) ---------- */
  async function initFlipbook() {
    const root = app.querySelector('.flipbook');
    const stage = root.querySelector('.fb-stage');
    const status = root.querySelector('.fb-status');
    const count = root.querySelector('.fb-count');
    const prevB = root.querySelector('.fb-prev'), nextB = root.querySelector('.fb-next');
    root.querySelector('.fb-full').onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen?.();
    };
    if (location.protocol === 'file:') {
      status.innerHTML = '책 보기는 웹 서버에서 열어야 보여요.<br><a href="assets/book.pdf">PDF로 바로 보기</a>';
      return;
    }
    let pdfjs;
    try {
      pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
    } catch {
      status.innerHTML = '뷰어를 불러오지 못했어요. <a href="assets/book.pdf">PDF로 보기</a>';
      return;
    }
    let doc;
    try {
      doc = await pdfjs.getDocument({ url: 'assets/book.pdf', disableAutoFetch: true, disableStream: true }).promise;
    } catch {
      status.innerHTML = '책 파일을 열지 못했어요. <a href="assets/book.pdf">PDF로 보기</a>';
      return;
    }
    if (!app.contains(root)) return;
    const n = doc.numPages;
    const wide = () => root.clientWidth >= 640;
    // 펼침면: [1], [2,3], [4,5] … / 좁은 화면은 한 쪽씩
    let page = 1;
    const spreadOf = p => !wide() ? [p] : p === 1 ? [1] : (p % 2 === 0 ? [p, p + 1] : [p - 1, p]).filter(x => x <= n);
    const cache = new Map();
    async function renderPage(num, w, h) {
      const key = num + '@' + w + 'x' + h;
      if (cache.has(key)) return cache.get(key);
      const pr = (async () => {
        const pg = await doc.getPage(num);
        const vp1 = pg.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const fit = Math.min(w / vp1.width, h / vp1.height);
        const scale = fit * dpr;
        const vp = pg.getViewport({ scale });
        const c = document.createElement('canvas');
        c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        c.className = 'fb-page';
        c.style.width = Math.floor(vp1.width * fit) + 'px';
        c.style.height = Math.floor(vp1.height * fit) + 'px';
        c.setAttribute('role', 'img');
        c.setAttribute('aria-label', `${num}쪽`);
        await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        return c;
      })();
      cache.set(key, pr);
      return pr;
    }
    let busy = 0;
    async function show(dir = 0) {
      const token = ++busy;
      const pages = spreadOf(page);
      const w = Math.floor((stage.clientWidth - 16) / (wide() ? 2 : 1));
      const h = Math.floor(stage.clientHeight - 16);
      prevB.disabled = pages[0] <= 1;
      nextB.disabled = pages[pages.length - 1] >= n;
      count.textContent = `${pages.join('-')} / ${n}`;
      const canvases = await Promise.all(pages.map(p => renderPage(p, w, h)));
      if (token !== busy || !app.contains(root)) return;
      const spread = document.createElement('div');
      spread.className = 'fb-spread' + (dir ? (dir > 0 ? ' from-right' : ' from-left') : '');
      canvases.forEach(c => spread.appendChild(c));
      stage.replaceChildren(spread);
      // 다음 펼침면 미리 그리기
      const ahead = spreadOf(Math.min(n, pages[pages.length - 1] + 1));
      ahead.forEach(p => renderPage(p, w, h));
    }
    const go = d => {
      const pages = spreadOf(page);
      const np = d > 0 ? pages[pages.length - 1] + 1 : pages[0] - 1;
      if (np < 1 || np > n) return;
      page = np; show(d);
    };
    prevB.onclick = () => go(-1);
    nextB.onclick = () => go(1);
    root.tabIndex = 0;
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
    let sx = null;
    stage.addEventListener('pointerdown', e => { sx = e.clientX; });
    stage.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      else { const r = stage.getBoundingClientRect(); go(e.clientX > r.left + r.width / 2 ? 1 : -1); }
    });
    let rt;
    new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { cache.clear(); show(); }, 200); }).observe(stage);
    show();
  }

  /* ---------- global UI ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const header = document.querySelector('.site-header');
  function closeMenu() {
    header.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', '메뉴 열기');
  }
  menuBtn.addEventListener('click', () => {
    const open = !header.classList.contains('menu-open');
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  const toTop = document.querySelector('.to-top');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 800);
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 이미지 크게 보기
  const lb = document.querySelector('.lightbox');
  const lbImg = lb.querySelector('img');
  let lbReturn = null;
  app.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (!z) return;
    lbReturn = z;
    lbImg.src = src(z.dataset.zoom);
    lbImg.alt = z.querySelector('img')?.alt || '';
    lb.hidden = false;
    document.body.classList.add('no-scroll');
    lb.querySelector('.lb-close').focus();
  });
  const closeLb = () => {
    lb.hidden = true; lbImg.removeAttribute('src');
    document.body.classList.remove('no-scroll');
    lbReturn?.focus();
  };
  lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!lb.hidden) closeLb(); else closeMenu(); }
  });

  buildNav();
  window.addEventListener('hashchange', route);
  route();
})();
