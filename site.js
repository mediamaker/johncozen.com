const navigation = [...document.querySelectorAll('nav a')];
const sections = navigation.map(link => document.querySelector(link.hash));
const header = document.querySelector('.masthead');

function updateNavigation() {
  const marker = header.offsetHeight + 32;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections.length - 1
    : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= marker));

  navigation.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

updateNavigation();
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);

const toggle = document.getElementById('example-toggle');
const example = document.getElementById('example');
const next = document.getElementById('next-example');
const count = document.getElementById('example-count');
const exchanges = [...example.querySelectorAll('.exchange')];
let index = 0;

function showExample() {
  exchanges.forEach((exchange, i) => { exchange.hidden = i !== index; });
  count.textContent = (index + 1) + ' of ' + exchanges.length;
}

showExample();
example.hidden = true;
toggle.setAttribute('aria-expanded', 'false');
toggle.hidden = next.hidden = false;

toggle.addEventListener('click', () => {
  example.hidden = !example.hidden;
  toggle.setAttribute('aria-expanded', String(!example.hidden));
  toggle.firstElementChild.textContent = example.hidden ? 'See an example' : 'Hide example';
  if (!example.hidden) document.getElementById('work').scrollIntoView({ block: 'start' });
});

next.addEventListener('click', () => {
  index = (index + 1) % exchanges.length;
  showExample();
});
