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

// ============================================================
// Idioma (PT / EN) — troca o texto dos elementos com data-en
// ============================================================
const I18N_TITLE = {
  pt: 'Lucas Mateus Cruz Cardoso — Desenvolvedor Full-Stack',
  en: 'Lucas Mateus Cruz Cardoso — Full-Stack Developer',
};
const langToggle = document.getElementById('langToggle');

function currentLang() {
  return document.documentElement.lang === 'en' ? 'en' : 'pt';
}

function applyLang(lang, updateUrl) {
  document.querySelectorAll('[data-en]').forEach((el) => {
    // Guarda o português original (o HTML atual) na primeira execução
    if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.pt;
  });
  // Troca o link de arquivos por idioma (ex: currículo PT/EN)
  document.querySelectorAll('[data-href-en]').forEach((el) => {
    if (el.dataset.hrefPt === undefined) el.dataset.hrefPt = el.getAttribute('href');
    el.setAttribute('href', lang === 'en' ? el.dataset.hrefEn : el.dataset.hrefPt);
  });
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.title = I18N_TITLE[lang] || I18N_TITLE.pt;
  if (langToggle) langToggle.textContent = lang === 'en' ? 'PT' : 'EN';
  localStorage.setItem('lang', lang);

  // Reflete o idioma na URL (/en ou /pt) para links compartilháveis.
  // Só em http(s) — via file:// o replaceState não se aplica.
  if (updateUrl && location.protocol.indexOf('http') === 0) {
    const target = lang === 'en' ? '/en' : '/pt';
    if (location.pathname !== target) {
      history.replaceState(null, '', target + location.hash);
    }
  }
}

// Decide o idioma inicial por prioridade:
// 1) URL (/en, /pt ou ?lang=)  2) escolha salva  3) idioma do navegador  4) PT
function detectInitialLang() {
  const path = location.pathname.replace(/\/+$/, ''); // ignora barra final
  if (path === '/en') return 'en';
  if (path === '/pt') return 'pt';
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'pt') return q;
  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'pt') return saved;
  const nav = (navigator.language || '').toLowerCase();
  return nav.indexOf('pt') === 0 ? 'pt' : 'en';
}

// Estado inicial (não mexe na URL para preservar o link compartilhado)
applyLang(detectInitialLang(), false);

if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLang(currentLang() === 'en' ? 'pt' : 'en', true);
  });
}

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
