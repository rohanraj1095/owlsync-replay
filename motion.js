(() => {
  'use strict';
  if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const targets = document.querySelectorAll('main .section-head, main .split-feature, main .feature-text, main .download-intro, main .faq > div:first-child');
  const observer = new IntersectionObserver((entries, self) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('owl-reveal');
      self.unobserve(entry.target);
    }
  }, { threshold: .12 });
  for (const target of targets) observer.observe(target);
})();
