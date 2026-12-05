// Run with Node.js. The generated pages are committed and served directly by GitHub Pages.
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { PERSON, I18N } = require('./cv-data.cjs');

const assetPaths = Object.fromEntries(['cv.css', 'cv.js'].map(file => {
  const asset = `assets/${file}`;
  const bytes = fs.readFileSync(path.resolve(__dirname, '..', asset));
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 10);
  return [file, `${asset}?v=${version}`];
}));

const site = 'https://hmjask.github.io/hm-CV26/';
const routes = { it: '', en: 'en/', ar: 'ar/' };
const languageNames = { it: 'Italiano', en: 'English', ar: 'العربية' };
const languageCodes = Object.keys(routes);

const interfaceText = {
  it: {
    skip: 'Vai al contenuto', sections: 'Sezioni del CV', menu: 'Apri menu',
    close: 'Chiudi menu', language: 'Lingua del sito', next: 'Lingua successiva',
    appearance: 'Aspetto', light: 'Chiaro', dark: 'Scuro', system: 'Sistema',
    contact: 'Contattami', print: 'Stampa CV'
  },
  en: {
    skip: 'Skip to content', sections: 'CV sections', menu: 'Open menu',
    close: 'Close menu', language: 'Site language', next: 'Next language',
    appearance: 'Appearance', light: 'Light', dark: 'Dark', system: 'System',
    contact: 'Contact me', print: 'Print CV'
  },
  ar: {
    skip: 'انتقل إلى المحتوى', sections: 'أقسام السيرة الذاتية', menu: 'افتح القائمة',
    close: 'أغلق القائمة', language: 'لغة الموقع', next: 'اللغة التالية',
    appearance: 'المظهر', light: 'فاتح', dark: 'داكن', system: 'النظام',
    contact: 'تواصل معي', print: 'اطبع السيرة الذاتية'
  }
};

const sections = { about: 'about', exp: 'experience', skills: 'skills', langs: 'languages', edu: 'education' };
const icons = {
  about: '<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  exp: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/>',
  skills: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7m-3.5-3.5v7"/>',
  langs: '<path d="M3 5h12m-6-2v2m4 0c-.5 5-4 9-9 12m2-9c1 3 3 5 6 7m2 6 4-10 4 10m-7-3h6"/>',
  edu: '<path d="m2 9 10-5 10 5-10 5Zm4 2v6c3 3 9 3 12 0v-6m4-2v7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="m7 3 3 4-2 3a14 14 0 0 0 6 6l3-2 4 3v2a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7zm10-3h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',
  theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  file: '<path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4v4"/>',
  truck: '<path d="M3 5h11v12H3zm11 4h4l3 4v4h-7"/><circle cx="7" cy="18" r="2" fill="var(--blue)"/><circle cx="17" cy="18" r="2" fill="var(--blue)"/>',
  shelf: '<path d="M4 3v18M20 3v18M4 10h16M4 18h16M7 4h4v6m2 2h4v6"/>',
  work: '<path d="M4 19h16m-14-3v-4a6 6 0 0 1 12 0v4M3 16h18M10 7V5h4v2"/>'
};

function escape(text) {
  return String(text).replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]
  );
}

function icon(name, className = '') {
  return `<svg class="icon ${className}" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`;
}

