/* ============ interactions ============ */
(function(){
  'use strict';

  /* inject stickmen */
  const heroHost = document.getElementById('hero-stickman');
  if (heroHost) heroHost.innerHTML = buildStickman('hero', { face:true, floor:true });
  const guideHost = document.getElementById('guide-stickman');
  if (guideHost) guideHost.innerHTML = buildStickman('guide', { face:true });

  const heroMan  = heroHost  && heroHost.querySelector('.stickman');
  const guideMan = guideHost && guideHost.querySelector('.stickman');

  if (heroMan) heroMan.setAttribute('data-pose','wave');
  if (heroMan) heroMan.querySelector('g')?.classList; // noop
  const heroSvg = heroMan;
  if (heroSvg) heroSvg.classList.add('float');

  /* ---- mobile nav ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (toggle && links){
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.textContent = open ? '✕' : '☰';
      toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); toggle.textContent = '☰'; toggle.setAttribute('aria-expanded', false);
    }));
  }

  /* ---- reveal on scroll ---- */
  const revs = document.querySelectorAll('.reveal');
  const rObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); rObs.unobserve(e.target); } });
  }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
  revs.forEach(el => rObs.observe(el));

  /* ---- guide: react to section in view ---- */
  const guide = document.querySelector('.guide');
  const gBubble = document.querySelector('.g-bubble');
  const SECTION_MSG = {
    about:     { pose:'point-side', text:"A bit about me \u2192" },
    experience:{ pose:'point-down', text:"Where I\u2019ve worked \uD83D\uDCBC" },
    projects:  { pose:'cheer',      text:"Stuff I\u2019ve built \uD83D\uDEE0\uFE0F" },
    skills:    { pose:'point-side', text:"My toolbox \uD83E\uDDF0" },
    education: { pose:'point-down', text:"Where I studied \uD83C\uDF93" },
    contact:   { pose:'cheer',      text:"Let\u2019s chat! \uD83D\uDC4B" }
  };

  const sections = [...document.querySelectorAll('section[id]')];
  const hero = document.getElementById('hero');
  let current = null, walkTimer = null, settleTimer = null;

  function setGuide(id){
    if (!guide || !guideMan) return;
    const msg = SECTION_MSG[id];
    if (!msg){ guide.classList.remove('show'); return; }
    guide.classList.add('show');
    if (id !== current){
      current = id;
      gBubble.textContent = msg.text;
      guideMan.setAttribute('data-pose', msg.pose);
      gBubble.animate(
        [{transform:'translateY(4px) scale(.96)',opacity:.4},{transform:'none',opacity:1}],
        {duration:300, easing:'cubic-bezier(.34,1.56,.64,1)'});
    }
  }

  const sObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.target === hero){
        if (e.isIntersecting && e.intersectionRatio > 0.4){ guide && guide.classList.remove('show'); current=null; }
        return;
      }
    });
    // choose most-visible non-hero section
    let best=null, bestRatio=0;
    sections.forEach(s => {
      if (s.id === 'hero') return;
      const r = s.getBoundingClientRect();
      const vh = window.innerHeight;
      const vis = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      const ratio = vis / Math.min(vh, r.height || vh);
      if (ratio > bestRatio){ bestRatio = ratio; best = s; }
    });
    const heroVisible = hero && hero.getBoundingClientRect().bottom > window.innerHeight*0.5;
    if (heroVisible){ guide && guide.classList.remove('show'); current=null; }
    else if (best) setGuide(best.id);
  }, { threshold:[0,0.2,0.4,0.6,0.8,1] });
  sections.forEach(s => sObs.observe(s));

  /* ---- walk pose while actively scrolling ---- */
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (!guideMan) return;
    const heroVisible = hero && hero.getBoundingClientRect().bottom > window.innerHeight*0.5;
    if (heroVisible) return;
    if (Math.abs(window.scrollY - lastY) > 4){
      guideMan.setAttribute('data-pose','walk');
      guide && guide.classList.add('show');
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (current && SECTION_MSG[current]) guideMan.setAttribute('data-pose', SECTION_MSG[current].pose);
      }, 380);
    }
    lastY = window.scrollY;
  }, { passive:true });

  /* ---- active nav link ---- */
  const navLinks = [...document.querySelectorAll('.nav-links a.lnk')];
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        navLinks.forEach(a => a.removeAttribute('data-active'));
        const a = navLinks.find(x => x.getAttribute('href') === '#'+e.target.id);
        if (a) a.setAttribute('data-active','');
      }
    });
  }, { rootMargin:'-45% 0px -50% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ---- hero stickman: high-five on click ---- */
  if (heroHost){
    heroHost.style.cursor = 'pointer';
    heroHost.setAttribute('title','high five! \u270b');
    heroHost.addEventListener('click', () => {
      if (!heroMan) return;
      heroMan.setAttribute('data-pose','cheer');
      const b = document.getElementById('hero-bubble');
      const prev = b ? b.textContent : '';
      if (b) b.textContent = "\u270b high five!";
      setTimeout(() => { heroMan.setAttribute('data-pose','wave'); if (b) b.textContent = prev; }, 1100);
    });
  }
})();
