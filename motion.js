(() => {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const data = window.matchMedia('(prefers-reduced-data: reduce)');
  const conn = navigator.connection;
  const reduced = () => motion.matches || data.matches || !!conn?.saveData;
  if (!('IntersectionObserver' in window)) return;
  const selectors = [
    'main .trust-strip .strip-grid > div', 'main .section-head',
    '#split .split-copy', '#split .split-example',
    '#demo .demo-shell', '#how .capture-card',
    '#features .feature-text', '#features .feature .mini-panel',
    '#features .essentials-grid article',
    '#privacy .security-details-head', '#privacy .security-footer',
    '#download .download-intro', '#download .download-card',
    '#download .download-help', '#faq > div:first-child', '#faq details',
  ];
  const targets = [...document.querySelectorAll(selectors.join(','))];
  const root = document.documentElement;
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  const halo = document.querySelector('.hero-art .halo');
  let observer, resizeObserver, progress, frame = 0, heroLength = 1, maxScroll = 1;
  const staggerGroups = ['.strip-grid','.capture-grid','.essentials-grid','.download-options','.faq-list'];
  function stagger(el) {
    const parent = el.closest(staggerGroups.join(','));
    const index = parent ? [...parent.querySelectorAll(selectors.join(','))].indexOf(el) : 0;
    return `${Math.min(Math.max(0,index),3)*65}ms`;
  }
  function measure() {
    heroLength = Math.max(1,hero?.offsetHeight || 1);
    maxScroll = Math.max(1,root.scrollHeight-window.innerHeight);
  }
  function render() {
    frame=0;
    if (!progress) return;
    const y=Math.max(0,window.scrollY);
    progress.style.setProperty('--owl-progress',String(Math.min(1,y/maxScroll)));
    if (halo) {
      const limit=window.innerWidth <= 760 ? 11 : 24;
      halo.style.setProperty('--owl-parallax',`${Math.min(limit,y/heroLength*limit).toFixed(1)}px`);
    }
  }
  function schedule() { if (!frame) frame=requestAnimationFrame(render); }
  function remeasure() { measure(); schedule(); }
  function stop() {
    observer?.disconnect(); observer=undefined;
    resizeObserver?.disconnect(); resizeObserver=undefined;
    window.removeEventListener('scroll',schedule);window.removeEventListener('resize',remeasure);window.removeEventListener('load',remeasure);
    if(frame) cancelAnimationFrame(frame);frame=0;
    progress?.remove();progress=undefined;halo?.style.removeProperty('--owl-parallax');
    for (const el of targets) { el.classList.remove('owl-scroll-reveal'); el.style.removeProperty('--owl-stagger'); }
  }
  function start() {
    if (reduced() || observer) return;
    observer=new IntersectionObserver((entries,self)=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el=entry.target;
        if (!el.matches(':focus-within')) {
          el.style.setProperty('--owl-stagger',stagger(el));
          el.classList.add('owl-scroll-reveal');
        }
        self.unobserve(el);
      }
    },{threshold:.07,rootMargin:'0px 0px -5% 0px'});
    for (const target of targets) observer.observe(target);
    if (header) {
      progress=document.createElement('div');progress.className='owl-scroll-progress';progress.setAttribute('aria-hidden','true');header.appendChild(progress);
      measure();render();
      window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',remeasure,{passive:true});window.addEventListener('load',remeasure,{once:true});
      if ('ResizeObserver' in window) { resizeObserver=new ResizeObserver(remeasure);resizeObserver.observe(document.body); }
    }
  }
  function preferenceChanged(){ if(reduced()) stop();else start(); }
  motion.addEventListener?.('change',preferenceChanged);data.addEventListener?.('change',preferenceChanged);conn?.addEventListener?.('change',preferenceChanged);
  start();
})();
