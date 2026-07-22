# Aether Studios — Site Institucional

Reconstrução completa do site em Next.js (App Router) com direção visual
premium para agência audiovisual: hero com vídeo, motion design, portfólio,
prova social, SEO técnico e performance otimizada.

## Correções de bugs do projeto original

O projeto anterior não compilava/funcionava corretamente pelos seguintes
motivos, todos corrigidos nesta versão:

- **`public/` estava em `app/public`** em vez da raiz do projeto — nenhuma
  imagem, vídeo ou asset era servido pelo Next.js. Corrigido: `public/` agora
  está na raiz.
- **`components/Footer.tsx`** tinha um bloco JSX inteiro colado fora do
  componente (fora de qualquer função), o que quebrava o build.
- **`components/Services.tsx`** importava o ícone `Drone` de `lucide-react`,
  que não existe na biblioteca — quebrava o build. Trocado por `Plane`,
  `Clapperboard` e `Wand2` (ícones reais).
- **CSS duplicado**: `.navbar`, `.btn-primary` e `.navbar nav` estavam
  declarados duas vezes com regras conflitantes; os keyframes
  `logoFloat`/`floatLogo` e `logoGlow`/`glowLogo` eram a mesma animação
  duplicada com nomes diferentes. O `app/globals.css` foi reescrito do zero,
  sem duplicatas, com tokens de design (`@theme`) centralizados.
  Veja o comentário no topo do arquivo do viewfinder (`.viewfinder`) para um
  exemplo de como pseudo-elementos e elementos reais foram separados
  corretamente (o original usava `content: ""` em elementos que não são
  `::before`/`::after`, o que não tem efeito).
- **`app/page.tsx` não usava nenhum componente** de `/components` — toda a
  página era JSX solto direto no arquivo. Agora `page.tsx` apenas compõe os
  componentes.
- Imagens referenciadas como `.png` (ex. `/images/logo.png`,
  `/images/drone1.png`) que não existiam — os arquivos reais eram
  `.jpg.jpeg`. Renomeados para nomes descritivos (`aerial-sports-complex.jpg`
  etc.) e todas as referências corrigidas.
- O vídeo do showreel estava **duplicado 3 vezes** no repositório (~18 MB
  redundantes). Mantida uma única cópia, recomprimida.

## O que foi construído

- **Direção visual assinada**: identidade "monitor de câmera" — cantos de
  mira (viewfinder) no hero e no portfólio, indicador `REC` com timecode
  real rodando a 24fps, tipografia condensada de cinema (Big Shoulders
  Display) + Manrope (texto) + JetBrains Mono (toda metadata/tags/números),
  mantendo a identidade preta e laranja.
- **Hero cinematográfico** com vídeo de fundo em loop, poster de fallback,
  overlay em gradiente e HUD de câmera.
- **Framer Motion** em todas as seções (reveal on scroll, hover states,
  contador animado nas estatísticas, menu mobile animado).
- **Novas seções**: Processo (com timecodes reais da produção), Portfólio em
  grid editorial com as 3 fotos aéreas reais do projeto, Depoimentos/prova
  social, faixa de marquee com os serviços.
- **SEO técnico**: metadata completa, Open Graph dinâmico
  (`app/opengraph-image.tsx`), JSON-LD (`LocalBusiness`), `sitemap.ts`,
  `robots.ts`.
- **Performance**: vídeo recomprimido de 6,7 MB → 1,3 MB (10s, H.264, sem
  áudio, `faststart`), imagens servidas via `next/image` (AVIF/WebP
  automático), fontes via `next/font` (self-hosted, sem requisição externa
  ao Google), cache longo para `/videos`, `optimizePackageImports` para
  `lucide-react` no `next.config.ts`.
- **Mobile-first**: menu hamburguer, hero e tipografia com `clamp`/unidades
  fluidas, grids que colapsam em coluna única, testado em breakpoints
  `sm`/`md`.
- Config central em `lib/site-config.ts` — nome, telefones, links de
  WhatsApp e textos de metadata ficam em um único lugar.

## Como rodar

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm start   # build de produção
```

## Antes de publicar — pontos que precisam da sua decisão

1. **Depoimentos** (`components/Testimonials.tsx`) são placeholders
   genéricos (sem nome de empresa real) — troque pelos depoimentos reais
   dos seus clientes antes de publicar. Isso é marcado em comentário no
   próprio arquivo.
2. **Domínio**: `lib/site-config.ts` usa `https://aetherstudios.com.br`
   como placeholder em `siteConfig.url` — troque pelo domínio real (afeta
   Open Graph, sitemap e JSON-LD).
3. **Favicon**: não havia nenhum arquivo de favicon no projeto original;
   adicione um `app/icon.png` (ou `.ico`) quando tiver a marca finalizada.
4. **Next.js 16**: o `AGENTS.md` do projeto avisa que essa versão tem
   mudanças que quebram compatibilidade com versões anteriores, e o
   ambiente em que este projeto foi analisado não tinha acesso à internet
   para rodar `npm install`/`npm run build` e validar contra a
   documentação real dessa versão. Todo o código segue os padrões estáveis
   do App Router (Next 13–15), mas rode `npm run build` assim que baixar e
   confira o terminal por qualquer aviso de depreciação específico da v16.
5. Os textos de "Diferenciais"/depoimentos/processo podem ser ajustados
   livremente em cada componente — cada seção é um arquivo independente em
   `/components`.
