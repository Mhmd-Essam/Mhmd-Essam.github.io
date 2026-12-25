// Builds the page from js/content.js. Text is inserted as plain text, never as HTML.
const $ = (selector) => document.querySelector(selector);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const external = (text, href, className = '') =>
  el('a', { textContent: text, href, className, target: '_blank', rel: 'noopener' });

$('.intro').append(
  el('h1', { textContent: content.name }),
  el('p', { className: 'role', textContent: content.role }),
  el('p', { className: 'lead', textContent: content.intro }),
  el('div', { className: 'actions' },
    el('a', { className: 'btn solid', href: '#contact', textContent: 'Get in touch' }),
    el('a', { className: 'btn', href: '#work', textContent: 'View my projects' })),
  el('p', { className: 'social' },
    external('GitHub', content.links.github),
    external('LinkedIn', content.links.linkedin))
);

$('.statement').textContent = content.about;
content.facts.forEach(([label, value]) =>
  $('.facts').append(el('div', {}, el('dt', { textContent: label }), el('dd', { textContent: value }))));

// Decorative drawings shown beside a project
const visuals = {
  map() {
    const box = el('div', { className: 'visual map' });
    box.innerHTML = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><path class="road" d="M-10 80C90 60 130 150 220 130S340 50 410 70M60 -10C90 90 40 180 110 310M-10 230C110 200 250 270 410 200M270 -10C250 100 330 190 300 310"/></svg>';
    [['Villa', 22, 30], ['Flat', 58, 22], ['Studio', 68, 54]].forEach(([text, left, top]) =>
      box.append(el('b', { className: 'pin', textContent: text, style: `left:${left}%;top:${top}%` })));
    box.append(
      el('span', { className: 'bubble b1', textContent: 'Is it still available?' }),
      el('span', { className: 'bubble b2', textContent: 'Yes, want to visit?' }));
    return box;
  },
  terminal() {
    const rows = [['POST', '/auth/login', 200], ['GET', '/products', 200], ['POST', '/cart', 201], ['POST', '/orders', 201]];
    return el('div', { className: 'visual term' },
      ...rows.map(([method, path, status]) =>
        el('p', {}, el('em', { textContent: method }), ` ${path} `, el('u', { textContent: status }))),
      el('p', { className: 'caret', textContent: '$' }));
  },
};

content.projects.forEach((project) => {
  const card = el('article', { className: 'project' },
    el('div', { className: 'info' },
      el('h3', { textContent: project.title }),
      el('p', { textContent: project.description }),
      el('p', { className: 'tools', textContent: project.tools }),
      external('View on GitHub', project.link, 'btn')));
  if (visuals[project.visual]) {
    const visual = visuals[project.visual]();
    visual.setAttribute('aria-hidden', 'true');
    card.append(visual);
  } else {
    card.classList.add('no-visual');
  }
  $('.work').append(card);
});

content.timeline.forEach((item) =>
  $('.journey ol').append(el('li', {},
    el('time', { textContent: item.date }),
    el('h3', { textContent: item.title }),
    el('p', { textContent: item.text }))));

content.skills.forEach(([group, list]) =>
  $('.skills ul').append(el('li', {}, el('strong', { textContent: group }), el('span', { textContent: list }))));

$('.pitch').textContent = content.contact;
Object.assign($('.mail'), { textContent: content.email, href: `mailto:${content.email}` });
$('.contact .actions').append(
  external('LinkedIn', content.links.linkedin, 'btn'),
  external('GitHub', content.links.github, 'btn'));

// A link such as /#contact must still land on its section once the text is in
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

const root = document.documentElement;
// Theme switch
const themeBtn = document.querySelector('#theme');
const label = () => (themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark');
label();
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});

// Scroll progress and current section in the nav
const links = [...document.querySelectorAll('nav a')];
const onScroll = () => {
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty('--p', max ? scrollY / max : 0);
  let current;
  links.forEach((a) => { if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a; });
  links.forEach((a) => a.classList.toggle('on', a === current));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Copy email
const copy = document.querySelector('#copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(content.email);
    copy.textContent = 'Copied';
  } catch (e) {
    copy.textContent = 'Couldn’t copy, select the address above';
  }
  setTimeout(() => (copy.textContent = 'Copy email'), 2500);
});

// Stacked project cards: a card taller than the screen scrolls until its end shows, then sticks
const cards = [...document.querySelectorAll('.project')];
const setStick = () => cards.forEach((card) => {
  card.style.setProperty('--stick', `${Math.min(innerHeight * 0.06, innerHeight - card.offsetHeight - 12)}px`);
});
new ResizeObserver(setStick).observe(document.querySelector('.work'));
addEventListener('resize', setStick);

// Motion only; the page is complete without it
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.intro > *, .portrait', { y: 20, duration: 0.8, stagger: 0.07, ease: 'expo.out' });
    const inView = (trigger) => ({ trigger, start: 'top 65%' });
    gsap.from('.pin', { y: -60, autoAlpha: 0, stagger: 0.15, ease: 'back.out(1.3)', scrollTrigger: inView('.map') });
    gsap.from('.bubble', { scale: 0.6, autoAlpha: 0, stagger: 0.5, delay: 0.5, ease: 'back.out(1.7)', scrollTrigger: inView('.map') });
    gsap.from('.term p', { x: -30, autoAlpha: 0, stagger: 0.08, scrollTrigger: inView('.term') });
    gsap.fromTo('.journey ol', { '--draw': 0 }, { '--draw': 1, ease: 'none', scrollTrigger: { trigger: '.journey ol', start: 'top 75%', end: 'bottom 60%', scrub: true } });
  });
}
