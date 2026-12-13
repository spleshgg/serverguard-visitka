(() => {
  const links = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = links.map(a => ({ link: a, target: document.querySelector(a.getAttribute('href'))})).filter(item => item.target);
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    sections.forEach(({link, target}) => link.classList.toggle('is-active', target === visible.target));
  }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.1, 0.4] });
  sections.forEach(({ target }) => observer.observe(target));
})();
