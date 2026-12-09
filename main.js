(() => {
 document.getElementById('year').textContent=new Date().getFullYear();
 const toggle=document.getElementById('menuToggle');
 toggle?.addEventListener('click',()=>{
  const nav=document.querySelector('.desktop-nav');
  if(!nav)return;
  const shown=nav.classList.toggle('mobile-open');
  nav.style.display=shown?'flex':'none';
  nav.style.position=shown?'absolute':'';
  nav.style.top=shown?'70px':'';
  nav.style.left=shown?'0':'';
  nav.style.right=shown?'0':'';
  nav.style.padding=shown?'25px 7vw':'';
  nav.style.background=shown?'rgba(8,9,9,.97)':'';
  nav.style.flexDirection=shown?'column':'';
 });
 document.querySelectorAll('.desktop-nav a').forEach(a=>a.addEventListener('click',()=>{const n=document.querySelector('.desktop-nav');n.classList.remove('mobile-open');if(innerWidth<=800)n.style.display='none';}));
})();