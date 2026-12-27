# UnityPlay — Unity Project 🎮

Loja **fictícia** de assinatura de jogos (estilo Game Pass), projeto acadêmico de estudo em
HTML, CSS, JavaScript e PHP. Apesar do nome do repositório, **não usa a engine Unity** —
é um site. Nenhuma cobrança real é feita.

**Versão atual: 1.6.0** (30 jogos com capas oficiais e filtros de busca/gênero/plataforma/ordenação — ver `CHANGELOG.md`).

▶️ **Rodando no portfólio:** https://evellynemanuelly.github.io/projetos/unity-project/

## O que tem no projeto

- Página inicial com navbar, hero, carrossel de destaques e catálogo com 30 jogos (gênero, plataformas, avaliações ilustrativas e filtros combináveis)
- Planos de assinatura fictícios (Mobile, Desktop e Ultimate)
- Tema claro e escuro com um único CSS (variáveis), preferência salva no aparelho
- Formulário de contato com processamento em PHP (validação, CSRF, honeypot anti-spam
  e saída escapada contra XSS) e página de confirmação
- Detalhe de cada jogo e **checkout simulado** dos planos (loja fictícia, sem cobrança;
  assinatura salva só no aparelho)
- Formulário sem servidor PHP (ex.: no portfólio): validado e salvo só no aparelho,
  com confirmação; com PHP, processamento real no servidor
- Newsletter demonstrativa (validação e registro locais, sem envio)
- Mapa da UniFavip incorporado, responsivo
- Segurança: CSP restritiva, sem `innerHTML`, dados locais validados e limitados, PHP com CSRF/honeypot/validação de tipos e cookies de sessão reforçados

## Tecnologias

- HTML5, CSS3 (variáveis de tema) e JavaScript puro — sem jQuery e sem Font Awesome
- PHP 8 (sessão, CSRF e validação do formulário)
- Ícones em SVG próprio e **capas oficiais em WebP local otimizado** por jogo (marcas/artes dos respectivos donos, uso ilustrativo)
- Tipografia moderna Sora (títulos) + Inter (texto) via Google Fonts, com fontes do sistema como reserva

## Como visualizar

- **Só o site:** abra `index.html` no navegador (o formulário avisa que precisa de PHP).
- **Com formulário:** rode um servidor PHP na pasta, por exemplo `php -S localhost:8000`,
  e acesse `http://localhost:8000`.

## Estrutura

```
index.html        página principal
styles.css        CSS único (temas claro/escuro por variáveis)
js/scripts.js     catálogo, tema, menu, carrossel, CSRF e validações
csrf.php          emite o token CSRF da sessão
process.php       valida e processa o formulário
confirmation.php  confirmação com dados escapados
```

## Histórico

- `legacy-v1/` — v1.0 original (2024) preservada como era, com os problemas
  conhecidos (25 imagens, JS e 13 checkouts ausentes do repositório).
- v1.1.0 — limpeza e correção da base (segurança, CSS único, JS próprio).
- v1.2.0 — detalhe/checkout simulado, formulário local sem PHP e site rodando
  dentro do portfólio.
- v1.3.0 — layout gamer roxo moderno e arredondado (hero, catálogo, planos e
  formulário polidos; temas claro/escuro).
- v1.4.0 — fonte Sora/Inter, cores da v1.0 (azul-marinho + roxo) em visual
  moderno 2026/2027, catálogo com 18 jogos, capas oficiais em WebP local
  e avaliações ilustrativas com gênero/plataformas.
- v1.5.0 — catálogo expandido para 30 jogos e filtros combináveis (busca,
  gênero, plataforma, ordenação e contador).
- v1.5.1 — correção visual dos filtros no mobile (card de vidro, labels
  acima, campos arredondados nos dois temas).
- v1.5.2 — assets versionados na URL (`?v=1.5.2`) contra cache do CSS/JS
  (causa dos filtros brancos no celular mesmo após a v1.5.1).
