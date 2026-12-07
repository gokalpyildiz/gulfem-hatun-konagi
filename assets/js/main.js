{
  const lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
  const T = {
    tr: { open: "Şu an açık · 24:00'e kadar", closed: "Şu an kapalı · 10:00'da açılıyor", today: 'Bugün', map: 'Gülfem Hatun Konağı haritası' },
    en: { open: 'Open now · until midnight', closed: 'Closed now · opens at 10:00', today: 'Today', map: 'Map of Gülfem Hatun Konağı' }
  }[lang];

  // İstanbul saatine göre açık / kapalı durumu
  const now = new Date();
  let hour = now.getHours();
  let day = now.getDay();
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: 'numeric', hourCycle: 'h23', weekday: 'short' }).formatToParts(now);
    hour = parseInt(parts.find(p => p.type === 'hour').value, 10);
    day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find(p => p.type === 'weekday').value);
  } catch (e) { /* eski tarayıcı: cihaz saati kullanılır */ }

  const OPEN_HOUR = 10;   // açılış
  const CLOSE_HOUR = 24;  // kapanış (gece yarısı)
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;

  document.querySelectorAll('[data-status]').forEach(el => {
    el.classList.add(isOpen ? 'is-open' : 'is-closed');
    const text = el.querySelector('[data-status-text]');
    if (text) text.textContent = isOpen ? T.open : T.closed;
  });

  // Haftanın gününü vurgula (1 = Pazartesi … 7 = Pazar)
  const dayNo = day === 0 ? 7 : day;
  const row = document.querySelector('.hours li[data-day="' + dayNo + '"]');
  if (row) {
    row.classList.add('today');
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = T.today;
    row.firstElementChild.append(' ', tag);
  }

  // Harita yalnızca istenince yüklenir (sayfa hızı ve gizlilik için)
  const mapBtn = document.querySelector('[data-map]');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      const box = mapBtn.closest('.map');
      const frame = document.createElement('iframe');
      frame.src = box.dataset.src;
      frame.title = T.map;
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.allowFullscreen = true;
      box.append(frame);
      mapBtn.disabled = true;
    });
  }

  // Menü sekmeleri (JavaScript yoksa tüm kategoriler alt alta görünür)
  const tablist = document.querySelector('.mtabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
    const select = (i, user) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (user) {
        // sekme şeridini yalnızca yatayda kaydır; sayfa yerinden oynamasın
        const t = tabs[i];
        tablist.scrollTo({ left: t.offsetLeft - (tablist.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
        if (user === 'key') t.focus();
      }
    };
    panels.forEach((p, i) => { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', tabs[i].id); p.tabIndex = 0; });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i, 'click'));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        select((k + tabs.length) % tabs.length, 'key');
      });
    });
    // Giriş bölümündeki yemek etiketleri ilgili menü sekmesini açar
    // (sonradan eklenen bağlantılar da çalışsın diye belge düzeyinde dinlenir, ör. oyun penceresi)
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-tab]');
      if (!a) return;
      const i = tabs.findIndex(t => t.id === a.dataset.tab);
      if (i >= 0) select(i, 'click');
    });
    tablist.hidden = false;
    tablist.closest('.wrap').classList.add('tabs-on');
    select(0, false);
  }

  // "Hareketi azalt" açıksa sahnedeki SMIL animasyonlarını (şef, misafirler) durdur
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion = () => document.querySelectorAll('svg.scene').forEach(svg => {
    if (!svg.pauseAnimations) return;
    if (still.matches) { svg.pauseAnimations(); svg.setCurrentTime(0); } else svg.unpauseAnimations();
  });
  syncMotion();
  still.addEventListener('change', syncMotion);

  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(now.getFullYear()); });
}