function list(items) {
  return `<ul class="bullets">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
}

function panelHeading(key, section) {
  return `<header class="section-head">
    <span class="icon-tile">${icon(key)}</span>
    <div><h2 id="heading-${sections[key]}">${escape(section.title)}</h2><p>${escape(section.hint)}</p></div>
  </header>`;
}

function navigation(t, label) {
  return `<nav class="section-nav" aria-label="${escape(label)}">
    ${Object.entries(sections).map(([key, id]) => `<a class="section-link accent-${key}" href="#${id}" title="${escape(t.nav[key])}">
      ${icon(key)}<span>${escape(t.nav[key])}</span>
    </a>`).join('\n    ')}
  </nav>`;
}

function personalInfo(t, code) {
  const isoDate = PERSON.dob.split('/').reverse().join('-');
  const values = {
    name: `<bdi dir="ltr">${escape(PERSON.fullName)}</bdi>`,
    dob: `<time datetime="${isoDate}"><bdi dir="ltr">${escape(PERSON.dob)}</bdi></time>`,
    address: `<bdi dir="ltr">${escape(PERSON.address)}</bdi>`,
    nationality: escape(PERSON.nationality[code])
  };
  const contacts = {
    phone: `tel:${PERSON.phone.replace(/\s+/g, '')}`,
    email: `mailto:${PERSON.email}`
  };
  return `<dl class="personal-data">${Object.entries(values).map(([key, value]) => `
    <div><dt>${escape(t.labels[key])}</dt><dd>${value}</dd></div>`).join('')}
  </dl>
  <div class="contact-links">${Object.entries(contacts).map(([key, href]) => `
    <a class="contact-link lift" href="${escape(href)}">
      ${icon(key === 'email' ? 'mail' : 'phone')}<span><small>${escape(t.labels[key])}</small><bdi dir="ltr">${escape(PERSON[key])}</bdi></span>
    </a>`).join('')}
  </div>`;
}

function experienceCard(item, symbol, featured) {
  return `<article class="experience-card${featured ? ' experience-feature' : ''}">
    <header class="experience-title">
      <span class="icon-tile">${icon(symbol)}</span>
      <div><h3>${escape(item.title)}</h3><p><bdi>${escape(item.sub)}</bdi></p></div>
    </header>
    ${list(item.bullets)}
  </article>`;
}

function render(code) {
  const t = I18N[code];
  const ui = interfaceText[code];
  const prefix = code === 'it' ? './' : '../';
  const pageLink = language => `${prefix}${routes[language]}`;
  const nextLanguage = languageCodes[(languageCodes.indexOf(code) + 1) % languageCodes.length];
  const title = `${t.brand.tag} — ${PERSON.fullName}`;
  const nav = navigation(t, ui.sections);

  return `<!doctype html>
<!-- Generated by node scripts/render-cv.cjs. -->
<html lang="${code}" dir="${t.meta.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(t.hero.about)}">
  <meta name="color-scheme" content="light dark">
  <title>${escape(title)}</title>
  <link rel="canonical" href="${site}${routes[code]}">
  ${languageCodes.map(language => `<link rel="alternate" hreflang="${language}" href="${site}${routes[language]}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${site}">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/mark.svg">
  <script src="${prefix}${assetPaths['cv.js']}"></script>
  <link rel="stylesheet" href="${prefix}${assetPaths['cv.css']}">
  <noscript><style>.js-only{display:none!important}@media(max-width:767px){.sidebar{display:block!important}.sidebar .brand{display:none}.sidebar .section-nav{display:flex;flex-wrap:wrap}}</style></noscript>
</head>
<body>
  <svg class="icon-library" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    ${Object.entries(icons).map(([key, paths]) => `<symbol id="icon-${key}" viewBox="0 0 24 24">${paths}</symbol>`).join('\n    ')}
  </svg>
  <a class="skip-link button" href="#main">${escape(ui.skip)}</a>
  <div class="shell">
    <header class="topbar">
      <button class="button icon-button menu-toggle js-only" type="button" aria-label="${escape(ui.menu)}" aria-controls="mobile-menu" aria-expanded="false">${icon('menu')}</button>
      <div class="site-label">${icon('file')}<span>${escape(t.brand.tag)}</span></div>
      <nav class="locale-group" aria-label="${escape(ui.language)}">
        <a class="locale-next icon-button" data-locale href="${pageLink(nextLanguage)}" aria-label="${escape(ui.next)}" title="${escape(ui.next)}">${icon('globe')}</a>
        ${languageCodes.map(language => `<a href="${pageLink(language)}" data-locale hreflang="${language}" lang="${language}" aria-label="${languageNames[language]}" title="${languageNames[language]}"${language === code ? ' aria-current="page"' : ''}><bdi>${I18N[language].meta.code}</bdi></a>`).join('\n        ')}
      </nav>
      <details class="theme-control js-only">
        <summary class="button icon-button" aria-label="${escape(ui.appearance)}" title="${escape(ui.appearance)}">${icon('theme')}</summary>
        <fieldset class="theme-options">
          <legend>${escape(ui.appearance)}</legend>
          ${['light', 'dark', 'system'].map(theme => `<label><input type="radio" name="theme" value="${theme}">${escape(ui[theme])}</label>`).join('\n          ')}
        </fieldset>
      </details>
    </header>

    <aside class="sidebar">
      <a class="brand" href="#about" title="${escape(PERSON.fullName)}">
        <span class="brand-mark" aria-hidden="true" dir="ltr">HC</span>
        <bdi dir="ltr" class="brand-name">${escape(PERSON.fullName)}</bdi>
      </a>
      ${nav}
    </aside>

    <main id="main" class="main" tabindex="-1">
      <section id="about" class="profile accent-about" tabindex="-1" aria-labelledby="name">
        <div class="cover bento">
          <div class="card hero">
            <p class="availability"><span aria-hidden="true"></span>${escape(t.hero.availability)}</p>
            <h1 id="name"><bdi dir="ltr">${escape(PERSON.fullName)}</bdi></h1>
            <p class="role">${escape(t.hero.role)}</p>
            <p class="intro">${escape(t.hero.about)}</p>
            <div class="hero-actions">
              <a class="button primary lift" href="#contact">${escape(ui.contact)}${icon('arrow', 'directional')}</a>
              <button type="button" class="button lift js-only" id="print-cv">${icon('print')}${escape(ui.print)}</button>
            </div>
          </div>
          <div class="monogram" aria-hidden="true">
            <div class="monogram-grid">
              <svg viewBox="0 0 280 260" role="presentation" focusable="false">
                <path d="M38 40h48M38 40v45m204 135h-48m48 0v-45M140 18v224M18 130h244" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/>
                <rect x="40" y="45" width="200" height="170" rx="12" fill="var(--orange)" stroke="currentColor" stroke-width="2"/>
                <circle cx="58" cy="63" r="4" fill="currentColor"/><circle cx="222" cy="197" r="4" fill="currentColor"/>
                <path d="M90 95h100v70H90Zm16-12v24m-12-12h24m68 58v24m-12-12h24" fill="none" stroke="currentColor" stroke-width="2"/>
              </svg>
              <span dir="ltr">HC</span>
            </div>
          </div>
        </div>

        <div class="bento profile-details">
          <div class="card about-card">
            ${panelHeading('about', t.sections.about)}
            <h3>${escape(t.aboutBox.headline)}</h3>
            <p class="card-note">${escape(t.aboutBox.sub)}</p>
            ${list(t.aboutBox.bullets)}
          </div>
          <section class="card personal-card" id="contact" tabindex="-1" aria-labelledby="personal-title">
            <header class="section-head">
              <span class="icon-tile">${icon('mail')}</span>
              <h2 id="personal-title">${escape(t.labels.personal)}</h2>
            </header>
            ${personalInfo(t, code)}
          </section>
        </div>
      </section>

      <section class="experience accent-exp" id="experience" tabindex="-1" aria-labelledby="heading-experience">
        ${panelHeading('exp', t.sections.exp)}
        <div class="experience-grid">
          ${t.experience.map((item, index) => experienceCard(item, ['box', 'truck', 'shelf', 'work', 'skills'][index], index === 0)).join('\n          ')}
        </div>
      </section>

      <div class="bento qualifications">
        <section class="card accent-skills" id="skills" tabindex="-1" aria-labelledby="heading-skills">
          ${panelHeading('skills', t.sections.skills)}
          <ul class="skill-chips">${t.skillsChips.map(skill => `<li><bdi>${escape(skill)}</bdi></li>`).join('')}</ul>
        </section>

        <section class="card accent-langs" id="languages" tabindex="-1" aria-labelledby="heading-languages">
          ${panelHeading('langs', t.sections.langs)}
          <dl class="language-levels">${t.languages.map(language => `<div><dt>${escape(language.label)}</dt><dd><bdi>${escape(language.level)}</bdi></dd></div>`).join('')}</dl>
        </section>

        <section class="card education accent-edu" id="education" tabindex="-1" aria-labelledby="heading-education">
          ${panelHeading('edu', t.sections.edu)}
          ${t.education.map(item => `<article class="education-item">
            <h3>${escape(item.title)}</h3><bdi class="year">${escape(item.sub)}</bdi>
            ${list(item.bullets)}
          </article>`).join('')}
        </section>
      </div>
      <footer class="footer">${escape(t.footer)}</footer>
    </main>
  </div>

  <dialog class="mobile-menu" id="mobile-menu" aria-label="${escape(ui.sections)}">
    <div class="menu-content">
      <header><bdi dir="ltr">${escape(PERSON.fullName)}</bdi><button class="button icon-button" type="button" aria-label="${escape(ui.close)}" autofocus>${icon('close')}</button></header>
      ${nav}
    </div>
  </dialog>
</body>
</html>
`;
}

for (const code of languageCodes) {
  const directory = path.resolve(__dirname, '..', routes[code]);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), render(code));
}
