(()=>{
  const root=document.documentElement, themeButtons=[...document.querySelectorAll('[data-site-theme]')];
  const themeColor=document.querySelector('meta[name="theme-color"]');
  const apply=(value,persist=true)=>{
    const active=value==='blue'?'blue':'green';
    root.dataset.theme=active;
    themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.siteTheme===active)));
    themeColor?.setAttribute('content',active==='blue'?'#071225':'#101d17');
    if(persist){try{localStorage.setItem('owlsync-site-theme',active)}catch{}}
  };
  themeButtons.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.siteTheme)));
  apply(root.dataset.theme,false);
})();
