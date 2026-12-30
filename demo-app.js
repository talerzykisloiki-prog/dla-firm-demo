/* Demo zamówień QR: telefon gościa + panel kuchni + ekran TV na jednym wspólnym stanie.
   Wszystko działa tylko w przeglądarce. Nic nie jest wysyłane ani zapisywane. */
(function () {
  'use strict';

  const IMG = 'images/dla-firm/';
  const PROFILES = {
    bistro: {
      label: 'Restauracja', sub: 'Zamówienie do stolika', tag: 'Menu na dziś',
      place: { q: 'Twój stolik', opts: ['Stolik 2', 'Stolik 4', 'Stolik 7', 'Na wynos'] },
      items: [
        { id: 'bitka', n: 'Bitka w sosie', d: 'Z karkówki, w sosie pieczeniowym', p: 38, img: 'bitka-z-karkowki-w-sosie', side: 1 },
        { id: 'filet', n: 'Filet panierowany', d: 'Z kurczaka, chrupiąca panierka', p: 36, img: 'filet-z-kurczaka-panierowany', side: 1 },
        { id: 'klops', n: 'Klopsiki koperkowe', d: 'Drobiowe, w sosie z koperkiem', p: 36, img: 'klopsiki-z-ziemniakami', side: 1 },
        { id: 'mielone', n: 'Kotlety mielone', d: 'Soczyste, z buraczkami', p: 34, img: 'kotlety-mielone-z-karkowki', side: 1 },
        { id: 'salatka', n: 'Sałatka z kurczakiem', d: 'Świeże warzywa, sos jogurtowy', p: 32, img: 'salatka-kurczak' },
        { id: 'nalesniki', n: 'Naleśniki szpinakowe', d: 'Z twarogiem i czekoladą', p: 27, img: 'nalesniki-z-twarogiem' }
      ]
    },
    biuro: {
      label: 'Dostawa do biur', sub: 'Obiad prosto do biura', tag: 'Dziś z dostawą',
      place: { q: 'Gdzie dostarczyć', opts: ['Piętro 2', 'Piętro 5', 'Piętro 9', 'Recepcja'] },
      items: [
        { id: 'filet', n: 'Filet panierowany', d: 'Z kurczaka, chrupiąca panierka', p: 36, img: 'filet-z-kurczaka-panierowany', side: 1 },
        { id: 'salatka', n: 'Sałatka z kurczakiem', d: 'Świeże warzywa, sos jogurtowy', p: 32, img: 'salatka-kurczak' },
        { id: 'klops', n: 'Klopsiki koperkowe', d: 'Drobiowe, w sosie z koperkiem', p: 36, img: 'klopsiki-z-ziemniakami', side: 1 },
        { id: 'ciecierzyca', n: 'Kotlety z ciecierzycy', d: 'Wegetariańskie, z buraczkami', p: 32, img: 'kotlety-z-ciecierzycy-i-fasoli', side: 1 },
        { id: 'bitka', n: 'Bitka w sosie', d: 'Z karkówki, w sosie pieczeniowym', p: 38, img: 'bitka-z-karkowki-w-sosie', side: 1 },
        { id: 'nalesniki', n: 'Naleśniki szpinakowe', d: 'Z twarogiem i czekoladą', p: 27, img: 'nalesniki-z-twarogiem' }
      ]
    },
    silownia: {
      label: 'Siłownia', sub: 'Posiłek po treningu', tag: 'Z przykładowym makro',
      place: { q: 'Odbiór', opts: ['Recepcja', 'Po treningu 17:00', 'Po treningu 18:00', 'Po treningu 19:00'] },
      items: [
        { id: 'salatka', n: 'Sałatka z kurczakiem', d: '480 kcal · 41 g białka', p: 32, img: 'salatka-kurczak' },
        { id: 'klops', n: 'Klopsiki drobiowe', d: '590 kcal · 44 g białka', p: 36, img: 'klopsiki-z-ziemniakami', side: 1 },
        { id: 'bitka', n: 'Bitka z ryżem', d: '690 kcal · 46 g białka', p: 38, img: 'bitka-z-karkowki-w-sosie', side: 1 },
        { id: 'ciecierzyca', n: 'Kotlety z ciecierzycy', d: '540 kcal · 24 g białka', p: 32, img: 'kotlety-z-ciecierzycy-i-fasoli', side: 1 },
        { id: 'mielone', n: 'Kotlety mielone', d: '640 kcal · 39 g białka', p: 34, img: 'kotlety-mielone-z-karkowki', side: 1 },
        { id: 'nalesniki', n: 'Naleśniki szpinakowe', d: '520 kcal · 28 g białka', p: 27, img: 'nalesniki-z-twarogiem' }
      ]
    }
  };
  const SIDES = ['Ziemniaki z koperkiem', 'Ryż biały', 'Kasza bulgur'];
  const STAGES = ['nowe', 'przyjete', 'gotowe'];
  const QR = ['11111110111000000110001111111','10000010011000001111001000001','10111010001011011110001011101','10111010110110111011001011101','10111010111101101110001011101','10000010101001110011001000001','11111110101010101010101111111','00000000101100100111100000000','10001011110101111110111111001','11100101001000000110011111111','10110110010001110010011000001','10010101101111011100110001011','11001010100001000100110000010','10100100111001101000011111111','11001010101110001100110101101','01011001011010100101010010011','00010011101111110101010000010','10001000000100000110011111011','00011011000101110110110000101','00011000101111000100101100011','11110011010101010110111111001','00000000101001111111100010001','11111110111100010011101011101','10000010001100110110100010011','10111010110101110101111111000','10111010011100011010110000001','10111010001000110110110001111','10000010010010010100110101011','11111110101011100100111110010'];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zl = n => n + ' zł';
  const now = () => new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const S = {
    profile: 'bistro', name: 'Twoje Bistro', off: new Set(), cart: [], orders: [], seq: 41,
    screen: 'menu', item: null, side: 0, noOnion: false, place: 0, pay: 0, current: null,
    wait: null, ktab: 'zamowienia', sound: false
  };
  const views = [], subs = [];
  const P = () => PROFILES[S.profile];
  const initials = () => S.name.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).slice(0, 2).map(w => w.match(/[\p{L}\d]/u)[0]).join('').toUpperCase() || 'TB';
  const total = l => l.reduce((a, i) => a + i.p, 0);
  const available = () => P().items.filter(i => !S.off.has(i.id));

  /* Podmiana HTML z zachowaniem przewinięcia i fokusa klawiatury */
  function paint(el, html) {
    if (el._h === html) return;
    const a = document.activeElement, k = a && el.contains(a) ? a.dataset.k : null;
    const sc = el.querySelector('[data-scroll]'), top = sc ? sc.scrollTop : 0, key = sc && sc.dataset.scroll;
    el.innerHTML = html; el._h = html;
    const s2 = el.querySelector('[data-scroll]');
    if (s2 && s2.dataset.scroll === key) s2.scrollTop = top;
    if (k) { const f = el.querySelector('[data-k="' + k + '"]') || el.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
  }
  function render() {
    views.forEach(v => { v.el.dataset.theme = S.profile; paint(v.el, v.fn()); });
    subs.forEach(f => f(S));
    point();
  }

  /* Podpowiedź: pierścień i dłoń na przycisku, który trzeba teraz kliknąć */
  function next() {
    const cur = S.orders.find(o => o.id === S.current);
    if (S.wait) return null;
    if (S.screen === 'status' && cur && STAGES.includes(cur.s)) return ['kitchen', S.ktab === 'menu' ? '[data-k="t-zamowienia"]' : `[data-a=st][data-id="${cur.id}"].ok`];
    if (S.screen === 'status') return ['phone', '.ph-again'];
    if (S.screen === 'cart') return ['phone', S.cart.length ? '.ph-send' : '.ph-cta'];
    return ['phone', S.item ? '.ph-cta' : S.cart.length ? '.ph-bar' : '.ph-item:not([disabled])'];
  }
  function point() {
    document.querySelectorAll('.next').forEach(e => e.classList.remove('next'));
    const n = next(); if (!n) return;
    const v = views.find(x => x.kind === n[0]); if (!v) return;
    /* ekran schowany (telefon, /demo): wskazujemy zakładkę, która go otwiera */
    const el = visible(v.el) ? v.el.querySelector(n[1]) : document.querySelector(`[data-${n[0]}-tab]`);
    if (el) el.classList.add('next');
  }

  /* ───────── Telefon gościa ───────── */
  function phone() {
    const p = P();
    const head = `<header class="ph-head"><u aria-hidden="true">${esc(initials())}</u><div><b>${esc(S.name)}</b><span>${p.sub}</span></div>${S.screen === 'menu' ? `<i>${p.place.opts[S.place]}</i>` : '<button type="button" data-a="menu" data-k="menu">Menu</button>'}</header>`;
    if (S.screen === 'status') return head + status();
    if (S.screen === 'cart') return head + cart();
    const list = p.items.map(i => {
      const o = S.off.has(i.id);
      return `<li class="${o ? 'is-off' : ''}"><button type="button" class="ph-item" data-a="open" data-id="${i.id}" data-k="i-${i.id}" ${o ? 'disabled' : ''}>
        <img src="${IMG + i.img}.webp" alt="" width="72" height="72" /><span class="ph-t"><b>${i.n}</b><small>${o ? 'Dziś już nie ma' : i.d}</small><em>${zl(i.p)}</em></span><span class="ph-plus" aria-hidden="true">+</span></button></li>`;
    }).join('');
    const bar = S.cart.length ? `<button type="button" class="ph-bar" data-a="cart" data-k="bar"><span>${S.cart.length}</span>Zobacz koszyk<b>${zl(total(S.cart))}</b></button>` : '';
    return head + `<div class="ph-body" data-scroll="menu" tabindex="-1"><p class="ph-tag">${p.tag}</p><ul>${list}</ul></div>` + bar + (S.item ? sheet() : '');
  }
  function sheet() {
    const i = P().items.find(x => x.id === S.item);
    return `<div class="ph-dim" data-a="close"></div><div class="ph-sheet" role="group" aria-label="${i.n}"><span class="ph-grab" aria-hidden="true"></span>
      <img src="${IMG + i.img}.webp" alt="" /><button type="button" class="ph-x" data-a="close" data-k="x" aria-label="Zamknij">×</button>
      <div class="ph-in"><h4>${i.n}</h4><p>${i.d}</p>
      ${i.side ? `<div class="ph-chips">${SIDES.map((s, n) => `<button type="button" data-a="side" data-v="${n}" data-k="s${n}" aria-pressed="${S.side === n}">${s}</button>`).join('')}</div>` : ''}
      <div class="ph-chips"><button type="button" data-a="onion" data-k="on" aria-pressed="${S.noOnion}">Bez cebuli</button></div>
      <button type="button" class="ph-cta" data-a="add" data-k="add">Dodaj do koszyka<b>${zl(i.p)}</b></button></div></div>`;
  }
  function cart() {
    const p = P();
    if (!S.cart.length) return `<div class="ph-body ph-empty"><p>Koszyk jest pusty.</p><button type="button" class="ph-cta" data-a="menu" data-k="m2">Wróć do menu</button></div>`;
    return `<div class="ph-body" data-scroll="cart"><h4 class="ph-h">Twoje zamówienie</h4><ul class="ph-lines">${S.cart.map((c, n) => `<li><span><b>${c.n}</b><small>${c.x.join(', ') || 'Standard'}</small></span><em>${zl(c.p)}</em><button type="button" data-a="del" data-v="${n}" data-k="d${n}" aria-label="Usuń: ${c.n}">×</button></li>`).join('')}</ul>
      <h4 class="ph-h">${p.place.q}</h4><div class="ph-chips">${p.place.opts.map((s, n) => `<button type="button" data-a="place" data-v="${n}" data-k="p${n}" aria-pressed="${S.place === n}">${s}</button>`).join('')}</div>
      <h4 class="ph-h">Płatność przy odbiorze</h4><div class="ph-chips">${['Karta lub BLIK', 'Gotówka'].map((s, n) => `<button type="button" data-a="pay" data-v="${n}" data-k="y${n}" aria-pressed="${S.pay === n}">${s}</button>`).join('')}</div></div>
      <button type="button" class="ph-bar ph-send" data-a="send" data-k="send">Zamawiam<b>${zl(total(S.cart))}</b></button>`;
  }
  function status() {
    const o = S.wait || S.orders.find(x => x.id === S.current); /* S.wait: bon jeszcze leci do kuchni */
    if (!o) return '<div class="ph-body"></div>';
    const g = o.g || o.s, n = g === 'wydane' ? 2 : STAGES.indexOf(g), no = g === 'odrzucone';
    const t = no ? 'Kuchnia nie może przyjąć zamówienia' : ['Zamówienie wysłane', 'Kuchnia gotuje', 'Gotowe!'][n];
    const d = no ? 'Gość od razu wie, że ma wybrać coś innego.' : ['Czekamy, aż kuchnia je przyjmie.', 'Damy znać, kiedy będzie gotowe.', o.where === 'Na wynos' ? 'Zapraszamy po odbiór.' : 'Już do Ciebie niesiemy.'][n];
    return `<div class="ph-body ph-status ${no ? 'no' : 's' + n}"><div class="ph-ring" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="p" cx="60" cy="60" r="52" pathLength="3" style="stroke-dasharray:${no ? 0 : n + 1} 3"/></svg><b>${o.id}</b></div>
      <h4>${t}</h4><p>${d}</p>
      <ol>${['Wysłane', 'Przyjęte', 'Gotowe'].map((s, i) => `<li class="${!no && i <= n ? 'on' : ''}">${s}</li>`).join('')}</ol>
      <button type="button" class="ph-again" data-a="menu" data-k="again">Zamów coś jeszcze</button></div>`;
  }

  /* ───────── Panel kuchni ───────── */
  function ticket(o) {
      const act = o.s === 'nowe' ? `<button type="button" class="ok" data-a="st" data-id="${o.id}" data-v="przyjete" data-k="ok${o.id}">Przyjmij</button><button type="button" data-a="st" data-id="${o.id}" data-v="odrzucone" data-k="no${o.id}">Odrzuć</button>`
        : o.s === 'przyjete' ? `<button type="button" class="ok" data-a="st" data-id="${o.id}" data-v="gotowe" data-k="go${o.id}">Gotowe</button>`
        : `<button type="button" class="ok" data-a="st" data-id="${o.id}" data-v="wydane" data-k="wy${o.id}">Wydane</button>`;
      return `<article class="kt-card ${o.s}${o.flown ? ' flown' : ''}"><header><b>Nr ${o.id}</b><span>${o.where}</span><time>${o.t}</time></header><ul>${o.l.map(c => `<li><b>${c.n}</b>${c.x.length ? `<small>${c.x.join(', ')}</small>` : ''}</li>`).join('')}</ul><p>${o.pay}<b>${zl(total(o.l))}</b></p><footer>${act}</footer></article>`;
  }
  function kitchen() {
    const live = S.orders.filter(o => o.s !== 'wydane' && o.s !== 'odrzucone'), fresh = live.filter(o => o.s === 'nowe').length;
    const head = `<header class="kt-head"><b>Kuchnia</b><nav>${[['zamowienia', 'Zamówienia', live.length], ['menu', 'Menu na dziś', 0]].map(([k, l, c]) => `<button type="button" data-a="ktab" data-v="${k}" data-k="t-${k}" aria-pressed="${S.ktab === k}">${l}${c ? `<i>${c}</i>` : ''}</button>`).join('')}</nav>
      <button type="button" class="kt-snd" data-a="sound" data-k="snd" aria-pressed="${S.sound}">Dźwięk ${S.sound ? 'włączony' : 'wyłączony'}</button></header>`;
    if (S.ktab === 'menu') return head + `<div class="kt-body" data-scroll="km"><p class="kt-tip">Wyłącz danie, którego zabrakło. Znika z telefonu gościa i z ekranu w lokalu.</p>${switches('k')}</div>`;
    const cards = live.map(ticket).join('');
    const done = S.orders.filter(o => o.s === 'wydane');
    const empty = `<div class="kt-empty"><p>${done.length ? 'Wszystko wydane. Czekamy na kolejne zamówienie.' : 'Tu wpadają zamówienia od gości.'}</p><button type="button" data-a="sample" data-k="smp">Wyślij przykładowe zamówienie</button></div>`;
    return head + `<div class="kt-body ${fresh ? 'alarm' : ''}" data-scroll="kz">${cards ? `<div class="kt-grid">${cards}</div>` : empty}</div><footer class="kt-foot"><span>Wydane: <b>${done.length}</b></span><span>Suma w demo: <b>${zl(done.reduce((a, o) => a + total(o.l), 0))}</b></span></footer>`;
  }
  const switches = pre => `<ul class="sw">${P().items.map(i => `<li><button type="button" role="switch" aria-checked="${!S.off.has(i.id)}" data-a="toggle" data-id="${i.id}" data-k="${pre}${i.id}"><img src="${IMG + i.img}.webp" alt="" width="40" height="40" loading="lazy" /><span>${i.n}</span><i aria-hidden="true"></i></button></li>`).join('')}</ul>`;

  /* ───────── Ekran TV ───────── */
  const qrSvg = () => `<svg viewBox="-2 -2 33 33" shape-rendering="crispEdges" role="img" aria-label="Kod QR do demo"><path d="${QR.map((r, y) => [...r].map((c, x) => c === '1' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}"/></svg>`;
  function tv() {
    const it = available();
    return `<div class="tv-main"><header><b>${esc(S.name)}</b><span>${P().tag}</span></header><ul class="n${it.length}">${it.map(i => `<li><img src="${IMG + i.img}.webp" alt="" loading="lazy" /><p><b>${i.n}</b><em>${zl(i.p)}</em></p></li>`).join('')}</ul>${it.length ? '' : '<p class="tv-none">Dziś wszystko wyprzedane</p>'}</div>
      <aside><time>${now()}</time><div class="tv-qr">${qrSvg()}</div><p>Zeskanuj<br>i zamów z telefonu</p></aside>`;
  }

  /* ───────── Dźwięk i lecący bon ───────── */
  let ac;
  function ding() {
    if (!S.sound) return;
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    [880, 1175, 880, 1175].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .17;
      o.frequency.value = f; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .16);
      o.start(t); o.stop(t + .17);
    });
  }
  const visible = el => el && el.getClientRects().length > 0;
  /* Ruch po łuku, próbkowany gęsto, żeby był idealnie płynny. f(p, t) zwraca dodatki do transform. */
  const clamp = v => Math.max(0, Math.min(1, v)), soft = p => p * p * p * (p * (p * 6 - 15) + 10);
  function arc(el, a, b, bend, ms, lift, f) {
    const N = 60, cx = (a.x + b.x) / 2, cy = Math.min(a.y, b.y) - bend, k = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = soft(clamp((t - lift) / (1 - lift))), q = 1 - p;
      const x = q * q * a.x + 2 * q * p * cx + p * p * b.x, y = q * q * a.y + 2 * q * p * cy + p * p * b.y, e = f(p, t);
      k.push({ transform: `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) ${e.t}`, opacity: e.o, offset: t });
    }
    return el.animate(k, { duration: ms, easing: 'linear', fill: 'both' });
  }
  /* Zamówienie odrywa się od telefonu jako zdjęcie dania i w locie obraca się w bon, który kładzie się na tablecie */
  function fly(o) {
    const from = views.find(v => v.kind === 'phone' && visible(v.el)), kit = views.find(v => v.kind === 'kitchen' && visible(v.el));
    const tab = document.querySelector('[data-kitchen-tab]');
    if (reduced || !from || !(kit || visible(tab))) return 0;
    const a = from.el.getBoundingClientRect();
    let to;
    if (kit) { /* mierzymy miejsce, w którym za chwilę stanie prawdziwy bon */
      const body = kit.el.querySelector('.kt-body'), pr = document.createElement('div');
      body.scrollTop = 0; pr.className = 'kt-grid'; pr.innerHTML = ticket({ ...o, flown: true }); body.prepend(pr);
      to = pr.firstElementChild.getBoundingClientRect(); pr.remove();
    } else to = { width: 250, height: 190 };
    /* urządzenia bywają pomniejszone: karta ma rozmiar bez skali, a skalę dokładamy w ruchu */
    const z = kit ? kit.el.getBoundingClientRect().width / kit.el.offsetWidth : 1;
    const w = to.width / z, h = to.height / z, i = P().items.find(x => x.id === o.l[0].id), more = o.l.length - 1;
    const t = document.createElement('div');
    t.className = 'fly'; t.setAttribute('aria-hidden', 'true'); t.style.cssText = `width:${w}px;height:${h}px`;
    t.innerHTML = `<div class="fly-a"><img src="${IMG + i.img}.webp" alt="" /><p><b>${i.n}</b><span>${more ? `i jeszcze ${more}, razem ` : ''}${zl(total(o.l))}</span></p></div>${kit ? `<div class="fly-b dm-kitchen">${ticket({ ...o, flown: true })}</div>` : ''}`;
    document.body.appendChild(t);
    const s0 = Math.min(z, (a.width - 36) / w), A0 = { x: a.left + a.width / 2 - w / 2, y: a.top + a.height * .44 - h / 2 };
    const tb = kit ? null : tab.getBoundingClientRect();
    const B = kit ? { x: to.left + (to.width - w) / 2, y: to.top + (to.height - h) / 2 } : { x: tb.left + tb.width / 2 - w / 2, y: tb.top + tb.height / 2 - h / 2 };
    const ms = kit ? 1900 : 1300;
    arc(t, A0, B, kit ? 60 : 0, ms, .2, (p, n) => {
      const up = soft(clamp(n / .2)), hop = Math.sin(Math.PI * p);
      const sc = kit ? (s0 * (.82 + .18 * up)) * (1 - p) + z * p + hop * .07 : (s0 * (.82 + .18 * up)) * (1 - p) + .12 * p;
      return { t: `perspective(1300px) rotateZ(${(kit ? hop * -5 : 0).toFixed(2)}deg) rotateY(${(kit ? 180 * soft(clamp((p - .12) / .76)) : 0).toFixed(2)}deg) scale(${sc.toFixed(4)})`, o: kit ? 1 : Math.min(clamp(n / .1), clamp((1 - p) * 5)) };
    });
    if (kit) { /* przy 90 stopniach (60% czasu) zdjęcie zamienia się w bon */
      const face = (q, k) => t.querySelector(q).animate(k, { duration: ms, fill: 'both' });
      face('.fly-a', [{ opacity: 0, offset: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .6 }, { opacity: 0, offset: .6 }, { opacity: 0, offset: 1 }]);
      face('.fly-b', [{ opacity: 0, offset: 0 }, { opacity: 0, offset: .6 }, { opacity: 1, offset: .6 }, { opacity: 1, offset: 1 }]);
    }
    setTimeout(() => { t.remove(); }, ms + 40);
    return ms;
  }
  /* Odpowiedź kuchni wraca łukiem i siada na statusie w telefonie. Telefon zmienia się dopiero, gdy doleci. */
  function answer(s) {
    const ph = views.find(v => v.kind === 'phone'), kit = views.find(v => v.kind === 'kitchen' && visible(v.el));
    const on = ph && visible(ph.el), tab = document.querySelector('[data-phone-tab]');
    if (reduced || !kit || !(on || visible(tab))) return 0;
    const chip = on ? ph.el.querySelector(s === 'odrzucone' ? '.ph-ring' : `.ph-status ol li:nth-child(${STAGES.indexOf(s) + 1})`) : tab;
    const btn = kit.el.querySelector('.kt-card .ok') || kit.el; if (!chip) return 0;
    const a = btn.getBoundingClientRect(), b = chip.getBoundingClientRect(), t = document.createElement('div');
    t.className = 'fly-s ' + s; t.setAttribute('aria-hidden', 'true');
    t.textContent = { przyjete: 'Przyjęte', gotowe: 'Gotowe', odrzucone: 'Odrzucone' }[s];
    document.body.appendChild(t);
    const w = t.offsetWidth, h = t.offsetHeight, end = on && s !== 'odrzucone' ? b.height / h : .7;
    arc(t, { x: a.left + a.width / 2 - w / 2, y: a.top + a.height / 2 - h / 2 }, { x: b.left + b.width / 2 - w / 2, y: b.top + b.height / 2 - h / 2 }, 90, 1250, .12, (p, n) => ({ t: `scale(${((1 - p) * (.8 + .2 * clamp(n / .12)) + p * end + Math.sin(Math.PI * p) * .25).toFixed(4)})`, o: clamp(n / .08) }));
    setTimeout(() => {
      t.remove(); const g = ph.el.querySelector('.ph-ring');
      if (g) g.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }], { duration: 620, easing: 'cubic-bezier(.3,0,.2,1)' });
    }, 1270);
    return 1250;
  }
  function submit(l, where, pay) {
    const o = { id: S.seq++, l, where, pay, s: 'nowe', t: now() };
    const add = () => { S.orders.unshift(o); S.ktab = 'zamowienia'; ding(); render(); };
    return { o, add };
  }

  /* ───────── Akcje ───────── */
  const A = {
    menu() { S.screen = 'menu'; S.item = null; },
    open(d) { S.item = d.id; S.side = 0; S.noOnion = false; },
    close() { S.item = null; },
    side(d) { S.side = +d.v; }, onion() { S.noOnion = !S.noOnion; },
    place(d) { S.place = +d.v; }, pay(d) { S.pay = +d.v; },
    add() {
      const i = P().items.find(x => x.id === S.item); if (!i) return;
      S.cart.push({ id: i.id, n: i.n, p: i.p, x: [i.side ? SIDES[S.side] : '', S.noOnion ? 'bez cebuli' : ''].filter(Boolean) });
      S.item = null;
    },
    del(d) { S.cart.splice(+d.v, 1); },
    cart() { S.screen = 'cart'; S.item = null; },
    send() {
      if (!S.cart.length) return;
      const { o, add } = submit(S.cart, P().place.opts[S.place], ['Karta lub BLIK', 'Gotówka'][S.pay]);
      S.ktab = 'zamowienia'; render();
      const wait = fly(o); o.flown = !!wait;
      S.cart = []; S.current = o.id; S.screen = 'status'; S.wait = o;
      const land = () => { if (S.wait !== o) return; S.wait = null; add(); };
      wait ? setTimeout(land, wait) : land();
    },
    sample() {
      const l = available().slice(0, 2).map(i => ({ id: i.id, n: i.n, p: i.p, x: i.side ? [SIDES[0]] : [] }));
      if (l.length) submit(l, P().place.opts[1], 'Karta lub BLIK').add();
    },
    st(d) {
      const o = S.orders.find(x => x.id === +d.id); if (!o) return;
      const was = o.g || o.s, ms = o.id === S.current && S.screen === 'status' && d.v !== 'wydane' ? answer(d.v) : 0;
      o.s = d.v; o.g = ms ? was : d.v; /* o.g: co widzi klient */
      if (ms) setTimeout(() => { o.g = d.v; render(); }, ms);
    },
    ktab(d) { S.ktab = d.v; },
    sound() { S.sound = !S.sound; ding(); },
    toggle(d) {
      S.off.has(d.id) ? S.off.delete(d.id) : S.off.add(d.id);
      S.cart = S.cart.filter(c => !S.off.has(c.id)); if (S.off.has(S.item)) S.item = null;
    }
  };
  function mount(kind, el, fn) {
    if (!el) return;
    el.classList.add('dm-' + kind);
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b || b.disabled || !el.contains(b)) return;
      A[b.dataset.a](b.dataset); render();
    });
    views.push({ kind, el, fn }); render();
  }

  window.Demo = {
    PROFILES, QR, qrSvg, initials,
    phone: el => mount('phone', el, phone),
    kitchen: el => mount('kitchen', el, kitchen),
    tv: el => mount('tv', el, tv),
    switches: el => mount('switches', el, () => switches('w')),
    refresh: point,
    onChange(f) { subs.push(f); f(S); },
    setProfile(k) { if (!PROFILES[k]) return; Object.assign(S, { profile: k, cart: [], item: null, screen: 'menu', place: 0, orders: [], current: null, wait: null }); S.off.clear(); render(); },
    setName(n) { S.name = String(n || '').trim().slice(0, 26) || 'Twoje Bistro'; render(); }
  };
  setInterval(render, 20000); /* zegar na TV */
})();
