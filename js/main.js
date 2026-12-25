'use strict';

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* ignore */ } };

/* ---------- Language ---------- */
// The Arabic text lives in the HTML; keep a copy so it can be restored.
const texts = $$('[data-i18n]').map((el) => ({ el, key: el.dataset.i18n, ar: el.innerHTML }));
const attrs = $$('[data-i18n-attr]').flatMap((el) =>
  el.dataset.i18nAttr.split(';').map((pair) => {
    const [name, key] = pair.split(':');
    return { el, name, key, ar: el.getAttribute(name) };
  }));

const isEnglish = () => root.lang === 'en';

function setLanguage(lang) {
  root.lang = lang;
  root.dir = lang === 'en' ? 'ltr' : 'rtl';
  // Values come only from this repository (js/en.js and index.html).
  texts.forEach(({ el, key, ar }) => { el.innerHTML = lang === 'en' ? window.EN[key] : ar; });
  attrs.forEach(({ el, name, key, ar }) => el.setAttribute(name, lang === 'en' ? window.EN[key] : ar));
  const button = $('#lang');
  button.textContent = lang === 'en' ? 'ع' : 'EN';
  button.setAttribute('aria-label', lang === 'en' ? 'ع: التبديل إلى العربية' : 'EN: Switch to English');
}

if (isEnglish()) setLanguage('en');
$('#lang').addEventListener('click', () => {
  const next = isEnglish() ? 'ar' : 'en';
  setLanguage(next);
  save('lang', next);
});

/* ---------- Theme ---------- */
const themeButton = $('#theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#1c2015' : '#ffffff';
}
setTheme(root.dataset.theme);
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  save('theme', next);
});

/* ---------- Mobile menu ---------- */
const nav = $('#nav');
const menu = $('#menu');
const setMenu = (open) => {
  nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menu.focus(); }
});

/* ---------- Contact form ---------- */
const WEB3FORMS_KEY = '213ac684-87a0-4a07-b099-cbca16c12f26'; // public by design
const form = $('#form');
const status = $('#status');

const MESSAGES = {
  name: ['من فضلك أدخل اسمك', 'Please enter your name'],
  email: ['تأكد من صيغة البريد الإلكتروني', 'Please check the email address'],
  subject: ['اختر نوع المشروع', 'Please choose a project type'],
  message: ['اكتب 10 أحرف على الأقل', 'Please write at least 10 characters'],
  invalid: ['صحّح الحقول المحددة ثم أعد الإرسال', 'Please fix the marked fields'],
  sending: ['جارٍ الإرسال…', 'Sending…'],
  sent: ['وصلتني رسالتك، وسأرد خلال ساعتين', 'Message received. I will reply within 2 hours'],
  failed: ['تعذّر الإرسال. راسلني على areejoukal@gmail.com', 'Could not send. Email me at areejoukal@gmail.com'],
};
const say = (key) => MESSAGES[key][isEnglish() ? 1 : 0];

const rules = {
  name: (value) => value.length >= 2,
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
  subject: (value) => value !== '',
  message: (value) => value.length >= 10,
};

function check(name) {
  const field = form.elements[name];
  const ok = rules[name](field.value.trim());
  field.setAttribute('aria-invalid', String(!ok));
  field.setAttribute('aria-describedby', `${name}-error`);
  $(`#${name}-error`).textContent = ok ? '' : say(name);
  return ok;
}

form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') check(event.target.name);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const invalid = Object.keys(rules).filter((name) => !check(name));
  if (invalid.length) {
    status.textContent = say('invalid');
    form.elements[invalid[0]].focus();
    return;
  }
  if (form.elements.botcheck.checked) return;

  const data = Object.fromEntries(new FormData(form));
  const button = $('#submit');
  button.disabled = true;
  status.textContent = say('sending');
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        from_name: 'Areej Oukal Portfolio',
        subject: `New message from website: ${data.subject}`,
        replyto: data.email,
        name: data.name,
        email: data.email,
        message: [`Project type: ${data.subject}`, data.budget && `Budget: ${data.budget}`,
          data.timeline && `Timeline: ${data.timeline}`, '', data.message]
          .filter((line) => line || line === '').join('\n'),
      }),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message);
    form.reset();
    status.textContent = say('sent');
  } catch {
    status.textContent = say('failed');
  } finally {
    button.disabled = false;
  }
});

$$('[data-service]').forEach((link) => link.addEventListener('click', () => {
  form.elements.subject.value = link.dataset.service;
}));

/* ---------- Reveal on scroll ---------- */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const targets = $$('.head, .project, .skill, .service, .platform, .steps li, .faq details, .name-band__row');
  targets.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${(i % 3) * 70}ms`; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el) => io.observe(el));
}
