document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-link, .btn-primary, .btn-outline, #cta');
  navLinks.forEach(a => {
    a.addEventListener('click', (e) => {
      const target = a.dataset.target || a.getAttribute('data-target');
      if (!target) return;
      document.querySelectorAll('.theory').forEach(s => s.classList.add('hidden'));
      const el = document.getElementById(target);
      if (el) {
        el.classList.remove('hidden');
        el.scrollIntoView({behavior:'smooth', block:'start'});
        anime({
          targets: el,
          translateY: [-12,0],
          opacity: [0,1],
          duration: 700,
          easing: 'spring(1, 80, 10, 0)'
        });
      }
    });
  });

  anime.timeline({loop:false})
    .add({
      targets: '.module-card',
      translateY: [20,0],
      opacity: [0,1],
      delay: anime.stagger(100),
      duration: 800,
      easing: 'easeOutQuart'
    });

  document.querySelectorAll('.nav-link').forEach((n)=>{
    n.addEventListener('mouseenter', ()=> {
      anime({
        targets: n,
        scale: 1.03,
        duration: 220,
        easing: 'easeOutQuad'
      });
    });
    n.addEventListener('mouseleave', ()=> {
      anime({
        targets: n,
        scale: 1,
        duration: 220,
        easing: 'easeOutQuad'
      });
    });
  });

  document.getElementById('cta').addEventListener('click', ()=> {
    document.getElementById('contrasenas-panel').scrollIntoView({behavior:'smooth', block:'center'});
    anime({
      targets: '#contrasenas-panel',
      translateY: [-8,0],
      duration: 600,
      easing: 'easeOutQuad'
    });
  });
});