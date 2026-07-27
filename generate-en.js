// ============================================================
// Gera en.html a partir do index.html, trocando só as meta tags
// do <head> para inglês (o preview de link do /en fica em inglês).
// O corpo é idêntico — o JS renderiza em inglês porque a rota é /en.
//
// Rode sempre que editar o <head> do index.html:  node generate-en.js
// NÃO edite en.html à mão — ele é gerado.
// ============================================================
const fs = require('fs');
const path = require('path');

const dir = __dirname;
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

const swaps = [
  ['<html lang="pt-BR">', '<html lang="en">'],
  [
    '<title>Lucas Mateus Cruz Cardoso — Desenvolvedor Full-Stack</title>',
    '<title>Lucas Mateus Cruz Cardoso — Full-Stack Developer</title>',
  ],
  [
    'content="Desenvolvedor Full-Stack com 5+ anos de experiência em PHP, Laravel, JavaScript e Vue.js. Sistemas corporativos, projetos internacionais e IA generativa no fluxo de desenvolvimento."',
    'content="Full-Stack Developer with 5+ years of experience in PHP, Laravel, JavaScript and Vue.js. Corporate systems, international projects and generative AI in the development workflow."',
  ],
  [
    '<meta property="og:title" content="Lucas Mateus Cruz Cardoso — Desenvolvedor Full-Stack" />',
    '<meta property="og:title" content="Lucas Mateus Cruz Cardoso — Full-Stack Developer" />',
  ],
  [
    '<meta property="og:description" content="5+ anos de experiência em PHP, Laravel, JavaScript e Vue.js. IA generativa no fluxo de desenvolvimento." />',
    '<meta property="og:description" content="5+ years of experience in PHP, Laravel, JavaScript and Vue.js. Generative AI in the development workflow." />',
  ],
];

let missing = [];
for (const [from, to] of swaps) {
  if (!html.includes(from)) missing.push(from.slice(0, 50));
  html = html.replace(from, to);
}

// Aviso: não editar este arquivo à mão
html = html.replace(
  '<head>',
  '<head>\n  <!-- GERADO por generate-en.js — não edite à mão -->'
);

fs.writeFileSync(path.join(dir, 'en.html'), html);

if (missing.length) {
  console.error('⚠️  Trechos do <head> não encontrados (verifique index.html):');
  missing.forEach((m) => console.error('   -', m + '...'));
  process.exit(1);
}
console.log('✅ en.html gerado com o <head> em inglês.');
