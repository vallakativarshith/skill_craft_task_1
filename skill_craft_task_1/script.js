// Toggle nav background on scroll and mobile nav
(function(){
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));

  function onScroll(){
    if(window.scrollY > 60){
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Mobile toggle
  toggle.addEventListener('click', ()=>{
    links.classList.toggle('open');
    toggle.classList.toggle('open');
  });

  // Smooth scroll for anchor links
  navLinks.forEach(link=>{
    link.addEventListener('click', (e)=>{
      // If mobile, close menu
      links.classList.remove('open');

      const href = link.getAttribute('href');
      if(href && href.startsWith('#')){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target){
          const top = target.getBoundingClientRect().top + window.scrollY - (nav.offsetHeight - 6);
          window.scrollTo({top, behavior:'smooth'});
        }
      }
    });
  });

  // IntersectionObserver to set active link while scrolling
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const obsOptions = {root:null, rootMargin:'-40% 0px -40% 0px', threshold:0};
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const id = entry.target.id;
      const link = document.querySelector('.nav__link[href="#'+id+'"]');
      if(entry.isIntersecting){
        navLinks.forEach(n=>n.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, obsOptions);
  sections.forEach(s=>observer.observe(s));
})();
