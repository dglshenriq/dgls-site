const toggle = document.querySelector('.header__toggle');
const nav = document.querySelector('.header__nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('is-open'));
});

nav.addEventListener('click', e => {
  if (e.target.closest('a')) setMenu(false);
});