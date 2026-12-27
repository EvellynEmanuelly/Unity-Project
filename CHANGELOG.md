# Changelog

## v1.1.0 — 2026-12-27
Limpeza e correção da base:
- Segurança do PHP: saída escapada (fim do XSS refletido), validação completa com
  limites de tamanho, token CSRF, honeypot anti-spam, cookie de sessão HttpOnly/SameSite
  e redirects para páginas que existem (`index.html#contato`)
- Fora jQuery 3.1.1 (vulnerável) e Font Awesome com hash inválido: JavaScript próprio
  em `js/scripts.js` e ícones em SVG
- CSS único com variáveis para os temas claro/escuro (fim dos dois arquivos duplicados);
  tema salvo no aparelho e respeitando a preferência do sistema
- Título e `lang="pt-BR"`, textos corrigidos (catálogo, Assassin's Creed, notas consistentes)
- Links mortos resolvidos: cards e botões apontam para seções reais da página
- Capas em gradiente CSS no lugar das 25 imagens ausentes do repositório
- Acessibilidade: labels no formulário, aria no menu/tema/carrossel, foco visível,
  sem `<button>` dentro de `<a>`, mapa responsivo
- README completo, com limitações conhecidas

## v1.0.0 — 2024-02-25
Versão original acadêmica (HTML/CSS/PHP), preservada no histórico do Git.
