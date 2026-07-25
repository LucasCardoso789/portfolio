# Portfólio — Lucas Cardoso

Portfólio pessoal em HTML, CSS e JavaScript puro. Sem build, sem dependências.

## Estrutura

```
portfolio/
├── index.html   # conteúdo (edite os trechos marcados com ✏️)
├── style.css    # estilos (troque a cor em --accent)
└── script.js    # menu mobile + animações de scroll
```

## O que personalizar

Procure por `✏️ EDITE` no `index.html`:
- Nome, cargo e parágrafo do topo (hero)
- Texto da seção "Sobre"
- Link do LinkedIn (aparece em 3 lugares)
- E-mail (hero + contato)
- Cards de projetos (adicione/remova conforme quiser)

Cor de destaque: edite `--accent` no topo do `style.css`.

## Testar localmente

Abra o `index.html` no navegador, ou rode um servidor simples:

```bash
python3 -m http.server 3000
```

Depois acesse http://localhost:3000

## Deploy na Vercel (grátis)

**Opção A — via site (mais fácil):**
1. Suba esta pasta pra um repositório no GitHub.
2. Entre em https://vercel.com e faça login com o GitHub.
3. "Add New… → Project" → selecione o repositório → "Deploy".
4. Pronto: seu site fica em `nome-do-projeto.vercel.app`.

**Opção B — via CLI:**
```bash
npm i -g vercel
vercel
```

Como é site estático, nenhuma configuração extra é necessária.
