/* Strona /dla-firm: kod QR zamieniający się w danie, spięcie demo, cennik, formularz, ruch. */
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

  /* nav */
  const nav = $('#nav'), onS = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onS, { passive: true }); onS();

  /* ── demo ── */
  Demo.phone($('#d-phone')); Demo.kitchen($('#d-kitchen')); Demo.tv($('#d-tv')); Demo.switches($('#d-switches'));
  const firma = $('#firma'), prof = $$('#profil button'), stage = $('#stage'), tabs = $$('.f-tabs button');
  firma.addEventListener('input', () => { Demo.setName(firma.value); $('#f-firma').value = firma.value; });
  prof.forEach(b => b.addEventListener('click', () => { press(prof, b); Demo.setProfile(b.dataset.p); }));
  const view = v => { stage.dataset.view = v; press(tabs, tabs.find(t => t.dataset.v === v)); Demo.refresh(); };
  tabs.forEach(b => b.addEventListener('click', () => view(b.dataset.v)));
  Demo.onChange(S => {
    const n = S.orders.filter(o => o.s === 'nowe').length, last = S.wait || S.orders.find(o => o.id === S.current);
    const t = $('#tabn'); t.hidden = !n; t.textContent = n;
    let c;
    if (S.wait) c = 'Zamówienie leci do kuchni.';
    else if (S.screen === 'status' && last) c = { nowe: 'Zamówienie jest w kuchni. Kliknij Przyjmij na tablecie.', przyjete: 'Spójrz na telefon: gość widzi, że kuchnia gotuje. Teraz kliknij Gotowe.', gotowe: 'Gość dostał znak, że danie jest gotowe. Kliknij Wydane.', wydane: 'Wydane. Spróbuj jeszcze raz z innym rodzajem lokalu.', odrzucone: 'Gość od razu dostał informację. Zamów coś jeszcze raz.' }[last.s];
    else if (S.screen === 'cart') c = 'Wybierz miejsce i kliknij Zamawiam.';
    else if (S.item) c = 'Wybierz dodatek i kliknij Dodaj do koszyka.';
    else if (S.cart.length) c = 'Danie jest w koszyku. Otwórz koszyk na dole telefonu.';
    else c = 'Wybierz danie na telefonie.';
    /* krok 1-4: wybierz, zamów, przyjmij, gotowe */
    const st = S.wait ? 2 : S.screen === 'status' && last ? { nowe: 2, przyjete: 3 }[last.s] ?? 4 : S.cart.length || S.screen === 'cart' ? 1 : 0;
    $$('.f-step').forEach(b => [...b.children].forEach((e, i) => { e.className = i < st ? 'done' : i === st ? 'on' : ''; }));
    $('#logo').textContent = Demo.initials();
    stage.dataset.turn = S.wait || (S.screen === 'status' && last && ['nowe', 'przyjete', 'gotowe'].includes(last.s)) ? 'kitchen' : 'phone';
    /* strzałki między ekranami: zamówienie do kuchni, status z powrotem do klienta */
    const f = S.screen === 'status' && last ? (S.wait || last.s === 'nowe' ? 'send' : 'back') : 'idle';
    stage.dataset.flow = f;
    const ft = { idle: 'Oba ekrany działają. Klikaj śmiało.', send: 'Tablet miga, dopóki nie przyjmiesz zamówienia.', back: 'Status na telefonie klienta zmienia się sam.' }[f];
    $('#flow-b').textContent = c; $('#flow-s').textContent = ft;
    $('#ip').dataset.theme = S.profile; $('#ip-t').textContent = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    const el = $('#coach'); if (el.textContent !== c) el.textContent = c;
  });

  /* Oba urządzenia mieszczą się razem na ekranie: wysokość z okna, zawartość skalowana tak, żeby dało się czytać */
  let lastW = 0;
  function fitStage() {
    const w = innerWidth, big = w > 1000, lim = (a, v, b) => Math.max(a, Math.min(v, b));
    if (!big && w === lastW) return; /* na telefonie pasek adresu zmienia wysokość okna: nie skaczemy */
    lastW = w;
    const H = lim(455, innerHeight - (big ? 196 : 150), 744);
    const k = big ? Math.min(lim(.8, H / 720, 1), (stage.clientWidth - 64 - 220) / 772) : lim(.84, H / 700, 1);
    stage.style.setProperty('--k', k.toFixed(3)); stage.style.setProperty('--h', Math.round(Math.min(H, 760 * k)) + 'px');
  }
  fitStage(); addEventListener('resize', fitStage);
  /* pierwsze kliknięcie: dosuwamy cały blok do środka ekranu, jeśli coś wystaje */
  stage.addEventListener('click', () => {
    const b = stage.getBoundingClientRect(), top = innerWidth > 1000 ? 66 : 128, free = innerHeight - top - b.height;
    if (b.top < top - 4 || b.bottom > innerHeight + 4) scrollBy({ top: b.top - top - Math.max(0, free / 2), behavior: reduced ? 'auto' : 'smooth' });
  }, { once: true });

  /* ── QR → danie: każdy moduł kodu odwraca się w kawałek zdjęcia ── */
  (function () {
    const cv = $('#qr'), g = cv.getContext('2d'), M = Demo.QR, N = M.length + 4, W = cv.width, c = W / N;
    const pics = ['salatka-kurczak', 'bitka-z-karkowki-w-sosie', 'klopsiki-z-ziemniakami'].map(n => { const i = new Image(); i.src = 'images/dla-firm/' + n + '.webp'; return i; });
    let k = 0, raf = 0, timer = 0, seen = true;
    const clamp = v => Math.max(0, Math.min(1, v));
    function draw(t) { /* t 0 = kod, 1 = zdjęcie */
      g.fillStyle = '#F7F3EA'; g.fillRect(0, 0, W, W);
      const im = pics[k], ok = im.complete && im.naturalWidth;
      if (t >= 1 && ok) { g.drawImage(im, 0, 0, W, W); return; }
      const s = ok ? im.naturalWidth / N : 0;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const p = clamp(t * 2.1 - (x + y) / (2 * N) * 1.1), e = p * p * (3 - 2 * p);
        const dark = (M[y - 2] || '')[x - 2] === '1';
        if (dark && e < .5) { const w = c * (1 - e * 2); g.fillStyle = '#12211B'; g.fillRect(x * c + (c - w) / 2, y * c + (c - w) / 2, w + .6, w + .6); }
        const q = dark ? clamp(e * 2 - 1) : e;
        if (q > 0 && ok) { const w = c * q; g.drawImage(im, x * s, y * s, s, s, x * c + (c - w) / 2, y * c + (c - w) / 2, w + .6, w + .6); }
      }
    }
    draw(0);
    if (reduced) return;
    const run = (a, b, ms, then) => { const t0 = performance.now(); cancelAnimationFrame(raf);
      (function f(n) { const p = clamp((n - t0) / ms); draw(a + (b - a) * p); p < 1 ? raf = requestAnimationFrame(f) : then(); })(t0); };
    const wait = (ms, f) => { clearTimeout(timer); timer = setTimeout(f, ms); };
    /* kod widać dłużej niż zdjęcie, żeby dało się go spokojnie zeskanować */
    const cycle = () => { if (!seen || document.hidden) return wait(1000, cycle); run(0, 1, 1700, () => wait(2600, () => run(1, 0, 1300, () => { k = (k + 1) % pics.length; wait(7000, cycle); }))); };
    wait(2200, cycle);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(cv);
    const st = $('#stand'), hero = $('.f-hero');
    if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => {
      st.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 9 + 'deg'); st.style.setProperty('--ry', (e.clientX / innerWidth - .6) * 14 + 'deg');
    });
  })();

  /* ── przykładowe strony ── */
  const www = $$('#www button'), v = $('#www-v'), img = $('#www-i'), go = $('#www-go');
  const drop = () => { const f = v.querySelector('iframe'); if (f) f.remove(); go.hidden = false; };
  www.forEach(b => b.addEventListener('click', () => {
    press(www, b); drop(); img.src = 'images/dla-firm/www-' + b.dataset.i + '.webp'; $('#www-s').srcset = 'images/dla-firm/www-' + b.dataset.i + '-m.webp'; img.alt = b.textContent + ': podgląd'; $('#www-a').href = b.dataset.u;
  }));
  const fit = () => { const f = v.querySelector('iframe'); if (!f) return; const w = v.clientWidth, base = w < 640 ? w : 1280, z = w / base; f.style.width = base + 'px'; f.style.height = v.clientHeight / z + 'px'; f.style.transform = 'scale(' + z + ')'; };
  go.addEventListener('click', () => {
    const f = document.createElement('iframe'), b = www.find(x => x.getAttribute('aria-pressed') === 'true');
    f.title = b.textContent; f.src = b.dataset.u; v.appendChild(f); go.hidden = true; fit();
  });
  addEventListener('resize', fit);

  /* ── cennik ── */
  const PR = { qr: ['Zamówienia QR', 1900, 149], www: ['Strona internetowa', 2400, 79], tv: ['Menu na TV', 690, 49] };
  const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'), cur = { a: 1900, m: 149 };
  function roll(key, el, to) {
    if (reduced || !window.gsap) { cur[key] = to; el.textContent = nf(to); return; }
    gsap.to(cur, { [key]: to, duration: .6, ease: 'expo.out', overwrite: 'auto', onUpdate: () => { el.textContent = nf(cur[key]); } });
  }
  function sum() {
    const on = $$('#mods input:checked').map(i => i.value), both = on.includes('qr') && on.includes('www');
    const names = on.map(k => PR[k][0]).join(' + ');
    roll('a', $('#sum-a'), on.reduce((a, k) => a + PR[k][1], 0) - (both ? 400 : 0));
    roll('m', $('#sum-m'), on.reduce((a, k) => a + PR[k][2], 0) - (both ? 29 : 0));
    $('#sum-n').textContent = names || 'Zaznacz, co Cię interesuje'; $('#sum-s').hidden = !both;
    $('#f-zestaw').value = names;
    $('#wa').href = 'https://wa.me/48728343338?text=' + encodeURIComponent('Dzień dobry, interesuje mnie: ' + (names || 'rozmowa o ofercie dla firm') + '.');
  }
  $('#mods').addEventListener('change', sum); sum();

  /* ── formularz ── */
  const form = $('#form'), done = () => { form.hidden = true; const o = $('#ok'); o.hidden = false; };
  const local = /^(localhost|127\.0\.0\.1|.*\.github\.io)$/.test(location.hostname);
  form.addEventListener('submit', e => {
    e.preventDefault(); const b = form.querySelector('[type=submit]'); b.disabled = true; $('#f-err').hidden = true;
    if (local) return done(); /* podgląd lokalny: nic nie wysyłamy */
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      .then(r => { if (!r.ok) throw new Error(r.status); done(); })
      .catch(() => { b.disabled = false; $('#f-err').hidden = false; });
  });
  if (new URLSearchParams(location.search).has('wyslano')) done();

  window.dlaFirmOk = true;
  /* ── ruch ── */
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.f-hero .rv', { opacity: 1, y: 0, duration: 1.1, stagger: .1 }, .1).from('.f-room img', { scale: 1.08, duration: 2.2 }, 0);
    setTimeout(() => { if (tl.progress() < 1) tl.progress(1); }, 3500);
    gsap.utils.toArray('main .rv').filter(el => !el.closest('.f-hero')).forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.matchMedia().add('(min-width: 1001px)', () => {
      const st = { trigger: '#stage', start: 'top 92%', end: 'top 25%', scrub: .6 };
      gsap.from('.f-phone', { y: 110, rotation: -5, ease: 'none', scrollTrigger: st });
      gsap.from('.f-tablet', { y: 60, x: 70, ease: 'none', scrollTrigger: { ...st } });
      gsap.from('.f-tv-f', { rotationY: -16, scale: .94, transformPerspective: 1400, ease: 'none', scrollTrigger: { trigger: '.f-tv', start: 'top 80%', end: 'top 15%', scrub: .6 } });
    });
    gsap.to('.f-room img', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: '.f-hero', start: 'top top', end: 'bottom top', scrub: true } });
  } else document.documentElement.classList.remove('js');
})();
