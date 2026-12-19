// В оглавлении «Визуальный язык» включает и следующий за ним Tone of Voice.
const links = Array.from(document.querySelectorAll('nav a'));
const sections = links.map(link => document.querySelector(link.hash));
let pending = false;

function highlightSection() {
  let index = 0;
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= window.innerHeight * 0.3) index = i;
  }
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  pending = false;
}

function scheduleHighlight() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(highlightSection);
}
window.addEventListener('scroll', scheduleHighlight, { passive: true });
window.addEventListener('resize', scheduleHighlight);
window.addEventListener('load', scheduleHighlight);
highlightSection();
