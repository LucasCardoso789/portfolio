// ============================================================
// Portfólio — interações leves (menu, scroll, reveal)
// ============================================================

// Ano atual no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Nav: sombra/borda ao rolar
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Menu mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Fecha o menu ao clicar num link
navLinks.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Reveal on scroll (aparece ao entrar na tela)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.section, .hero-inner').forEach((el) => observer.observe(el));
