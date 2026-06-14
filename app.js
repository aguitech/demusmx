// DEMUS · interacciones
(function () {
  // Año en footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // 32 estados de México
  const estados = [
    'Aguascalientes','Baja California','Baja California Sur','Campeche','Coahuila','Colima',
    'Chiapas','Chihuahua','Distrito Federal','Durango','Guanajuato','Guerrero','Hidalgo',
    'Jalisco','Estado de México','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca',
    'Puebla','Querétaro','Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco',
    'Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas'
  ];
  const statesEl = document.getElementById('states');
  if (statesEl) {
    statesEl.innerHTML = estados.map(e => `<span>${e}</span>`).join('');
  }

  // Reveal on scroll
  const reveal = (entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  };
  const obs = new IntersectionObserver(reveal, { threshold: 0.12 });
  document.querySelectorAll('.section-head, .card, .g-item, .ic, .logos img, .contact-list li, .states span')
    .forEach(el => { el.classList.add('reveal'); obs.observe(el); });

  // Tilt sutil en cards
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // Header sombra al hacer scroll
  const top = document.querySelector('.topbar');
  if (top) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) top.style.boxShadow = '0 4px 24px rgba(0,0,0,.06)';
      else top.style.boxShadow = '';
    });
  }
})();
