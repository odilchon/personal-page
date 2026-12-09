(async () => {
  const { lang } = document.documentElement;
  const { page, base } = document.body.dataset;
  const response = await fetch(base + 'content/' + lang + '.json?v=22');
  if (!response.ok) throw new Error('Content unavailable');
  const d = await response.json();
  const { corporate, education, 'mobile-clinics': mobileClinics } = d.programs;
  const clinicPhone = '+996 770 231 813';
  const clinicDigits = clinicPhone.replace(/\D/g, '');
  const whatsapp = message => 'https://wa.me/' + clinicDigits + '?text=' + encodeURIComponent(message);
  const callUrl = 'tel:+' + clinicDigits;
  const email = 'medicalcenter@mercymed.kg';
  const gis = 'https://2gis.kg/bishkek/firm/70000001080819179';
  const locationPin = '42.859336,74.681352';
  const googleMaps = 'https://www.google.com/maps/dir/?api=1&destination=' + locationPin;
  const googleEmbed = 'https://maps.google.com/maps?q=' + locationPin + '&z=16&output=embed';
  const schedule = 'https://www.instagram.com/stories/highlights/18079422320184884/';
  const labels = d.labels;
  const consultationLanguages = [
    ['ky', 'Кыргызча'], ['ru', 'Русский'], ['en', 'English'],
    ['zh', '中文'], ['de', 'Deutsch'], ['fr', 'Français']
  ];
  const programPages = [['partners', d.partners], ['education', education]];
  const navItems = [
    ['index', d.nav[0]], ['about', d.aboutLabel], ['services', d.nav[2]],
    ['team', d.nav[3]], ['contact', d.nav[4]]
  ];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );
  const url = (target, language = lang) => {
    const [route, anchor] = target.split('#');
    return base + (language === 'ru' ? '' : language + '/') + route + '.html' + (anchor ? '#' + anchor : '');
  };
  const legacySections = {
    partners: ['partners', 'corporate', 'mobile-clinics'],
    education: ['education']
  };
  if (Object.hasOwn(legacySections, page)) {
    const anchor = location.hash.slice(1);
    const sections = legacySections[page];
    location.replace(url('about#' + (sections.includes(anchor) ? anchor : sections[0])));
    return;
  }
  if (page === 'about') {
    const openLegacyTeam = () => {
      if (location.hash === '#team') location.replace(url('team'));
    };
    if (location.hash === '#team') {
      openLegacyTeam();
      return;
    }
    window.addEventListener('hashchange', openLegacyTeam);
  }
  const current = target => target === page ? 'aria-current="page"' : '';
  const arrow = '<span aria-hidden="true">↗</span>';
  const lineIcon = paths => `<svg class="line-icon" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">${paths}</svg>`;
  const globe = lineIcon('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>');
  const check = lineIcon('<path d="m6 12 4 4 8-8"/>');
  const whatsappIcon = `<svg class="brand-icon whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12.04 0A11.9 11.9 0 0 0 1.72 17.85L.02 24l6.3-1.65a11.95 11.95 0 0 0 5.71 1.45h.01A11.9 11.9 0 0 0 12.04 0Zm0 21.8a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.88 9.88 0 1 1 8.38 4.62Zm5.42-7.4c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.16c-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.7.3 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"/>
  </svg>`;
  const instagramIcon = `<svg class="brand-icon instagram-icon" viewBox="0 0 24 24" aria-hidden="true"
    fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/>
  </svg>`;
  const icons = {
    family: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-16a3 3 0 0 1 0 6m1 4a4 4 0 0 1 3 4v2"/>',
    heart: '<path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-4 4 0 8 8 15 8-7 12-11 8-15Z"/>',
    shield: '<path d="M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3Zm-4 9 3 3 5-6"/>',
    file: '<path d="M13 3H6v18h12V8l-5-5Zm0 0v5h5M9 12h6m-6 4h6"/>',
    pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    phone: '<path d="m7 3 4 5-2 2c1 2 3 4 5 5l2-2 5 4-1 3c-8 3-19-8-17-16l4-1Z"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    chat: '<path d="M20 11a8 8 0 0 1-12 7l-4 2 1-5a8 8 0 1 1 15-4Zm-12 0h.01m4 0h.01m4 0h.01"/>'
  };
  const pictogram = name => lineIcon(icons[name]);
  // Custom medical symbols in charcoal with amber details.
  const serviceMarks = {
    family: '<path class="mark-tint" d="M20 28C9 22 13 15 17 17l3 2 3-2c4-2 8 5-3 11Z"/><path d="M8 6h3M7 6v9a10 10 0 0 0 20 0V6h-4M17 25v4a6 6 0 0 0 12 0v-4"/><circle cx="29" cy="22" r="3" class="mark-sun"/>',
    growth: '<path class="mark-tint" d="M8 18c0-7 5-12 12-12s12 5 12 12v4c0 6-5 11-12 11S8 28 8 22Z"/><path d="M8 18c0-7 5-12 12-12s12 5 12 12v4c0 6-5 11-12 11S8 28 8 22Zm0 0H6a3 3 0 0 0 0 6h2m24-6h2a3 3 0 0 1 0 6h-2M21 6c3 4 1 7-3 7m-3 7h.1m9.9 0h.1m-8 6a4 4 0 0 0 6 0"/><path class="mark-sun" d="M22 6c2 3 1 5-2 6"/>',
    bloom: '<path class="mark-tint" d="M12 13c2 1 4 2 8 2s6-1 8-2c1 6-2 10-6 13v6h-4v-6c-4-3-7-7-6-13Z"/><path d="M12 13c2 1 4 2 8 2s6-1 8-2c1 6-2 10-6 13v6h-4v-6c-4-3-7-7-6-13Zm0 2-3-4c-3-3-6-2-7 1m26 3 3-4c3-3 6-2 7 1"/><ellipse cx="5" cy="17" rx="3.2" ry="2.5" class="mark-sun"/><ellipse cx="35" cy="17" rx="3.2" ry="2.5" class="mark-sun"/>',
    breath: '<path class="mark-tint" d="M16 10c-4-2-10 7-12 16-1 4 1 6 5 6 4 0 7-2 7-6Zm8 0c4-2 10 7 12 16 1 4-1 6-5 6-4 0-7-2-7-6Z"/><path d="M16 10c-4-2-10 7-12 16-1 4 1 6 5 6 4 0 7-2 7-6Zm8 0c4-2 10 7 12 16 1 4-1 6-5 6-4 0-7-2-7-6ZM20 5v10l-9 8m9-8 9 8m-18 0-2 4m20-4 2 4"/><path class="mark-sun" d="M18.5 5h3v8h-3z"/>',
    checkup: '<rect x="7" y="8" width="26" height="27" rx="4" class="mark-tint"/><path d="M16 8H11a4 4 0 0 0-4 4v19a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V12a4 4 0 0 0-4-4h-5M12 24h4l3-5 4 9 2-4h4"/><rect x="15" y="5" width="10" height="6" rx="2" class="mark-sun"/>',
    document: '<path class="mark-tint" d="M10 9h16l6 6v16a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3Z"/><path d="M10 9h16l6 6v16a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3Zm16 0v7h6M15 24h6m-6 4h4M7 29V8a2 2 0 0 1 2-2h13"/><circle cx="25" cy="25" r="4.5" class="mark-sun"/><path d="m23 25 1.5 1.5L27 24"/>',
    cells: '<path class="mark-tint" d="M20 5C17 11 8 17 8 24a12 12 0 0 0 24 0c0-7-9-13-12-19Z"/><path d="M20 5C17 11 8 17 8 24a12 12 0 0 0 24 0c0-7-9-13-12-19Z"/><ellipse cx="20" cy="25" rx="6.5" ry="4.5" transform="rotate(-24 20 25)" class="mark-sun"/><path d="M17 26c1-2 3-3 5-2"/>',
    mobility: '<path class="mark-tint" d="M8 9h8l8 12c2 4-1 7-4 6-3-1-3-5-5-7L8 16Zm17 19c1-3 3-4 5-3l6 5-4 5-7-3c-2-1-1-3 0-4Z"/><path d="m10 7 8 8c2 2 2 4 4 5s4 3 3 5c-1 3-4 4-7 1-2-2-2-5-4-7l-8-6m30 19-6-5c-2-2-4-1-5 1-2 2-2 4 1 6l5 3m-2-20c4 1 6 4 6 7"/><circle cx="28" cy="23" r="2.6" class="mark-sun"/>',
    imaging: '<rect x="5" y="6" width="30" height="22" rx="4" class="mark-tint"/><path d="M5 10a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Zm7 10 5-7 4 7 3-4h5m-9 12v6m-8 0h16"/><circle cx="30" cy="10.5" r="1.6" class="mark-sun"/>',
    samples: '<path class="mark-tint" d="M8 21h24v12H8Z"/><path d="M8 21h24v12H8ZM5 21h30M11 8h7m4 0h7m-16 0v17m4-17v17m7-17v17m4-17v17M10 33h20"/><path class="mark-sun" d="M13 17h4v8h-4Z"/>',
    cradle: '<path class="mark-tint" d="M15 12c-6 1-7 7-6 15l-2 7h25v-4c0-6-3-10-8-10l-3-4c-1-3-2-4-6-4Z"/><circle cx="17" cy="7.5" r="4"/><path d="M15 12c-6 1-7 7-6 15l-2 7h25v-4c0-6-3-10-8-10l-3-4c-1-3-2-4-6-4Zm0 9c1 5 4 9 9 9h3"/><circle cx="26" cy="25" r="2.5" class="mark-sun"/>'
  };
  const serviceIcon = name => `<svg class="service-symbol" viewBox="0 0 40 40" aria-hidden="true"
    fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${serviceMarks[name]}</svg>`;
  const serviceIcons = ['family', 'growth', 'bloom', 'breath', 'checkup', 'document', 'cells', 'mobility'];
  const extraIcons = ['imaging', 'samples', 'cradle'];
  const instagram = 'https://www.instagram.com/mercymed.kg/';
  const profiles = [
    ['Instagram', instagram, instagramIcon],
    ['2GIS', gis, pictogram('pin')],
    ['O-Doctor', 'https://odoctor.kg/clinics/bishkek/mercymed',
      `<img class="brand-icon" src="${base}assets/odoctor.png" width="20" height="20" alt="">`]
  ];
  const call = (style = 'button secondary') => `<a class="${style}" href="${callUrl}">${esc(d.call)}</a>`;
  const ask = (style = 'button secondary') =>
    `<a class="${style}" href="${whatsapp(d.booking.questionMessage)}">${whatsappIcon} ${esc(d.booking.question)}</a>`;
  const book = (label = d.book, icon = arrow, { staff = '', service = '' } = {}) =>
    `<button type="button" class="button primary booking-button" data-action="book" data-staff="${esc(staff)}" data-service="${esc(service)}" aria-haspopup="dialog">${esc(label)} ${icon}</button>`;
  const link = (label, target, style = 'text-link') =>
    `<a class="${style}" href="${url(target)}">${esc(label)} ${arrow}</a>`;
  const logo = `<img src="${base}assets/mercymed-logo.png" alt="MercyMed" width="576" height="192">`;
  const navLink = (target, label) =>
    `<a ${current(target)} href="${url(target)}">${esc(label)}</a>`;
  const mainLinks = navItems.map(([target, label]) => navLink(target, label)).join('');
  const desktopLinks = navItems.map(([target, label]) => {
    if (target !== 'team' && target !== 'services') return navLink(target, label);
    const shortcuts = target === 'team'
      ? d.team.map(person => `<a href="${url('team#' + person.id)}"><img loading="lazy" alt="" src="${base + esc(person.photo)}" width="36" height="36">${esc(person.name)}</a>`)
      : d.services.map(([name], i) =>
        `<a href="${url('services#service-' + (i + 1))}">${serviceIcon(serviceIcons[i])}<span>${esc(name)}</span></a>`);
    return `<div class="nav-group">
      <a ${current(target)} href="${url(target)}" aria-expanded="false" aria-controls="nav-${target}">${esc(label)}</a>
      <div class="nav-panel" id="nav-${target}" hidden>${shortcuts.join('')}</div></div>`;
  }).join('');
  const languages = [['ru', 'ru', 'Русский', 'RU'], ['ky', 'kg', 'Кыргызча', 'KG'], ['en', 'gb', 'English', 'EN']].map(([language, flag, name, code]) => `
    <a lang="${language}" hreflang="${language}" ${language === lang ? 'aria-current="true"' : ''}
      aria-label="${name}" data-locale="${language}" href="${url(page, language)}"><img src="${base}assets/flags/${flag}.svg" alt="" width="21" height="15"><span aria-hidden="true">${code}</span></a>`).join('');

  document.querySelector('#site-header').innerHTML = `
    <div class="header-inner">
      <a class="logo" href="${url('index')}" aria-label="MercyMed · ${esc(d.nav[0])}">${logo}</a>
      <nav class="desktop-nav" aria-label="${esc(d.menu)}">
        ${desktopLinks}
      </nav>
      <nav class="languages" aria-label="${esc(d.languagesLabel)}">${languages}</nav>
      <div class="header-book">${book(d.headerBookLabel)}</div>
      <button type="button" class="menu-button" aria-label="${esc(d.menu)}" aria-expanded="false" aria-controls="mobile-nav"><span class="menu-label">${esc(d.menu)}</span> ${pictogram('menu')}</button>
    </div>
    <nav id="mobile-nav" hidden aria-label="${esc(d.menu)}">
      ${mainLinks}
    </nav>`;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="bottom-dock">
      <div class="discount-strip">
        ${serviceIcon('samples')} <span>${esc(labels.labStrip)}</span>
        <a href="${url('services#lab-discount')}">${esc(labels.details)}</a>
        <button type="button" class="dismiss-discount" aria-label="${esc(d.close)}">×</button>
      </div>
      <div class="dock-actions">
        <div class="mobile-actions">${book(d.headerBookLabel ?? d.book, '')}${call()}</div>
        <details class="contact-pocket">
          <summary>${pictogram('chat')}${esc(labels.contact)}</summary>
          <div class="contact-popover">${book(d.book, '')}${ask()}${call()}</div>
        </details>
      </div>
    </div>`);

  const intro = (title, copy) => `
    <section class="page-intro">
      <p class="eyebrow">${esc(d.eyebrow)}</p>
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(copy)}</p>
    </section>`;
  const cards = (items, kind) => `
    <div class="cards care-grid">${items.map(([title, copy, status], index) => `
      <article class="card care-card" id="${kind}-${index + 1}">
        <span class="service-mark">${serviceIcon((kind === 'service' ? serviceIcons : extraIcons)[index])}</span>
        <h3>${esc(title)}</h3><p>${esc(copy)}</p>
        ${status ? `<span class="pending">${esc(status)}</span>` : ''}
        ${book(d.staffSearch.book, '', { service: title })}
      </article>`).join('')}</div>`;
  const labDiscount = () => `
    <section class="lab-discount" id="lab-discount">
      <div class="lab-art" aria-hidden="true">
        <div class="lab-orbit"></div>
        <span class="lab-emblem">${serviceIcon('samples')}</span>
        <span class="lab-amount">−30<span>%</span></span>
      </div>
      <div class="lab-copy">
        <h2 aria-label="${esc(labels.labTitle)}">${esc(labels.labHeadline)}</h2><p>${esc(labels.labCopy)}</p>
        ${page === 'services'
          ? book(labels.labBook, pictogram('next'), { service: d.additional[1][0] })
          : `<a class="button lab-link" href="${url('services#lab-discount')}">${esc(labels.details)} ${pictogram('next')}</a>`}
      </div>
    </section>`;
  const cta = () => `
    <section class="cta">
      <div><h2>${esc(d.ctaTitle)}</h2><p>${esc(d.ctaText)}</p></div>${book()}
    </section>`;
  const programGrid = () => `
    <section class="section programs">
      <h2>${esc(d.programsTitle)}</h2>
      <div class="cards">${programPages.map(([target, item]) => `
        <article class="card program-card">
          <span class="icon-tile">${pictogram(target === 'partners' ? 'family' : 'file')}</span>
          <h3><a href="${url('about#' + target)}">${esc(item.name)} ${pictogram('next')}</a></h3>
          <p>${esc(item.summary)}</p>
        </article>`).join('')}</div>
    </section>`;
  const languagesInfo = () => `
    <section class="language-block" id="consultation-languages">
      <div class="language-intro"><span class="icon-tile">${globe}</span>
        <div><h2>${esc(d.languageTitle)}</h2><p>${esc(d.languages)}</p></div>
      </div>
      <ul class="consultation-languages" role="list">${consultationLanguages.map(([language, name]) =>
        `<li lang="${language}">${name}</li>`).join('')}</ul>
    </section>`;
  const topicList = (topics, heading = 'h4') => `
    <ul class="program-topics" role="list">${topics.map(([title, copy]) => `
      <li><${heading}>${esc(title)}</${heading}><p>${esc(copy)}</p></li>`).join('')}</ul>`;
  const partnerSection = (id, item) => `
    <section class="partner-section" id="${id}">
      <h4>${esc(item.name)}</h4>
      <p>${esc(item.intro)}</p>
      ${topicList(item.topics, 'h5')}
    </section>`;
  const programContact = (label, copy) => `
    <div class="program-contact"><p>${esc(copy)}</p>${link(label, 'contact', 'button secondary')}</div>`;
  const staffNavigator = () => `
    <nav class="staff-picker" aria-label="${esc(d.browse[0])}">
      <div class="section-heading"><h2>${esc(d.browse[0])}</h2><div class="picker-controls">
        <button type="button" data-slide="-1" aria-controls="staff-track" aria-label="${esc(d.browse[1])}">←</button>
        <button type="button" data-slide="1" aria-controls="staff-track" aria-label="${esc(d.browse[2])}">→</button>
      </div></div>
      <div id="staff-track">${d.team.map(person => `<a href="#${esc(person.id)}">
        <img src="${base + esc(person.photo)}" alt="" width="54" height="54">
        <span>${esc(person.name)}</span></a>`).join('')}</div>
    </nav>`;
  const specialties = {
    family: d.services[0][0], pediatric: d.services[1][0], gynecology: d.services[2][0],
    lung: d.services[3][0], oncology: labels.oncology, physio: labels.physio,
    doula: d.additional[2][0], ultrasound: d.team[9].role, internal: labels.internal,
    intensive: { ru: 'Детская интенсивная терапия', ky: 'Балдардын интенсивдүү терапиясы', en: 'Pediatric intensive care' }[lang]
  };
  const teamSection = () => `
    <section class="team-section" aria-label="${esc(d.nav[3])}">
      <div class="team-directory">
      <div class="team-search">
        <label>${esc(d.staffSearch.label)}<input id="staff-search" type="search" aria-controls="staff-results" placeholder="${esc(d.staffSearch.placeholder)}"></label>
        <label>${esc(labels.specialty)}<select id="staff-specialty" aria-controls="staff-results"><option value="">${esc(labels.allSpecialties)}</option>
          ${Object.entries(specialties).map(([key, title]) => `<option value="${key}">${esc(title)}</option>`).join('')}
        </select></label>
        <p id="staff-status" role="status"></p>
      </div>
      ${staffNavigator()}
      </div>
      <div class="team-grid" id="staff-results">${d.team.map(person => `
        <article class="staff-card" tabindex="-1" id="${esc(person.id)}">
          <img class="staff-photo" loading="lazy" width="400" height="400"
            src="${base + esc(person.photo)}" alt="${esc(person.photoAlt ?? person.name)}">
          <div class="staff-copy">
            <h2>${esc(person.name)}</h2><p>${esc(person.role)}</p>
            <ul class="staff-tags" role="list">${person.specialties.map(key => `<li>${esc(specialties[key])}</li>`).join('')}</ul>
            ${person.bio ? `<p>${esc(person.bio)}</p>` : ''}
            ${person.bookable === false ? '' : book(d.staffSearch.book, '', { staff: person.name })}
          </div>
        </article>`).join('')}</div>
    </section>`;

  let body;
  if (page === 'index') {
    body = `
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">${esc(d.eyebrow)}</p>
          <h1>${esc(d.hero[0])} <span>${esc(d.hero[1])}</span></h1>
          <p class="lead">${esc(d.intro)}</p>
          <div class="actions">${book(d.book, pictogram('next'))}${ask('button hero-question')}</div>
        </div>
        <aside class="visit-card">
          <div class="visit-photo">
            <img src="${base}assets/photos/clinic-team.jpg" width="1152" height="864" alt="${esc(labels.receptionPhoto)}" fetchpriority="high">
          </div>
          <div class="visit-copy">
            <div><h2>${esc(d.visitTitle)}</h2><p>${esc(d.visitText)}</p></div>
            <a href="#before-your-visit" class="visit-jump" aria-label="${esc(d.visitLink)}">${pictogram('next')}</a>
          </div>
        </aside>
        <div class="hero-details">
          <a href="${url('contact')}">${pictogram('pin')}<span><small>${esc(d.contactDetails.addressLabel)}</small><strong>${esc(d.contactDetails.street)}</strong></span></a>
          <a href="${callUrl}">${pictogram('phone')}<span><small>${esc(d.contactDetails.phoneLabel)}</small><strong>${clinicPhone}</strong></span></a>
          <a href="#consultation-languages">${globe}<span><small>${esc(labels.international)}</small><strong>${esc(d.languageTitle)}</strong></span></a>
        </div>
      </section>
      <section class="section service-preview">
        <div class="section-heading"><h2>${esc(d.servicesTitle)}</h2>${link(d.allServices, 'services')}</div>
        <p class="section-desc">${esc(d.servicesIntro)}</p>
        <div class="quick-services">${[...d.services, ...d.additional].map(([title], index) => {
          const extra = index >= d.services.length;
          const item = extra ? index - d.services.length : index;
          const target = extra ? 'services#additional-' : 'services#service-';
          return `<a href="${url(target + (item + 1))}"><span class="service-mark">${serviceIcon((extra ? extraIcons : serviceIcons)[item])}</span><strong>${esc(title)}</strong><span class="service-jump">${pictogram('next')}</span></a>`;
        }).join('')}</div>
      </section>
      ${labDiscount()}
      <section class="principles" aria-label="${esc(d.aboutTitle)}">
        ${d.principles.map(([, title, copy], index) => `
          <article><span class="icon-tile">${pictogram(['heart','shield','family'][index])}</span>
            <h2>${esc(title)}</h2><p>${esc(copy)}</p></article>`).join('')}
      </section>
      ${programGrid()}
      ${languagesInfo()}
      <section id="before-your-visit" class="section faq">
        <h2>${esc(d.faqTitle)}</h2>
        <div class="faq-list">${d.faq.map(([question, answer]) => `
          <details><summary>${esc(question)}${pictogram('down')}</summary><p>${esc(answer)}</p></details>`).join('')}</div>
      </section>
      <section class="section clinic-news">
        <div class="section-heading"><h2>${esc(d.instagramUpdates)}</h2>
          <a class="text-link instagram-updates" href="${instagram}">${instagramIcon} @mercymed.kg ${arrow}</a></div>
        <div class="news-grid">${['p/Db7ozcnDPQ9', 'reel/DdqBF-ms0l8', 'reel/DdK9E1_MuC_'].map((post, index) => `
          <article><a href="https://www.instagram.com/${post}/">${instagramIcon} ${esc(labels.posts[index])}</a>
            <iframe loading="lazy" title="${esc(labels.posts[index])}" src="https://www.instagram.com/${post}/embed/"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </article>`).join('')}</div>
      </section>
      ${cta()}`;
  } else if (page === 'about') {
    const chiefDoctor = d.team.find(person => person.photo.endsWith('/jonathan-williams.jpg'));
    body = `
      <section class="about-hero">
        <div>
          <p class="eyebrow">${esc(d.eyebrow)}</p>
          <h1>${esc(d.aboutTitle)}</h1>
          <p class="lead">${esc(d.aboutIntro)}</p><p>${esc(d.aboutContext)}</p>
          <div class="actions">${link(d.teamLink, 'team', 'button secondary')}</div>
        </div>
        <figure class="about-photo">
          <img src="${base + esc(chiefDoctor.photo)}" alt="" width="414" height="438" fetchpriority="high">
          <figcaption><strong>${esc(chiefDoctor.name)}</strong><span>${esc(chiefDoctor.role)}</span></figcaption>
        </figure>
      </section>
      <section class="about-care">
        <div><h2>${esc(d.principles[1][1])}</h2><p>${esc(d.aboutText)}</p></div>
        <ul class="care-points" role="list">${d.carePoints.map(([title, copy]) => `
          <li><span class="icon-tile">${check}</span><div><h3>${esc(title)}</h3><p>${esc(copy)}</p></div></li>`).join('')}</ul>
      </section>
      <div class="timeline">${d.history.map(([title, copy]) => `
        <article><h2>${esc(title)}</h2><p>${esc(copy)}</p></article>`).join('')}</div>
      <section class="section about-programs">
        <h2>${esc(d.programsTitle)}</h2>
        <section class="program-detail" id="partners">
          <h3>${esc(d.partners.name)}</h3>
          <div class="partner-grid">
            ${partnerSection('corporate', corporate)}
            ${partnerSection('mobile-clinics', mobileClinics)}
          </div>
          ${programContact(corporate.action, d.partnershipNotice)}
        </section>
        <section class="program-detail" id="education">
          <h3>${esc(education.name)}</h3>
          <p class="lead">${esc(education.audience)}</p>
          ${topicList(education.topics)}
          ${programContact(education.action, education.inquiry)}
        </section>
      </section>
      ${cta()}`;
  } else if (page === 'team') {
    body = `${intro(d.nav[3], d.teamIntro)}${teamSection()}${cta()}`;
  } else if (page === 'services') {
    body = `
      ${intro(d.servicesTitle, d.servicesIntro)}${cards(d.services, 'service')}${labDiscount()}${languagesInfo()}
      <section class="section"><h2>${esc(d.additionalTitle)}</h2>${cards(d.additional, 'additional')}</section>
      <section class="feature" id="organisations">
        <div><h2>${esc(corporate.name)}</h2><p>${esc(corporate.summary)}</p></div>
        ${link(d.learnMore, 'about#corporate', 'button secondary')}
      </section>
      ${cta()}`;
  } else if (page === 'contact') {
    const c = d.contactDetails;
    body = `
      ${intro(d.contactTitle, d.contactIntro)}
      <div class="contact-grid">
        <div class="contact-column">
          <div class="contact-methods">
            <div class="contact-method"><span class="icon-tile">${pictogram('phone')}</span>
              <div class="phone-line"><a href="${callUrl}">${clinicPhone}</a>
                <button type="button" class="button secondary copy-phone" data-action="copy-phone">${esc(c.copy)}</button>
                <span class="micro" id="copy-status" role="status"></span>
              </div>
            </div>
            <a class="contact-method" href="mailto:${email}"><span class="icon-tile">${pictogram('email')}</span><span>${email}</span></a>
            <a class="contact-method" href="${whatsapp(d.booking.questionMessage)}"><span class="icon-tile">${whatsappIcon}</span><span>${esc(d.booking.question)}</span></a>
            <a class="contact-method" href="${instagram}"><span class="icon-tile">${instagramIcon}</span><span>@mercymed.kg</span></a>
          </div>
          <section class="clinic-hours">
            <h2>${pictogram('clock')} ${esc(d.hoursTitle)}</h2><p>${esc(d.hours)}</p>
            <a class="text-link" href="${schedule}">${esc(labels.schedule)} ${arrow}</a>
          </section>
          <section class="contact-booking">
            <h2>${esc(c.bookingTitle)}</h2><p>${esc(c.bookingNote)}</p>
            <div class="actions">${book(d.book, whatsappIcon)}${call()}</div>
          </section>
        </div>
        <div>
          <section class="contact-map">
            <h2>${pictogram('pin')} ${esc(c.mapLink)}</h2>
            <p>${esc(c.street)} <span class="micro">${esc(c.addressNote)}</span></p>
            <iframe title="${esc(c.mapLink)}" loading="lazy" src="${googleEmbed}" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            <div class="actions">
              <a class="button secondary" href="${googleMaps}">${esc(labels.maps)} ${arrow}</a>
              <a class="button secondary" href="${gis}">${esc(labels.gis)} ${arrow}</a>
            </div>
          </section>
          <section class="contact-profiles">
            <h2>${esc(d.socialTitle)}</h2>
            <div class="socials">${profiles.map(([label, href, icon]) =>
              `<a class="button secondary" href="${href}">${icon} ${label}</a>`).join('')}</div>
          </section>
        </div>
      </div>`;
  }

  document.querySelector('#content').innerHTML = body;
  document.querySelector('#site-footer').innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">${logo}<p>${esc(d.footer)}</p></div>
      <nav aria-label="${esc(d.footerNav)}">
        <h2>${esc(labels.pages)}</h2>${mainLinks}
        <a href="${url('services#consultation-languages')}">${esc(labels.international)}</a>
        <a href="${url('about#corporate')}">${esc(labels.organizations)}</a>
        ${book(d.book, '')}
      </nav>
      <div class="footer-contact"><h2>${esc(d.nav[4])}</h2>
        <a href="${callUrl}">${clinicPhone}</a><a href="mailto:${email}">${email}</a>
        <a href="${googleMaps}">${esc(d.contactDetails.street)}</a>
        <a href="${schedule}">${esc(d.hoursTitle)}</a></div>
      <div><h2>${esc(labels.findUs)}</h2>${profiles.map(([label, href, icon]) =>
        `<a class="footer-profile" href="${href}">${icon} ${label}</a>`).join('')}</div>
    </div>
    <div class="footer-bottom"><span>© 2026 MercyMed · COM360</span><p>${esc(d.privacy)}</p></div>`;

  const dock = document.querySelector('.bottom-dock');
  const pocket = dock.querySelector('.contact-pocket');
  const strip = dock.querySelector('.discount-strip');
  try { strip.hidden = sessionStorage.getItem('mercy-discount-dismissed') === 'true'; } catch {}
  dock.querySelector('.dismiss-discount').addEventListener('click', () => {
    strip.hidden = true;
    try { sessionStorage.setItem('mercy-discount-dismissed', 'true'); } catch {}
    pocket.querySelector('summary').focus({ preventScroll: true });
  });
  strip.querySelector('a').addEventListener('click', () => {
    if (page === 'services' && location.hash === '#lab-discount') {
      document.getElementById('lab-discount').scrollIntoView({ block: 'start' });
    }
  });
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--dock-space', dock.offsetHeight + 'px');
  }).observe(dock);
  document.addEventListener('click', event => {
    if (!pocket.contains(event.target)) pocket.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !pocket.open) return;
    pocket.open = false;
    pocket.querySelector('summary').focus();
  });

  const dialog = document.querySelector('dialog');
  const { booking } = d;
  const option = value => `<option>${esc(value)}</option>`;
  dialog.innerHTML = `
    <header class="booking-header">
      <span class="icon-tile">${whatsappIcon}</span>
      <h2 id="dialog-title" tabindex="-1" autofocus>${esc(booking.title)}</h2>
      <p id="dialog-desc">${esc(booking.description)}</p>
      <button type="button" class="dialog-x" aria-label="${esc(d.close)}">×</button>
    </header>
    <div class="booking-content">
    <details class="booking-options">
      <summary>${esc(booking.preferences)} ${pictogram('down')}</summary>
      <fieldset class="booking-fields" aria-label="${esc(booking.preferences)}">
      <label>${esc(booking.specialist)}<select id="booking-staff"><option value="">${esc(booking.any)}</option>
        ${d.team.filter(person => person.bookable !== false).map(person => option(person.name)).join('')}</select></label>
      <label>${esc(booking.service)}<select id="booking-service"><option value="">${esc(booking.any)}</option>
        ${[...d.services, ...d.additional].map(([name]) => option(name)).join('')}</select></label>
      <label>${esc(booking.language)}<select id="booking-language"><option value="">${esc(booking.any)}</option>
        ${consultationLanguages.map(([, name]) => option(name)).join('')}</select></label>
      <label>${esc(booking.date)}<input id="booking-date" type="date"></label>
      <label>${esc(booking.time)}<select id="booking-time"><option value="">${esc(booking.any)}</option>
        ${booking.times.map(option).join('')}</select></label>
      <p class="matching-note">${esc(booking.matchNote)}</p>
      </fieldset>
    </details>
    <div id="message">
      <div class="draft-heading"><label for="booking-draft">${esc(booking.previewLabel)}</label>
        <button type="button" class="draft-reset" hidden>${esc(labels.reset)}</button></div>
      <p class="micro" id="draft-help">${esc(labels.previewHelp)}</p>
      <textarea id="booking-draft" rows="7" aria-describedby="draft-help" autocomplete="off"></textarea>
    </div>
    </div>
    <div class="dialog-actions">
      <button type="button" class="button secondary dialog-close" >${esc(d.close)}</button>
      <a class="button primary booking-button" href="${whatsapp(booking.message)}" id="open-whatsapp">${whatsappIcon} ${esc(booking.open)}</a>
    </div>`;
  const bookingOptions = dialog.querySelector('.booking-options');
  const staffChoice = dialog.querySelector('#booking-staff');
  const serviceChoice = dialog.querySelector('#booking-service');
  const dateChoice = dialog.querySelector('#booking-date');
  const preview = dialog.querySelector('#booking-draft');
  const resetDraft = dialog.querySelector('.draft-reset');
  const whatsappButton = dialog.querySelector('#open-whatsapp');
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateChoice.min = today.toISOString().slice(0, 10);
  // Broad services remain available for every clinician until the clinic confirms assignments.
  const serviceSpecialties = ['family', 'pediatric', 'gynecology', 'lung', null, null, 'oncology', 'physio', null, null, 'doula'];
  const allServices = [...d.services, ...d.additional];
  const bookableStaff = d.team.filter(person => person.bookable !== false);
  function compatible(person, serviceIndex) {
    const specialty = serviceSpecialties[serviceIndex];
    return !specialty || person.specialties.includes(specialty);
  }
  function filterBookingOptions() {
    const person = bookableStaff.find(item => item.name === staffChoice.value);
    const serviceIndex = allServices.findIndex(([name]) => name === serviceChoice.value);
    [...staffChoice.options].slice(1).forEach(option => {
      const candidate = bookableStaff.find(item => item.name === option.value);
      option.disabled = serviceIndex >= 0 && !compatible(candidate, serviceIndex);
      option.hidden = option.disabled;
    });
    [...serviceChoice.options].slice(1).forEach((option, index) => {
      option.disabled = !!person && !compatible(person, index);
      option.hidden = option.disabled;
    });
  }
  const bookingChoices = [
    [booking.specialist, staffChoice], [booking.service, serviceChoice],
    [booking.language, dialog.querySelector('#booking-language')], [booking.date, dateChoice], [booking.time, dialog.querySelector('#booking-time')]
  ];

  let lastGenerated = '';
  let lastDetails = '';
  function updateDraft({ reset = false } = {}) {
    const details = bookingChoices
      .filter(([, field]) => field.value && field.validity.valid)
      .map(([label, field]) => `\n${label}: ${field.value}`).join('');
    const message = booking.message + details + '\n' + booking.patientTemplate;
    if (reset || preview.value === lastGenerated) {
      preview.value = message;
    } else if (lastDetails && preview.value.includes(lastDetails)) {
      preview.value = preview.value.replace(lastDetails, details);
    } else if (details && details !== lastDetails) {
      if (!lastDetails && preview.value.startsWith(booking.message)) {
        preview.value = booking.message + details + preview.value.slice(booking.message.length);
      } else if (!lastDetails) {
        preview.value = preview.value.trimEnd() + details;
      }
    }
    lastDetails = details;
    lastGenerated = message;
    syncDraftLink();
  }
  function syncDraftLink() {
    whatsappButton.href = whatsapp(preview.value);
    resetDraft.hidden = preview.value === lastGenerated;
  }
  dialog.querySelector('.booking-fields').addEventListener('input', event => {
    if (event.target === staffChoice || event.target === serviceChoice) filterBookingOptions();
    updateDraft();
  });
  preview.addEventListener('input', syncDraftLink);
  resetDraft.addEventListener('click', () => {
    updateDraft({ reset: true });
    preview.focus();
  });
  whatsappButton.addEventListener('click', event => {
    if (!dateChoice.validity.valid) {
      event.preventDefault();
      bookingOptions.open = true;
      dateChoice.reportValidity();
    }
    if (!preview.value.trim()) { event.preventDefault(); preview.focus(); }
  });

  const search = document.querySelector('#staff-search');
  if (search) {
    const filter = document.querySelector('#staff-specialty');
    const entries = [...document.querySelectorAll('.staff-card')];
    const status = document.querySelector('#staff-status');
    const track = document.querySelector('#staff-track');
    const controls = document.querySelectorAll('[data-slide]');
    function syncArrows() {
      controls[0].disabled = track.scrollLeft < 2;
      controls[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }
    controls.forEach(button => button.addEventListener('click', () => {
      track.scrollBy({ left: Number(button.dataset.slide) * track.clientWidth * .8,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }));
    track.addEventListener('scroll', syncArrows, { passive: true });
    new ResizeObserver(syncArrows).observe(track);
    track.addEventListener('click', event => {
      const anchor = event.target.closest('a');
      if (!anchor) return;
      search.value = '';
      filter.value = '';
      updateStaff();
      document.getElementById(anchor.hash.slice(1)).focus({ preventScroll: true });
    });
    function updateStaff() {
      const terms = search.value.toLocaleLowerCase(lang).trim().split(/\s+/).filter(Boolean);
      for (const [index, entry] of entries.entries()) {
        const { name, role, bio, searchTerms, specialties: tags } = d.team[index];
        const profile = [name, role, bio, searchTerms, ...tags.map(tag => specialties[tag])].join(' ').toLocaleLowerCase(lang);
        entry.hidden = (!!filter.value && !tags.includes(filter.value)) || !terms.every(term => profile.includes(term));
      }
      status.textContent = entries.every(entry => entry.hidden) ? d.staffSearch.noResults : '';
    }
    search.addEventListener('input', updateStaff);
    filter.addEventListener('change', updateStaff);
  }
  const groups = [...document.querySelectorAll('.nav-group')];
  function showPanel(openGroup = null) {
    for (const group of groups) {
      const open = group === openGroup;
      group.firstElementChild.setAttribute('aria-expanded', String(open));
      group.lastElementChild.hidden = !open;
    }
  }
  for (const group of groups) {
    const trigger = group.firstElementChild;
    group.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') showPanel(group);
    });
    group.addEventListener('pointerleave', () => {
      if (!group.contains(document.activeElement) || !document.activeElement.matches(':focus-visible')) showPanel();
    });
    trigger.addEventListener('focus', () => {
      if (trigger.matches(':focus-visible')) showPanel(group);
    });
    group.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' && event.target === trigger) {
        event.preventDefault();
        showPanel(group);
        group.lastElementChild.querySelector('a').focus();
      } else if (event.key === 'Escape' && !group.lastElementChild.hidden) {
        event.preventDefault();
        trigger.focus();
        showPanel();
      }
    });
  }
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.nav-group')) showPanel();
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.nav-group')) showPanel();
  });
  const menu = document.querySelector('.menu-button');
  const mobileNav = document.querySelector('#mobile-nav');

  function setMenuOpen(open) {
    mobileNav.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setMenuOpen(mobileNav.hidden));
  document.querySelector('.languages').addEventListener('click', event => {
    const target = event.target.closest('[data-locale]');
    if (target && location.hash && document.getElementById(location.hash.slice(1))) {
      target.hash = location.hash;
    }
  });
  document.addEventListener('click', async event => {
    if (!mobileNav.contains(event.target) && !menu.contains(event.target)) setMenuOpen(false);
    const control = event.target.closest('[data-action]');
    if (!control) return;
    const action = control.dataset.action;
    if (action === 'copy-phone') {
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(clinicPhone);
        status.textContent = d.contactDetails.copied;
      } catch {
        status.textContent = d.contactDetails.copyFailed;
      }
      return;
    }
    if (action === 'book') {
      staffChoice.value = control.dataset.staff;
      serviceChoice.value = control.dataset.service;
      filterBookingOptions();
      updateDraft({ reset: true });
      pocket.open = false;
      bookingOptions.open = !matchMedia('(max-width: 760px)').matches;
      dialog.showModal();
      dialog.querySelector('.booking-content').scrollTop = 0;
    }
  });
  dialog.querySelectorAll('.dialog-close,.dialog-x').forEach(control =>
    control.addEventListener('click', () => dialog.close())
  );
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || dialog.open) return;
    if (!mobileNav.hidden && menu.getClientRects().length) {
      setMenuOpen(false);
      menu.focus();
    }
  });
  function highlightDestination() {
    document.querySelector('.staff-card.is-selected')?.classList.remove('is-selected');
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.staff-card')) target.classList.add('is-selected');
    target?.scrollIntoView({ block: 'start' });
  }
  highlightDestination();
  window.addEventListener('hashchange', highlightDestination);

})().catch(error => {
  console.error(error);
});
