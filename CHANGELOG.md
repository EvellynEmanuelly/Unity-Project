# Changelog

## v1.6.0 — 2026-12-27
Auditoria de segurança/integridade/código + layout menos espaçoso (pedido da Evy):
- CSP restritiva e política de referrer; mapa em iframe com `sandbox`
- Capas recomprimidas (480×275 WebP): 793 KB → 499 KB (−37%), integridade
  conferida (30/30 capas, formato WebP válido, sem capa faltando/sobrando)
- `localStorage` validado por formato e tamanho; acessibilidade da avaliação
- PHP reforçado: tipos dos campos validados, sessão estrita/só cookies,
  cookie `Secure` em HTTPS e cabeçalhos de segurança
- Espaçamentos compactados (hero, seções, cards, planos, filtros, rodapé)
  mantendo respiro legível no celular e no computador
- Assets versionados com `?v=1.6.0`

## v1.5.2 — 2026-12-27
Correção definitiva dos filtros ainda brancos no celular: a causa era cache
— o HTML novo (?v=5) carregava o `styles.css` antigo guardado no aparelho
(GitHub Pages manda `Cache-Control: max-age=600` e o CSS não tinha versão
na URL). Agora `styles.css`, `js/capas.js` e `js/scripts.js` são pedidos
com `?v=1.5.2`, então qualquer mudança futura de visual chega na hora.

## v1.5.1 — 2026-12-27
Correção dos filtros no celular (print da Evy): card de vidro, labels acima
dos campos, inputs/selects arredondados em largura total com estilo próprio
nos temas claro/escuro (sem o branco padrão do Android), grade de 2 colunas
no desktop e 1 coluna no mobile, botão limpar alinhado.

## v1.5.0 — 2026-12-27
Catálogo maior com filtros (pedido da Evy):
- De 18 para **30 jogos** (+12: Baldur's Gate 3, Stardew Valley, Hades,
  Hollow Knight, Terraria, Portal 2, DOOM Eternal, Resident Evil 4, Sekiro,
  Persona 5 Royal, Street Fighter 6 e Celeste), com capas oficiais otimizadas
  em WebP local, avaliações ilustrativas, gênero e plataformas
- **Filtros combináveis** no catálogo: busca por nome (sem acento), gênero,
  plataforma e ordenação por avaliação ou nome, com botão limpar e contador
  "Mostrando X de 30 jogos"; layout adaptado ao celular

## v1.4.0 — 2026-12-27
Fonte, cores antigas modernas e catálogo maior (pedido da Evy):
- Tipografia moderna: Sora nos títulos e Inter no texto (Google Fonts, reserva
  do sistema), no lugar da fonte padrão
- Visual de volta às cores da versão antiga — azul-marinho `#051650` e roxo
  `#8f2dff` — em acabamento moderno 2026/2027 (vidro, degradês, arredondado)
- Catálogo de 10 para **18 jogos** (Elden Ring, God of War Ragnarök, Hogwarts
  Legacy, Cyberpunk 2077, Red Dead Redemption 2, Forza Horizon 5, EA Sports
  FC 26 e Minecraft), com gênero, plataformas e novas avaliações ilustrativas
  (nota + quantidade) nos cards, no carrossel e no detalhe
- **Capas oficiais dos jogos** (Steam/Rockstar/Wikimedia) otimizadas em WebP
  e embutidas localmente (`js/capas.js`), com selo de nota; marcas e artes
  pertencem aos respectivos donos, uso ilustrativo em loja fictícia de estudo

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
