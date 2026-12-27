# Changelog

## v1.3.0 — 2026-12-27
Layout gamer roxo (etapa 3):
- Identidade roxa moderna e arredondada combinando com o portfólio: navegação
  em pílula de vidro, hero com brilho roxo/rosa e selos de resumo, capas com
  profundidade, cards e planos com elevação ao passar o mouse/toque
- Plano Ultimate em destaque com selo "Mais completo"; vantagens com ícone em
  círculo e texto abaixo (nada atrás de ícone)
- Formulário, diálogos e rodapé polidos; temas claro/escuro mantidos e
  mobile sem rolagem lateral

## v1.2.0 — 2026-12-27
Legacy + site no portfólio:
- `legacy-v1/` com a v1.0 original preservada como era (nota no README dela)
- Detalhe de cada jogo ao clicar no card e checkout simulado dos planos
  (loja fictícia, sem cobrança, sem dados de pagamento; salvo só no aparelho)
- Formulário de contato sem servidor PHP: validado, salvo localmente e com
  confirmação (processamento real em PHP continua no repositório)
- Site rodando dentro do portfólio em `projetos/unity-project/`, card com
  imagem e botão "Abrir site"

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
Versão original acadêmica (HTML/CSS/PHP), preservada em `legacy-v1/`.
