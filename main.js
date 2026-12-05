const services = {
  hygiene: {
    name: 'Гигиена',
    copy: 'Удаляем налёт и камень, полируем зубы. После чистки подскажем, как ухаживать за ними дома.',
    price: 'от 6 500 ₽',
    tone: 'mint',
  },
  veneers: {
    name: 'Виниры',
    copy: 'Подбираем форму и цвет керамических накладок. Перед тем как закрепить виниры, даём их примерить.',
    price: 'от 35 000 ₽ за зуб',
    tone: 'coral',
  },
  implants: {
    name: 'Имплантация',
    copy: 'По 3D-снимку врач планирует, где поставить имплант, и объясняет, как пройдёт лечение.',
    price: 'от 49 000 ₽',
    tone: 'lilac',
  },
  aligners: {
    name: 'Элайнеры',
    copy: 'Делаем 3D-слепок и планируем, как будут двигаться зубы. Прозрачные капы снимают на время еды.',
    price: 'от 120 000 ₽ за курс',
    tone: 'lime',
  },
};

const serviceButtons = [...document.querySelectorAll('.service')];
const detail = document.querySelector('#service-detail');
const serviceName = document.querySelector('#service-name');
const serviceCopy = document.querySelector('#service-copy');
const servicePrice = document.querySelector('#service-price');
const pointer = matchMedia('(pointer: fine) and (hover: hover)');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let activeService = 'hygiene';

function showService(key) {
  if (key === activeService) return;
  activeService = key;
  const service = services[key];
  for (const button of serviceButtons) {
    const active = button.dataset.service === key;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  detail.dataset.tone = service.tone;
  serviceName.textContent = service.name;
  serviceCopy.textContent = service.copy;
  servicePrice.textContent = service.price;
}

for (const button of serviceButtons) {
  button.addEventListener('pointerenter', () => {
    if (pointer.matches) showService(button.dataset.service);
  });
  button.addEventListener('click', () => showService(button.dataset.service));
}

const menu = document.querySelector('#nav');
const menuToggle = document.querySelector('.menu-toggle');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuToggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open');
  setMenu(opening);
  if (opening) menu.querySelector('a').focus();
});
menu.closest('header').addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

for (const trigger of document.querySelectorAll('[data-dialog]')) {
  const dialog = document.getElementById(trigger.dataset.dialog);
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

const booking = document.querySelector('#booking-form');
const phone = document.querySelector('#phone');
const status = document.querySelector('#form-status');
const branchSelection = document.querySelector('#branch-selection');

function resetFeedback() {
  status.textContent = '';
  status.classList.remove('error');
  phone.removeAttribute('aria-invalid');
}

function selectBookingService(key) {
  booking.elements.service.value = key;
  resetFeedback();
}

document.querySelector('#service-book').addEventListener('click', () => selectBookingService(activeService));
for (const link of document.querySelectorAll('dialog a[href="#booking"]')) {
  link.addEventListener('click', () => {
    if (link.dataset.pickService) selectBookingService(link.dataset.pickService);
    if (link.dataset.branch) {
      branchSelection.textContent = `Филиал: ${link.dataset.branch}`;
      branchSelection.hidden = false;
      resetFeedback();
    }
    link.closest('dialog').close();
  });
}

booking.addEventListener('input', resetFeedback);
booking.addEventListener('submit', (event) => {
  event.preventDefault();
  resetFeedback();
  const value = phone.value.trim();
  const valid = /^(?:(?:\+7|[78])[ -]?)?(?:\(\d{3}\)|\d{3})[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}$/.test(value);
  if (!valid) {
    phone.setAttribute('aria-invalid', 'true');
    status.classList.add('error');
    status.textContent = 'Введите номер в формате +7 (999) 123-45-67.';
    phone.focus();
    return;
  }
  status.textContent = 'Формат номера верный.';
});

const stage = document.querySelector('.hero-stage');
const object = document.querySelector('.hero-object');

stage.addEventListener('pointermove', (event) => {
  if (!pointer.matches || !motion.matches || event.pointerType !== 'mouse') return;
  const bounds = stage.getBoundingClientRect();
  object.style.setProperty('--shift-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 32}px`);
  object.style.setProperty('--shift-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 26}px`);
});
stage.addEventListener('pointerleave', () => {
  object.style.removeProperty('--shift-x');
  object.style.removeProperty('--shift-y');
});

