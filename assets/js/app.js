'use strict';

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];

function setMenuState(isOpen) {
  navMenu.classList.toggle('open', isOpen);
  menuButton.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
}

menuButton.addEventListener('click', () => setMenuState(!navMenu.classList.contains('open')));
navLinks.forEach((link) => link.addEventListener('click', () => setMenuState(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuState(false);
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.target || 0);
    const suffix = element.dataset.suffix || '';
    const duration = 1300;
    const startedAt = performance.now();

    function updateCounter(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      element.textContent = `${value.toLocaleString('fr-FR')}${suffix}`;
      if (progress < 1) requestAnimationFrame(updateCounter);
    }

    requestAnimationFrame(updateCounter);
    observer.unobserve(element);
  });
}, { threshold: .5 });
counters.forEach((counter) => counterObserver.observe(counter));

function initializeMap() {
  const mapElement = document.getElementById('collection-map');
  if (!mapElement || typeof L === 'undefined') return;

  const map = L.map(mapElement, { scrollWheelZoom: false }).setView([32.7, -7.7], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; contributeurs OpenStreetMap'
  }).addTo(map);

  const locations = [
    { city: 'Casablanca', name: 'Point RecyClean — Maarif', coords: [33.5731, -7.5898], materials: 'Plastique, carton, verre', status: 'Disponible', limited: false },
    { city: 'Khouribga', name: 'Point RecyClean — Centre-ville', coords: [32.8860, -6.9063], materials: 'Plastique et carton', status: 'Disponible', limited: false },
    { city: 'Rabat', name: 'Point RecyClean — Agdal', coords: [34.0026, -6.8467], materials: 'Verre, métal, carton', status: 'Capacité limitée', limited: true },
    { city: 'Marrakech', name: 'Point RecyClean — Guéliz', coords: [31.6342, -8.0129], materials: 'Plastique, verre', status: 'Disponible', limited: false }
  ];

  locations.forEach((location) => {
    const markerIcon = L.divIcon({
      className: '',
      html: `<div class="custom-map-marker${location.limited ? ' limited' : ''}"><span>♻</span></div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 38],
      popupAnchor: [0, -34]
    });

    L.marker(location.coords, { icon: markerIcon })
      .addTo(map)
      .bindPopup(`<div class="map-popup"><h3>${location.name}</h3><p>${location.city}</p><p>${location.materials}</p><span>${location.status}</span></div>`);
  });

  setTimeout(() => map.invalidateSize(), 300);
}
initializeMap();

const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

function getErrorMessage(field) {
  if (field.validity.valueMissing) return 'Ce champ est obligatoire.';
  if (field.validity.typeMismatch) return 'Saisissez une adresse email valide.';
  if (field.validity.tooShort) return `Saisissez au moins ${field.minLength} caractères.`;
  return 'Vérifiez la valeur saisie.';
}

function validateField(field) {
  const wrapper = field.closest('.form-field');
  if (!wrapper) return field.checkValidity();
  const message = wrapper.querySelector('.error-message');
  const isValid = field.checkValidity();
  wrapper.classList.toggle('invalid', !isValid);
  message.textContent = isValid ? '' : getErrorMessage(field);
  field.setAttribute('aria-invalid', String(!isValid));
  return isValid;
}

form.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.closest('.form-field')?.classList.contains('invalid')) validateField(field);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';

  const fields = [...form.querySelectorAll('input:not([type="checkbox"]), select, textarea')];
  const fieldsValid = fields.map(validateField).every(Boolean);
  const consent = document.getElementById('consent');

  if (!consent.checked) {
    formStatus.textContent = 'Veuillez confirmer que vous avez compris le caractère démonstratif du formulaire.';
    formStatus.style.color = '#b42318';
    consent.focus();
    return;
  }

  if (!fieldsValid) {
    formStatus.textContent = 'Merci de corriger les champs indiqués.';
    formStatus.style.color = '#b42318';
    form.querySelector(':invalid')?.focus();
    return;
  }

  formStatus.textContent = 'Démonstration validée : aucune donnée n’a été envoyée.';
  formStatus.style.color = '#168a59';
  form.reset();
  fields.forEach((field) => {
    field.setAttribute('aria-invalid', 'false');
    field.closest('.form-field')?.classList.remove('invalid');
  });
});

document.getElementById('current-year').textContent = new Date().getFullYear();
