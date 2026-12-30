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
    else if (S.screen === 'status' && last) c = last.s === 'przyjete' ? (S.msg ? 'Wiadomość jest gotowa. Wyślij ją na WhatsApp.' : !last.eta ? 'Klient widzi, że kuchnia gotuje. Wybierz, za ile będzie.' : last.sent ? `Klient ma wiadomość na telefonie. Teraz kliknij ${last.pick ? 'Gotowe do odbioru' : 'W drodze'}.` : 'Godzina ustalona. Prowadź zamówienie dalej.')
      : { nowe: 'Zamówienie jest w kuchni. Kliknij Przyjmij na tablecie.', gotowe: last.pick ? 'Klient wie, że może odebrać. Kliknij Odebrane.' : 'Klient widzi, że jedziesz. Kliknij Dostarczone.', wydane: 'Zrealizowane. Spróbuj z innym rodzajem lokalu.', odrzucone: 'Klient od razu dostał informację. Zamów coś jeszcze raz.' }[last.s];
    else if (S.screen === 'cart') c = 'Klient może dopisać uwagi. Przejdź do dostawy i płatności.';
    else if (S.screen === 'checkout') c = S.pay === null ? 'Miejsce, godzina i telefon już są. Wybierz płatność.' : S.pay === 3 && S.cash === null ? 'Klient mówi, z jakiej kwoty wydać resztę.' : 'Wszystko wybrane. Kliknij Zamawiam.';
    else if (S.item) c = 'Wybierz dodatek i ilość, potem Do koszyka.';
    else if (S.cart.length) c = 'Danie jest w koszyku. Otwórz koszyk na dole telefonu.';
    else c = 'Wybierz danie na telefonie.';
    /* krok 1-5: wybierz, dostawa i płatność, przyjmij, wiadomość, dostawa */
    const st = S.wait ? 2 : S.screen === 'status' && last ? { nowe: 2, przyjete: last.sent ? 4 : 3, gotowe: 4 }[last.s] ?? 5 : S.cart.length || S.screen !== 'menu' ? 1 : 0;
    $$('.f-step').forEach(b => [...b.children].forEach((e, i) => { e.className = i < st ? 'done' : i === st ? 'on' : ''; }));
    $('#logo').textContent = Demo.initials();
    stage.dataset.turn = S.wait || (S.screen === 'status' && last && ['nowe', 'przyjete', 'gotowe'].includes(last.s)) ? 'kitchen' : 'phone';
    /* strzałki między ekranami: zamówienie do kuchni, status z powrotem do klienta */
    const f = S.screen === 'status' && last ? (S.wait || last.s === 'nowe' ? 'send' : 'back') : 'idle';
    stage.dataset.flow = f;
    const ft = { idle: 'Oba ekrany działają. Klikaj śmiało.', send: 'Tablet miga, dopóki nie przyjmiesz zamówienia.', back: S.msg ? 'Tekst z daniami, ceną i godziną układa się sam.' : 'Status na telefonie klienta zmienia się sam.' }[f];
    $('#flow-b').textContent = c; $('#flow-s').textContent = ft;
    $('#ip').dataset.theme = S.profile; $('#ip').dataset.app = S.screen === 'status' && S.chat ? 'wa' : ''; $('#ip-t').textContent = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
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

  /* ── przykładowe strony: cała strona przewija się powoli w ramce laptopa i telefonu ── */
  (function () {
    const www = $$('#www button'), box = $('#www-v'), big = $('#www-i'), mob = $('#www-m'), run = new Map();
    let seen = false, hold = false;
    const play = () => run.forEach(a => seen && !hold ? a.play() : a.pause());
    function roll(im) {
      const old = run.get(im); if (old) old.cancel(); run.delete(im);
      const d = im.offsetHeight - im.parentElement.clientHeight; if (reduced || !im.naturalWidth || d < 10) return;
      const y = 'translateY(-' + d + 'px)', ms = 3000 + d * 14, e = 'cubic-bezier(.35,0,.65,1)';
      const a = im.animate([{ transform: 'none', offset: 0 }, { transform: 'none', offset: .08, easing: e }, { transform: y, offset: .94 }, { transform: y, offset: 1 }], { duration: ms, iterations: Infinity, direction: 'alternate' });
      a.pause(); run.set(im, a); play();
    }
    const all = () => [big, mob].forEach(roll);
    [big, mob].forEach(im => { im.addEventListener('load', () => roll(im)); if (im.complete) roll(im); });
    www.forEach(b => b.addEventListener('click', () => {
      const n = b.querySelector('b').textContent; press(www, b);
      big.src = 'images/dla-firm/www-' + b.dataset.i + '.webp?v=17'; mob.src = 'images/dla-firm/www-' + b.dataset.i + '-m.webp?v=17';
      big.alt = 'Strona ' + n + ' na komputerze'; mob.alt = 'Strona ' + n + ' na telefonie';
      $('#www-a').href = b.dataset.u; $('#www-l').textContent = 'talerzyki-sloiki.pl' + (b.dataset.i === 'strona' ? '' : '/' + b.dataset.i);
      if (!reduced) box.querySelectorAll('.f-roll').forEach(e => e.animate([{ opacity: .2 }, { opacity: 1 }], 450));
    }));
    if (matchMedia('(hover:hover)').matches) { box.addEventListener('pointerenter', () => { hold = true; play(); }); box.addEventListener('pointerleave', () => { hold = false; play(); }); }
    new IntersectionObserver(e => { seen = e[0].isIntersecting; play(); }, { threshold: .15 }).observe(box);
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; all(); } });
  })();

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
