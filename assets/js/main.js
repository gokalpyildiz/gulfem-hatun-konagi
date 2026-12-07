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

  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(now.getFullYear()); });
}
