(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.section-kicker,.intro h2,.intro-text,.service-card,.manifesto-content,.about-visual,.about-copy,.contact-panel');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    }), {threshold:.12});
    items.forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  } else items.forEach(el=>el.classList.add('visible'));
  if(window.gsap && !reduced){
    gsap.from('.hero-content > *',{y:24,opacity:0,duration:.9,stagger:.12,ease:'power3.out',delay:3.8});
    gsap.to('.hero-glow',{scale:1.25,opacity:.65,duration:3,repeat:-1,yoyo:true,ease:'sine.inOut'});
    gsap.utils.toArray('.service-art').forEach((el,i)=>gsap.to(el,{backgroundPosition:'+=12px +=8px',duration:4+i*.3,repeat:-1,yoyo:true,ease:'sine.inOut'}));
  }
  const progress=document.getElementById('siteProgress');
  window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';},{passive:true});
})();
