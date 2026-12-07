// Sahnedeki kedi, şef, garson ve misafirler: tıklanınca küçük bir tepki, ardından kolayca kapatılan bir oyun penceresi.
{
  const lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
  const T = {
    tr: {
      close: 'Kapat',
      catLabel: 'Kediyle oyna', chefLabel: 'Şefle pizza yap',
      meow: 'Miyav!', chefHi: 'Pizza yapalım mı?',
      catTitle: 'Kediyle oyna',
      catTip: 'Tüyü fareyle ya da parmağınla gezdir, kedi yakalamaya çalışsın. Kediye dokunursan mırlar. Klavyede: oklar tüyü oynatır, boşluk kediyi sever.',
      catStage: 'Oyun alanı: kedi ve oyuncak tüy',
      caught: 'Yakaladı', love: 'Sevgi',
      gotIt: 'Yakaladım!', purr: 'Mrrr…', huh: '?',
      chefTitle: 'Pizza ustası',
      chefTip: 'Siparişe göre malzemeleri ekle, sonra pizzayı fırına ver.',
      chefStage: 'Mutfak: şef, pizza ve taş fırın',
      order: 'Sipariş', bake: 'Fırına ver', reset: 'Baştan yap', next: 'Sıradaki sipariş',
      baking: 'Pişiyor…', happy: 'Mutlu müşteri',
      good: ['Afiyet olsun!', 'Ellerine sağlık!', 'Harika oldu!'],
      bad: 'Hmm, siparişe pek uymadı.', missing: 'Eksik', extra: 'Fazla', retry: 'Bir daha deneyelim!',
      seeMenu: 'Gerçek pizzalarımızı menüde gör', pizzas: 'Malzemeler',
      ing: { sauce: 'Domates sos', mozz: 'Mozzarella', cherry: 'Çeri domates', mushroom: 'Mantar', pepperoni: 'Pepperoni', pepper: 'Renkli biber', sucuk: 'Sucuk', olive: 'Zeytin', corn: 'Mısır' },
      names: { margarita: 'Margarita', funghi: 'Funghi', pepperoni: 'Pepperoni', mix: 'Karışık pizza' },
      greet: ['Hoş geldin usta!', 'Fırın sıcak, hadi başlayalım!'],
      waiterLabel: 'Garsonla servis yap', waiterHi: 'Hoş geldiniz!',
      waiterTitle: 'Servis zamanı',
      waiterTip: 'Misafirlerin balonlarında ne istediği yazıyor. Aşağıdan tepsiye koy (en fazla 2), sonra masaya dokun; garson götürsün. Misafirler çok bekletilmeyi sevmez!',
      waiterStage: 'Salon: üç masa, misafirler ve tepsili garson',
      items: { tea: 'Çay', coffee: 'Türk kahvesi', pizza: 'Pizza', momo: 'Momo', cake: 'Tatlı' },
      table: 'Masa', empty: 'boş', waits: 'bekliyor', eating: 'yemekte',
      time: 'Süre', missed: 'Kaçan', tray: 'Tepside', trayEmpty: 'Tepsi boş', clearTray: 'Tepsiyi boşalt',
      trayFull: 'Tepsi dolu!', wtHi: 'Misafirler geliyor, hadi servis!',
      wants: x => `Bu masa ${x} istiyor`, thanks: ['Teşekkürler!', 'Afiyet olsun bize!', 'Harika!', 'Çok naziksiniz!'],
      tooLong: 'Çok bekledim…', notThis: 'Ben bunu istemedim',
      end: n => `Süre doldu! ${n} misafiri mutlu ettin.`, again: 'Yeniden oyna', seeAll: 'Menüye göz at', bookReal: 'Gerçek masanı ayırt',
      dinersLabel: 'Misafirlerle sofra hafızası oyna', dinersHi: 'Afiyet olsun!',
      memTitle: 'Sofra hafızası',
      memTip: 'Kartları çevir, aynı yemeği bul ve eşleştir. Kartlardaki her şey gerçek menümüzden!',
      moves: 'Hamle', pairs: 'Eşleşen', card: 'Kart', closed: 'kapalı',
      memWin: n => `Tebrikler! ${n} hamlede bitirdin.`, memMenu: 'Bu lezzetleri menüde gör',
    },
    en: {
      close: 'Close',
      catLabel: 'Play with the cat', chefLabel: 'Make a pizza with the chef',
      meow: 'Meow!', chefHi: 'Shall we make a pizza?',
      catTitle: 'Play with the cat',
      catTip: 'Move the feather with your mouse or finger and let the cat try to catch it. Tap the cat to make it purr. Keyboard: arrows move the feather, space pets the cat.',
      catStage: 'Play area: a cat and a feather toy',
      caught: 'Catches', love: 'Love',
      gotIt: 'Got it!', purr: 'Purrr…', huh: '?',
      chefTitle: 'Pizza master',
      chefTip: 'Add the toppings the order asks for, then put the pizza in the oven.',
      chefStage: 'Kitchen: the chef, a pizza and a wood-fired oven',
      order: 'Order', bake: 'Into the oven', reset: 'Start over', next: 'Next order',
      baking: 'Baking…', happy: 'Happy guests',
      good: ['Enjoy your meal!', 'Bravo!', 'Perfect pizza!'],
      bad: "Hmm, that's not quite the order.", missing: 'Missing', extra: 'Extra', retry: "Let's try again!",
      seeMenu: 'See our real pizzas on the menu', pizzas: 'Toppings',
      ing: { sauce: 'Tomato sauce', mozz: 'Mozzarella', cherry: 'Cherry tomatoes', mushroom: 'Mushrooms', pepperoni: 'Pepperoni', pepper: 'Peppers', sucuk: 'Sucuk', olive: 'Olives', corn: 'Sweetcorn' },
      names: { margarita: 'Margherita', funghi: 'Funghi', pepperoni: 'Pepperoni', mix: 'Mixed pizza' },
      greet: ['Welcome, chef!', "The oven's hot, let's go!"],
      waiterLabel: 'Serve tables with the waitress', waiterHi: 'Welcome!',
      waiterTitle: 'Service time',
      waiterTip: 'Each guest’s bubble shows what they want. Put it on the tray below (up to 2), then tap the table and the waitress will carry it over. Guests don’t like waiting too long!',
      waiterStage: 'Dining room: three tables, guests and a waitress with a tray',
      items: { tea: 'Tea', coffee: 'Turkish coffee', pizza: 'Pizza', momo: 'Momo', cake: 'Dessert' },
      table: 'Table', empty: 'empty', waits: 'is waiting for', eating: 'eating',
      time: 'Time', missed: 'Missed', tray: 'On the tray', trayEmpty: 'Tray is empty', clearTray: 'Clear tray',
      trayFull: 'Tray is full!', wtHi: 'Guests are coming, let’s serve!',
      wants: x => `This table wants ${x}`, thanks: ['Thank you!', 'Lovely!', 'Perfect!', 'So kind!'],
      tooLong: 'I waited too long…', notThis: 'I didn’t order that',
      end: n => `Time’s up! You made ${n} guests happy.`, again: 'Play again', seeAll: 'Browse the menu', bookReal: 'Book a real table',
      dinersLabel: 'Play a memory game with the guests', dinersHi: 'Enjoy your meal!',
      memTitle: 'Table memory',
      memTip: 'Flip the cards and match the same dishes. Everything on them is from our real menu!',
      moves: 'Moves', pairs: 'Pairs', card: 'Card', closed: 'face down',
      memWin: n => `Well done! You finished in ${n} moves.`, memMenu: 'See these dishes on the menu',
    },
  }[lang];

  const NS = 'http://www.w3.org/2000/svg';
  const scene = document.querySelector('svg.scene');
  const box = scene && scene.closest('.scene-box');
  const catBtn = scene && scene.querySelector('.cat-btn');
  const chefBtn = scene && scene.querySelector('.chef-btn');
  const waiterBtn = scene && scene.querySelector('.waiter-btn');
  const dinersBtn = scene && scene.querySelector('.diners-btn');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

  // Mırlama sesi: Web Audio ile üretilir (ses dosyası yok). Saniyede ~25 kez titreşen,
  // alçak frekanslı bir gürültü; iki nefes (içe ve dışa) gibi iki bölümden oluşur.
  let actx, purrBuf, purrUntil = 0;
  const purr = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      if (actx.currentTime < purrUntil) return;
      const dur = 1.8, sr = actx.sampleRate;
      if (!purrBuf) {
        const n = Math.floor(sr * dur);
        purrBuf = actx.createBuffer(1, n, sr);
        const d = purrBuf.getChannelData(0);
        let b = 0, peak = 0, ph = 0;
        for (let i = 0; i < n; i++) {
          const t = i / sr, first = t < dur / 2;
          const u = (first ? t : t - dur / 2) / (dur / 2);
          const breath = Math.pow(Math.sin(Math.PI * u), 0.6);
          ph += (first ? 26 : 22) / sr;
          const pulse = Math.pow(Math.max(0, Math.sin(2 * Math.PI * ph)), 2);
          b = b * 0.96 + (Math.random() * 2 - 1) * 0.04;
          d[i] = b * pulse * breath * (first ? 1 : 0.75);
          peak = Math.max(peak, Math.abs(d[i]));
        }
        for (let i = 0; i < n; i++) d[i] /= peak || 1;
      }
      const src = actx.createBufferSource();
      src.buffer = purrBuf;
      const lp = actx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 520;
      const g = actx.createGain();
      g.gain.value = 0.6;
      src.connect(lp); lp.connect(g); g.connect(actx.destination);
      src.start();
      purrUntil = actx.currentTime + dur * 0.8;
    } catch (e) { /* ses çalınamazsa sessiz devam */ }
  };

  if (scene && catBtn && chefBtn) {
    // Etkileşimli parçalar ekran okuyuculara görünsün diye sahne "img" yerine "group" olur
    scene.setAttribute('role', 'group');

    const bubble = (target, text) => {
      const r = target.getBoundingClientRect(), b = box.getBoundingClientRect();
      const d = document.createElement('div');
      d.className = 'scene-bubble';
      d.textContent = text;
      d.style.left = (r.left + r.width / 2 - b.left) + 'px';
      d.style.top = (r.top - b.top) + 'px';
      box.append(d);
      setTimeout(() => d.remove(), 1700);
    };
    const react = (el, cls) => {
      el.classList.remove(cls);
      void el.getBoundingClientRect();
      el.classList.add(cls);
      el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
    };
    const hot = (g, label, run) => {
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', label);
      const tip = document.createElementNS(NS, 'title');
      tip.textContent = label;
      g.prepend(tip);
      g.classList.add('hot');
      let busy = false;
      const go = () => {
        if (busy) return;
        busy = true;
        run();
        setTimeout(() => { busy = false; }, 900);
      };
      g.addEventListener('click', go);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    };

    hot(catBtn, T.catLabel, () => {
      purr();
      react(catBtn.querySelector('.cat-play'), 'hop');
      bubble(catBtn, T.meow);
      setTimeout(() => openDialog(T.catTitle, catGame), reduce.matches ? 0 : 750);
    });
    hot(chefBtn, T.chefLabel, () => {
      react(chefBtn.querySelector('.chef'), 'cheer');
      bubble(chefBtn.querySelector('.chef'), T.chefHi);
      setTimeout(() => openDialog(T.chefTitle, chefGame), reduce.matches ? 0 : 750);
    });
    if (waiterBtn) hot(waiterBtn, T.waiterLabel, () => {
      react(waiterBtn.querySelector('.waitress'), 'twirl');
      bubble(waiterBtn.querySelector('.waitress'), T.waiterHi);
      setTimeout(() => openDialog(T.waiterTitle, waiterGame), reduce.matches ? 0 : 750);
    });
    if (dinersBtn) hot(dinersBtn, T.dinersLabel, () => {
      react(dinersBtn, 'cheers');
      bubble(dinersBtn, T.dinersHi);
      setTimeout(() => openDialog(T.memTitle, memoryGame), reduce.matches ? 0 : 750);
    });
  }

  // ---------- pencere ----------
  let dlg, stop;
  function openDialog(title, build) {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'play';
      dlg.setAttribute('aria-labelledby', 'play-title');
      dlg.innerHTML = `<div class="play-head"><h2 id="play-title"></h2><button type="button" class="play-x" aria-label="${T.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="play-body"></div>`;
      document.body.append(dlg);
      dlg.querySelector('.play-x').addEventListener('click', () => dlg.close());
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => {
        if (stop) stop();
        stop = null;
        if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('play-open');
      });
    }
    if (dlg.open) dlg.close();
    dlg.querySelector('#play-title').textContent = title;
    const body = dlg.querySelector('.play-body');
    body.replaceChildren();
    stop = build(body);
    document.documentElement.classList.add('play-open');
    dlg.showModal();
  }

  const toSvg = (svg, e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };

  // ---------- kedi oyunu ----------
  const CAT = `
    <path class="pc-tail" d="M9-4C20-3 23-13 17-19" fill="none" stroke="#d9822b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-10" rx="11" ry="10" fill="#d9822b"/>
    <ellipse cx="-2.5" cy="-8.5" rx="5.5" ry="6.5" fill="#fbe9cf"/>
    <ellipse cx="-6" cy="-1" rx="3" ry="1.8" fill="#fbe9cf"/><ellipse cx="1.5" cy="-1" rx="3" ry="1.8" fill="#fbe9cf"/>
    <g class="pc-head">
      <path d="M-14.5-27L-13.5-37.5L-8-31.5ZM-6-31.5L-.5-37.5L.5-27Z" fill="#d9822b"/>
      <path d="M-12.8-29.6L-12.4-34.6L-9.6-31.6ZM-4.4-31.6L-1.6-34.6L-1.2-29.6Z" fill="#ee8fa6"/>
      <circle cx="-7" cy="-24" r="8" fill="#d9822b"/>
      <path d="M-10.5-30.5v2.4M-7-31v2.6M-3.5-30.5v2.4" stroke="#b5651c" stroke-width=".9" stroke-linecap="round"/>
      <circle cx="-12.4" cy="-20.8" r="1.8" fill="#f08ca4" opacity=".6"/><circle cx="-1.6" cy="-20.8" r="1.8" fill="#f08ca4" opacity=".6"/>
      <g class="pc-open"><ellipse cx="-10.2" cy="-24.6" rx="1.5" ry="1.9" fill="#3b2a24"/><ellipse cx="-3.8" cy="-24.6" rx="1.5" ry="1.9" fill="#3b2a24"/>
        <circle cx="-10.6" cy="-25.2" r=".5" fill="#fff"/><circle cx="-4.2" cy="-25.2" r=".5" fill="#fff"/></g>
      <path class="pc-happy" d="M-12.4-24Q-10.6-26.2-8.8-24M-5.2-24Q-3.4-26.2-1.6-24" fill="none" stroke="#3b2a24" stroke-width=".95" stroke-linecap="round" style="display:none"/>
      <path d="M-8-22.1H-6L-7-21Z" fill="#ee8fa6"/>
      <path d="M-7-21Q-8.2-19.5-9.4-20.4M-7-21Q-5.8-19.5-4.6-20.4M-14-21.6L-18.4-22.6M-14-19.8L-18.4-19M0-21.6L4.4-22.6M0-19.8L4.4-19" fill="none" stroke="#3b2a24" stroke-width=".55" stroke-linecap="round"/>
    </g>`;

  function catGame(body) {
    body.innerHTML = `
      <p class="play-tip">${T.catTip}</p>
      <div class="stage-wrap">
        <svg class="stage" viewBox="0 0 480 300" tabindex="0" role="img" aria-label="${T.catStage}">
          <rect width="480" height="300" fill="#fde8c4"/>
          <rect x="300" y="34" width="132" height="96" rx="4" fill="#fffaf1"/>
          <rect x="306" y="40" width="120" height="84" fill="#9fd3e6"/>
          <rect x="306" y="96" width="120" height="28" fill="#2aa5b3"/>
          <path d="M346 96V80h8v16zM343 80l7-12 7 12zM334 96q16-6 32 0z" fill="#efe7da"/>
          <circle cx="400" cy="60" r="9" fill="#fff3c4"/>
          <path d="M366 40v84M306 82h120" stroke="#fffaf1" stroke-width="4"/>
          <rect y="244" width="480" height="56" fill="#c98e5e"/>
          <path d="M0 262h480M0 282h480M80 244v18M200 244v18M330 244v18M140 262v20M270 262v20M410 262v20M60 282v18M190 282v18M350 282v18" stroke="#b47a4b" stroke-width="2"/>
          <ellipse cx="230" cy="268" rx="160" ry="20" fill="#c8372d"/><ellipse cx="230" cy="268" rx="146" ry="15" fill="none" stroke="#fbf3e4" stroke-width="2" stroke-dasharray="6 5"/>
          <g transform="translate(60 254)"><path d="M-22 0h44l-6 12h-32z" fill="#2a9d8f"/><path d="M-14 0q4-8 10-2q4-6 10 0l4-4v8z" fill="#f2b84b"/></g>
          <g class="pc-fx"></g>
          <g class="pc" transform="translate(150 262) scale(3.4)">${CAT}</g>
          <g class="toy"><path class="toy-string" fill="none" stroke="#7a5236" stroke-width="1.4"/><g class="toy-head">
            <path d="M0 0C-7-10-5-28 6-36C11-24 9-9 0 0Z" fill="#e8789a"/><path d="M0 0C-12-6-20-20-15-32C-6-24-2-11 0 0Z" fill="#2a9d8f"/>
            <circle cx="0" cy="2" r="4" fill="#f2c94c" stroke="#b88a1b" stroke-width="1"/></g></g>
        </svg>
        <div class="play-say" hidden></div>
      </div>
      <p class="play-score" aria-live="polite"></p>`;

    const svg = body.querySelector('.stage');
    const cat = svg.querySelector('.pc');
    const tail = svg.querySelector('.pc-tail');
    const head = svg.querySelector('.pc-head');
    const open = svg.querySelector('.pc-open');
    const happy = svg.querySelector('.pc-happy');
    const fx = svg.querySelector('.pc-fx');
    const str = svg.querySelector('.toy-string');
    const toyHead = svg.querySelector('.toy-head');
    const say = body.querySelector('.play-say');
    const scoreEl = body.querySelector('.play-score');

    const S = 3.4, FLOOR = 262;
    const c = { x: 150, y: FLOOR, dir: -1, state: 'idle', t: 0, sx: 1, sy: 1, jx: 0 };
    const toy = { x: 340, y: 190, tx: 340, ty: 190, vx: 0, held: false, hold: 0 };
    let score = 0, love = 0, raf = 0, last = performance.now(), clock = 0, sayTimer = 0;

    const speak = text => {
      say.textContent = text;
      say.hidden = false;
      say.style.left = (c.x / 480 * 100) + '%';
      say.style.top = ((c.y - 40 * S) / 300 * 100) + '%';
      say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { say.hidden = true; }, 1100);
    };
    const showScore = () => { scoreEl.textContent = `${T.caught}: ${score} · ${T.love}: ${love}`; };
    showScore();

    const heart = (x, y) => {
      const h = document.createElementNS(NS, 'path');
      h.setAttribute('d', 'M0 2.4C-3.6-.2-4.4-2.6-2.7-3.7C-1.6-4.4-.5-3.9 0-2.9C.5-3.9 1.6-4.4 2.7-3.7C4.4-2.6 3.6-.2 0 2.4Z');
      h.setAttribute('fill', pick(['#ee7d9a', '#e8789a', '#f2a0b4']));
      h.dataset.x = x; h.dataset.y = y; h.dataset.vx = rand(-30, 30); h.dataset.life = 0;
      fx.append(h);
    };
    const eyes = mode => {
      open.style.display = mode === 'happy' ? 'none' : '';
      happy.style.display = mode === 'happy' ? '' : 'none';
    };

    const setToy = (x, y) => {
      if (toy.held) return;
      toy.tx = clamp(x, 16, 464);
      toy.ty = clamp(y, 30, 286);
    };
    const onCat = p => Math.abs(p.x - c.x) < 18 * S && p.y > c.y - 40 * S && p.y < c.y + 6;
    let petNext = false;
    const pet = () => {
      if (c.state === 'pounce') { petNext = true; return; }
      c.state = 'pet'; c.t = 0;
      love++; showScore();
      speak(T.purr);
      purr();
    };

    svg.addEventListener('pointerdown', e => {
      svg.setPointerCapture(e.pointerId);
      const p = toSvg(svg, e);
      if (onCat(p)) pet(); else setToy(p.x, p.y);
    });
    svg.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' && !e.buttons) return;
      const p = toSvg(svg, e);
      if (!onCat(p) || e.pointerType === 'mouse') setToy(p.x, p.y);
    });
    svg.addEventListener('keydown', e => {
      const step = 22;
      const m = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (m) { e.preventDefault(); setToy(toy.tx + m[0], toy.ty + m[1]); }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pet(); }
    });

    let jump = null;
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; clock += dt; c.t += dt;

      // oyuncak: işaretçiyi yumuşakça izler
      if (toy.held) {
        toy.hold -= dt;
        const cp = { x: c.x - 14 * c.dir * S, y: c.y - 21 * S };
        toy.x = cp.x; toy.y = cp.y;
        if (toy.hold <= 0) {
          toy.held = false;
          toy.tx = toy.x = clamp(c.x + rand(130, 220) * (Math.random() < .5 ? -1 : 1), 30, 450);
          toy.ty = toy.y = rand(110, 230);
          c.state = 'idle'; c.t = 0;
        }
      } else {
        const px = toy.x;
        toy.x += (toy.tx - toy.x) * Math.min(1, dt * 14);
        toy.y += (toy.ty - toy.y) * Math.min(1, dt * 14);
        toy.vx = (toy.x - px) / Math.max(dt, 0.001);
      }

      const dx = toy.x - c.x;
      c.sx = 1; c.sy = 1; c.jx = 0;
      let wag = Math.sin(clock * 4) * 12;
      switch (c.state) {
        case 'idle':
        case 'stalk': {
          eyes('open');
          if (Math.abs(dx) > 6) c.dir = dx > 0 ? -1 : 1;
          const reach = toy.y > FLOOR - 150;
          if (Math.abs(dx) > 95 && !toy.held) {
            c.state = 'stalk';
            c.x = clamp(c.x + Math.sign(dx) * 120 * dt, 85, 395);
            c.sy = 1 - 0.05 * Math.abs(Math.sin(clock * 11));
            c.sx = 1 + 0.03 * Math.abs(Math.sin(clock * 11));
          } else if (reach && c.t > 0.25) {
            c.state = 'wiggle'; c.t = 0;
          } else {
            c.state = 'idle';
            wag = Math.sin(clock * 9) * 22;
          }
          break;
        }
        case 'wiggle':
          eyes('open');
          c.sy = 0.86; c.sx = 1.08;
          c.jx = Math.sin(c.t * 40) * 2.2;
          wag = Math.sin(clock * 22) * 26;
          if (c.t > 0.55) {
            const xPeak = toy.x + 14 * c.dir * S;
            const x1 = clamp(2 * xPeak - c.x, 85, 395);
            const peak = clamp(toy.y + 21 * S, FLOOR - 160, FLOOR - 22);
            jump = { x0: c.x, x1, peak, d: 0.62, got: false };
            c.state = 'pounce'; c.t = 0;
          }
          break;
        case 'pounce': {
          const k = Math.min(1, c.t / jump.d);
          c.x = jump.x0 + (jump.x1 - jump.x0) * k;
          c.y = FLOOR - (FLOOR - jump.peak) * Math.sin(Math.PI * k);
          c.sy = 1.08; c.sx = 0.94;
          const cp = { x: c.x - 14 * c.dir * S, y: c.y - 21 * S };
          if (!jump.got && Math.hypot(cp.x - toy.x, cp.y - toy.y) < 34) {
            jump.got = true;
            toy.held = true; toy.hold = 1.2;
            score++; showScore();
            speak(T.gotIt);
            for (let i = 0; i < 6; i++) heart(cp.x + rand(-20, 20), cp.y + rand(-20, 10));
          }
          if (k >= 1) {
            c.y = FLOOR; c.t = 0;
            c.state = jump.got ? 'caught' : 'miss';
            if (!jump.got) speak(T.huh);
            if (petNext) { petNext = false; if (toy.held) toy.hold = 0.01; pet(); }
          }
          break;
        }
        case 'caught':
          eyes('happy');
          c.sy = 1 + Math.sin(c.t * 18) * 0.03;
          if (!toy.held) { c.state = 'idle'; c.t = 0; }
          break;
        case 'miss':
          eyes('open');
          c.sy = 1; wag = 0;
          head.setAttribute('transform', `rotate(${Math.sin(c.t * 6) * 8} -7 -24)`);
          if (c.t > 0.8) { c.state = 'idle'; c.t = 0; head.removeAttribute('transform'); }
          break;
        case 'pet':
          eyes('happy');
          c.jx = Math.sin(c.t * 60) * 0.9;
          c.sy = 1 + Math.sin(c.t * 8) * 0.025;
          wag = Math.sin(clock * 3) * 10;
          if (Math.floor(c.t * 4) !== Math.floor((c.t - dt) * 4)) heart(c.x + rand(-30, 20), c.y - 34 * S);
          if (c.t > 1.7) { c.state = 'idle'; c.t = 0; }
          break;
      }
      if (c.state !== 'miss') head.removeAttribute('transform');

      cat.setAttribute('transform', `translate(${(c.x + c.jx).toFixed(1)} ${c.y.toFixed(1)}) scale(${(S * c.dir * c.sx).toFixed(3)} ${(S * c.sy).toFixed(3)})`);
      tail.setAttribute('transform', `rotate(${wag.toFixed(1)} 9 -4)`);
      // gözler oyuncağı izler (yerel koordinatta x, yöne göre aynalanır)
      const lookX = clamp((toy.x - (c.x - 7 * c.dir * S)) * c.dir / 150, -0.8, 0.8);
      const lookY = clamp((toy.y - (c.y - 24 * S)) / 150, -0.7, 0.7);
      open.setAttribute('transform', `translate(${lookX.toFixed(2)} ${lookY.toFixed(2)})`);

      // oyuncak çizimi
      const sway = clamp(toy.vx * 0.06, -45, 45) + Math.sin(clock * 5) * 8;
      toyHead.setAttribute('transform', `translate(${toy.x.toFixed(1)} ${toy.y.toFixed(1)}) rotate(${(180 + sway).toFixed(1)})`);
      str.setAttribute('d', `M${(toy.x + 60).toFixed(1)} -4Q${(toy.x + 30).toFixed(1)} ${((toy.y - 4) / 2).toFixed(1)} ${toy.x.toFixed(1)} ${toy.y.toFixed(1)}`);

      // kalpler
      for (const h of [...fx.children]) {
        const life = +h.dataset.life + dt;
        h.dataset.life = life;
        const x = +h.dataset.x + +h.dataset.vx * life, y = +h.dataset.y - 60 * life;
        h.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(2.4 + life * 1.6).toFixed(2)})`);
        h.setAttribute('opacity', Math.max(0, 1 - life / 1.1).toFixed(2));
        if (life > 1.1) h.remove();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(t => { last = t; frame(t); });
    setTimeout(() => svg.focus({ preventScroll: true }), 50);
    return () => { cancelAnimationFrame(raf); clearTimeout(sayTimer); };
  }

  // ---------- şef oyunu ----------
  const ORDERS = {
    margarita: ['sauce', 'mozz', 'cherry'],
    funghi: ['sauce', 'mozz', 'mushroom'],
    pepperoni: ['sauce', 'mozz', 'pepperoni', 'pepper'],
    mix: ['sauce', 'mozz', 'pepper', 'sucuk', 'olive', 'mushroom', 'corn'],
  };
  const ING = ['sauce', 'mozz', 'cherry', 'mushroom', 'pepperoni', 'pepper', 'sucuk', 'olive', 'corn'];
  const DOT = { sauce: '#d2452f', mozz: '#fff4d6', cherry: '#e53935', mushroom: '#d9c3a0', pepperoni: '#b3261e', pepper: '#2e9d4e', sucuk: '#7d2618', olive: '#2b2b2b', corn: '#f6c945' };

  const spots = (n, seed, rmax) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + seed;
      const r = rmax * Math.sqrt((i + 0.6) / n);
      out.push([Math.cos(a) * r, Math.sin(a) * r, (i * 67 + seed * 40) % 360]);
    }
    return out;
  };
  const topping = id => {
    const sd = ING.indexOf(id) * 1.7 + 0.4;
    switch (id) {
      case 'sauce': return '<circle r="50" fill="#d2452f"/><circle r="50" fill="none" stroke="#b8361c" stroke-width="3" opacity=".5"/>';
      case 'mozz': return spots(10, sd, 36).map(([x, y, r]) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="6.5" transform="rotate(${r} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#fff6dc"/>`).join('');
      case 'cherry': return spots(6, sd, 36).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#e53935"/><circle cx="${(x - 1.6).toFixed(1)}" cy="${(y - 1.8).toFixed(1)}" r="1.6" fill="#fff" opacity=".6"/>`).join('');
      case 'mushroom': return spots(6, sd, 36).map(([x, y, r]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"><path d="M-6 0a6 5 0 0 1 12 0z" fill="#d9c3a0" stroke="#a5855f" stroke-width="1"/><rect x="-1.8" y="0" width="3.6" height="5" fill="#e9dcc2" stroke="#a5855f" stroke-width="1"/></g>`).join('');
      case 'pepperoni': return spots(7, sd, 36).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#b3261e"/><circle cx="${(x + 2).toFixed(1)}" cy="${(y - 1).toFixed(1)}" r="1.2" fill="#7f1a14"/><circle cx="${(x - 2).toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="1" fill="#7f1a14"/>`).join('');
      case 'pepper': return spots(6, sd, 38).map(([x, y, r]) => `<path d="M-6 2q6-8 12 0" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})" fill="none" stroke="#2e9d4e" stroke-width="3" stroke-linecap="round"/>`).join('');
      case 'sucuk': return spots(7, sd, 38).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#7d2618" stroke="#5b1a10" stroke-width="1"/><circle cx="${(x + 1).toFixed(1)}" cy="${(y - 1).toFixed(1)}" r=".9" fill="#f3d6b4"/>`).join('');
      case 'olive': return spots(8, sd, 38).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="none" stroke="#2b2b2b" stroke-width="2.4"/>`).join('');
      case 'corn': return spots(16, sd, 40).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="#f6c945"/>`).join('');
    }
    return '';
  };

  const CHEF = `
    <path class="chef-arm-r" d="M8-12Q12-8 13.6-2.4" fill="none" stroke="#fffdf8" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M-10 0V-7C-10-12.5-6-14.5 0-14.5C6-14.5 10-12.5 10-7V0Z" fill="#fffdf8"/>
    <path d="M-3-14.5H3L0-10.8Z" fill="#c8372d"/>
    <circle cx="0" cy="-8.4" r=".6" fill="#c9c1b3"/><circle cx="0" cy="-4.6" r=".6" fill="#c9c1b3"/>
    <g class="chef-head">
      <path d="M-5.4-19c-.6-4.6 1.4-7.4 5.4-7.4s6 2.8 5.4 7.4l-1.2 3.4h-8.4z" fill="#5a3524"/><path class="chef-pony" d="M4.6-23.4q4.2.8 3.8 6.6q-1.8-2.4-3.8-3.4z" fill="#5a3524"/>
      <circle cx="0" cy="-20" r="5" fill="#f1c49c"/>
      <path d="M-4.6-21.6c.8-2.4 2.6-3.4 4.6-3.4s3.8 1 4.6 3.4c-1.4-1-3-1.4-4.6-1.4s-3.2.4-4.6 1.4z" fill="#5a3524"/>
      <path d="M-4.4-24V-27.6H4.4V-24Z" fill="#fffdf8"/><circle cx="-2.8" cy="-28.6" r="2.8" fill="#fffdf8"/><circle cx="0" cy="-30.2" r="3.3" fill="#fffdf8"/><circle cx="2.8" cy="-28.6" r="2.8" fill="#fffdf8"/>
      <path d="M-4.4-24.6H4.4" stroke="#ddd5c6" stroke-width=".8"/>
      <path class="chef-eyes" d="M-2.7-20.6q.9-.9 1.8 0M.9-20.6q.9-.9 1.8 0M-2.7-20.6l-.7-.5M2.7-20.6l.7-.5" fill="none" stroke="#3b2a24" stroke-width=".7" stroke-linecap="round"/>
      <path class="chef-mouth" d="M-1.3-16.2q1.3.9 2.6 0" fill="none" stroke="#c8455e" stroke-width=".8" stroke-linecap="round"/>
      <circle cx="-3.6" cy="-18.6" r="1.1" fill="#f08ca4" opacity=".55"/><circle cx="3.6" cy="-18.6" r="1.1" fill="#f08ca4" opacity=".55"/>
    </g>
    <path class="chef-arm-l" d="M-8-12Q-11.5-10-13-5" fill="none" stroke="#fffdf8" stroke-width="2.8" stroke-linecap="round"/>`;

  function chefGame(body) {
    body.innerHTML = `
      <p class="play-tip">${T.chefTip}</p>
      <div class="order"><p class="order-h"></p><ul class="order-list"></ul></div>
      <div class="stage-wrap">
        <svg class="stage" viewBox="0 0 480 270" role="img" aria-label="${T.chefStage}">
          <rect width="480" height="270" fill="#fde8c4"/>
          <path d="M0 120h480" stroke="#e7c99b" stroke-width="2"/>
          <g fill="#1c4c9c" opacity=".85">${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 30 + 6}" y="104" width="18" height="10" rx="2"/>`).join('')}</g>
          <g class="oven" transform="translate(395 200)">
            <path d="M-70 0V-50A70 62 0 0 1 70-50V0Z" fill="#b4532f"/><path d="M0-112A70 62 0 0 1 70-50V0H0Z" fill="#94412a"/>
            <path d="M-64-30H64M-68-60H66M-54-88H50" stroke="rgba(60,20,10,.25)" stroke-width="2"/>
            <rect x="-10" y="-150" width="20" height="44" fill="#4a4440"/>
            <path d="M-36 0V-22A36 28 0 0 1 36-22V0Z" fill="#2a1610"/>
            <g class="oven-fire"><path class="flame" d="M-18 0c-6-10 2-17 6-27c6 10 12 18 5 27z" fill="#ffa23a"/><path class="flame fl-b" d="M-4 0c-7-12 3-21 8-33c7 12 13 21 6 33z" fill="#ffa23a"/><path class="flame fl-c" d="M12 0c-5-9 2-15 5-24c5 9 11 16 5 24z" fill="#ffa23a"/><path class="flame fl-b" d="M-1 0c-3-6 1.5-11 4-17c4 7 6 11 3 17z" fill="#ffe27a"/></g>
          </g>
          <g transform="translate(84 236) scale(5.2)"><g class="pz-chef">${CHEF}</g></g>
          <rect y="200" width="480" height="70" fill="#8b5a3a"/><rect y="200" width="480" height="7" fill="#b07a50"/>
          <g transform="translate(220 182)"><g class="pz">
            <ellipse cx="0" cy="34" rx="70" ry="10" fill="rgba(0,0,0,.18)"/>
            <circle r="66" fill="#a8764c"/><rect x="62" y="-7" width="60" height="14" rx="6" fill="#a8764c"/>
            <circle class="pz-crust" r="58" fill="#e8b866"/><circle r="51" fill="#f3d9a0"/>
            <g class="pz-top"></g>
            <g class="pz-steam" opacity="0"><path d="M-16-50c-6-8 6-14 0-22M0-54c-6-8 6-14 0-22M16-50c-6-8 6-14 0-22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
          </g></g>
        </svg>
        <div class="play-say chef-say" hidden></div>
      </div>
      <div class="ing" role="group" aria-label="${T.pizzas}">${ING.map(id => `<button type="button" data-ing="${id}" aria-pressed="false"><span class="ing-dot" style="--c:${DOT[id]}"></span>${T.ing[id]}</button>`).join('')}</div>
      <div class="play-actions"><button type="button" class="btn btn-red pz-bake">${T.bake}</button><button type="button" class="btn btn-line pz-reset">${T.reset}</button></div>
      <p class="play-score" aria-live="polite"></p>
      <p class="play-result" aria-live="polite"></p>`;

    const svg = body.querySelector('.stage');
    const top = svg.querySelector('.pz-top');
    const pz = svg.querySelector('.pz');
    const crust = svg.querySelector('.pz-crust');
    const steam = svg.querySelector('.pz-steam');
    const oven = svg.querySelector('.oven');
    const chef = svg.querySelector('.pz-chef');
    const armL = svg.querySelector('.chef-arm-l');
    const mouth = svg.querySelector('.chef-mouth');
    const say = body.querySelector('.play-say');
    const orderH = body.querySelector('.order-h');
    const orderList = body.querySelector('.order-list');
    const btns = [...body.querySelectorAll('.ing button')];
    const bakeBtn = body.querySelector('.pz-bake');
    const resetBtn = body.querySelector('.pz-reset');
    const scoreEl = body.querySelector('.play-score');
    const result = body.querySelector('.play-result');

    let chosen = new Set(), order = null, served = 0, busy = false, sayTimer = 0;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, reduce.matches ? Math.min(ms, 150) : ms));

    const speak = (text, ms = 1600) => {
      say.textContent = text;
      say.hidden = false;
      say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { say.hidden = true; }, ms);
    };
    const mood = m => {
      chef.classList.remove('jump', 'nod', 'think');
      void chef.getBBox();
      if (m) chef.classList.add(m);
      armL.setAttribute('d', m === 'jump' ? 'M-8-12Q-12-16-12-24' : 'M-8-12Q-11.5-10-13-5');
      mouth.setAttribute('d', m === 'think' ? 'M-1.3-15.6h2.6' : m === 'jump' ? 'M-1.6-16.4q1.6 2 3.2 0z' : 'M-1.3-16.2q1.3.9 2.6 0');
    };
    const draw = () => {
      top.innerHTML = ING.filter(id => chosen.has(id)).map(id => `<g class="tp" data-t="${id}">${topping(id)}</g>`).join('');
      btns.forEach(b => b.setAttribute('aria-pressed', String(chosen.has(b.dataset.ing))));
      orderList.querySelectorAll('li').forEach(li => li.classList.toggle('done', chosen.has(li.dataset.need)));
    };
    const showScore = () => { scoreEl.textContent = `${T.happy}: ${served}`; };
    const newPizza = () => {
      chosen = new Set();
      crust.setAttribute('fill', '#e8b866');
      steam.setAttribute('opacity', '0');
      pz.classList.remove('to-oven', 'from-oven');
      draw();
    };
    const newOrder = () => {
      const keys = Object.keys(ORDERS).filter(k => k !== order);
      order = pick(keys);
      orderH.innerHTML = `<span>${T.order}:</span> <strong>${T.names[order]}</strong>`;
      orderList.innerHTML = ORDERS[order].map(id => `<li data-need="${id}">${T.ing[id]}</li>`).join('');
      result.replaceChildren();
      newPizza();
      bakeBtn.textContent = T.bake;
      bakeBtn.dataset.mode = 'bake';
      resetBtn.hidden = false;
    };

    btns.forEach(b => b.addEventListener('click', () => {
      if (busy || bakeBtn.dataset.mode === 'next') return;
      const id = b.dataset.ing;
      if (chosen.has(id)) chosen.delete(id); else chosen.add(id);
      draw();
      const g = top.querySelector(`[data-t="${id}"]`);
      if (g) g.classList.add('drop');
      mood('nod');
    }));
    resetBtn.addEventListener('click', () => { if (!busy) { newPizza(); result.replaceChildren(); mood(null); } });

    bakeBtn.addEventListener('click', () => {
      if (busy) return;
      if (bakeBtn.dataset.mode === 'next') { newOrder(); mood('nod'); speak(pick(T.greet)); return; }
      busy = true;
      result.textContent = T.baking;
      pz.classList.add('to-oven');
      oven.classList.add('hot');
      mood('nod');
      later(() => {
        crust.setAttribute('fill', '#cf8f3e');
        pz.classList.remove('to-oven');
        pz.classList.add('from-oven');
        oven.classList.remove('hot');
        steam.setAttribute('opacity', '1');
      }, 1700);
      later(() => {
        busy = false;
        const need = new Set(ORDERS[order]);
        const missing = [...need].filter(id => !chosen.has(id));
        const extra = [...chosen].filter(id => !need.has(id));
        if (!missing.length && !extra.length) {
          served++; showScore();
          mood('jump');
          speak(pick(T.good));
          result.innerHTML = `⭐⭐⭐ ${pick(T.good)} <a href="#menu" data-tab="tab-pizza" class="play-link">${T.seeMenu}</a>`;
          result.querySelector('a').addEventListener('click', () => dlg.close());
          bakeBtn.textContent = T.next;
          bakeBtn.dataset.mode = 'next';
          resetBtn.hidden = true;
        } else {
          mood('think');
          speak(T.retry);
          const parts = [];
          if (missing.length) parts.push(`${T.missing}: ${missing.map(id => T.ing[id]).join(', ')}`);
          if (extra.length) parts.push(`${T.extra}: ${extra.map(id => T.ing[id]).join(', ')}`);
          result.textContent = `${T.bad} ${parts.join(' · ')}`;
          later(() => { newPizza(); mood(null); }, 1800);
        }
      }, 2600);
    });

    showScore();
    newOrder();
    later(() => speak(pick(T.greet)), 300);
    setTimeout(() => btns[0].focus({ preventScroll: true }), 50);
    return () => { timers.forEach(clearTimeout); clearTimeout(sayTimer); };
  }

  // ---------- garson oyunu ----------
  const ITEMS = ['tea', 'coffee', 'pizza', 'momo', 'cake'];
  const ICON = {
    tea: '<ellipse cx="0" cy="12" rx="11" ry="2.6" fill="#fff" stroke="#c9c1b3" stroke-width="1"/><path d="M-5.6-11C-6.6-5-3-2-3.6 4C-4 8-4.4 10-3.4 11.6H3.4C4.4 10 4 8 3.6 4C3-2 6.6-5 5.6-11Z" fill="#eef7f9" stroke="#a9bcc3" stroke-width="1"/><path d="M-5.2-6.4C-5.4-3.4-2.6-1.4-3.1 4C-3.5 8-3.8 9.8-3 11H3C3.8 9.8 3.5 8 3.1 4C2.6-1.4 5.4-3.4 5.2-6.4Z" fill="#b5321e"/>',
    coffee: '<ellipse cx="0" cy="11" rx="13" ry="3" fill="#fff" stroke="#c9c1b3" stroke-width="1"/><path d="M8.4-1q6.4 1 0 7.4" fill="none" stroke="#c9c1b3" stroke-width="2.4"/><path d="M-9-5H9L7 9Q0 12-7 9Z" fill="#fff" stroke="#c9c1b3" stroke-width="1"/><path d="M-8.5-1.4H8.5L8.1 1.4H-8.1Z" fill="#1c4c9c"/><ellipse cx="0" cy="-5" rx="9" ry="2.4" fill="#8a5a33"/><ellipse cx="-1" cy="-5.4" rx="5" ry="1.1" fill="#b98457"/>',
    pizza: '<path d="M0 13L-11-9Q0-14 11-9Z" fill="#f3d9a0"/><path d="M0 10.4L-8.8-6.4Q0-10.4 8.8-6.4Z" fill="#d2452f"/><path d="M-11-9Q0-14 11-9" fill="none" stroke="#d79a4a" stroke-width="4" stroke-linecap="round"/><circle cx="-2.6" cy="-3" r="2.4" fill="#fff4d6"/><circle cx="3" cy="-1" r="2.2" fill="#b3261e"/><circle cx="0" cy="5" r="1.8" fill="#fff4d6"/><path d="M-4 1.6l2-1M2-5.6l2 .6" stroke="#2e9d4e" stroke-width="1.4" stroke-linecap="round"/>',
    momo: '<ellipse cx="0" cy="9" rx="14" ry="3.6" fill="#fff" stroke="#c9c1b3" stroke-width="1"/><path d="M-13 7a6.5 6.5 0 0 1 13 0zM0 7a6.5 6.5 0 0 1 13 0zM-6.5 2a6.5 6.5 0 0 1 13 0z" fill="#fbeedd" stroke="#cfb38c" stroke-width="1"/><path d="M-9.5 2.4v2M-6.5 1.4v2.6M3.5 2.4v2M6.5 1.4v2.6M-3-3v2M0-4.2v2.4M3-3v2" stroke="#cfb38c" stroke-width=".9" stroke-linecap="round"/><path d="M-11 9.4h22" stroke="#c8372d" stroke-width="1.4" opacity=".6"/>',
    cake: '<ellipse cx="0" cy="11" rx="13" ry="2.8" fill="#fff" stroke="#c9c1b3" stroke-width="1"/><rect x="-10" y="-3" width="18" height="13" fill="#7a4126"/><rect x="-10" y="1" width="18" height="2" fill="#fff6e8"/><rect x="-10" y="5.6" width="18" height="2" fill="#f2a0b4"/><path d="M8-3L12-8V5L8 10Z" fill="#5e311c"/><path d="M-10-3L-6-8H12L8-3Z" fill="#fff6e8"/><circle cx="2" cy="-7.6" r="2.4" fill="#c8372d"/><path d="M2-10q1-3 3-3.4" stroke="#2e7d4e" stroke-width=".9" fill="none"/>',
  };
  const GUESTS = [
    { shirt: '#2a9d8f', skin: '#f1c49c', hair: '#4a2c20', style: 'short' },
    { shirt: '#e2ad48', skin: '#e0a77a', hair: '#2b211c', style: 'long' },
    { shirt: '#c8372d', skin: '#f6d2b0', hair: '#a0522d', style: 'bun' },
    { shirt: '#5b6fd6', skin: '#c98d62', hair: '#1f1a17', style: 'curly' },
    { shirt: '#8e5bb5', skin: '#f1c49c', hair: '#d9a441', style: 'long' },
    { shirt: '#3b8a4f', skin: '#e0a77a', hair: '#8c8c8c', style: 'grandpa' },
  ];
  const guestSvg = v => {
    const top = {
      short: `<path d="M-5-21.5c.6-3.4 2.8-4.8 5-4.8s4.4 1.4 5 4.8c-1.6-1.4-3.4-1.9-5-1.9s-3.4.5-5 1.9z" fill="${v.hair}"/>`,
      long: `<path d="M-5-21.2c.7-3.4 2.8-4.9 5-4.9s4.3 1.5 5 4.9c-1.5-1.3-3.2-2.2-5-2.2s-3.5.9-5 2.2z" fill="${v.hair}"/>`,
      bun: `<circle cx="0" cy="-26.4" r="2.6" fill="${v.hair}"/><path d="M-5-21.2c.7-3.4 2.8-4.9 5-4.9s4.3 1.5 5 4.9c-1.5-1.3-3.2-2.2-5-2.2s-3.5.9-5 2.2z" fill="${v.hair}"/>`,
      curly: `<g fill="${v.hair}"><circle cx="-3.6" cy="-23.4" r="2.2"/><circle cx="-1" cy="-25" r="2.4"/><circle cx="2" cy="-24.8" r="2.3"/><circle cx="4" cy="-22.8" r="2"/><circle cx="-4.8" cy="-21" r="1.6"/></g>`,
      grandpa: `<path d="M-5.2-19.4c-.2-1.4.2-2.4.8-3M5.2-19.4c.2-1.4-.2-2.4-.8-3" stroke="${v.hair}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M0-17.9c-1-.9-2.6-.9-3.4.4c1.2-.2 2.2.3 3.4.4c1.2-.1 2.2-.6 3.4-.4c-.8-1.3-2.4-1.3-3.4-.4z" fill="${v.hair}"/>`,
    }[v.style];
    const back = v.style === 'long' ? `<path d="M-5.6-19c-.4-5 1.6-7.6 5.6-7.6s6 2.6 5.6 7.6l.8 6.4h-12.8z" fill="${v.hair}"/>` : '';
    return `${back}<path d="M-10 0V-7C-10-12.5-6-14.5 0-14.5C6-14.5 10-12.5 10-7V0Z" fill="${v.shirt}"/>
      <circle cx="0" cy="-20" r="5" fill="${v.skin}"/>${top}
      <g class="wc-open"><circle cx="-1.8" cy="-20.2" r=".75" fill="#3b2a24"/><circle cx="1.8" cy="-20.2" r=".75" fill="#3b2a24"/></g>
      <path class="wc-happy" d="M-2.7-20.4q.9-.9 1.8 0M.9-20.4q.9-.9 1.8 0" fill="none" stroke="#3b2a24" stroke-width=".7" stroke-linecap="round" style="display:none"/>
      <path class="wc-mouth" d="M-1.2-17h2.4" fill="none" stroke="#3b2a24" stroke-width=".7" stroke-linecap="round"/>
      <circle cx="-3.4" cy="-18.4" r="1" fill="#f08ca4" opacity=".55"/><circle cx="3.4" cy="-18.4" r="1" fill="#f08ca4" opacity=".55"/>
      <path class="wc-arm" d="M8-11Q11-14 11.6-19" fill="none" stroke="${v.shirt}" stroke-width="2.6" stroke-linecap="round"/><circle class="wc-hand" cx="11.6" cy="-19.4" r="1.3" fill="${v.skin}"/>`;
  };
  const WAITRESS = `
    <g class="ww-arm-b"><path d="M-5-34Q-8.6-29-7.6-23.4" fill="none" stroke="#2b2f36" stroke-width="2.8" stroke-linecap="round"/><circle cx="-7.6" cy="-23" r="1.4" fill="#f1c49c"/></g>
    <g class="ww-leg1"><rect x="-3.6" y="-11" width="2.4" height="11" fill="#2b2f36"/><ellipse cx="-2.2" cy="0" rx="2.2" ry="1.1" fill="#16181c"/></g>
    <g class="ww-leg2"><rect x="1.2" y="-11" width="2.4" height="11" fill="#2b2f36"/><ellipse cx="2.6" cy="0" rx="2.2" ry="1.1" fill="#16181c"/></g>
    <path d="M-8.4-10L-6-31H6L8.4-10Z" fill="#2b2f36"/>
    <path d="M-5.6-11L-4.6-25H4.6L5.6-11Z" fill="#fffdf8"/><rect x="-6" y="-26.4" width="12" height="2" fill="#2b7a4b"/>
    <path d="M-6-30C-6-35-4-37 0-37C4-37 6-35 6-30Z" fill="#2b2f36"/><path d="M-2.4-37H2.4L0-34.4Z" fill="#fff"/>
    <path d="M-6.2-40.6c-.6-5 1.6-8.2 6.2-8.2s6.8 3.2 6.2 8.2l-1 4h-10.4z" fill="#5a3524"/>
    <circle cx="0" cy="-42" r="5.4" fill="#f1c49c"/>
    <path d="M-5.4-42.8c.7-3.4 3-4.9 5.4-4.9s4.7 1.5 5.4 4.9c-1.6-1.4-3.4-2-5.4-2s-3.8.6-5.4 2z" fill="#5a3524"/>
    <circle cx="0" cy="-48.8" r="2.8" fill="#5a3524"/><circle cx="2.8" cy="-47" r="1" fill="#e8789a"/>
    <path d="M-2.9-42q.95-.95 1.9 0M1-42q.95-.95 1.9 0M-2.9-42l-.7-.5M2.9-42l.7-.5" fill="none" stroke="#3b2a24" stroke-width=".7" stroke-linecap="round"/>
    <path class="ww-mouth" d="M-1.3-38.8q1.3 1.3 2.6 0z" fill="#c8455e"/>
    <circle cx="-3.6" cy="-40" r="1.1" fill="#f08ca4" opacity=".55"/><circle cx="3.6" cy="-40" r="1.1" fill="#f08ca4" opacity=".55"/>
    <path d="M5-34Q10-33 11-38.4" fill="none" stroke="#2b2f36" stroke-width="2.8" stroke-linecap="round"/><circle cx="11" cy="-38.8" r="1.4" fill="#f1c49c"/>
    <ellipse cx="12" cy="-40" rx="10" ry="1.8" fill="#c9ccd2"/><ellipse cx="12" cy="-40.4" rx="10" ry="1.3" fill="#e2e4e8"/>
    <g class="ww-tray"></g>`;

  function waiterGame(body) {
    const TX = [90, 245, 400], LANE = 292, WS = 3, ROUND = 60, RING = 2 * Math.PI * 28;
    const bookHref = (document.querySelector('[data-rez]') || {}).href || '#iletisim';
    body.innerHTML = `
      <p class="play-tip">${T.waiterTip}</p>
      <div class="wt-hud"><span class="wt-time"></span><span class="wt-served"></span><span class="wt-missed"></span></div>
      <div class="stage-wrap">
        <svg class="stage" viewBox="0 0 480 300" aria-label="${T.waiterStage}" role="group">
          <rect width="480" height="300" fill="#fde8c4"/>
          <rect y="232" width="480" height="68" fill="#c98e5e"/>
          <path d="M0 252h480M0 274h480M70 232v20M190 232v20M330 232v20M130 252v22M260 252v22M410 252v22" stroke="#b47a4b" stroke-width="2"/>
          ${[167, 322].map(x => `<g transform="translate(${x} 132)"><rect x="-26" y="-20" width="52" height="40" rx="3" fill="#fffaf1"/><rect x="-22" y="-16" width="44" height="32" fill="#9fd3e6"/><rect x="-22" y="4" width="44" height="12" fill="#2aa5b3"/><path d="M-6 4v-8h4v8zM-7.4-4l3.4-6 3.4 6z" fill="#efe7da"/><path d="M0-16v32" stroke="#fffaf1" stroke-width="2.4"/></g>`).join('')}
          ${TX.map((x, i) => `
          <g class="wt-table" data-i="${i}" transform="translate(${x} 0)" role="button" tabindex="0">
            <rect x="-64" y="36" width="128" height="256" fill="transparent"/>
            <path d="M-16 206V154q0-12 16-12t16 12v52z" fill="#8b5a3a"/><path d="M-8 206v-50M0 206v-55M8 206v-50" stroke="#a8764c" stroke-width="3"/>
            <g transform="translate(0 205) scale(3.4)"><g class="wt-cust"></g></g>
            <rect x="-4" y="224" width="8" height="42" fill="#7a4e33"/><ellipse cx="0" cy="266" rx="18" ry="4" fill="#7a4e33"/>
            <path class="wt-cloth" d="M-56 205h112v16q-56 9-112 0z" fill="#fbf3e4"/><path d="M-56 217q56 9 112 0v4q-56 9-112 0z" fill="#c8372d"/>
            <ellipse cx="0" cy="205" rx="56" ry="8" fill="#fffaf1"/>
            <g class="wt-served" transform="translate(6 198) scale(1.2)"></g>
            <g transform="translate(0 66)"><g class="wt-bubble" style="display:none">
              <path d="M-9 20L0 36L9 20Z" fill="#fff"/><circle r="24" fill="#fff"/>
              <circle class="wt-ring" r="28" fill="none" stroke="#2a9d8f" stroke-width="5" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${RING.toFixed(1)}"/>
              <g class="wt-want" transform="scale(1.25)"></g>
            </g></g>
          </g>`).join('')}
          <g class="wt-fx"></g>
          <g class="wt-w"><g class="wt-wb">${WAITRESS}</g></g>
        </svg>
        <div class="play-say" hidden></div>
      </div>
      <div class="wt-items" role="group" aria-label="${T.tray}">${ITEMS.map(id => `<button type="button" data-item="${id}"><svg viewBox="-16 -16 32 32" aria-hidden="true">${ICON[id]}</svg>${T.items[id]}</button>`).join('')}</div>
      <div class="play-actions"><button type="button" class="btn btn-line wt-clear">${T.clearTray}</button></div>
      <p class="wt-tray-txt" aria-live="polite"></p>
      <div class="wt-end-slot" aria-live="polite"></div>`;

    const svg = body.querySelector('.stage');
    const say = body.querySelector('.play-say');
    const wEl = svg.querySelector('.wt-w');
    const wBody = svg.querySelector('.wt-wb');
    const trayG = svg.querySelector('.ww-tray');
    const legs = [svg.querySelector('.ww-leg1'), svg.querySelector('.ww-leg2')];
    const armB = svg.querySelector('.ww-arm-b');
    const fx = svg.querySelector('.wt-fx');
    const hud = { time: body.querySelector('.wt-time'), served: body.querySelector('.wt-served'), missed: body.querySelector('.wt-missed') };
    const trayTxt = body.querySelector('.wt-tray-txt');
    const endSlot = body.querySelector('.wt-end-slot');

    const tables = [...svg.querySelectorAll('.wt-table')].map((el, i) => ({
      i, x: TX[i], el, state: 'empty', spawnAt: [0.4, 1.4, 2.6][i], want: null, patience: 0, max: 1, t: 0,
      cust: el.querySelector('.wt-cust'), bubble: el.querySelector('.wt-bubble'), ring: el.querySelector('.wt-ring'),
      wantG: el.querySelector('.wt-want'), served: el.querySelector('.wt-served'),
    }));
    let tray = [], clock = 0, left = ROUND, served = 0, missed = 0, running = true, raf = 0, last = performance.now(), sayTimer = 0;
    const w = { x: 245 - 58, target: null, goal: null, dir: 1, walk: 0 };
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const speak = (text, x, y) => {
      say.textContent = text;
      say.hidden = false;
      say.style.left = (clamp(x, 70, 410) / 480 * 100) + '%';
      say.style.top = (y / 300 * 100) + '%';
      say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { say.hidden = true; }, 1400);
    };
    const showHud = () => {
      hud.time.textContent = `⏱ ${T.time}: ${Math.max(0, Math.ceil(left))}`;
      hud.served.textContent = `${T.happy}: ${served}`;
      hud.missed.textContent = `${T.missed}: ${missed}`;
    };
    const label = t => {
      const st = t.state === 'waiting' ? `${T.waits}: ${T.items[t.want]}` : t.state === 'eating' ? T.eating : T.empty;
      t.el.setAttribute('aria-label', `${T.table} ${t.i + 1}, ${st}`);
    };
    const renderTray = () => {
      trayG.innerHTML = tray.map((id, k) => `<g transform="translate(${7 + k * 9.4} -44.4) scale(.27)">${ICON[id]}</g>`).join('');
      trayTxt.textContent = tray.length ? `${T.tray}: ${tray.map(id => T.items[id]).join(', ')}` : T.trayEmpty;
    };
    const face = (t, mood) => {
      const open = t.cust.querySelector('.wc-open'), happy = t.cust.querySelector('.wc-happy'), mouth = t.cust.querySelector('.wc-mouth');
      if (!open) return;
      open.style.display = mood === 'happy' ? 'none' : '';
      happy.style.display = mood === 'happy' ? '' : 'none';
      mouth.setAttribute('d', mood === 'happy' ? 'M-1.4-17.4q1.4 1.4 2.8 0' : mood === 'sad' ? 'M-1.3-16.4q1.3-1.1 2.6 0' : 'M-1.2-17h2.4');
      const arm = mood === 'wait';
      t.cust.querySelector('.wc-arm').setAttribute('d', arm ? 'M8-11Q11-14 11.6-19' : 'M8-11Q10-8 8-5');
      t.cust.querySelector('.wc-hand').setAttribute('cy', arm ? '-19.4' : '-4.8');
      t.cust.querySelector('.wc-hand').setAttribute('cx', arm ? '11.6' : '8');
    };
    const heart = (x, y) => {
      const h = document.createElementNS(NS, 'path');
      h.setAttribute('d', 'M0 2.4C-3.6-.2-4.4-2.6-2.7-3.7C-1.6-4.4-.5-3.9 0-2.9C.5-3.9 1.6-4.4 2.7-3.7C4.4-2.6 3.6-.2 0 2.4Z');
      h.setAttribute('fill', pick(['#ee7d9a', '#e8789a', '#f2a0b4']));
      h.dataset.x = x; h.dataset.y = y; h.dataset.vx = rand(-25, 25); h.dataset.life = 0;
      fx.append(h);
    };

    const seat = t => {
      const progress = 1 - left / ROUND;
      t.want = pick(ITEMS);
      t.max = t.patience = 17 - progress * 6;
      t.state = 'waiting';
      t.cust.classList.remove('gone');
      t.cust.innerHTML = guestSvg(pick(GUESTS));
      face(t, 'wait');
      t.served.innerHTML = '';
      t.wantG.innerHTML = ICON[t.want];
      t.bubble.style.display = '';
      t.bubble.classList.remove('pop'); void t.bubble.getBBox(); t.bubble.classList.add('pop');
      label(t);
    };
    const leave = (t, delay) => {
      later(() => {
        t.cust.classList.add('gone');
        later(() => { t.cust.innerHTML = ''; t.served.innerHTML = ''; t.state = 'empty'; t.spawnAt = clock + rand(0.8, 2.4); label(t); }, 500);
      }, delay);
      t.state = 'leaving';
    };
    const deliver = t => {
      if (t.state !== 'waiting') return;
      const k = tray.indexOf(t.want);
      if (k < 0) {
        t.cust.classList.remove('shake'); void t.cust.getBBox(); t.cust.classList.add('shake');
        speak(tray.length ? T.notThis : T.wants(T.items[t.want]), t.x, 120);
        return;
      }
      tray.splice(k, 1); renderTray();
      t.state = 'eating';
      t.bubble.style.display = 'none';
      t.served.innerHTML = ICON[t.want];
      face(t, 'happy');
      served++; showHud();
      speak(pick(T.thanks), t.x, 118);
      for (let n = 0; n < 6; n++) heart(t.x + rand(-26, 26), rand(120, 150));
      label(t);
      leave(t, 2200);
    };
    const goTo = t => {
      if (!running) return;
      w.goal = t;
      w.target = t.x - 58;
      if (Math.abs(w.x - w.target) < 1) { w.target = null; deliver(t); }
    };

    body.querySelectorAll('.wt-items button').forEach(b => b.addEventListener('click', () => {
      if (!running) return;
      if (tray.length >= 2) { speak(T.trayFull, w.x, 136); return; }
      tray.push(b.dataset.item); renderTray();
    }));
    body.querySelector('.wt-clear').addEventListener('click', () => { tray = []; renderTray(); });
    tables.forEach(t => {
      t.el.addEventListener('click', () => goTo(t));
      t.el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(t); } });
      label(t);
    });

    const finish = () => {
      running = false;
      const stars = served >= 12 ? '⭐⭐⭐' : served >= 7 ? '⭐⭐' : '⭐';
      endSlot.innerHTML = `<div class="wt-end"><p>${stars} ${T.end(served)}</p><div class="play-actions"><button type="button" class="btn btn-red wt-again">${T.again}</button><a class="btn btn-line" data-rez href="${bookHref}" target="_blank" rel="noopener">${T.bookReal}</a></div><p><a href="#menu" class="play-link">${T.seeAll}</a></p></div>`;
      endSlot.querySelector('.wt-again').addEventListener('click', () => openDialog(T.waiterTitle, waiterGame));
      endSlot.querySelectorAll('a').forEach(a => a.addEventListener('click', () => dlg.close()));
      endSlot.querySelector('.wt-again').focus({ preventScroll: true });
    };

    let hudTick = 0;
    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (running) {
        clock += dt; left -= dt;
        hudTick += dt;
        if (hudTick > 0.2) { hudTick = 0; showHud(); }
        for (const t of tables) {
          if (t.state === 'empty' && clock >= t.spawnAt) seat(t);
          else if (t.state === 'waiting') {
            t.patience -= dt;
            const p = Math.max(0, t.patience / t.max);
            t.ring.setAttribute('stroke-dashoffset', (RING * (1 - p)).toFixed(1));
            t.ring.setAttribute('stroke', p > 0.5 ? '#2a9d8f' : p > 0.25 ? '#f0a030' : '#d2452f');
            if (t.patience <= 0) {
              missed++; showHud();
              t.bubble.style.display = 'none';
              face(t, 'sad');
              speak(T.tooLong, t.x, 118);
              label(t);
              leave(t, 900);
            }
          }
        }
        if (left <= 0) { showHud(); finish(); }
      }
      // garson yürür
      let moving = false;
      if (w.target !== null) {
        const dx = w.target - w.x, step = (reduce.matches ? 1200 : 300) * dt;
        w.dir = dx >= 0 ? 1 : -1;
        if (Math.abs(dx) <= step) { w.x = w.target; w.target = null; if (w.goal) deliver(w.goal); w.dir = 1; }
        else { w.x += Math.sign(dx) * step; moving = true; }
      }
      w.walk = moving ? w.walk + dt * 12 : 0;
      const bob = moving && !reduce.matches ? -Math.abs(Math.sin(w.walk)) * 1.2 : 0;
      legs[0].setAttribute('transform', `translate(0 ${moving ? (Math.sin(w.walk) * 1.2).toFixed(2) : 0})`);
      legs[1].setAttribute('transform', `translate(0 ${moving ? (-Math.sin(w.walk) * 1.2).toFixed(2) : 0})`);
      armB.setAttribute('transform', `rotate(${moving ? (Math.sin(w.walk) * 14).toFixed(1) : 0} -5 -34)`);
      wEl.setAttribute('transform', `translate(${w.x.toFixed(1)} ${LANE})`);
      wBody.setAttribute('transform', `translate(0 ${bob.toFixed(2)}) scale(${WS * w.dir} ${WS})`);

      for (const h of [...fx.children]) {
        const life = +h.dataset.life + dt;
        h.dataset.life = life;
        h.setAttribute('transform', `translate(${(+h.dataset.x + +h.dataset.vx * life).toFixed(1)} ${(+h.dataset.y - 55 * life).toFixed(1)}) scale(${(2.2 + life * 1.5).toFixed(2)})`);
        h.setAttribute('opacity', Math.max(0, 1 - life / 1.1).toFixed(2));
        if (life > 1.1) h.remove();
      }
      raf = requestAnimationFrame(frame);
    };
    renderTray();
    showHud();
    raf = requestAnimationFrame(t => { last = t; frame(t); });
    later(() => speak(T.wtHi, w.x, 136), 250);
    setTimeout(() => body.querySelector('.wt-items button').focus({ preventScroll: true }), 50);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); clearTimeout(sayTimer); };
  }

  // ---------- misafirlerin hafıza oyunu: gerçek menü fotoğraflarıyla ----------
  function memoryGame(body) {
    // yemek kategorileri; içecekler (su, kahve…) kartlarda pek heyecan vermiyor
    const FOOD = ['m-siron', 'm-makarna', 'm-pizza', 'm-kahvalti', 'm-baslangic', 'm-salata', 'm-tatli'];
    const panels = shuffle([...document.querySelectorAll('.mpanel')].filter(p => FOOD.includes(p.id)));
    const pool = [];
    for (const p of panels) {
      const items = shuffle([...p.querySelectorAll('li')].filter(li => li.querySelector('img')));
      if (items.length) pool.push({ li: items[0], tab: p.id.replace(/^m-/, 'tab-') });
      if (pool.length === 6) break;
    }
    if (pool.length < 6) {
      const rest = shuffle([...document.querySelectorAll(FOOD.map(id => `#${id} li`).join(','))].filter(li => li.querySelector('img') && !pool.some(x => x.li === li)));
      while (pool.length < 6 && rest.length) { const li = rest.pop(); pool.push({ li, tab: li.closest('.mpanel').id.replace(/^m-/, 'tab-') }); }
    }
    const dishes = pool.map((x, k) => ({ k, src: x.li.querySelector('img').src, name: x.li.querySelector('h4').textContent, tab: x.tab }));
    const deck = shuffle([...dishes, ...dishes].map(d => ({ ...d })));

    body.innerHTML = `
      <p class="play-tip">${T.memTip}</p>
      <div class="wt-hud"><span class="mem-moves"></span><span class="mem-pairs"></span></div>
      <div class="mem">${deck.map((d, i) => `<button type="button" data-i="${i}" aria-label="${T.card} ${i + 1}, ${T.closed}"><span class="face back"><svg aria-hidden="true"><use href="#rose"/></svg></span><span class="face front"><img src="${d.src}" alt="" width="400" height="400" decoding="async"><span>${d.name}</span></span></button>`).join('')}</div>
      <p class="play-result" aria-live="polite"></p>`;

    const cards = [...body.querySelectorAll('.mem button')];
    const movesEl = body.querySelector('.mem-moves');
    const pairsEl = body.querySelector('.mem-pairs');
    const result = body.querySelector('.play-result');
    let up = [], moves = 0, pairs = 0, lock = false, lastTab = 'tab-pizza';
    const timers = [];
    const show = () => { movesEl.textContent = `${T.moves}: ${moves}`; pairsEl.textContent = `${T.pairs}: ${pairs} / ${dishes.length}`; };
    show();

    cards.forEach((b, i) => b.addEventListener('click', () => {
      if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
      b.classList.add('up');
      b.setAttribute('aria-label', `${T.card} ${i + 1}, ${deck[i].name}`);
      up.push(i);
      if (up.length < 2) return;
      moves++;
      const [a, c] = up;
      up = [];
      if (deck[a].k === deck[c].k) {
        pairs++;
        lastTab = deck[a].tab;
        [a, c].forEach(j => { cards[j].classList.remove('up'); cards[j].classList.add('done'); });
        result.textContent = `✓ ${deck[a].name}`;
        show();
        if (pairs === dishes.length) {
          result.innerHTML = `🎉 ${T.memWin(moves)} <a href="#menu" data-tab="${lastTab}" class="play-link">${T.memMenu}</a> <button type="button" class="btn btn-line btn-sm mem-again">${T.again}</button>`;
          result.querySelector('a').addEventListener('click', () => dlg.close());
          result.querySelector('.mem-again').addEventListener('click', () => openDialog(T.memTitle, memoryGame));
        }
      } else {
        show();
        lock = true;
        timers.push(setTimeout(() => {
          [a, c].forEach(j => { cards[j].classList.remove('up'); cards[j].setAttribute('aria-label', `${T.card} ${j + 1}, ${T.closed}`); });
          lock = false;
        }, 950));
      }
    }));
    setTimeout(() => cards[0].focus({ preventScroll: true }), 50);
    return () => timers.forEach(clearTimeout);
  }
}
