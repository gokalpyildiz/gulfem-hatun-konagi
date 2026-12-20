// Rezervasyon: WhatsApp'a geçmeden önce kişi sayısı, alan (açık/kapalı), tarih ve saat seçilir;
// seçimler hazır bir mesaj olarak WhatsApp'ta açılır. JavaScript yoksa bağlantılar doğrudan WhatsApp'a gider.
{
  const en = document.documentElement.lang === 'en';
  const T = en ? {
    title: 'Book a table', close: 'Close',
    people: 'How many people?', less: 'Fewer people', more: 'More people', person: n => `${n} ${n === 1 ? 'person' : 'people'}`,
    area: 'Where would you like to sit?',
    areas: { in: ['Indoors', 'Inside the konak'], out: ['Outdoors', 'Open-air tables'], any: ['No preference', 'Whichever is free'] },
    date: 'Date', time: 'Time',
    note: 'Your message opens ready in WhatsApp; just press send. Your booking is confirmed when we reply.',
    go: 'Continue on WhatsApp',
    busy: 'Friday and Saturday evenings fill up early, so we recommend booking ahead.',
    msg: (n, a, d, t) => `Hello, I'd like to book a table.\n• People: ${n}\n• Seating: ${a}\n• Date: ${d}\n• Time: ${t}`,
    locale: 'en-GB',
  } : {
    title: 'Masa ayırtın', close: 'Kapat',
    people: 'Kaç kişisiniz?', less: 'Kişi azalt', more: 'Kişi ekle', person: n => `${n} kişi`,
    area: 'Nerede oturmak istersiniz?',
    areas: { in: ['Kapalı alan', 'Konağın içinde'], out: ['Açık alan', 'Dışarıdaki masalar'], any: ['Fark etmez', 'Hangisi boşsa'] },
    date: 'Tarih', time: 'Saat',
    note: 'Mesajınız WhatsApp\'ta hazır açılır, göndermeniz yeterli. Rezervasyonunuz biz yanıtladığımızda kesinleşir.',
    go: 'WhatsApp\'ta devam et',
    busy: 'Cuma ve cumartesi akşamları erken doluyoruz; yerinizi şimdiden ayırtmanızı öneririz.',
    msg: (n, a, d, t) => `Merhaba, rezervasyon yapmak istiyorum.\n• Kişi sayısı: ${n}\n• Alan: ${a}\n• Tarih: ${d}\n• Saat: ${t}`,
    locale: 'tr-TR',
  };
  const ICONS = {
    in: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    out: '<path d="M3 10.5a9 6 0 0 1 18 0Z"/><path d="M12 10.5V21M8 21h8M12 4.5V3"/><path d="M6 15h12M7.5 15l-1 6M16.5 15l1 6"/>',
    any: '<path d="M4 7h12l-3-3M20 17H8l3 3"/>',
  };
  const OPEN = 12, LAST = 23; // her gün 12:00 – 24:00; son masa 23:00

  if (document.querySelector('[data-rez]') && typeof HTMLDialogElement === 'function') {
    let dlg, phone = '';
    const pad = n => String(n).padStart(2, '0');
    const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const slots = () => {
      const out = [];
      for (let h = OPEN; h <= LAST; h++) for (const m of [0, 30]) if (h < LAST || m === 0) out.push(`${pad(h)}:${pad(m)}`);
      return out;
    };
    // bugünse en az bir saat sonrasını, değilse akşam 19:30'u öner
    const defaults = () => {
      const now = new Date();
      let day = new Date(now), time = '19:30';
      const soon = now.getHours() * 60 + now.getMinutes() + 60;
      if (soon > LAST * 60) day.setDate(day.getDate() + 1);
      else if (soon > 19 * 60 + 30) time = slots().find(s => +s.slice(0, 2) * 60 + +s.slice(3) >= soon) || `${LAST}:00`;
      return { day, time };
    };

    const build = () => {
      dlg = document.createElement('dialog');
      dlg.className = 'play rez';
      dlg.setAttribute('aria-labelledby', 'rez-title');
      const today = iso(new Date());
      const max = new Date(); max.setDate(max.getDate() + 90);
      dlg.innerHTML = `
        <div class="play-head"><h2 id="rez-title">${T.title}</h2><button type="button" class="play-x" aria-label="${T.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        <form class="play-body rez-form" novalidate>
          <fieldset>
            <legend>${T.people}</legend>
            <div class="rez-count">
              <button type="button" class="rez-less" aria-label="${T.less}">−</button>
              <output class="rez-n" aria-live="polite"></output>
              <button type="button" class="rez-more" aria-label="${T.more}">+</button>
            </div>
          </fieldset>
          <fieldset>
            <legend>${T.area}</legend>
            <div class="rez-areas">${Object.entries(T.areas).map(([k, [name, hint]]) => `<label><input type="radio" name="area" value="${k}"${k === 'any' ? ' checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>${name}<small>${hint}</small></label>`).join('')}</div>
          </fieldset>
          <div class="rez-when">
            <div><label class="rez-l" for="rez-date">${T.date}</label><input id="rez-date" type="date" min="${today}" max="${iso(max)}" required></div>
            <div><label class="rez-l" for="rez-time">${T.time}</label><select id="rez-time">${slots().map(s => `<option>${s}</option>`).join('')}</select></div>
          </div>
          <p class="rez-busy" role="status" hidden>${T.busy}</p>
          <p class="rez-note">${T.note}</p>
          <button type="submit" class="btn btn-red"><svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>${T.go}</button>
        </form>`;
      document.body.append(dlg);

      let n = 2;
      const out = dlg.querySelector('.rez-n'), less = dlg.querySelector('.rez-less'), more = dlg.querySelector('.rez-more');
      const setN = v => { n = Math.max(1, Math.min(30, v)); out.textContent = T.person(n); less.disabled = n <= 1; more.disabled = n >= 30; };
      setN(2);
      less.addEventListener('click', () => setN(n - 1));
      more.addEventListener('click', () => setN(n + 1));
      // Cuma ya da cumartesi seçilince "erken doluyoruz" notu görünür
      const dateIn = dlg.querySelector('#rez-date'), busy = dlg.querySelector('.rez-busy');
      const syncBusy = () => {
        const [y, m, d] = (dateIn.value || '').split('-').map(Number);
        const wd = y ? new Date(y, m - 1, d).getDay() : -1;
        busy.hidden = wd !== 5 && wd !== 6;
      };
      dateIn.addEventListener('input', syncBusy);
      dateIn.addEventListener('change', syncBusy);
      dlg.fill = () => {
        const d = defaults();
        dateIn.value = iso(d.day);
        dlg.querySelector('#rez-time').value = d.time;
        syncBusy();
      };

      dlg.querySelector('.play-x').addEventListener('click', () => dlg.close());
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('play-open'); });
      dlg.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        const dateEl = dlg.querySelector('#rez-date');
        if (!dateEl.value || dateEl.value < today) { dateEl.value = today; }
        const [y, m, d] = dateEl.value.split('-').map(Number);
        const day = new Date(y, m - 1, d).toLocaleDateString(T.locale, { day: 'numeric', month: 'long', weekday: 'long' });
        const area = T.areas[dlg.querySelector('input[name=area]:checked').value][0];
        const text = T.msg(n, area, day, dlg.querySelector('#rez-time').value);
        window.open(`${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        dlg.close();
      });
    };

    document.addEventListener('click', e => {
      const a = e.target.closest('[data-rez]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      const u = new URL(a.href);
      phone = u.origin + u.pathname;
      if (!dlg) build();
      dlg.fill();
      document.querySelectorAll('dialog[open]').forEach(d => d !== dlg && d.close());
      document.documentElement.classList.add('play-open');
      dlg.showModal();
      dlg.querySelector('.rez-more').focus({ preventScroll: true });
    });
  }
}
