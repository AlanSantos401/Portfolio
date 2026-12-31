# Changelog — Portfólio Alan dos Santos

Registro das modificações feitas no projeto, com data e arquivos afetados, para manter o
histórico de quem alterou e onde alterou.

**Autoria das entradas abaixo:** assistente de IA OpenCode, a pedido de Alan dos Santos.

---

## 31/12/2026

### Vitrine de projetos no celular
- A fila vertical de projetos no celular passou a exibir **3 itens** em vez de 2
  (`src/components/Projetos.css`: `.showcase__side` de `162px` para `240px` em
  `max-width: 900px` e também no ajuste para telas baixas).
- Alteração restrita ao mobile; desktop e tablet mantêm o comportamento anterior.

### Modal de projeto no celular
- Removido o botão **"Voltar para projetos"** de todas as telas; o modal agora usa apenas
  o botão **X** para fechar (`src/components/ProjectDialog.tsx`,
  `src/components/ProjectDialog.css`).
- Removido o ícone `IconArrowLeft` de `src/components/Icons.tsx`, que ficou sem uso.
- Painel do modal reposicionado no mobile: margem de `5dvh` no topo e `5dvh` embaixo
  (espaçamento dividido igualmente), com o painel ocupando os 90% centrais da tela e
  rolagem interna, evitando corte na parte inferior (`src/components/ProjectDialog.css`).
- Rodapé do modal no celular corrigido: coluna única (`grid-template-columns: minmax(0, 1fr)`),
  metadados em uma linha que cabe no painel e botões de ação empilhados em largura total,
  ficando sempre visíveis enquanto o conteúdo central rola internamente.
- Atualizado o `README.md` com a nova altura/quantidade de itens da fila no celular.

---

## 30/12/2026

### Imagens convertidas para WebP
- Todas as imagens raster usadas pelo site foram convertidas para **WebP** (qualidade 85),
  reduzindo o total de ~29,9 MB para ~2,38 MB.
- Referências atualizadas em:
  - `src/data/projects.ts` (capas e galerias dos projetos)
  - `src/components/Hero.tsx` (mascote `dev.webp`)
  - `src/components/About.tsx` (`foto_sobre_mim.webp` e `foto.webp`)
  - `index.html` (`og:image` → `Portfolio.webp`)
  - `legacy/index.html` e `legacy/styles.css` (referências antigas também atualizadas)
- Arquivos `.png`/`.jpg` originais removidos de `public/assets/`.
- Ícones e ilustrações vetoriais (`.svg`) foram mantidos como SVG.

### Limpeza de código e arquivos
- Removidos os componentes de ícone não utilizados em `src/components/Icons.tsx`:
  `IconMonitor`, `IconServer`, `IconSparkle` e `IconPlay`.
- Removidos de `src/data/projects.ts` os exports não utilizados:
  `FEATURED_PROJECTS` e `OTHER_PROJECTS`; tipos `ProjectLink` e `ProjectDevice`
  deixaram de ser exportados por só serem usados internamente.
- Removido o export não utilizado de `TechCategory` em `src/data/tech.ts`.
- Removidas as imagens órfãs `public/assets/ff.webp` e `public/assets/oo.webp`.
- Documentação atualizada em `README.md` (nomes das imagens WebP e seção de imagens/mascotes).

### Documentação
- Criação deste `CHANGELOG.md`.

---

## 29/12/2026

### Modal "Sobre mim" refinado
- Altura da div principal reduzida em ~10% (`height: min(81svh, 774px)` no desktop).
- Conteúdo alinhado ao topo, com o rótulo "Sobre mim" mais próximo da borda superior.
- Textos aumentados ~2–3px e proporcionais (parágrafos, cargo e destaques).
- Foto desktop ampliada para `300×468px`, alinhada ao rodapé do texto e com folga do botão X.
- Ajustes responsivos para tablet, telas baixas e celular.
- Arquivos: `src/components/About.css` (e ajustes de estrutura em `src/components/About.tsx`).

### Galeria de projetos com segunda imagem (`_1`)
- Segunda miniatura adicionada a partir dos arquivos `_1` para:
  - Jogo da Cobrinha (`jogo-da-cobrinha_1`)
  - PrimeBurguer (`primeburguer_1`)
  - DevCine (`devcine_1`)
  - DevTempo / Previsão do Tempo (`previsao-do-tempo_1`)
  - Estudando com Fé (`estudando_com_fe_1`)
- `ProjectDialog` passou a manter sempre 4 miniaturas, repetindo a capa quando ainda faltam
  imagens extras.
- Arquivos: `src/data/projects.ts`, `src/components/ProjectDialog.tsx`.

### Vitrine de projetos
- Fundo da área das imagens da vitrine alterado para branco (`#ffffff`) em
  `src/components/Projetos.css` (`.showcase__stage`).

### Zoom na imagem principal do modal de projeto
- Ao passar o mouse sobre a imagem principal do modal, ela aplica zoom suave de `1.07x`
  em `0.55s`, respeitando `prefers-reduced-motion`.
- Arquivo: `src/components/ProjectDialog.css`.

---

## Observações para futuras modificações

- `legacy/` e `videos/` foram mantidos por serem referência local/versão anterior.
- `public/assets/conversor-de-moeda-celular.webp` e
  `public/assets/conversor-de-moeda-computador.webp` continuam na pasta, mas ainda não são
  usados pelo código; servem para uma futura atualização da capa do projeto Conversor de Moedas.
- Antes de publicar, rodar `npm run build` (`tsc --noEmit && vite build`).
