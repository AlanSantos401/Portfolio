# Portfólio — Alan dos Santos

Portfólio pessoal de Alan dos Santos, desenvolvedor Full-Stack.
Visual dark/premium com tema claro opcional, tudo em **uma única página**: cada seção ocupa
100vh (uma tela) e fica empilhada na ordem do menu — sem sobreposição entre elas.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [GSAP](https://gsap.com/) (`gsap` + `@gsap/react` + `ScrollTrigger`) para as animações
- CSS puro com variáveis (sem framework de UI)
- Fontes Google: `Sora` (display), `Inter` (texto) e `Instrument Serif` (citação)

## Rodando localmente

```bash
npm install
npm run dev
```

O servidor sobe em `http://localhost:5173/`.

## Página única / seções

A ordem das seções é a mesma do menu do header (links de âncora):

| Seção             | Âncora        | Componente                  |
| ----------------- | ------------- | --------------------------- |
| Início            | `#inicio`     | `Hero`                      |
| Projetos          | `#projetos`   | `Projetos` + `ProjectDialog`|
| Tecnologias       | `#tecnologias`| `Tecnologias`               |
| Sobre mim         | `#sobre`      | `About`                     |
| Contato + Footer  | `#contato`    | `Contato` + `Footer`        |

- Cada seção tem `min-height: 100svh` e é empilhada na ordem do header, sem invadir a
  área da próxima. A rolagem é natural (`scroll-behavior: smooth` nas âncoras).
- No desktop, todas as seções cabem exatamente em uma tela (100vh) em 1440×900,
  1366×768, 1280×800 e 1920×1080. Em telas menores/mobile as seções crescem em altura
  para caber o conteúdo, mas continuam empilhadas sem sobreposição.
- A seção **Projetos** usa uma vitrine em 100vh: moldura de navegador com a foto do
  projeto à esquerda e uma fila vertical infinita à direita. O item ativo fica
  centralizado, com barra de progresso, e o carrossel avança sozinho a cada 5,2s;
  passar o mouse sobre a foto pausa o timer.
- O `Header` é fixo (68px no desktop, 56px no mobile), com fundo de vidro preto
  translúcido (`backdrop-filter`), o item ativo acompanhando a seção visível (scroll spy) e
  alternador de tema claro/escuro. Em tablets (768–1180px) exibe a navegação completa
  do desktop em escala menor; o menu hambúrguer só aparece em telas ≤ 767px (`Header.tsx`).
- Links antigos com hash de rota (`#/projetos`) são redirecionados para a âncora da
  seção (`#projetos`) ao carregar (`App.tsx`).
- Cada seção é um `<section>` e o conteúdo principal fica dentro de um único `<main>`.

## Scripts

| Comando             | O que faz                                      |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento com HMR           |
| `npm run build`     | Type-check + build de produção em `dist/`     |
| `npm run preview`   | Serve o build de produção localmente           |
| `npm run typecheck` | Só o type-check do TypeScript                  |

## Estrutura

```
index.html                 entrada do Vite (meta tags, fontes, favicon)
public/
  assets/                  capturas dos projetos, fundo, silhueta fallback
  icons/                   logos das tecnologias (SVG) usados em Tecnologias e nos chips
  Alan_dos_Santos.pdf      currículo para download
  favicon.svg
src/
  App.tsx                  main único + seções empilhadas + âncoras no carregamento
  main.tsx                 tema inicial e imports globais
  components/
    Header.tsx             menu fixo por âncoras, scroll spy, tema, menu mobile
    Hero.tsx               seção Início: texto, CTAs, balão, dock de tecnologias, mascote
    TechDock.tsx           7 tiles que trocam de tecnologia com GSAP e sorteio inteligente
    Projetos.tsx           seção Projetos: vitrine (foto + carrossel vertical infinito)
    ProjectDialog.tsx      modal de detalhes do projeto (imagem, destaques, techs, links)
    Tecnologias.tsx        seção Tecnologias: faixa de logos, dashboard de categorias e modal de skills
    Contato.tsx            seção Contato (copy, canais, citação + Footer)
    Footer.tsx             rodapé (marca, copyright, redes sociais)
    About.tsx              seção Sobre mim (janela que abre com ScrollTrigger + modal de bio)
    Backdrop.tsx           fundo (linhas, monograma AS, pontos, ruído)
    Icons.tsx              ícones de interface e redes sociais em SVG
  data/
    tech.ts                catálogo e categorias das tecnologias (tint, ícone, nota)
    projects.ts            dados dos 10 projetos (destaques, techs, repositórios, demo)
  lib/asset.ts             resolve caminhos respeitando o base do Vite
  styles/
    tokens.css             cores, fontes, espaçamentos, easings
    global.css             reset e estilos base
    pages.css              estilos compartilhados das seções de tela cheia
legacy/                    versão anterior em HTML/CSS/JS puro (referência)
videos/                    vídeos dos projetos (NÃO entram no build; só referência local)
CHANGELOG.md               histórico datado das modificações do projeto
```

## Conteúdo das seções

- **Início (`#inicio`)**: título "Alan dos Santos", balão "Sempre em busca de evoluir!",
  CTA "Ver meus projetos" (rola até `#projetos`), "Baixar Currículo" (PDF) e dock de
  7 tiles em rotação. O visual desvanece com o scroll.
- **Projetos (`#projetos`)**: vitrine com os 10 projetos (`src/data/projects.ts`) em um
  carrossel vertical infinito. À esquerda, uma moldura de navegador mostra a captura do
  projeto ativo (com a URL, o selo "Premiado no DevClub" quando houver e o botão
  "Ver o site"/"Ver no GitHub" para abrir o link externo). O botão "Ver projeto" abre o
  `ProjectDialog` com descrição, destaques, chips de tecnologias e links de
  demo/repositório. Os chips mostram no máximo 10 tecnologias por vez (duas fileiras de
  5); quando o projeto tem mais de 10 (PrimeBurguer e DevBills), dois chips são trocados
  aleatoriamente a cada 2,8s pelas tecnologias que ficaram de fora, com animação de
  entrada (desligada em `prefers-reduced-motion`). À direita, a fila lista nome + descrição curta: o item ativo fica
  centralizado, com borda e barra de progresso, e o carrossel avança automaticamente a
  cada 5,2s. Passar o mouse sobre a foto pausa o timer (retoma ao sair); abrir o diálogo
  ou trocar de aba também pausa. Clicar em qualquer item da fila (ou focar pelo teclado)
  leva o carrossel até ele; depois do último projeto a fila volta ao primeiro usando
  3 cópias da lista para o loop contínuo. Em `prefers-reduced-motion` o autoplay é
  desligado e as trocas são instantâneas. Em telas ≤ 900px a vitrine vira coluna única
  (moldura em cima, fila embaixo). No celular (≤ 767px) a fila tem 162px e mostra 2
  projetos com o ativo no topo; no tablet retrato (768–900px) ela cresce
  (`clamp(400px, 42vh, 500px)`) e centraliza o ativo como no desktop, exibindo 5–6
  projetos, com `--gutter` maior (mais respiro lateral) em `tokens.css`.
- **Tecnologias (`#tecnologias`)**: cabeçalho editorial centralizado no topo da seção
  ("Ferramentas que uso para construir soluções") e, abaixo, o dashboard em estilo de
  vitrine de skills, ancorado na parte de baixo da tela (a faixa de logos e os cards
  ficam próximos à borda inferior). A faixa é um carrossel infinito em GSAP que desliza
  12 logos do stack da esquerda para a direita em velocidade moderada: desacelera
  quando o ponteiro passa por cima (e o nome do logo surge logo abaixo do ícone),
  usa cursor `grab`/`grabbing` com arraste manual e
  vira uma grade estática de 12 logos com `prefers-reduced-motion`. O card principal de
  **Front-end** (sempre em destaque) tem eyebrow, contagem de skills, título, descrição,
  tags, grade 2 × 3 com as primeiras 6 skills (ícone + nome + nota), faixa com todos os
  ícones da categoria e o botão "Abrir". À direita ficam os cards de **Back-end**, **Mobile** e **IA**, cada um
  com contagem, título, descrição, prévia de ícones (com selo `+N` quando houver mais) e
  seta. Clicar em "Abrir" ou em qualquer card lateral abre o modal de skills da
  categoria: barra `Skills: // FRONT` com botão `esc · fechar`, abas `#front`, `#back`,
  `#mobile` e `#ia` (com navegação por setas/Home/End) e a grade 2 × N com todas as
  skills. O modal usa `<dialog>` nativo, trava a rolagem (`dialog-aberto`), prende o Tab
  no painel, fecha com Esc/backdrop/botão e devolve o foco ao botão que o abriu. Em
  telas ≤ 900px o card principal fica em cima e os laterais viram 3 colunas; no celular
  (≤ 767px) os laterais empilham (o carrossel continua em uma fileira; no modo estático
  a faixa vira 2 fileiras de 6 logos); em ≤ 440px a grade de skills do card principal
  passa a ter 1 coluna.
- **Sobre mim (`#sobre`)**: card em 3 colunas (texto, diferenciais e a "janelinha" da
  foto). A janela usa `public/assets/foto_sobre_mim.webp` (com `sobre-silhueta.svg` de
  fallback) numa moldura inclinada (`skewX(-10deg)` com a foto contra-inclinada e alargada
  para preencher o formato todo), com borda de 2px contornando todo o perímetro arredondado
  e um sombreado em gradiente/vinheta por cima da foto. A janela abre com GSAP + `ScrollTrigger` (variável CSS `--open` animada conforme
  a seção entra na tela, com `scrub`). Em telas ≤ 900px e com `prefers-reduced-motion`,
  a janela já aparece aberta. "Conheça mais sobre mim" abre um `<dialog>` nativo em formato de
  cartão com a foto (`foto.webp`) à esquerda, a biografia no centro e o mascote à direita; em
  telas ≤ 900px o cartão vira coluna única com rolagem interna.
- **Contato (`#contato`)**: copy "Vamos construir algo incrível juntos?", CTA
  "Fale comigo" (`wa.me/5574981215249`, WhatsApp), linhas de contato (E-mail, LinkedIn, GitHub) e citação em
  serif itálica "Código hoje. Grandes conquistas amanhã.", seguida do `Footer`
  ("© 2026. Todos os direitos reservados." + LinkedIn/GitHub/Instagram) no pé da tela.

## Animações

- **GSAP**: dock de tecnologias (entrada/saída dos tiles e troca com sorteio que evita
  repetir o mesmo tile ou alternar em ciclo), vitrine de Projetos (deslize do carrossel
  vertical, crossfade + zoom da foto e barra de progresso do autoplay) e abertura da
  janelinha da seção Sobre mim (`ScrollTrigger`).
- Demais animações de entrada/hover usam CSS (com `prefers-reduced-motion` respeitado).

## Imagens / mascotes

Todas as imagens raster do site estão em **WebP** (ícones e ilustrações vetoriais
continuam em SVG).

- `public/assets/dev.webp` — mascote exibido no lado direito do Hero com as luzes e o
  anel de destaque ao fundo. Se o arquivo faltar, aparece o monograma **AS** como fallback.
- `public/assets/foto_sobre_mim.webp` — foto da seção "Sobre mim" usada dentro da
  "janelinha". Se faltar, entra a ilustração `public/assets/sobre-silhueta.svg`.
- `public/assets/foto.webp` — foto exibida no modal "Sobre mim".

## Vídeos

Os arquivos em `videos/` (10 MP4, ~224 MB no total) não são copiados para `public/` nem
para o build; a pasta fica apenas como referência local. Os cards e modais usam as
capturas em `public/assets/` para manter o deploy leve.

## Publicação

O `vite.config.ts` usa `base: '/Portfolio/'` no build, compatível com GitHub Pages em
`https://alansantos401.github.io/Portfolio/`.

1. `npm run build`
2. Publique o conteúdo de `dist/` na branch/fonte configurada no GitHub Pages
   (por exemplo, branch `gh-pages` ou uma GitHub Action de Pages).

## Legado

A versão anterior (HTML + CSS + JavaScript puro) está preservada em `legacy/`.
