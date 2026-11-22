const navigationLinks = document.querySelectorAll('.site-header nav a');

// --- Progressive Page Loader, Image Shimmer & Staggered Reveal ---
function finishPageLoader() {
  document.documentElement.classList.remove('is-loading');
  document.documentElement.classList.add('is-loaded');
}

if (document.readyState === 'complete') {
  finishPageLoader();
} else {
  window.addEventListener('load', finishPageLoader, { once: true });
  setTimeout(finishPageLoader, 3500);
}

for (const img of document.querySelectorAll('.avatar, img.skill-icon')) {
  if (!img.complete || img.naturalWidth === 0) {
    img.classList.add('is-pending');
    const clearPending = () => img.classList.remove('is-pending');
    img.addEventListener('load', clearPending, { once: true });
    img.addEventListener('error', clearPending, { once: true });
  }
}

const revealTargets = document.querySelectorAll('#gioi-thieu, #ky-nang, #du-an .section-head, .project-card, #lien-he');
revealTargets.forEach((el, index) => {
  el.classList.add('reveal');
  el.style.setProperty('--reveal-delay', `${Math.min(index * 55, 280)}ms`);
});

const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced || !('IntersectionObserver' in window)) {
  revealTargets.forEach(el => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
          setTimeout(() => {
            entry.target.style.removeProperty('--reveal-delay');
          }, 700);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  revealTargets.forEach(el => observer.observe(el));
  // Safety fallback so nothing ever stays hidden on slow/unusual viewports
  setTimeout(() => {
    revealTargets.forEach(el => {
      el.classList.add('is-visible');
      el.style.removeProperty('--reveal-delay');
    });
  }, 1200);
}

function markSelectedSection() {
  const selected = Array.from(navigationLinks).find(link => link.hash === location.hash);

  for (const link of navigationLinks) {
    if (link === selected) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

markSelectedSection();
window.addEventListener('hashchange', markSelectedSection);

// --- Theme toggle (Light / Dark) ---
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
}

if (themeToggle) {
  const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(currentTheme);

  let themeTimer = null;
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-transition');
    themeToggle.classList.remove('is-animating');
    void themeToggle.offsetWidth;
    themeToggle.classList.add('is-animating');

    applyTheme(nextTheme);
    try {
      localStorage.setItem('profile-theme', nextTheme);
    } catch (e) {}

    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
      themeToggle.classList.remove('is-animating');
    }, 360);
  });
}

// --- Language toggle (VI / EN) ---
const langToggle = document.getElementById('lang-toggle');
const i18nDataEl = document.getElementById('i18n-data');

if (langToggle && i18nDataEl) {
  let translations = null;
  try {
    translations = JSON.parse(i18nDataEl.textContent);
  } catch (e) {}

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function applyLanguage(lang) {
    if (!translations || !translations[lang]) return;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    if (dict.title) document.title = dict.title;

    for (const el of document.querySelectorAll('[data-i18n]')) {
      const value = resolveKey(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    }

    if (Array.isArray(dict.skillGroupLabels)) {
      for (const el of document.querySelectorAll('[data-i18n-skill-group]')) {
        const idx = Number(el.getAttribute('data-i18n-skill-group'));
        if (dict.skillGroupLabels[idx]) el.textContent = dict.skillGroupLabels[idx];
      }
    }

    if (Array.isArray(dict.projects)) {
      for (const card of document.querySelectorAll('[data-project-idx]')) {
        const idx = Number(card.getAttribute('data-project-idx'));
        const proj = dict.projects[idx];
        if (!proj) continue;

        const nameEl = card.querySelector('[data-project-field="name"]');
        if (nameEl && proj.name) nameEl.textContent = proj.name;

        const badgeEl = card.querySelector('[data-project-field="badge"]');
        if (badgeEl && proj.badge) badgeEl.textContent = proj.badge;

        const descEl = card.querySelector('[data-project-field="description"]');
        if (descEl && proj.description) descEl.textContent = proj.description;

        const noteEl = card.querySelector('[data-project-field="note"]');
        if (noteEl && proj.note) noteEl.textContent = proj.note;

        const highlightsEl = card.querySelector('[data-project-field="highlights"]');
        if (highlightsEl && Array.isArray(proj.highlights)) {
          highlightsEl.replaceChildren(
            ...proj.highlights.map(text => {
              const li = document.createElement('li');
              li.textContent = text;
              return li;
            })
          );
        }

        const tagsEl = card.querySelector('[data-project-field="tags"]');
        if (tagsEl && Array.isArray(proj.tags)) {
          tagsEl.replaceChildren(
            ...proj.tags.map(text => {
              const li = document.createElement('li');
              li.textContent = text;
              return li;
            })
          );
        }
      }
    }

    const langCodeEl = langToggle.querySelector('.lang-code');
    if (langCodeEl) langCodeEl.textContent = lang.toUpperCase();
    langToggle.setAttribute('data-lang', lang);
    langToggle.setAttribute(
      'aria-label',
      lang === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'
    );
  }

  let currentLang = 'vi';
  try {
    const saved = localStorage.getItem('profile-lang');
    if (saved === 'en' || saved === 'vi') currentLang = saved;
  } catch (e) {}

  if (currentLang !== 'vi') {
    applyLanguage(currentLang);
  } else {
    langToggle.setAttribute('data-lang', 'vi');
  }

  let langTimer = null;
  let langBtnTimer = null;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'vi' ? 'en' : 'vi';
    try {
      localStorage.setItem('profile-lang', currentLang);
    } catch (e) {}

    if (reducedMotion) {
      applyLanguage(currentLang);
      return;
    }

    clearTimeout(langTimer);
    clearTimeout(langBtnTimer);
    document.documentElement.classList.add('lang-switching');

    langTimer = setTimeout(() => {
      langToggle.classList.remove('is-animating');
      void langToggle.offsetWidth;
      langToggle.classList.add('is-animating');

      applyLanguage(currentLang);
      document.documentElement.classList.remove('lang-switching');

      langBtnTimer = setTimeout(() => {
        langToggle.classList.remove('is-animating');
      }, 340);
    }, 130);
  });
}
