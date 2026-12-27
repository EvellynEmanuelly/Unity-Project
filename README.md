# UnityPlay — Unity Project 🎮

Loja **fictícia** de assinatura de jogos (estilo Game Pass), projeto acadêmico de estudo em
HTML, CSS, JavaScript e PHP. Apesar do nome do repositório, **não usa a engine Unity** —
é um site. Nenhuma cobrança real é feita.

**Versão atual: 1.1.0** (limpeza e correção da base — ver `CHANGELOG.md`).

## O que tem no projeto

- Página inicial com navbar, hero, carrossel de destaques e catálogo com 10 jogos
- Planos de assinatura fictícios (Mobile, Desktop e Ultimate)
- Tema claro e escuro com um único CSS (variáveis), preferência salva no aparelho
- Formulário de contato com processamento em PHP (validação, CSRF, honeypot anti-spam
  e saída escapada contra XSS) e página de confirmação
- Newsletter demonstrativa (validação local, sem envio)
- Mapa da UniFavip incorporado, responsivo

## Tecnologias

- HTML5, CSS3 (variáveis de tema) e JavaScript puro — sem jQuery e sem Font Awesome
- PHP 8 (sessão, CSRF e validação do formulário)
- Ícones em SVG próprio e capas dos jogos em gradiente CSS (sem arte comercial)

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

## Limitações conhecidas (próxima etapa)

A versão original referenciava 25 imagens, um `js/scripts.js` e 13 páginas de
checkout que **não estavam no repositório** — tudo aparecia quebrado. Na v1.1.0 as
capas viraram gradientes CSS e os botões apontam para as seções da própria página.
Páginas de detalhe/checkout simulado e a publicação dentro do portfólio vêm na
etapa 2 da revisão.
