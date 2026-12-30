/* Demo zamówień QR: telefon gościa + panel kuchni + ekran TV na jednym wspólnym stanie.
   Wszystko działa tylko w przeglądarce. Nic nie jest wysyłane ani zapisywane. */
(function () {
  'use strict';

  const IMG = 'images/dla-firm/';
  const PROFILES = {
    bistro: {
      label: 'Bistro', sub: 'Dostawa i odbiór', tag: 'Menu na dziś',
      place: { q: 'Gdzie dostarczyć', opts: ['Biuro, piętro 3', 'Salon obok', 'Do domu', 'Odbiór w bistro'], pick: 3 }, when: 'Na kiedy',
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
      place: { q: 'Gdzie dostarczyć', opts: ['Piętro 2', 'Piętro 5', 'Piętro 9', 'Recepcja'], room: 3 }, when: 'Na kiedy',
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
      place: { q: 'Gdzie zostawić', opts: ['Recepcja', 'Bar w klubie', 'Sala fitness'] }, when: 'Po treningu, o której',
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
  /* Płatność przy odbiorze: [nazwa, podpis, tekst na bonie i w wiadomości] */
  const PAYS = [['Karta', 'na terminalu', 'Karta'], ['BLIK', 'kod z banku', 'BLIK'], ['Telefon', 'Apple / Google Pay', 'Telefonem'], ['Gotówka', 'przygotujemy resztę', 'Gotówka']];
  const ETAS = [15, 20, 30, 45];
  const WA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.500 20.500l1.300-4.200A8.500 8.500 0 1 1 8 19.400z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.800-2-1.100-1 .8a5 5 0 0 1-2.400-2.400l.8-1-1.100-2z" fill="currentColor" stroke="none"/></svg>';
  const QR = ['11111110111000000110001111111','10000010011000001111001000001','10111010001011011110001011101','10111010110110111011001011101','10111010111101101110001011101','10000010101001110011001000001','11111110101010101010101111111','00000000101100100111100000000','10001011110101111110111111001','11100101001000000110011111111','10110110010001110010011000001','10010101101111011100110001011','11001010100001000100110000010','10100100111001101000011111111','11001010101110001100110101101','01011001011010100101010010011','00010011101111110101010000010','10001000000100000110011111011','00011011000101110110110000101','00011000101111000100101100011','11110011010101010110111111001','00000000101001111111100010001','11111110111100010011101011101','10000010001100110110100010011','10111010110101110101111111000','10111010011100011010110000001','10111010001000110110110001111','10000010010010010100110101011','11111110101011100100111110010'];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zl = n => n + ' zł';
  const hm = d => d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
  const now = () => hm(new Date());
  const inMin = m => { const t = 3e5; return hm(new Date(Math.ceil((Date.now() + m * 6e4) / t) * t)); }; /* w górę do 5 minut */
  const slots = () => { const t = 18e5, a = Math.ceil((Date.now() + 27e5) / t) * t; return ['Jak najszybciej', ...[0, 1].map(i => hm(new Date(a + i * t)))]; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const S = {
    profile: 'bistro', name: 'Twoje Bistro', off: new Set(), cart: [], orders: [], seq: 41,
    screen: 'menu', item: null, side: 0, noOnion: false, qty: 1, place: 0, pay: null, cash: null, when: 0, slots: slots(),
    who: 'Anna', tel: '600 000 000', room: '512', note: '', msg: null, chat: null, current: null,
    wait: null, ktab: 'zamowienia', sound: false
  };
  const views = [], subs = [];
  const P = () => PROFILES[S.profile];
  const initials = () => S.name.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).slice(0, 2).map(w => w.match(/[\p{L}\d]/u)[0]).join('').toUpperCase() || 'TB';
  const total = l => l.reduce((a, i) => a + i.p * i.q, 0);
  const pieces = l => l.reduce((a, i) => a + i.q, 0);
  const payReady = () => S.pay !== null && (S.pay !== 3 || S.cash !== null);
  const payText = () => S.pay === 3 ? (S.cash ? `Gotówka: ${zl(S.cash)}, reszta ${zl(S.cash - total(S.cart))}` : 'Gotówka odliczona') : PAYS[S.pay][2] + ' przy odbiorze';
  const placeText = () => { const p = P().place; return p.opts[S.place] + (p.room && S.place < p.room && S.room.trim() ? ', pokój ' + S.room.trim() : ''); };
  const available = () => P().items.filter(i => !S.off.has(i.id));

  /* Podmiana HTML z zachowaniem przewinięcia i fokusa klawiatury */
  function paint(el, html) {
    if (el._h === html) return;
    const a = document.activeElement, k = a && el.contains(a) ? a.dataset.k : null, pos = k && a.dataset.in ? a.selectionStart : null;
    const sc = el.querySelector('[data-scroll]'), top = sc ? sc.scrollTop : 0, key = sc && sc.dataset.scroll;
    el.innerHTML = html; el._h = html;
    const s2 = el.querySelector('[data-scroll]');
    if (s2 && s2.dataset.scroll === key) s2.scrollTop = top;
    if (k) { const f = el.querySelector('[data-k="' + k + '"]') || el.querySelector('button'); if (f) { f.focus({ preventScroll: true }); if (pos !== null && f.dataset.in) f.setSelectionRange(pos, pos); } }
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
    if (S.screen === 'status' && cur && STAGES.includes(cur.s)) {
      if (S.ktab === 'menu') return ['kitchen', '[data-k="t-zamowienia"]'];
      if (S.msg) return ['kitchen', '.kt-wa'];
      /* telefon schowany za zakładką: najpierw pokazujemy, co dostał klient */
      if (S.chat && !S.chat.seen) { const v = views.find(x => x.kind === 'phone'); if (v && visible(v.el)) S.chat.seen = true; else return ['phone', '.wa-back']; }
      if (cur.s === 'przyjete' && !cur.eta) return ['kitchen', `[data-a=eta][data-id="${cur.id}"][data-v="20"]`];
      return ['kitchen', `[data-a=st][data-id="${cur.id}"].ok`];
    }
    if (S.screen === 'status') return ['phone', S.chat ? '.wa-back' : '.ph-again'];
    if (S.screen === 'cart') return ['phone', S.cart.length ? '.ph-go' : '.ph-cta'];
    if (S.screen === 'checkout') return ['phone', S.pay === null ? '.ph-pay' : payReady() ? '.ph-send' : '.ph-cash'];
    return ['phone', S.item ? '.ph-cta' : S.cart.length ? '.ph-bar' : '.ph-item:not([disabled])'];
  }
  let hinted = '';
  function point() {
    document.querySelectorAll('.next').forEach(e => e.classList.remove('next'));
    const n = next(); if (!n) return;
    const v = views.find(x => x.kind === n[0]); if (!v) return;
    /* ekran schowany (telefon, /demo): wskazujemy zakładkę, która go otwiera */
    const el = visible(v.el) ? v.el.querySelector(n[1]) : document.querySelector(`[data-${n[0]}-tab]`);
    if (!el) return;
    el.classList.add('next');
    /* nowy krok poniżej krawędzi: dosuwamy tylko zawartość urządzenia, nie całą stronę */
    const box = el.closest('[data-scroll]'), key = n.join(), fresh = key !== hinted; hinted = key;
    if (!box || !fresh) return;
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect(), z = b.height / box.offsetHeight || 1;
    if (a.bottom <= b.bottom - 20 && a.top >= b.top) return;
    /* płatność: najpierw widać miejsce i godzinę, dopiero potem zjeżdżamy niżej */
    setTimeout(() => {
      const e = v.el.querySelector(n[1]), bx = e && e.closest('[data-scroll]'); if (!bx || hinted !== key) return;
      const d = (e.getBoundingClientRect().bottom - bx.getBoundingClientRect().bottom) / z + 34;
      if (d > 0 || a.top < b.top) bx.scrollBy({ top: d, behavior: reduced ? 'auto' : 'smooth' });
    }, n[1] === '.ph-pay' ? 1300 : 0);
  }

  /* ───────── Telefon gościa ───────── */
  function phone() {
    const p = P();
    if (S.screen === 'status' && S.chat) return chat();
    const head = `<header class="ph-head"><u aria-hidden="true">${esc(initials())}</u><div><b>${esc(S.name)}</b><span>${p.sub}</span></div>${S.screen === 'menu' ? `<i>${p.place.opts[S.place]}</i>` : S.screen === 'checkout' ? '<button type="button" data-a="cart" data-k="bk">Koszyk</button>' : '<button type="button" data-a="menu" data-k="menu">Menu</button>'}</header>`;
    if (S.screen === 'status') return head + status();
    if (S.screen === 'cart') return head + cart();
    if (S.screen === 'checkout') return head + checkout();
    const list = p.items.map(i => {
      const o = S.off.has(i.id);
      return `<li class="${o ? 'is-off' : ''}"><button type="button" class="ph-item" data-a="open" data-id="${i.id}" data-k="i-${i.id}" ${o ? 'disabled' : ''}>
        <img src="${IMG + i.img}.webp" alt="" width="72" height="72" /><span class="ph-t"><b>${i.n}</b><small>${o ? 'Dziś już nie ma' : i.d}</small><em>${zl(i.p)}</em></span><span class="ph-plus" aria-hidden="true">+</span></button></li>`;
    }).join('');
    const bar = S.cart.length ? `<button type="button" class="ph-bar" data-a="cart" data-k="bar"><span>${pieces(S.cart)}</span>Zobacz koszyk<b>${zl(total(S.cart))}</b></button>` : '';
    return head + `<div class="ph-body" data-scroll="menu" tabindex="-1"><p class="ph-tag">${p.tag}</p><ul>${list}</ul></div>` + bar + (S.item ? sheet() : '');
  }
  function sheet() {
    const i = P().items.find(x => x.id === S.item);
    return `<div class="ph-dim" data-a="close"></div><div class="ph-sheet" role="group" aria-label="${i.n}"><span class="ph-grab" aria-hidden="true"></span>
      <img src="${IMG + i.img}.webp" alt="" /><button type="button" class="ph-x" data-a="close" data-k="x" aria-label="Zamknij">×</button>
      <div class="ph-in"><h4>${i.n}</h4><p>${i.d}</p>
      ${i.side ? `<div class="ph-chips">${SIDES.map((s, n) => `<button type="button" data-a="side" data-v="${n}" data-k="s${n}" aria-pressed="${S.side === n}">${s}</button>`).join('')}</div>` : ''}
      <div class="ph-chips"><button type="button" data-a="onion" data-k="on" aria-pressed="${S.noOnion}">Bez cebuli</button></div>
      <div class="ph-add"><div class="ph-qty"><button type="button" data-a="qty" data-v="-1" data-k="q-" aria-label="Mniej">−</button><b aria-live="polite">${S.qty}</b><button type="button" data-a="qty" data-v="1" data-k="q+" aria-label="Więcej">+</button></div>
      <button type="button" class="ph-cta" data-a="add" data-k="add">Do koszyka<b>${zl(i.p * S.qty)}</b></button></div></div></div>`;
  }
  function cart() {
    const p = P();
    if (!S.cart.length) return `<div class="ph-body ph-empty"><p>Koszyk jest pusty.</p><button type="button" class="ph-cta" data-a="menu" data-k="m2">Wróć do menu</button></div>`;
    return `<div class="ph-body" data-scroll="cart"><h4 class="ph-h">Twoje zamówienie</h4><ul class="ph-lines">${S.cart.map((c, n) => `<li><span><b>${c.q}× ${c.n}</b><small>${c.x.join(', ') || 'Standard'}</small></span><em>${zl(c.p * c.q)}</em><button type="button" data-a="del" data-v="${n}" data-k="d${n}" aria-label="Usuń: ${c.n}">×</button></li>`).join('')}</ul>
      <button type="button" class="ph-more" data-a="menu" data-k="mm">+ Dodaj coś jeszcze</button>
      <label class="ph-f"><span>Uwagi dla kuchni</span><input data-in="note" data-k="note" maxlength="60" placeholder="np. sos osobno" value="${esc(S.note)}" autocomplete="off" /></label></div>
      <button type="button" class="ph-bar ph-go" data-a="checkout" data-k="go">Dostawa i płatność<b>${zl(total(S.cart))}</b></button>`;
  }
  const chips = (a, list, on) => `<div class="ph-chips">${list.map((s, n) => `<button type="button" data-a="${a}" data-v="${n}" data-k="${a}${n}" aria-pressed="${on === n}">${s}</button>`).join('')}</div>`;
  function checkout() {
    const p = P(), sum = total(S.cart), room = p.place.room && S.place < p.place.room;
    const fld = (k, l, m, t) => `<label class="ph-f"><span>${l}</span><input data-in="${k}" data-k="f-${k}" maxlength="${m}" ${t || ''} value="${esc(S[k])}" autocomplete="off" /></label>`;
    const cash = S.pay === 3 ? `<div class="ph-cash"><b>Czy potrzebujesz reszty?</b><div class="ph-chips">${[0, 50, 100, 200, 500].filter(v => !v || v > sum).slice(0, 4).map(v => `<button type="button" data-a="cash" data-v="${v}" data-k="c${v}" aria-pressed="${S.cash === v}">${v ? 'Mam ' + zl(v) : 'Mam odliczone'}</button>`).join('')}</div>${S.cash ? `<small>Przygotujemy resztę: ${zl(S.cash - sum)}</small>` : ''}</div>` : '';
    return `<div class="ph-body" data-scroll="checkout"><h4 class="ph-h">${p.place.q}</h4>${chips('place', p.place.opts, S.place)}
      <h4 class="ph-h">${p.when}</h4>${chips('when', S.slots, S.when)}
      <h4 class="ph-h">Kto zamawia</h4><div class="ph-who${room ? ' r3' : ''}">${fld('who', 'Imię', 18)}${fld('tel', 'Telefon', 15, 'inputmode="tel"')}${room ? fld('room', 'Pokój', 6) : ''}</div>
      <h4 class="ph-h">Płatność przy odbiorze</h4><div class="ph-pay">${PAYS.map((y, n) => `<button type="button" data-a="pay" data-v="${n}" data-k="y${n}" aria-pressed="${S.pay === n}"><b>${y[0]}</b><small>${y[1]}</small></button>`).join('')}</div>${cash}</div>
      <button type="button" class="ph-bar ph-send" data-a="send" data-k="send" ${payReady() ? '' : 'disabled'}>${S.pay === null ? 'Wybierz płatność' : payReady() ? 'Zamawiam' : 'Wybierz, czy trzeba reszty'}<b>${zl(sum)}</b></button>`;
  }
  /* Wiadomość z kuchni na telefonie klienta */
  function chat() {
    const c = S.chat;
    return `<div class="wa ${c.via === 'SMS' ? 'sms' : ''}"><header><button type="button" class="wa-back" data-a="back" data-k="wb" aria-label="Wróć do zamówienia">‹</button><u aria-hidden="true">${esc(initials())}</u><div><b>${esc(S.name)}</b><span>${c.via === 'SMS' ? 'SMS' : 'WhatsApp'}</span></div></header>
      <div class="wa-body" data-scroll="wa"><i>Dzisiaj</i><p class="wa-msg">${esc(c.text)}<time>${c.t}</time></p></div>
      <button type="button" class="wa-foot" data-a="back" data-k="wf">Wróć do zamówienia</button></div>`;
  }
  function status() {
    const o = S.wait || S.orders.find(x => x.id === S.current); /* S.wait: bon jeszcze leci do kuchni */
    if (!o) return '<div class="ph-body"></div>';
    const g = o.g || o.s, n = g === 'wydane' ? 2 : STAGES.indexOf(g), no = g === 'odrzucone';
    const end = g === 'wydane', eta = o.eta && o.s !== 'nowe' ? o.eta : '';
    const t = no ? 'Kuchnia nie może przyjąć zamówienia' : end ? 'Smacznego!' : ['Zamówienie wysłane', 'Kuchnia gotuje', o.pick ? 'Gotowe do odbioru!' : 'Jedziemy do Ciebie!'][n];
    const d = no ? 'Klient od razu wie, że ma wybrać coś innego.' : end ? 'Dziękujemy za zamówienie.' : ['Czekamy, aż kuchnia je przyjmie.', eta ? `${o.pick ? 'Do odbioru' : 'Będziemy'} ok. ${eta}` : 'Zaraz podamy godzinę.', o.pick ? 'Zapraszamy po odbiór.' : esc(o.where)][n];
    return `<div class="ph-body ph-status ${no ? 'no' : 's' + n}"><div class="ph-ring" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="p" cx="60" cy="60" r="52" pathLength="3" style="stroke-dasharray:${no ? 0 : n + 1} 3"/></svg><b>${o.id}</b></div>
      <h4>${t}</h4><p>${d}</p>
      <ol>${['Wysłane', 'Przyjęte', o.pick ? 'Gotowe' : 'W drodze'].map((s, i) => `<li class="${!no && i <= n ? 'on' : ''}">${s}</li>`).join('')}</ol>
      ${no ? '' : `<dl class="ph-sum"><div><dt>Miejsce</dt><dd>${esc(o.where)}</dd></div><div><dt>Płatność</dt><dd>${o.pay}</dd></div><div><dt>Razem</dt><dd>${zl(total(o.l))}</dd></div></dl>`}
      <button type="button" class="ph-again" data-a="menu" data-k="again">Zamów coś jeszcze</button></div>`;
  }

  /* ───────── Panel kuchni ───────── */
  function ticket(o) {
      const b = (v, l, c) => `<button type="button" class="${c || ''}" data-a="st" data-id="${o.id}" data-v="${v}" data-k="${v}${o.id}">${l}</button>`;
      const wa = o.sent ? '' : `<button type="button" data-a="msg" data-id="${o.id}" data-k="ms${o.id}">Napisz</button>`;
      const act = o.s === 'nowe' ? b('przyjete', 'Przyjmij', 'ok') + b('odrzucone', 'Odrzuć')
        : o.s === 'przyjete' ? (o.eta ? b('gotowe', o.pick ? 'Gotowe do odbioru' : 'W drodze', 'ok') + wa : ETAS.map(m => `<button type="button" class="eta" data-a="eta" data-id="${o.id}" data-v="${m}" data-k="e${m}-${o.id}">${m}<small>min</small></button>`).join(''))
        : b('wydane', o.pick ? 'Odebrane' : 'Dostarczone', 'ok');
      return `<article class="kt-card ${o.s}${o.flown ? ' flown' : ''}"><header><b>Nr ${o.id}</b><span>${esc(o.where)}</span><time>${o.t}</time></header>
        <div class="kt-tags"><span>${o.when ? 'Na ' + o.when : 'Jak najszybciej'}</span>${o.eta && !o.when ? `<span class="on">Obiecane ok. ${o.eta}</span>` : ''}</div>
        <ul>${o.l.map(c => `<li><b>${c.q}× ${c.n}</b>${c.x.length ? `<small>${c.x.join(', ')}</small>` : ''}</li>`).join('')}</ul>${o.note ? `<p class="kt-note">Uwaga: ${esc(o.note)}</p>` : ''}
        <p>${esc(o.who)}, tel. ${esc(o.tel)}</p><p>${o.pay}<b>${zl(total(o.l))}</b></p>${o.sent ? `<p class="kt-sent">Klient dostał wiadomość: ${o.sent}</p>` : ''}
        ${o.s === 'przyjete' && !o.eta ? '<h5>Za ile będzie u klienta?</h5>' : ''}<footer>${act}</footer></article>`;
  }
  const msgText = o => `Dzień dobry! ${S.name}: przyjęliśmy zamówienie nr ${o.id}.\n${o.l.map(c => `${c.q}× ${c.n}, ${zl(c.p * c.q)}`).join('\n')}\nRazem: ${zl(total(o.l))}. ${o.pay}.\n${o.pick ? 'Do odbioru' : 'Będziemy'} ${o.when ? 'o' : 'ok.'} ${o.eta}${o.pick ? '' : ` (${o.where})`}.`;
  /* Okno wiadomości jak w prawdziwym panelu: gotowy tekst, można poprawić, jedno kliknięcie wysyła */
  function message() {
    const o = S.orders.find(x => x.id === S.msg.id); if (!o) return '';
    return `<div class="ph-dim" data-a="nomsg"></div><div class="kt-msg" role="group" aria-label="Wiadomość do klienta"><header><b>Wiadomość do klienta</b><button type="button" data-a="nomsg" data-k="nm" aria-label="Zamknij">×</button></header>
      <p>${esc(o.who)}, ${esc(o.tel)}. Tekst jest gotowy, możesz go zmienić.</p><textarea data-in="msg" data-k="mt" rows="7" aria-label="Treść wiadomości">${esc(S.msg.text)}</textarea>
      <button type="button" class="kt-wa" data-a="tell" data-v="WhatsApp" data-k="wa">${WA}Wyślij na WhatsApp</button><button type="button" class="kt-sms" data-a="tell" data-v="SMS" data-k="sm">Wyślij jako SMS</button></div>`;
  }
  function kitchen() {
    const live = S.orders.filter(o => o.s !== 'wydane' && o.s !== 'odrzucone'), fresh = live.filter(o => o.s === 'nowe').length;
    const head = `<header class="kt-head"><b>Kuchnia</b><nav>${[['zamowienia', 'Zamówienia', live.length], ['menu', 'Menu na dziś', 0]].map(([k, l, c]) => `<button type="button" data-a="ktab" data-v="${k}" data-k="t-${k}" aria-pressed="${S.ktab === k}">${l}${c ? `<i>${c}</i>` : ''}</button>`).join('')}</nav>
      <button type="button" class="kt-snd" data-a="sound" data-k="snd" aria-pressed="${S.sound}">Dźwięk ${S.sound ? 'włączony' : 'wyłączony'}</button></header>`;
    if (S.ktab === 'menu') return head + `<div class="kt-body" data-scroll="km"><p class="kt-tip">Wyłącz danie, którego zabrakło. Znika z telefonu gościa i z ekranu w lokalu.</p>${switches('k')}</div>`;
    const cards = live.map(ticket).join('');
    const done = S.orders.filter(o => o.s === 'wydane');
    const empty = `<div class="kt-empty"><p>${done.length ? 'Wszystko zrealizowane. Czekamy na kolejne zamówienie.' : 'Tu wpadają zamówienia od klientów.'}</p><button type="button" data-a="sample" data-k="smp">Wyślij przykładowe zamówienie</button></div>`;
    return head + `<div class="kt-body ${fresh ? 'alarm' : ''}" data-scroll="kz">${cards ? `<div class="kt-grid">${cards}</div>` : empty}</div><footer class="kt-foot"><span>Zrealizowane: <b>${done.length}</b></span><span>Suma w demo: <b>${zl(done.reduce((a, o) => a + total(o.l), 0))}</b></span></footer>` + (S.msg ? message() : '');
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
    const w = to.width / z, h = to.height / z, i = P().items.find(x => x.id === o.l[0].id), more = pieces(o.l) - 1;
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
  function answer(s, label) {
    const ph = views.find(v => v.kind === 'phone'), kit = views.find(v => v.kind === 'kitchen' && visible(v.el));
    const on = ph && visible(ph.el), tab = document.querySelector('[data-phone-tab]');
    if (reduced || !kit || !(on || visible(tab))) return 0;
    const st = STAGES.indexOf(s), chip = !on ? tab : (st >= 0 && ph.el.querySelector(`.ph-status ol li:nth-child(${st + 1})`)) || ph.el.querySelector('.ph-ring, .wa-msg');
    const btn = kit.el.querySelector('.kt-wa') || kit.el.querySelector('.kt-card .ok') || kit.el; if (!chip) return 0;
    const a = btn.getBoundingClientRect(), b = chip.getBoundingClientRect(), t = document.createElement('div');
    t.className = 'fly-s ' + s; t.setAttribute('aria-hidden', 'true');
    t.textContent = { przyjete: 'Przyjęte', gotowe: label || 'Gotowe', odrzucone: 'Odrzucone', wa: 'Wiadomość' }[s];
    document.body.appendChild(t);
    const w = t.offsetWidth, h = t.offsetHeight, end = on && st >= 0 ? b.height / h : .7;
    arc(t, { x: a.left + a.width / 2 - w / 2, y: a.top + a.height / 2 - h / 2 }, { x: b.left + b.width / 2 - w / 2, y: b.top + b.height / 2 - h / 2 }, 90, 1250, .12, (p, n) => ({ t: `scale(${((1 - p) * (.8 + .2 * clamp(n / .12)) + p * end + Math.sin(Math.PI * p) * .25).toFixed(4)})`, o: clamp(n / .08) }));
    setTimeout(() => {
      t.remove(); const g = ph.el.querySelector('.ph-ring');
      if (g) g.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }], { duration: 620, easing: 'cubic-bezier(.3,0,.2,1)' });
    }, 1270);
    return 1250;
  }
  function submit(d) {
    const o = { id: S.seq++, s: 'nowe', t: now(), when: '', note: '', ...d };
    const add = () => { S.orders.unshift(o); S.ktab = 'zamowienia'; ding(); render(); };
    return { o, add };
  }

  /* ───────── Akcje ───────── */
  const A = {
    menu() { S.screen = 'menu'; S.item = null; S.chat = null; },
    open(d) { S.item = d.id; S.qty = 1; S.side = 0; S.noOnion = false; },
    close() { S.item = null; },
    side(d) { S.side = +d.v; }, onion() { S.noOnion = !S.noOnion; },
    place(d) { S.place = +d.v; }, pay(d) { S.pay = +d.v; S.cash = null; },
    when(d) { S.when = +d.v; }, cash(d) { S.cash = +d.v; }, qty(d) { S.qty = Math.max(1, Math.min(9, S.qty + +d.v)); },
    checkout() { S.screen = 'checkout'; S.slots = slots(); S.when = 0; S.pay = S.cash = null; },
    add() {
      const i = P().items.find(x => x.id === S.item); if (!i) return;
      S.cart.push({ id: i.id, n: i.n, p: i.p, q: S.qty, x: [i.side ? SIDES[S.side] : '', S.noOnion ? 'bez cebuli' : ''].filter(Boolean) });
      S.item = null;
    },
    del(d) { S.cart.splice(+d.v, 1); },
    cart() { S.screen = 'cart'; S.item = null; },
    send() {
      if (!S.cart.length || !payReady()) return;
      const { o, add } = submit({ l: S.cart, where: placeText(), pick: P().place.pick === S.place, pay: payText(), when: S.when ? S.slots[S.when] : '', note: S.note.trim(), who: S.who.trim() || 'Klient', tel: S.tel.trim() || 'bez numeru' });
      S.ktab = 'zamowienia'; S.msg = S.chat = null; render();
      const wait = fly(o); o.flown = !!wait;
      S.cart = []; S.note = ''; S.current = o.id; S.screen = 'status'; S.wait = o;
      const land = () => { if (S.wait !== o) return; S.wait = null; add(); };
      wait ? setTimeout(land, wait) : land();
    },
    sample() {
      const l = available().slice(0, 2).map(i => ({ id: i.id, n: i.n, p: i.p, q: 1, x: i.side ? [SIDES[0]] : [] }));
      if (l.length) submit({ l, where: P().place.opts[1], pick: false, pay: 'BLIK przy odbiorze', who: 'Marek', tel: '600 000 001' }).add();
    },
    st(d) {
      const o = S.orders.find(x => x.id === +d.id); if (!o) return;
      const was = o.g || o.s, ms = o.id === S.current && S.screen === 'status' && d.v !== 'wydane' ? answer(d.v, o.pick ? 'Gotowe' : 'W drodze') : 0;
      if (d.v === 'przyjete' && o.when) { o.eta = o.when; S.msg = { id: o.id, text: msgText(o) }; }
      if (o.id === S.current && d.v !== 'przyjete' && !ms) S.chat = null;
      o.s = d.v; o.g = ms ? was : d.v; /* o.g: co widzi klient */
      if (ms) setTimeout(() => { o.g = d.v; if (o.id === S.current && d.v !== 'przyjete') S.chat = null; render(); }, ms);
    },
    eta(d) { const o = S.orders.find(x => x.id === +d.id); if (!o) return; o.eta = inMin(+d.v); S.msg = { id: o.id, text: msgText(o) }; },
    msg(d) { const o = S.orders.find(x => x.id === +d.id); if (o) S.msg = { id: o.id, text: msgText(o) }; },
    nomsg() { S.msg = null; },
    tell(d) {
      const m = S.msg, o = m && S.orders.find(x => x.id === m.id); if (!o) return;
      const mine = o.id === S.current && S.screen === 'status', ms = mine ? answer('wa') : 0;
      const show = () => { if (o.id === S.current && S.screen === 'status' && o.s === 'przyjete') { o.g = o.s; S.chat = { via: d.v, text: m.text, t: now() }; } };
      S.msg = null; o.sent = d.v;
      ms ? setTimeout(() => { show(); render(); }, ms) : show();
    },
    back() { S.chat = null; },
    ktab(d) { S.ktab = d.v; },
    sound() { S.sound = !S.sound; ding(); },
    toggle(d) {
      S.off.has(d.id) ? S.off.delete(d.id) : S.off.add(d.id);
      S.cart = S.cart.filter(c => !S.off.has(c.id)); if (S.off.has(S.item)) S.item = null; S.cash = null;
    }
  };
  function mount(kind, el, fn) {
    if (!el) return;
    el.classList.add('dm-' + kind);
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b || b.disabled || !el.contains(b)) return;
      A[b.dataset.a](b.dataset); render();
    });
    /* pola tekstowe: zapisujemy stan bez przerysowania, żeby nie gubić klawiatury */
    el.addEventListener('input', e => { const k = e.target.dataset.in; if (!k) return; k === 'msg' ? S.msg && (S.msg.text = e.target.value) : S[k] = e.target.value; });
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
    setProfile(k) { if (!PROFILES[k]) return; Object.assign(S, { profile: k, cart: [], item: null, screen: 'menu', place: 0, pay: null, cash: null, when: 0, note: '', msg: null, chat: null, orders: [], current: null, wait: null }); S.off.clear(); render(); },
    setName(n) { S.name = String(n || '').trim().slice(0, 26) || 'Twoje Bistro'; render(); }
  };
  setInterval(() => { if (!document.activeElement.matches('[data-in]')) render(); }, 20000); /* zegar na TV */
})();
