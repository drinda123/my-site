(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const html = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ======================================================================
     ДАННЫЕ
     ====================================================================== */
  const CLEANING_FEE = 2500;
  const GUEST_MIN = 1;
  const GUEST_MAX = 4;

  const HOUSES = {
    moss: {
      index: '01',
      name: 'Мох',
      kicker: 'Дом 01 · для двоих',
      tagline: 'Для двоих в глубине леса',
      price: 12900,
      guests: 2,
      area: 42,
      bedrooms: 1,
      image: 'assets/art/house-moss.svg',
      alt: 'Шале «Мох» с тёплым светом в окнах среди мшистых сосен',
      description: 'Компактное шале, спрятанное среди мхов и старых сосен. Здесь просыпаешься под шум крон, пьёшь кофе у огромного окна и не думаешь о времени. Идеально для побега вдвоём.',
      specs: [
        ['users', 'до 2 гостей'],
        ['area', '42 м²'],
        ['bed', '1 спальня'],
        ['pin', '5 минут до озера']
      ],
      amenities: [
        'Панорамное окно в лес',
        'Чугунная ванна у окна',
        'Терраса с качелями',
        'Кухня и кофе-станция',
        'Камин',
        'Wi-Fi'
      ]
    },
    pine: {
      index: '02',
      name: 'Сосна',
      kicker: 'Дом 02 · для семьи',
      tagline: 'Для семьи у соснового бора',
      price: 18500,
      guests: 4,
      area: 68,
      bedrooms: 2,
      image: 'assets/art/house-pine.svg',
      alt: 'Шале «Сосна» на опушке соснового бора',
      description: 'Просторное шале на опушке: две спальни, большой обеденный стол и камин, вокруг которого так хорошо собираться вечером. От террасы начинается сосновая тропа к озеру.',
      specs: [
        ['users', 'до 4 гостей'],
        ['area', '68 м²'],
        ['bed', '2 спальни'],
        ['pin', '7 минут до озера']
      ],
      amenities: [
        'Две спальни',
        'Камин',
        'Баня на дровах',
        'Терраса с барбекю',
        'Детская кроватка по запросу',
        'Можно с собакой'
      ]
    },
    lake: {
      index: '03',
      name: 'Озеро',
      kicker: 'Дом 03 · у воды',
      tagline: 'Прямо у воды, с панорамной сауной',
      price: 22900,
      guests: 4,
      area: 74,
      bedrooms: 2,
      image: 'assets/art/house-lake.svg',
      alt: 'Шале «Озеро» с панорамными окнами и пристанью прямо у воды',
      description: 'Самый большой дом на берегу: широкие окна выходят прямо на шхеры, а из гостиной — выход к своей пристани. Утром кофе на пирсе, вечером — сауна с видом на закат.',
      specs: [
        ['users', 'до 4 гостей'],
        ['area', '74 м²'],
        ['bed', '2 спальни'],
        ['pin', '0 минут до воды']
      ],
      amenities: [
        'Своя пристань',
        'Панорамная сауна',
        'Панорамные окна в воду',
        'Купель',
        'Лодка и сапборды',
        'Можно с собакой'
      ]
    },
    fog: {
      index: '04',
      name: 'Туман',
      kicker: 'Дом 04 · тихий мыс',
      tagline: 'Уединённый мыс для двоих',
      price: 15900,
      guests: 2,
      area: 48,
      bedrooms: 1,
      image: 'assets/art/house-fog.svg',
      alt: 'Шале «Туман» на скалистом мысу в вечернем тумане',
      description: 'Маленький дом на скалистом мысу, где по утрам облака спускаются прямо к террасе. Минимум лишнего: тёплый свет, большая кровать, окно во всю стену и ощущение, что весь лес — ваш.',
      specs: [
        ['users', 'до 2 гостей'],
        ['area', '48 м²'],
        ['bed', '1 спальня'],
        ['pin', '4 минуты до озера']
      ],
      amenities: [
        'Окно в скалу',
        'Кровать с видом на лес',
        'Хаммам',
        'Приватная терраса',
        'Кухня и кофе-станция',
        'Wi-Fi'
      ]
    }
  };

  const DAYS = {
    morning: {
      kicker: '08:00 · Утро',
      title: 'Кофе и туман',
      text: 'Просыпаетесь от света, а не от будильника. Завтрак уже ждёт: сырники, карельские ягоды и кофе из турки. Можно накрыть на террасе и смотреть, как туман поднимается над водой.',
      tags: ['Завтрак включён', 'Сырники и ягоды', 'Кофе из турки'],
      image: 'assets/art/day-morning.svg',
      alt: 'Завтрак у панорамного окна: кофе, сырники и ягоды'
    },
    forest: {
      kicker: '11:00 · Лес',
      title: 'Тропа без цели',
      text: 'Три маршрута — от двух до девяти километров. К смотровой над шхерами, к старой сосне или просто по мшистому берегу. Карта, термос и дождевики уже лежат у двери.',
      tags: ['3 маршрута', 'Карта и термос в доме', 'Тропа от порога'],
      image: 'assets/art/day-forest.svg',
      alt: 'Мшистая лесная тропа среди высоких сосен'
    },
    water: {
      kicker: '15:00 · Озеро',
      title: 'Озеро без слов',
      text: 'Пристань, сапборды и лодка ждут у воды. Можно уйти далеко по шхерам, а можно просто сидеть на пирсе с чашкой кофе и смотреть, как ветер меняет рисунок волн.',
      tags: ['Сапборды и лодка', 'Своя пристань', 'Полотенца в доме'],
      image: 'assets/art/day-water.svg',
      alt: 'Деревянный пирс, сапборд, шляпа и чашка кофе на озере'
    },
    evening: {
      kicker: '19:00 · Вечер',
      title: 'Баня и звёзды',
      text: 'Баня на дровах топится к вечеру. После пара — купель, травяной чай и небо, в котором видно всё. Если захочется продолжения, рядом всегда есть костёр.',
      tags: ['Баня на дровах', 'Купель', 'Травяной чай'],
      image: 'assets/art/day-evening.svg',
      alt: 'Вечер у бани: звёзды, тёплый свет, купель и костёр'
    }
  };

  /* ======================================================================
     УТИЛИТЫ
     ====================================================================== */
  const pad = (n) => String(n).padStart(2, '0');
  const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const parseISO = (iso) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(y, m - 1, d, 12, 0, 0, 0);
    return Number.isNaN(date.getTime()) ? null : date;
  };
  const addDays = (date, days) => {
    const next = new Date(date.getTime());
    next.setDate(next.getDate() + days);
    return next;
  };
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  const todayISO = toISO(today);

  function plural(n, forms) {
    const n10 = Math.abs(n) % 10;
    const n100 = Math.abs(n) % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
    return forms[2];
  }
  const nightsLabel = (n) => `${n} ${plural(n, ['ночь', 'ночи', 'ночей'])}`;
  const guestsLabel = (n) => `${n} ${plural(n, ['гость', 'гостя', 'гостей'])}`;
  const guestsGenLabel = (n) => `${n} ${plural(n, ['гостя', 'гостей', 'гостей'])}`;
  function formatPrice(value) {
    return `${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u00A0₽`;
  }

  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function formatDateRange(inISO, outISO) {
    const a = parseISO(inISO);
    const b = parseISO(outISO);
    if (!a || !b) return '—';
    const sameYear = a.getFullYear() === b.getFullYear();
    const sameMonth = sameYear && a.getMonth() === b.getMonth();
    if (sameMonth) return `${a.getDate()}–${b.getDate()} ${MONTHS_GEN[b.getMonth()]}`;
    const left = `${a.getDate()} ${MONTHS_GEN[a.getMonth()]}${sameYear ? '' : ` ${a.getFullYear()}`}`;
    const right = `${b.getDate()} ${MONTHS_GEN[b.getMonth()]} ${b.getFullYear()}`;
    return `${left} — ${right}`;
  }

  function minNightsFor(date) {
    const month = date.getMonth();
    return month >= 5 && month <= 8 ? 2 : 1;
  }

  function defaultDates() {
    let start = new Date(today.getFullYear(), 5, 12, 12, 0, 0, 0);
    if (start < addDays(today, 10)) start = new Date(today.getFullYear() + 1, 5, 12, 12, 0, 0, 0);
    return { checkin: toISO(start), checkout: toISO(addDays(start, 3)) };
  }

  /* ======================================================================
     СОСТОЯНИЕ
     ====================================================================== */
  const firstDates = defaultDates();
  const state = {
    view: 'details',
    checkin: firstDates.checkin,
    checkout: firstDates.checkout,
    guests: 2,
    houseId: 'moss',
    houseNotice: '',
    currentHouseId: 'moss',
    lead: null
  };

  /* ======================================================================
     ШАПКА, МОБИЛЬНОЕ МЕНЮ, SCROLL
     ====================================================================== */
  const header = $('.site-header');
  const menuBtn = $('#menu-btn');
  const mobileMenu = $('#mobile-menu');
  const mainEl = $('#main');
  const footerEl = $('.site-footer');
  let menuOpen = false;
  let scrollTicking = false;

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  onScroll();

  function setMobileMenu(open, returnFocus = true) {
    if (menuOpen === open) return;
    menuOpen = open;
    html.classList.toggle('menu-open', open);
    menuBtn.classList.toggle('is-active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.inert = !open;
    mainEl.inert = open;
    footerEl.inert = open;
    if (open) {
      const firstLink = $('a', mobileMenu);
      window.setTimeout(() => {
        if (menuOpen && firstLink) firstLink.focus({ preventScroll: true });
      }, 120);
    } else if (returnFocus && window.matchMedia('(max-width: 980px)').matches) {
      menuBtn.focus({ preventScroll: true });
    }
  }

  menuBtn.addEventListener('click', () => setMobileMenu(!menuOpen, false));
  mobileMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) setMobileMenu(false, false);
  });
  $('.site-header .logo').addEventListener('click', () => {
    if (menuOpen) setMobileMenu(false, false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen && !bookingDialog.open && !houseDialog.open) {
      setMobileMenu(false);
    }
  });
  window.addEventListener('resize', () => {
    if (menuOpen && window.innerWidth > 980) setMobileMenu(false, false);
  });

  // Подсветка активного раздела в меню
  const navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const navSections = navLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);
    const visibleNavSections = new Set();
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleNavSections.add(entry.target.id);
        else visibleNavSections.delete(entry.target.id);
      });
      const activeId = visibleNavSections.values().next().value || '';
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
      });
    }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
    navSections.forEach((section) => navObserver.observe(section));
  }

  // Плавное появление блоков
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ======================================================================
     ДИАЛОГИ
     ====================================================================== */
  const bookingDialog = $('#booking-dialog');
  const houseDialog = $('#house-dialog');

  function syncModalState() {
    const anyOpen = $$('dialog[open]').length > 0;
    html.classList.toggle('modal-open', anyOpen);
  }
  function openDialog(dialog) {
    if (dialog.open) return;
    if (typeof dialog.showModal === 'function') {
      try { dialog.showModal(); } catch (_) { dialog.setAttribute('open', ''); }
    } else {
      dialog.setAttribute('open', '');
    }
    syncModalState();
  }
  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === 'function') {
      try { dialog.close(); } catch (_) { dialog.removeAttribute('open'); }
    } else {
      dialog.removeAttribute('open');
    }
    syncModalState();
  }
  [bookingDialog, houseDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener('close', syncModalState);
  });

  /* ======================================================================
     ОПИСАНИЕ ДОМА
     ====================================================================== */
  const houseDialogImage = $('#house-dialog-image');
  const houseDialogKicker = $('#house-dialog-kicker');
  const houseDialogTitle = $('#house-dialog-title');
  const houseDialogTagline = $('#house-dialog-tagline');
  const houseDialogDesc = $('#house-dialog-desc');
  const houseDialogSpecs = $('#house-dialog-specs');
  const houseDialogAmenities = $('#house-dialog-amenities');
  const houseDialogPrice = $('#house-dialog-price');

  function openHouseDialog(id) {
    const house = HOUSES[id];
    if (!house) return;
    state.currentHouseId = id;
    houseDialogImage.src = house.image;
    houseDialogImage.alt = house.alt;
    houseDialogKicker.textContent = house.kicker;
    houseDialogTitle.textContent = house.name;
    houseDialogTagline.textContent = house.tagline;
    houseDialogDesc.textContent = house.description;
    houseDialogPrice.textContent = formatPrice(house.price);
    houseDialogSpecs.innerHTML = house.specs.map(([icon, label]) =>
      `<span class="house-modal__spec"><svg class="icon" aria-hidden="true"><use href="#i-${icon}"></use></svg>${label}</span>`
    ).join('');
    houseDialogAmenities.innerHTML = house.amenities.map((item) =>
      `<li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg><span>${item}</span></li>`
    ).join('');
    if (menuOpen) setMobileMenu(false, false);
    openDialog(houseDialog);
  }

  /* ======================================================================
     БРОНИРОВАНИЕ
     ====================================================================== */
  const bookingForm = $('#booking-form');
  const contactForm = $('#contact-form');
  const checkinInput = $('#booking-checkin');
  const checkoutInput = $('#booking-checkout');
  const dateErrorEl = $('#date-error');
  const guestsCountEl = $('#guests-count');
  const guestStepButtons = $$('[data-guests-step]');
  const houseOptionsEl = $('#house-options');
  const summaryLabelEl = $('#booking-summary-label');
  const summaryNoteEl = $('#booking-summary-note');
  const totalEl = $('#booking-total');
  const nameInput = $('#contact-name');
  const phoneInput = $('#contact-phone');
  const commentInput = $('#contact-comment');
  const consentInput = $('#contact-consent');
  const contactSubmitBtn = $('#contact-form button[type="submit"]');

  checkinInput.setAttribute('aria-describedby', 'date-error');
  checkoutInput.setAttribute('aria-describedby', 'date-error');
  const errorMap = {
    name: [nameInput, $('[data-error-for="name"]')],
    phone: [phoneInput, $('[data-error-for="phone"]')],
    consent: [consentInput, $('[data-error-for="consent"]')]
  };
  Object.entries(errorMap).forEach(([key, [input, errorEl]]) => {
    if (!errorEl) return;
    errorEl.id = `contact-${key}-error`;
    input.setAttribute('aria-describedby', errorEl.id);
  });

  function dateValidation() {
    if (!state.checkin || !state.checkout) {
      return { ok: false, message: 'Выберите дату заезда и дату выезда.' };
    }
    const a = parseISO(state.checkin);
    const b = parseISO(state.checkout);
    if (!a || !b) return { ok: false, message: 'Проверьте даты заезда и выезда.' };
    if (a < today) {
      return { ok: false, message: 'Дата заезда уже прошла — выберите день начиная с сегодняшнего.' };
    }
    if (b <= a) {
      return { ok: false, message: 'Дата выезда должна быть позже даты заезда.' };
    }
    const nights = Math.round((b.getTime() - a.getTime()) / 86400000);
    const minNights = minNightsFor(a);
    if (nights < minNights) {
      return { ok: false, message: `В этот сезон минимальный заезд — ${nightsLabel(minNights)}.` };
    }
    return { ok: true, nights };
  }

  function showDateError(message) {
    dateErrorEl.textContent = message;
    dateErrorEl.hidden = false;
    checkinInput.setAttribute('aria-invalid', 'true');
    checkoutInput.setAttribute('aria-invalid', 'true');
  }
  function clearDateError() {
    dateErrorEl.hidden = true;
    dateErrorEl.textContent = '';
    checkinInput.removeAttribute('aria-invalid');
    checkoutInput.removeAttribute('aria-invalid');
  }

  function syncDateInputs() {
    checkinInput.min = todayISO;
    checkinInput.value = state.checkin || '';
    const a = parseISO(state.checkin);
    let minCheckoutISO = toISO(addDays(today, 1));
    if (a && a >= today) minCheckoutISO = toISO(addDays(a, minNightsFor(a)));
    checkoutInput.min = minCheckoutISO;
    checkoutInput.value = state.checkout || '';
  }

  function syncGuests() {
    guestsCountEl.textContent = String(state.guests);
    guestStepButtons.forEach((button) => {
      const step = Number(button.dataset.guestsStep);
      button.disabled = step < 0 ? state.guests <= GUEST_MIN : state.guests >= GUEST_MAX;
    });
  }

  function renderHouseOptions() {
    houseOptionsEl.innerHTML = Object.entries(HOUSES).map(([id, house]) => {
      const disabled = state.guests > house.guests;
      const checked = state.houseId === id && !disabled;
      const title = disabled ? `В доме «${house.name}» комфортно до ${house.guests} гостей` : house.tagline;
      return `<label class="house-option" title="${title}">
        <input type="radio" name="house" value="${id}"${checked ? ' checked' : ''}${disabled ? ' disabled' : ''}>
        <span class="house-option__body">
          <span class="house-option__title">${house.name}<small>до ${house.guests} гостей · ${house.area} м²</small></span>
          <span class="house-option__price">${formatPrice(house.price)}<small>за ночь</small></span>
        </span>
      </label>`;
    }).join('');
  }

  function bookingTotals() {
    const validation = dateValidation();
    if (!validation.ok) return null;
    const house = HOUSES[state.houseId];
    if (!house) return null;
    const nights = validation.nights;
    const stay = nights * house.price;
    return { nights, house, stay, total: stay + CLEANING_FEE };
  }

  function refreshBookingUI() {
    const validation = dateValidation();
    if (validation.ok) clearDateError(); else showDateError(validation.message);

    const totals = validation.ok ? bookingTotals() : null;
    if (!totals) {
      summaryLabelEl.textContent = 'Выберите корректные даты';
      summaryNoteEl.textContent = 'Стоимость появится сразу после выбора дат';
      totalEl.textContent = '—';
      return;
    }
    const { nights, house, total } = totals;
    summaryLabelEl.textContent = `${nightsLabel(nights)} · «${house.name}» · ${guestsLabel(state.guests)}`;
    summaryNoteEl.textContent = state.houseNotice || 'Завтраки, дрова и постель включены';
    totalEl.textContent = formatPrice(total);
  }

  function updateRecap() {
    const totals = bookingTotals();
    if (!totals) return;
    $('#recap-dates').textContent = formatDateRange(state.checkin, state.checkout);
    $('#recap-house').textContent = `«${totals.house.name}»`;
    $('#recap-guests').textContent = guestsLabel(state.guests);
    $('#recap-total').textContent = formatPrice(totals.total);
  }

  function setBookingView(view) {
    state.view = view;
    $$('[data-booking-view]', bookingDialog).forEach((section) => {
      section.hidden = section.dataset.bookingView !== view;
    });
    $$('[data-step-indicator]', bookingDialog).forEach((indicator) => {
      const step = Number(indicator.dataset.stepIndicator);
      const active = (view === 'details' && step === 1) || (view === 'contact' && step === 2) || (view === 'success' && step === 3);
      const done = (view === 'contact' && step === 1) || (view === 'success' && step < 3);
      indicator.classList.toggle('is-active', active);
      indicator.classList.toggle('is-done', done);
    });
    const inner = $('.modal__inner', bookingDialog);
    if (inner) inner.scrollTop = 0;
    if (view === 'contact') updateRecap();
    if (view === 'details') refreshBookingUI();
  }

  function ensureValidDefaults() {
    const validation = dateValidation();
    if (!validation.ok) {
      const dates = defaultDates();
      state.checkin = dates.checkin;
      state.checkout = dates.checkout;
    }
  }

  function ensureHouseFitsGuests() {
    const house = HOUSES[state.houseId];
    if (house && state.guests <= house.guests) return false;
    const replacementId = Object.keys(HOUSES).find((id) => HOUSES[id].guests >= state.guests);
    if (replacementId) {
      state.houseId = replacementId;
      return true;
    }
    return false;
  }

  function openBooking(options = {}) {
    ensureValidDefaults();
    state.houseNotice = '';

    if (options.resetDates) {
      const dates = defaultDates();
      state.checkin = dates.checkin;
      state.checkout = dates.checkout;
      state.guests = 2;
      state.houseId = 'moss';
    }

    if (options.house && HOUSES[options.house]) {
      const wanted = HOUSES[options.house];
      if (state.guests > wanted.guests) {
        state.guests = wanted.guests;
        state.houseNotice = `Для дома «${wanted.name}» максимум ${wanted.guests} гостей — выбрали ${state.guests}.`;
      }
      state.houseId = options.house;
    } else {
      if (ensureHouseFitsGuests()) {
        const house = HOUSES[state.houseId];
        state.houseNotice = `Для ${guestsGenLabel(state.guests)} подошёл дом «${house.name}».`;
      }
    }

    if (menuOpen) setMobileMenu(false, false);
    syncDateInputs();
    syncGuests();
    renderHouseOptions();
    setBookingView('details');
    openDialog(bookingDialog);
  }

  // Шаги и даты
  checkinInput.addEventListener('change', () => {
    state.checkin = checkinInput.value;
    const a = parseISO(state.checkin);
    if (a && a >= today) {
      const minCheckout = addDays(a, minNightsFor(a));
      const currentOut = parseISO(state.checkout);
      if (!currentOut || currentOut < minCheckout) state.checkout = toISO(minCheckout);
    }
    state.houseNotice = '';
    syncDateInputs();
    refreshBookingUI();
  });
  checkoutInput.addEventListener('change', () => {
    state.checkout = checkoutInput.value;
    state.houseNotice = '';
    refreshBookingUI();
  });

  guestStepButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.guestsStep);
      const nextGuests = Math.min(GUEST_MAX, Math.max(GUEST_MIN, state.guests + step));
      if (nextGuests === state.guests) return;
      state.guests = nextGuests;
      state.houseNotice = '';
      const previousHouse = HOUSES[state.houseId];
      if (ensureHouseFitsGuests()) {
        const house = HOUSES[state.houseId];
        state.houseNotice = `Для ${guestsGenLabel(state.guests)} выбрали «${house.name}»: в «${previousHouse.name}» комфортно до ${previousHouse.guests} гостей.`;
      }
      syncGuests();
      renderHouseOptions();
      refreshBookingUI();
    });
  });

  houseOptionsEl.addEventListener('change', (event) => {
    const input = event.target.closest('input[name="house"]');
    if (!input) return;
    state.houseId = input.value;
    state.houseNotice = '';
    refreshBookingUI();
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const validation = dateValidation();
    if (!validation.ok) {
      showDateError(validation.message);
      (state.checkin && parseISO(state.checkin) >= today ? checkoutInput : checkinInput).focus();
      return;
    }
    if (!HOUSES[state.houseId] || state.guests > HOUSES[state.houseId].guests) {
      state.houseNotice = 'Выберите дом, подходящий для вашей компании.';
      refreshBookingUI();
      return;
    }
    updateRecap();
    setBookingView('contact');
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 80);
  });

  $('[data-booking-back]', bookingDialog).addEventListener('click', () => {
    setBookingView('details');
    window.setTimeout(() => checkinInput.focus({ preventScroll: true }), 60);
  });

  /* ======================================================================
     ФОРМА КОНТАКТОВ
     ====================================================================== */
  function setFieldError(key, message) {
    const pair = errorMap[key];
    if (!pair) return;
    const [input, errorEl] = pair;
    const wrapper = key === 'consent' ? input.closest('.checkbox') : input.closest('.field');
    if (wrapper) wrapper.classList.add('has-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    input.setAttribute('aria-invalid', 'true');
  }
  function clearFieldError(key) {
    const pair = errorMap[key];
    if (!pair) return;
    const [input, errorEl] = pair;
    const wrapper = key === 'consent' ? input.closest('.checkbox') : input.closest('.field');
    if (wrapper) wrapper.classList.remove('has-error');
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }
    input.removeAttribute('aria-invalid');
  }
  function clearContactErrors() {
    Object.keys(errorMap).forEach(clearFieldError);
  }

  function formatPhone(value) {
    let digits = String(value).replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = `7${digits.slice(1)}`;
    else if (digits[0] !== '7') digits = `7${digits}`;
    digits = digits.slice(0, 11);
    let result = '+7';
    if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
    if (digits.length >= 5) result += `) ${digits.slice(4, 7)}`;
    if (digits.length >= 8) result += `-${digits.slice(7, 9)}`;
    if (digits.length >= 10) result += `-${digits.slice(9, 11)}`;
    return result;
  }

  phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
    clearFieldError('phone');
  });
  nameInput.addEventListener('input', () => clearFieldError('name'));
  consentInput.addEventListener('change', () => clearFieldError('consent'));

  function validateContactForm() {
    clearContactErrors();
    let firstInvalid = null;

    if (nameInput.value.trim().length < 2) {
      setFieldError('name', 'Пожалуйста, укажите имя — минимум 2 буквы.');
      firstInvalid = firstInvalid || nameInput;
    }
    phoneInput.value = formatPhone(phoneInput.value);
    const digits = phoneInput.value.replace(/\D/g, '');
    if (digits.length !== 11 || digits[0] !== '7') {
      setFieldError('phone', 'Введите номер полностью: +7 (___) ___-__-__.');
      firstInvalid = firstInvalid || phoneInput;
    }
    if (!consentInput.checked) {
      setFieldError('consent', 'Нужно согласие на обработку персональных данных.');
      firstInvalid = firstInvalid || consentInput;
    }
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return false;
    }
    return true;
  }

  function capitalizeWord(value) {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateContactForm()) return;
    const totals = bookingTotals();
    if (!totals) {
      setBookingView('details');
      return;
    }
    const firstName = capitalizeWord(nameInput.value.trim().split(/\s+/)[0]);
    const lead = {
      number: `TH-${1000 + Math.floor(Math.random() * 9000)}`,
      name: firstName,
      phone: phoneInput.value,
      comment: commentInput.value.trim(),
      checkin: state.checkin,
      checkout: state.checkout,
      nights: totals.nights,
      houseId: state.houseId,
      houseName: totals.house.name,
      guests: state.guests,
      stay: totals.stay,
      cleaning: CLEANING_FEE,
      total: totals.total
    };
    state.lead = lead;

    $('#success-number').textContent = `№ ${lead.number}`;
    $('#success-name').textContent = lead.name;
    $('#success-phone').textContent = lead.phone;
    $('#success-dates').textContent = `${formatDateRange(lead.checkin, lead.checkout)} · ${nightsLabel(lead.nights)}`;
    $('#success-house').textContent = `«${lead.houseName}» · ${guestsLabel(lead.guests)}`;
    $('#success-stay').textContent = formatPrice(lead.stay);
    $('#success-total').textContent = formatPrice(lead.total);

    setBookingView('success');
    window.setTimeout(() => {
      const heading = $('h2', $('[data-booking-view="success"]', bookingDialog));
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }, 80);
  });

  $('[data-book-another]', bookingDialog).addEventListener('click', () => {
    setBookingView('details');
    window.setTimeout(() => checkinInput.focus({ preventScroll: true }), 60);
  });

  bookingDialog.addEventListener('close', () => {
    if (state.view === 'success') {
      contactForm.reset();
      clearContactErrors();
      state.lead = null;
      setBookingView('details');
    }
  });

  /* ======================================================================
     ГЛОБАЛЬНЫЕ КЛИКИ ПО КНОПКАМ
     ====================================================================== */
  document.addEventListener('click', (event) => {
    const bookButton = event.target.closest('[data-book]');
    if (bookButton) {
      event.preventDefault();
      const isNextWindow = bookButton.classList.contains('hero__next');
      openBooking({
        house: bookButton.dataset.house || undefined,
        resetDates: isNextWindow
      });
      return;
    }

    const detailsButton = event.target.closest('[data-house-details]');
    if (detailsButton) {
      openHouseDialog(detailsButton.dataset.houseDetails);
      return;
    }

    const bookFromHouse = event.target.closest('[data-book-from-modal]');
    if (bookFromHouse) {
      const houseId = state.currentHouseId;
      closeDialog(houseDialog);
      openBooking({ house: houseId });
      return;
    }

    const closeButton = event.target.closest('[data-close-dialog]');
    if (closeButton) {
      const dialog = closeButton.closest('dialog');
      closeDialog(dialog);
    }
  });

  /* ======================================================================
     ДНИ ВПЕЧАТЛЕНИЙ — ТАБЫ
     ====================================================================== */
  const dayTabs = $$('.day-tab');
  const dayPanel = $('#day-panel');
  const dayImage = $('#day-image');
  const dayKicker = $('#day-kicker');
  const dayTitle = $('#day-title');
  const dayText = $('#day-text');
  const dayTags = $('#day-tags');
  let activeDay = 'morning';

  // Заранее загружаем иллюстрации, чтобы переключение было мгновенным
  window.addEventListener('load', () => {
    Object.values(DAYS).forEach((day) => {
      const img = new Image();
      img.src = day.image;
    });
  });

  function activateDay(key, options = {}) {
    const day = DAYS[key];
    if (!day) return;
    if (activeDay === key && !options.force) return;
    activeDay = key;

    dayTabs.forEach((tab) => {
      const active = tab.dataset.day === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    dayPanel.setAttribute('aria-labelledby', `day-tab-${key}`);
    dayImage.src = day.image;
    dayImage.alt = day.alt;
    dayKicker.textContent = day.kicker;
    dayTitle.textContent = day.title;
    dayText.textContent = day.text;
    dayTags.replaceChildren(...day.tags.map((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      return li;
    }));

    dayPanel.classList.remove('is-switching');
    void dayPanel.offsetWidth;
    dayPanel.classList.add('is-switching');

    if (options.focusTab) {
      const tab = dayTabs.find((item) => item.dataset.day === key);
      if (tab) tab.focus({ preventScroll: true });
    }
  }

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateDay(tab.dataset.day));
  });

  $('.day-tabs').addEventListener('keydown', (event) => {
    const tab = event.target.closest('.day-tab');
    if (!tab) return;
    const currentIndex = dayTabs.indexOf(tab);
    let nextIndex = null;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': nextIndex = (currentIndex + 1) % dayTabs.length; break;
      case 'ArrowUp':
      case 'ArrowLeft': nextIndex = (currentIndex - 1 + dayTabs.length) % dayTabs.length; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = dayTabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    activateDay(dayTabs[nextIndex].dataset.day, { focusTab: true });
  });

  dayPanel.addEventListener('animationend', (event) => {
    if (event.target === dayImage || event.target === $('#day-content')) {
      // Класс снимаем только после завершения обеих анимаций
      window.setTimeout(() => dayPanel.classList.remove('is-switching'), 60);
    }
  });

  /* ======================================================================
     СТАРТ
     ====================================================================== */
  syncDateInputs();
  syncGuests();
  renderHouseOptions();
  refreshBookingUI();
  setBookingView('details');
})();
