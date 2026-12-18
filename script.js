document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
menuButton.hidden = false;

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.project-card')];
  const buttons = [...filters.querySelectorAll('button')];
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const category = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => {
      card.hidden = category !== 'Tous' && card.dataset.category !== category;
    });
    const count = cards.filter(card => !card.hidden).length;
    document.querySelector('#filter-info').textContent = count + (count > 1 ? ' projets affichés.' : ' projet affiché.');
  });

  const links = [...navigation.querySelectorAll('[data-location]')];
  const sections = links.map(link => document.getElementById(link.dataset.location))
    .sort((a, b) => a.offsetTop - b.offsetTop);
  let frame = 0;
  function showCurrentSection() {
    frame = 0;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 90) current = section;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
      current = sections[sections.length - 1];
    }
    links.forEach(link => {
      if (link.dataset.location === current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(showCurrentSection);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  scheduleUpdate();
}
