/* ============================================================
   Portfolio — script.js (Final with i18n)
   ============================================================ */
'use strict';

(function () {
  const WEB3FORMS_KEY = '213ac684-87a0-4a07-b099-cbca16c12f26';
  const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

  const t = (k, v) => (window.i18n ? window.i18n.t(k, v) : k);

  window.__portfolioReady = true;

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- الثيم ---------- */
  const themeToggle = $('#theme-toggle');
  const storedTheme = () => { try { const s = localStorage.getItem('theme'); return s === 'light' || s === 'dark' ? s : null; } catch (e) { return null; } };
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  const applyTheme = (theme, animate) => {
    if (animate && !reduceMotion) {
      root.classList.add('theme-transition');
      setTimeout(() => root.classList.remove('theme-transition'), 400);
    }
    root.setAttribute('data-theme', theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0d0d0f' : '#ffffff');
    if (themeToggle) {
      const dark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(dark));
      if (window.i18n) {
        const key = dark ? 'theme.toggleLight' : 'theme.toggleDark';
        /* ملاحظة: مفتاح toggleLight/Dark غير موجود؛ نستخدم المفتاح العام */
        themeToggle.setAttribute('aria-label', t('theme.toggle'));
        themeToggle.setAttribute('title', t('theme.toggleTitle'));
      }
    }
  };

  applyTheme(storedTheme() || (systemDark.matches ? 'dark' : 'light'), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      try { localStorage.setItem('theme', next); } catch (e) { }
    });
  }
  const onSystemChange = (e) => { if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light', true); };
  if (systemDark.addEventListener) systemDark.addEventListener('change', onSystemChange);
  else if (systemDark.addListener) systemDark.addListener(onSystemChange);

  /* تحديث aria-label زر الثيم عند تغيير اللغة */
  window.addEventListener('langchange', () => {
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', t('theme.toggle'));
      themeToggle.setAttribute('title', t('theme.toggleTitle'));
    }
  });

  /* ---------- الشريط العلوي + القائمة + Scroll-spy ---------- */
  const topbar = $('#topbar');
  const burger = $('#burger');
  const nav = $('.nav');
  const navLinks = $$('.nav__link');
  /* Scroll-spy tracks only sections that actually have a nav link.
     Sections without one (why / process / faq) keep the previous
     nav item active instead of clearing the indicator entirely. */
  const navSections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);
  const toTop = $('#to-top');
  const whatsappFloat = $('.whatsapp-float');

  const navOverlay = $('#nav-overlay');
  const navClose = $('#nav-close');
  const isMenuOpen = () => Boolean(nav && nav.classList.contains('open'));

  const closeNav = (returnFocus) => {
    if (!nav || !burger || !isMenuOpen()) return;
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (navOverlay) { navOverlay.classList.remove('show'); navOverlay.hidden = true; }
    if (returnFocus) burger.focus();
  };

  const openNav = () => {
    if (!nav || !burger) return;
    nav.scrollTop = 0;
    nav.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    if (navOverlay) { navOverlay.hidden = false; requestAnimationFrame(() => navOverlay.classList.add('show')); }
    if (navClose) navClose.focus({ preventScroll: true });
  };

  if (burger && nav) {
    burger.addEventListener('click', () => { isMenuOpen() ? closeNav(false) : openNav(); });
    if (navClose) navClose.addEventListener('click', () => closeNav(true));
    if (navOverlay) navOverlay.addEventListener('click', () => closeNav(true));
    $$('a', nav).forEach((l) => l.addEventListener('click', () => closeNav(false)));
    document.addEventListener('keydown', (e) => {
      if (!isMenuOpen()) return;
      if (e.key === 'Escape') { closeNav(true); return; }
      if (e.key === 'Tab') {
        const focusables = $$('a[href], button:not([disabled])', nav)
          .filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    const desktopMq = window.matchMedia('(min-width: 1101px)');
    const onDesktop = (e) => { if (e.matches) closeNav(false); };
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktop);
    else if (desktopMq.addListener) desktopMq.addListener(onDesktop);
  }

  /* ---------- أزرار الخدمات: اختيار نوع المشروع في النموذج ---------- */
  $$('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const select = $('#subject');
      if (!select) return;
      const value = link.getAttribute('data-service');
      if (Array.from(select.options).some((o) => o.value === value)) {
        select.value = value;
        select.classList.remove('error');
        select.removeAttribute('aria-invalid');
        const err = $('[data-error="subject"]');
        if (err) err.textContent = '';
      }
    });
  });

  const setActiveNav = (id) => {
    navLinks.forEach((l) => {
      const on = l.getAttribute('href') === `#${id}`;
      l.classList.toggle('active', on);
      if (on) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
    });
  };

  /* While a clicked nav link is smooth-scrolling, keep its indicator
     locked on the clicked section; passing sections must not steal it,
     and the landing position must not hand it back to the previous one. */
  let pendingNavId = null;
  let pendingNavTimer = null;
  const clearPendingNav = () => {
    pendingNavId = null;
    if (pendingNavTimer) { clearTimeout(pendingNavTimer); pendingNavTimer = null; }
  };
  const lockNavTo = (id) => {
    clearPendingNav();
    pendingNavId = id;
    setActiveNav(id);
    pendingNavTimer = setTimeout(() => { clearPendingNav(); updateOnScroll(); }, 2500);
  };
  /* A manual scroll gesture cancels the lock immediately. */
  ['wheel', 'touchmove'].forEach((evt) => window.addEventListener(evt, () => {
    if (pendingNavId) { clearPendingNav(); updateOnScroll(); }
  }, { passive: true }));

  const updateOnScroll = () => {
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 500);
    if (whatsappFloat) whatsappFloat.classList.toggle('show', y > 560);
    if (!navSections.length) return;

    if (pendingNavId) {
      const target = document.getElementById(pendingNavId);
      const landing = parseFloat(getComputedStyle(root).scrollPaddingTop) || 88;
      const arrived = !target
        || (pendingNavId === navSections[0].id && y <= 2)
        || Math.abs(target.getBoundingClientRect().top - landing) <= 4
        || y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (!arrived) { setActiveNav(pendingNavId); return; }
      clearPendingNav();
    }

    /* Probe just below the fixed topbar: a section becomes active once
       its top (after its wave divider) reaches under the bar, which is
       also where a clicked link lands it. */
    const probe = y + (topbar ? topbar.offsetHeight : 72) + 32;
    let current = navSections[0].id;
    navSections.forEach((s) => {
      if (s.getBoundingClientRect().top + y <= probe) current = s.id;
    });
    /* At the very bottom the last nav section owns the indicator even
       if its top can no longer reach the probe line. */
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = navSections[navSections.length - 1].id;
    }
    setActiveNav(current);
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateOnScroll(); ticking = false; });
  }, { passive: true });
  updateOnScroll();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- التمرير الداخلي ---------- */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (navSections.some((s) => `#${s.id}` === id)) lockNavTo(target.id);
      else clearPendingNav();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.pushState(null, '', id);
    });
  });

  /* ---------- الفلاتر ---------- */
  const initFilters = (sectionSelector, gridId) => {
    const section = $(sectionSelector);
    const grid = section && section.querySelector(`#${gridId}`);
    if (!grid) return;
    const filters = $$('.filter', section);
    const cards = $$('.project', grid);

    filters.forEach((btn) => btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      cards.forEach((card) => {
        const show = f === 'all' || (card.dataset.category || '').split(/\s+/).includes(f);
        card.classList.toggle('hidden', !show);
        if (show && !reduceMotion && card.animate) {
          card.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)' });
        }
      });
    }));
  };
  initFilters('#development', 'dev-grid');

  /* ---------- نموذج التواصل ---------- */
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  const submitBtn = $('#submit-btn');
  const RATE_MS = 60000, RATE_KEY = 'lastSubmit';

  const isRateLimited = () => { try { return Date.now() - parseInt(localStorage.getItem(RATE_KEY) || '0', 10) < RATE_MS; } catch (e) { return false; } };
  const markSubmit = () => { try { localStorage.setItem(RATE_KEY, String(Date.now())); } catch (e) { } };

  const setStatus = (msg, type) => {
    if (!statusEl) return;
    statusEl.className = 'form__status' + (type ? ' ' + type : '');
    statusEl.textContent = msg;
  };

  const setError = (name, msg) => {
    const errEl = $(`[data-error="${name}"]`);
    const input = $(`#${name}`);
    if (errEl) errEl.textContent = msg || '';
    if (input) {
      input.classList.toggle('error', Boolean(msg));
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
  };

  const validate = (d) => {
    const rules = [
      ['name', d.name.length >= 2, t('form.err.name')],
      ['email', isValidEmail(d.email), t('form.err.email')],
      ['subject', d.subject.length >= 3, t('form.err.subject')],
      ['message', d.message.length >= 10, t('form.err.message')]
    ];
    let firstBad = null;
    rules.forEach(([field, ok, msg]) => {
      setError(field, ok ? '' : msg);
      if (!ok && !firstBad) firstBad = field;
    });
    if (firstBad) $(`#${firstBad}`).focus();
    return !firstBad;
  };

  if (form) {
    $$('input, textarea, select', form).forEach((f) => { const clear = () => { if (f.id) setError(f.id, ''); }; f.addEventListener('input', clear); f.addEventListener('change', clear); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const trap = form.querySelector('[name="botcheck"]');
      if (trap && trap.value !== '') { setStatus(t('form.success', { name: '' }), 'success'); form.reset(); return; }

      if (isRateLimited()) { setStatus(t('form.rateLimit'), 'error'); return; }

      const fd = new FormData(form);
      const data = {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        subject: String(fd.get('subject') || '').trim(),
        budget: String(fd.get('budget') || '').trim(),
        timeline: String(fd.get('timeline') || '').trim(),
        message: String(fd.get('message') || '').trim()
      };

      if (!validate(data)) { setStatus(t('form.validation'), 'error'); return; }

      if (WEB3FORMS_KEY.startsWith('YOUR_')) {
        console.warn('Web3Forms key not configured in js/script.js');
        setStatus(t('form.notConfigured'), 'error');
        return;
      }

      setStatus(t('form.sending'), '');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch(WEB3FORMS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            replyto: data.email,
            subject: `New message from website: ${data.subject}`,
            from_name: 'Areej Oukal — Portfolio',
            name: data.name,
            email: data.email,
            message: `Project type: ${data.subject}`
              + (data.budget ? `\nBudget: ${data.budget}` : '')
              + (data.timeline ? `\nTimeline: ${data.timeline}` : '')
              + `\n\n${data.message}`
          })
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.success) {
          markSubmit();
          setStatus(t('form.success', { name: data.name.split(' ')[0] }), 'success');
          form.reset();
        } else {
          throw new Error(json.message || 'Send failed');
        }
      } catch (err) {
        setStatus(t('form.error'), 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ---------- FAQ: عنصر واحد مفتوح في كل مرة ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((other) => { if (other !== item) other.open = false; });
  }));

  /* ---------- ظهور العناصر عند التمرير ---------- */
  const revealEls = $$('.reveal, .stagger');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- طبقة الحركة المتقدمة ---------- */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reduceMotion) {
    const h1 = $('.hero__title');
    if (h1 && !h1.classList.contains('is-split')) {
      let i = 0;
      const wrap = (node) => {
        const w = document.createElement('span');
        w.className = 'w';
        const inner = document.createElement('span');
        inner.style.setProperty('--i', i++);
        inner.appendChild(node);
        w.appendChild(inner);
        return w;
      };
      const frag = document.createDocumentFragment();
      Array.from(h1.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((tk) => {
            if (!tk) return;
            if (/^\s+$/.test(tk)) frag.appendChild(document.createTextNode(' '));
            else frag.appendChild(wrap(document.createTextNode(tk)));
          });
        } else {
          frag.appendChild(wrap(n.cloneNode(true)));
        }
      });
      h1.textContent = '';
      h1.appendChild(frag);
      h1.classList.add('is-split');
    }

    if (finePointer) {
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest && e.target.closest('.project, .why-card, .service');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });

      const pc = $('.portrait-card');
      if (pc) {
        pc.addEventListener('pointermove', (e) => {
          const r = pc.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          pc.classList.add('is-tilting');
          pc.style.transform = `rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
        });
        pc.addEventListener('pointerleave', () => { pc.classList.remove('is-tilting'); pc.style.transform = ''; });
      }

      $$('.btn--primary:not(.btn--sm), .btn--outline').forEach((b) => {
        b.addEventListener('pointermove', (e) => {
          const r = b.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) / r.width;
          const y = (e.clientY - r.top - r.height / 2) / r.height;
          b.style.translate = `${(x * 8).toFixed(1)}px ${(y * 6).toFixed(1)}px`;
        });
        b.addEventListener('pointerleave', () => { b.style.translate = ''; });
      });
    }
  }

})();

/* ============ Project Code Menus (Full Stack) ============ */
(function initCodeMenus() {
  const menus = document.querySelectorAll('.project__code-menu');
  if (!menus.length) return;

  let currentOpen = null;

  function closeMenu(menu) {
    if (!menu) return;
    const btn = menu.querySelector('.project__action--has-menu');
    const list = menu.querySelector('.project__code-list');
    if (!btn || !list) return;
    btn.setAttribute('aria-expanded', 'false');
    list.hidden = true;
    currentOpen = null;
  }

  function openMenu(menu) {
    if (currentOpen && currentOpen !== menu) closeMenu(currentOpen);
    const btn = menu.querySelector('.project__action--has-menu');
    const list = menu.querySelector('.project__code-list');
    if (!btn || !list) return;
    btn.setAttribute('aria-expanded', 'true');
    list.hidden = false;
    currentOpen = menu;

    // ركز على أول عنصر للوصول بالكيبورد
    const firstItem = list.querySelector('a');
    if (firstItem) firstItem.focus({ preventScroll: true });
  }

  menus.forEach(menu => {
    const btn = menu.querySelector('.project__action--has-menu');
    const list = menu.querySelector('.project__code-list');
    if (!btn || !list) return;

    // فتح/إغلاق عند النقر على الزر
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeMenu(menu);
      else openMenu(menu);
    });

    // إغلاق عند اختيار عنصر
    list.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMenu(menu));
    });

    // كيبورد: Escape / الأسهم
    list.addEventListener('keydown', (e) => {
      const items = Array.from(list.querySelectorAll('a'));
      const idx = items.indexOf(document.activeElement);

      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(menu);
        btn.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = items[idx + 1] || items[0];
        next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = items[idx - 1] || items[items.length - 1];
        prev.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        items[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        items[items.length - 1]?.focus();
      }
    });
  });

  // إغلاق عند النقر خارج أي قائمة
  document.addEventListener('click', (e) => {
    if (currentOpen && !currentOpen.contains(e.target)) {
      closeMenu(currentOpen);
    }
  });

  // إغلاق عند Escape من أي مكان
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentOpen) {
      const btn = currentOpen.querySelector('.project__action--has-menu');
      closeMenu(currentOpen);
      btn?.focus();
    }
  });

  // إغلاق عند التمرير (لتجنب تعليق القائمة)
  window.addEventListener('scroll', () => {
    if (currentOpen) closeMenu(currentOpen);
  }, { passive: true });
})();