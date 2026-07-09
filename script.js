const LEADS_API_URL = window.LEADS_API_URL || 'https://sinitsyn-stroy-leads.mariyavkovaleva.workers.dev';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initScrollProgress();
  initHeroCounters();
  initProjectFilters();
  initPortfolio();
  initBestsellers();
  initScrollReveal();
  initHeroParallax();
  initModals();
  initGeodesy();
  initForms();
  initPhoneInputs();
  initSmoothScroll();
  initScrollToTopHotkey();
});

function initHeader() {
  const header = document.getElementById('header');
  const hero = document.querySelector('.hero');

  const onScroll = () => {
    const threshold = hero ? hero.offsetHeight * 0.1 : 80;
    header.classList.toggle('header--scrolled', window.scrollY > threshold);
    updateActiveNav();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

let revealObserver = null;

function initScrollReveal() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal, .section-header--stagger, .reveal-stagger');

  if (reducedMotion) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
  );

  observeRevealElements(document);
}

function observeRevealElements(root = document) {
  const targets = root.querySelectorAll('.reveal, .section-header--stagger, .reveal-stagger');

  if (!revealObserver) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  targets.forEach(el => {
    if (!el.classList.contains('visible')) {
      revealObserver.observe(el);
    }
  });
}

function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress__bar');
  if (!bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const update = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const max = scrollHeight - clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollTop / max : 0})`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initHeroCounters() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.hero__stat-num[data-count]').forEach(el => {
      el.textContent = Number(el.dataset.count).toLocaleString('ru-RU') + (el.dataset.suffix || '');
    });
    return;
  }

  const counters = document.querySelectorAll('.hero__stat-num[data-count]');
  counters.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('is-counting');
      animateCounter(el, parseInt(el.dataset.count, 10), () => el.classList.remove('is-counting'));
    }, 900 + i * 180);
  });
}

function initHeroParallax() {
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const onScroll = () => {
    heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

function animateCounter(el, target, onComplete) {
  const duration = 2200;
  const start = performance.now();

  const suffix = el.dataset.suffix || '';
  const formatCount = value => value.toLocaleString('ru-RU') + suffix;

  const step = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = formatCount(Math.floor(eased * target));
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = formatCount(target);
      if (onComplete) onComplete();
    }
  };

  requestAnimationFrame(step);
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animDuration = reducedMotion ? 0 : 380;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const toHide = [];
      const toShow = [];

      cards.forEach(card => {
        const type = card.dataset.type;
        const show = filter === 'all' || type === filter;
        if (show && card.classList.contains('hidden')) toShow.push(card);
        if (!show && !card.classList.contains('hidden')) toHide.push(card);
      });

      if (reducedMotion) {
        cards.forEach(card => {
          const show = filter === 'all' || card.dataset.type === filter;
          card.classList.toggle('hidden', !show);
        });
        return;
      }

      toHide.forEach(card => card.classList.add('is-leaving'));

      setTimeout(() => {
        toHide.forEach(card => {
          card.classList.add('hidden');
          card.classList.remove('is-leaving');
        });

        toShow.forEach((card, i) => {
          card.classList.remove('hidden');
          card.classList.add('is-entering');
          setTimeout(() => card.classList.remove('is-entering'), 50 + i * 70);
        });
      }, animDuration);
    });
  });
}

const portfolioProjects = [
  {
    title: 'Каркасный дом с террасой',
    location: 'Ленинградская область',
    type: 'Каркасный дом',
    area: '145 м²',
    year: '2024',
    desc: 'Одноэтажный дом с тёмным деревянным фасадом, панорамным остеклением и просторной террасой. Полный цикл работ под ключ.',
    images: ['1-1.jpg', '1-2.jpg', '1-3.jpg', '1-4.jpg', '1-5.jpg', '1-6.jpg', '1-7.jpg', '1-29.jpg', '1-32.jpg', '1-35.jpg', '1-38.jpg']
  },
  {
    title: 'Двухэтажный дом из бруса',
    location: 'Ленинградская область',
    type: 'Деревянный дом',
    area: '168 м²',
    year: '2024',
    desc: 'Двухэтажный дом с мансардными окнами, обшивкой из имитации бруса и металлочерепичной кровлей. Строительство, отделка фасада и чистовая внутренняя отделка под ключ.',
    images: [
      '2-.41.jpg', '2-.43.jpg', '2-.46.jpg', '2-.48.jpg', '2-.51.jpg', '2-.55.jpg', '2-.58.jpg',
      '3-.01.jpg', '3-.04.jpg', '3-.07.jpg', '3-.09.jpg', '3-.12.jpg', '3-.15.jpg', '3-.19.jpg', '3-.22.jpg', '3-.26.jpg'
    ]
  },
  {
    title: 'Barnhouse — парный проект',
    location: 'Ленинградская область',
    type: 'Каркасный дом',
    area: '2 × 85 м²',
    year: '2024',
    desc: 'Два одноэтажных дома в стиле barnhouse с тёмным фасадом и панорамным остеклением. Возведение на соседних участках.',
    images: ['4-1.jpg', '4-2.jpg', '4-3.jpg', '4-4.jpg', '4-5.jpg', '4-6.jpg']
  },
  {
    title: 'Газобетон, скандинавский стиль',
    location: 'Ленинградская область',
    type: 'Газобетонный дом',
    area: '156 м²',
    year: '2024',
    desc: 'Одноэтажный L-образный дом из газобетона с деревянными акцентами, плоской кровлей и террасой. Проектирование и строительство.',
    images: ['5-1.jpg', '5-2.jpg', '5-3.jpg', '5-4.jpg', '5-5.jpg', '5-6.jpg', '5-7.jpg', '5-8.jpg', '5-9.jpg', '5-10.jpg', '5-11.jpg', '5-12.jpg', '5-13.jpg']
  },
  {
    title: 'Кирпичный дом с террасой',
    location: 'Ленинградская область',
    type: 'Кирпичный дом',
    area: '192 м²',
    year: '2024',
    desc: 'Двухэтажный дом из кирпича с плоской кровлей, панорамными окнами и открытой террасой на втором этаже.',
    images: ['6-1.jpg', '6-2.jpg', '6-3.jpg', '6-4.jpg', '6-5.jpg', '6-6.jpg', '6-7.jpg', '6-8.jpg']
  },
  {
    title: 'Современный кирпичный дом',
    location: 'Ленинградская область',
    type: 'Кирпичный дом',
    area: '210 м²',
    year: '2023',
    desc: 'Архитектура в стиле модерн: тёмный кирпич, белые акценты, панорамное остекление и ландшафтный дизайн участка.',
    images: ['7-1.jpg', '7-2.jpg', '7-3.jpg', '7-4.jpg', '7-5.jpg']
  },
  {
    title: 'Газобетон с террасой',
    location: 'Ленинградская область',
    type: 'Газобетонный дом',
    area: '148 м²',
    year: '2024',
    desc: 'Одноэтажный дом из газобетона в скандинавском стиле с деревянной облицовкой, террасой и панорамными окнами.',
    images: ['8-1.jpg', '8-2.jpg', '8-3.jpg', '8-4.jpg', '8-5.jpg', '8-6.jpg']
  },
  {
    title: 'Фахверковый дом',
    location: 'Ленинградская область',
    type: 'Фахверковый дом',
    area: '175 м²',
    year: '2023',
    desc: 'Трёхэтажный фахверк с панорамным остеклением, открытыми балконами и видом на лес. Строительство под ключ.',
    images: ['9-1.jpg', '9-2.jpg']
  }
];

const ASSETS_VERSION = '4';

const bestsellerProjects = {
  chester: {
    title: 'Дом Честер',
    images: [
      'images/bestsellers/chester/01-main.png',
      'images/bestsellers/chester/02-front.png',
      'images/bestsellers/chester/03-side.png',
      'images/bestsellers/chester/04-side.png',
      'images/bestsellers/chester/05-side.png',
      'images/bestsellers/chester/06-plan.jpg',
      'images/bestsellers/chester/07-plan.jpg'
    ],
    planFrom: 5,
    estimate: 'documents/chester-96-passport-estimate.pdf'
  },
  provence: {
    title: 'Дом Прованс',
    images: [
      'images/bestsellers/provence/01-main.png',
      'images/bestsellers/provence/02-front.png',
      'images/bestsellers/provence/03-side.png',
      'images/bestsellers/provence/04-side.png',
      'images/bestsellers/provence/05-side.png',
      'images/bestsellers/provence/06-plan.png',
      'images/bestsellers/provence/07-plan.png'
    ],
    planFrom: 5,
    estimate: 'documents/provence-160-passport-estimate.pdf'
  }
};

function assetSrc(path) {
  return `${path}?v=${ASSETS_VERSION}`;
}

function portfolioImageSrc(filename) {
  return assetSrc(`images/${filename}`);
}

function createGalleryHTML(images, alt, extraClass = '', getSrc = portfolioImageSrc) {
  const slides = images
    .map(
      (file, i) =>
        `<img src="${getSrc(file)}" alt="${alt}" class="portfolio__slide${i === 0 ? ' active' : ''}" loading="${i === 0 ? 'eager' : 'lazy'}">`
    )
    .join('');

  const dots =
    images.length > 1
      ? `<div class="portfolio__dots">${images.map((_, i) => `<button type="button" class="portfolio__dot${i === 0 ? ' active' : ''}" aria-label="Фото ${i + 1}"></button>`).join('')}</div>`
      : '';

  const nav =
    images.length > 1
      ? `<button type="button" class="portfolio__nav portfolio__nav--prev" aria-label="Предыдущее фото"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
         <button type="button" class="portfolio__nav portfolio__nav--next" aria-label="Следующее фото"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`
      : '';

  return `<div class="portfolio__gallery ${extraClass}">${slides}${nav}${dots}</div>`;
}

function initGallery(gallery, { onChange } = {}) {
  const slides = [...gallery.querySelectorAll('.portfolio__slide')];
  if (slides.length <= 1) return;

  const dots = [...gallery.querySelectorAll('.portfolio__dot')];
  const prevBtn = gallery.querySelector('.portfolio__nav--prev');
  const nextBtn = gallery.querySelector('.portfolio__nav--next');
  let current = 0;
  let touchStartX = 0;

  const goTo = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    if (onChange) onChange(current);
  };

  prevBtn?.addEventListener('click', e => {
    e.stopPropagation();
    goTo(current - 1);
  });

  nextBtn?.addEventListener('click', e => {
    e.stopPropagation();
    goTo(current + 1);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', e => {
      e.stopPropagation();
      goTo(i);
    });
  });

  gallery.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  gallery.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) < 40) return;
    e.preventDefault();
    e.stopPropagation();
    goTo(diff > 0 ? current - 1 : current + 1);
  });

  return { goTo, getCurrent: () => current };
}

function initBestsellers() {
  document.querySelectorAll('[data-bestseller]').forEach(card => {
    const data = bestsellerProjects[card.dataset.bestseller];
    if (!data) return;

    const galleryHost = card.querySelector('.bestseller-card__gallery-host');
    if (galleryHost) {
      galleryHost.innerHTML = createGalleryHTML(
        data.images,
        data.title,
        'bestseller-gallery',
        assetSrc
      );
      galleryHost.removeAttribute('aria-hidden');

      const gallery = galleryHost.querySelector('.bestseller-gallery');
      gallery.querySelectorAll('.portfolio__slide').forEach((slide, index) => {
        if (index >= (data.planFrom ?? Number.MAX_SAFE_INTEGER)) {
          slide.classList.add('portfolio__slide--plan');
        }
      });
      initGallery(gallery);
    }

    card.querySelectorAll('[data-bestseller-estimate]').forEach(link => {
      if (data.estimate) link.href = assetSrc(data.estimate);
    });
  });
}

function initPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  grid.innerHTML = portfolioProjects
    .map((project, index) => `
        <article class="portfolio__item reveal" data-portfolio="${index}">
          ${createGalleryHTML(project.images, project.title)}
          <div class="portfolio__overlay">
            <span class="portfolio__location">${project.location}</span>
            <h3>${project.title}</h3>
            <p>${project.type} · ${project.area} · ${project.year}</p>
            ${project.images.length > 1 ? `<span class="portfolio__count">${project.images.length} фото</span>` : ''}
          </div>
        </article>
      `)
    .join('');

  grid.querySelectorAll('.portfolio__gallery').forEach(gallery => initGallery(gallery));
}

function initAccordion(root = document) {
  root.querySelectorAll('.accordion').forEach(accordion => {
    accordion.querySelectorAll('.accordion__item').forEach(item => {
      const trigger = item.querySelector('.accordion__trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        accordion.querySelectorAll('.accordion__item.is-open').forEach(openItem => {
          if (openItem === item) return;
          openItem.classList.remove('is-open');
          openItem.querySelector('.accordion__trigger')?.setAttribute('aria-expanded', 'false');
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  });
}

function getHoneypotHTML() {
  return '<input type="text" name="website" tabindex="-1" autocomplete="off" class="form-honeypot" aria-hidden="true">';
}

function getConsentCheckboxHTML() {
  return `
    ${getHoneypotHTML()}
    <label class="form-consent">
      <input type="checkbox" name="consent" required>
      <span>Даю согласие на обработку моих персональных данных</span>
    </label>
  `;
}

function initModals() {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  const dialog = modal.querySelector('.modal__dialog');
  const closeBtn = modal.querySelector('.modal__close');
  const backdrop = modal.querySelector('.modal__backdrop');

  const open = html => {
    content.innerHTML = html;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setupModalForm();
  };

  const close = () => {
    modal.classList.remove('active');
    dialog.classList.remove('modal__dialog--wide');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });

  document.querySelectorAll('[data-modal="consult"]').forEach(btn => {
    btn.addEventListener('click', () => {
      open(`
        <h3>Бесплатная консультация</h3>
        <p>Оставьте контакты — наш архитектор свяжется с вами в течение 30 минут и подготовит предварительный расчёт стоимости.</p>
        <form id="modalForm">
          <div class="form-group">
            <input type="text" name="name" placeholder="Ваше имя" required>
          </div>
          <div class="form-group">
            <input type="tel" name="phone" placeholder="8 (___) ___-__-__" required>
          </div>
          ${getConsentCheckboxHTML()}
          <button type="submit" class="btn btn--gold btn--full">Отправить заявку</button>
        </form>
      `);
    });
  });

  document.querySelectorAll('[data-modal="supervision"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const template = document.getElementById('supervisionDetail');
      if (!template) return;
      dialog.classList.add('modal__dialog--wide');
      open(template.innerHTML);
      initAccordion(content);
    });
  });

  document.querySelectorAll('[data-modal="supervision-team"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const template = document.getElementById('supervisionTeamDetail');
      if (!template) return;
      dialog.classList.add('modal__dialog--wide');
      open(template.innerHTML);
      initAccordion(content);
    });
  });

  document.querySelectorAll('[data-modal="privacy"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const template = document.getElementById('privacyPolicyDetail');
      if (!template) return;
      dialog.classList.add('modal__dialog--wide');
      open(template.innerHTML);
    });
  });

  document.querySelectorAll('[data-modal="offer"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const template = document.getElementById('publicOfferDetail');
      if (!template) return;
      dialog.classList.add('modal__dialog--wide');
      open(template.innerHTML);
    });
  });

  document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.project;
      open(`
        <h3>Проект «${name}»</h3>
        <p>Хотите получить подробную смету и планировку проекта «${name}»? Оставьте заявку — мы пришлём полный комплект документов.</p>
        <form id="modalForm">
          <div class="form-group">
            <input type="text" name="name" placeholder="Ваше имя" required>
          </div>
          <div class="form-group">
            <input type="tel" name="phone" placeholder="8 (___) ___-__-__" required>
          </div>
          <input type="hidden" name="project" value="${name}">
          ${getConsentCheckboxHTML()}
          <button type="submit" class="btn btn--gold btn--full">Получить расчёт</button>
        </form>
      `);
    });
  });

  document.querySelectorAll('[data-portfolio]').forEach(item => {
    item.addEventListener('click', () => {
      const data = portfolioProjects[parseInt(item.dataset.portfolio, 10)];
      if (!data) return;

      const galleryId = `modalGallery-${Date.now()}`;
      open(`
        <div id="${galleryId}">
          ${createGalleryHTML(data.images, data.title, 'portfolio__gallery--modal')}
        </div>
        <span style="font-size:0.7rem;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--color-gold);">${data.location}</span>
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <div style="display:flex;gap:24px;margin:20px 0 28px;font-size:0.9rem;color:var(--color-text-light);flex-wrap:wrap;">
          <span>${data.type}</span>
          <span>${data.area}</span>
          <span>${data.year}</span>
        </div>
        <button class="btn btn--gold btn--full" data-modal="consult" onclick="document.getElementById('modal').classList.remove('active');document.body.style.overflow='';setTimeout(()=>document.querySelector('[data-modal=consult]').click(),300)">Хочу такой же дом</button>
      `);

      const modalGallery = document.getElementById(galleryId)?.querySelector('.portfolio__gallery');
      if (modalGallery) initGallery(modalGallery);
    });
  });
}

function initGeodesy() {
  const geodesySection = document.getElementById('geodesy');
  if (geodesySection) {
    initAccordion(geodesySection);
  }

  document.querySelectorAll('[data-geodesy-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      const form = document.getElementById('geodesyForm');
      if (!form) return;

      const select = form.querySelector('[name="service"]');
      if (select) select.value = btn.dataset.geodesyService;

      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.classList.add('geodesy__form--highlight');
      setTimeout(() => form.classList.remove('geodesy__form--highlight'), 1200);

      const nameInput = form.querySelector('[name="name"]');
      if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
    });
  });
}

function setupModalForm() {
  const form = document.getElementById('modalForm');
  if (!form) return;
  if (!form.dataset.submitBound) {
    form.dataset.submitBound = '1';
    form.addEventListener('submit', handleFormSubmit);
  }
  initPhoneInputs(form);
}

const PHONE_PREFIX_8 = '8 (';
const PHONE_PREFIX_PLUS7 = '+7 (';

function initPhoneInputs(root = document) {
  root.querySelectorAll('input[type="tel"][name="phone"]').forEach(bindPhoneInput);
}

function bindPhoneInput(input) {
  if (input.dataset.phoneBound) return;
  input.dataset.phoneBound = '1';
  input.setAttribute('inputmode', 'numeric');
  input.setAttribute('autocomplete', 'tel');

  input.addEventListener('focus', () => {
    if (!extractPhoneDigits(input.value)) {
      input.value = PHONE_PREFIX_8;
      setPhoneCaret(input, input.value.length);
    }
  });

  input.addEventListener('beforeinput', e => {
    if (e.inputType === 'insertFromPaste') return;
    if (e.inputType?.startsWith('delete')) return;
    if (e.data == null) return;
    if (e.data === '+' && input.selectionStart <= 1) return;
    if (/^\d$/.test(e.data)) return;
    e.preventDefault();
  });

  input.addEventListener('paste', e => {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
    if (!pasted) return;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? 0;
    input.value = input.value.slice(0, start) + pasted + input.value.slice(end);
    applyPhoneMask(input);
    setPhoneCaret(input, input.value.length);
  });

  input.addEventListener('input', () => {
    applyPhoneMask(input);
  });

  input.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const navKeys = ['Tab', 'Escape', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (navKeys.includes(e.key)) return;

    if (e.key === 'Backspace' || e.key === 'Delete') {
      const minLength = input.value.startsWith('+7') ? PHONE_PREFIX_PLUS7.length : PHONE_PREFIX_8.length;
      if (input.selectionStart < minLength && input.selectionStart === input.selectionEnd) {
        e.preventDefault();
      }
      return;
    }

    if (e.key === '+' && input.selectionStart <= 1) return;
    if (/^\d$/.test(e.key)) return;

    e.preventDefault();
  });

  input.addEventListener('blur', () => {
    const digits = extractPhoneDigits(input.value);
    if (digits.length <= 1) {
      input.value = '';
    }
  });
}

function extractPhoneDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function applyPhoneMask(input) {
  const raw = input.value;
  const digitsOnly = extractPhoneDigits(raw);
  const usePlus7 = raw.trimStart().startsWith('+') || (digitsOnly.startsWith('7') && !digitsOnly.startsWith('8'));

  if (usePlus7) {
    let digits = digitsOnly;
    if (digits.startsWith('8')) digits = `7${digits.slice(1)}`;
    if (!digits.startsWith('7')) digits = `7${digits}`;
    digits = digits.slice(0, 11);
    input.value = formatPhoneParts('+7', digits.slice(1));
    return;
  }

  let digits = digitsOnly;
  if (digits.startsWith('7')) digits = `8${digits.slice(1)}`;
  if (!digits.startsWith('8')) digits = `8${digits}`;
  digits = digits.slice(0, 11);
  input.value = formatPhoneParts('8', digits.slice(1));
}

function formatPhoneParts(prefix, localDigits) {
  const d = localDigits;

  if (d.length === 0) {
    return prefix === '+7' ? PHONE_PREFIX_PLUS7 : PHONE_PREFIX_8;
  }

  let result = `${prefix} (${d.slice(0, 3)}`;
  if (d.length < 3) return result;

  result += `) ${d.slice(3, 6)}`;
  if (d.length < 6) return result;

  result += `-${d.slice(6, 8)}`;
  if (d.length < 8) return result;

  result += `-${d.slice(8, 10)}`;
  return result;
}

function setPhoneCaret(input, position) {
  requestAnimationFrame(() => {
    input.setSelectionRange(position, position);
  });
}

function isPhoneComplete(value) {
  return extractPhoneDigits(value).length === 11;
}

function initForms() {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }

  const geodesyForm = document.getElementById('geodesyForm');
  if (geodesyForm) {
    geodesyForm.addEventListener('submit', handleFormSubmit);
  }
}

function getFormSource(form) {
  if (form.id === 'geodesyForm') return 'Геодезия';
  if (form.id === 'contactForm') return 'Заказать звонок';
  if (form.project?.value) return `Проект «${form.project.value}»`;
  return 'Консультация';
}

function closeModalIfOpen() {
  const modal = document.getElementById('modal');
  if (modal?.classList.contains('active')) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;

  if (form.website?.value?.length > 0) {
    form.reset();
    showToast('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
    return;
  }

  if (!isPhoneComplete(form.phone?.value)) {
    showToast('Введите номер телефона полностью');
    form.phone?.focus();
    return;
  }

  const submitBtn = form.querySelector('[type="submit"]');
  const originalText = submitBtn?.textContent;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
  }

  const payload = {
    name: form.name?.value?.trim() || '',
    phone: form.phone?.value?.trim() || '',
    project: form.project?.value?.trim() || '',
    service: form.service?.value?.trim() || '',
    message: form.message?.value?.trim() || '',
    source: getFormSource(form),
    website: form.website?.value?.trim() || '',
  };

  try {
    if (LEADS_API_URL.includes('ВАШ-АККАУНТ')) {
      throw new Error('Укажите URL Cloudflare Worker в index.html');
    }

    const response = await fetch(LEADS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
      throw new Error(data.error || data.details?.telegram || data.details?.email || 'Не удалось отправить заявку');
    }

    closeModalIfOpen();
    form.reset();
    if (data.warning) {
      showToast('Заявка принята в Telegram. Письмо пока не отправлено — настройте почтовый relay.');
    } else {
      showToast('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
    }
  } catch (error) {
    const message = error.message === 'Failed to fetch'
      ? 'Сервер заявок недоступен. Позвоните нам: 8 (800) 444 46 48'
      : (error.message || 'Не удалось отправить заявку. Позвоните нам: 8 (800) 444 46 48');
    showToast(message);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  toastMessage.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

function initScrollToTopHotkey() {
  document.addEventListener('keydown', e => {
    if (e.code !== 'KeyC') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.repeat) return;

    const target = e.target;
    if (target instanceof HTMLElement) {
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (target.isContentEditable) return;
    }

    e.preventDefault();

    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    if (nav?.classList.contains('open')) {
      nav.classList.remove('open');
      burger?.classList.remove('active');
      document.body.style.overflow = '';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
