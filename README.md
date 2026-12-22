# Carlos Henrique Leite — Portfólio

Portfólio pessoal de **Carlos Henrique Leite**, desenvolvedor FullStack júnior em formação (Fortaleza-CE, 4º período de ADS na UNINASSAU). Página única, em **pt-BR** (principal) e **inglês**, com tema claro suave por padrão, tema escuro opcional, carrossel WebGL de projetos e formulário de contato via Web3Forms.

> **Status:** pronto para publicar, com conteúdos pendentes **marcados na própria interface**. Nada foi inventado: o que ainda não foi enviado ou aprovado aparece como `[EMAIL PENDENTE]`, `[LINK PENDENTE]`, `[PRINT PENDENTE]`, `Foto pendente`, `Rascunho — revisar`, `Lista provisória — confirmar` ou `PDF pendente`. **Ainda não há deploy** (veja [Deploy na Vercel](#deploy-na-vercel)).

![Prévia do portfólio — tema claro, hero](docs/preview.png)

| Tema escuro | Projetos (WebGL) |
| --- | --- |
| ![Hero no tema escuro](docs/preview-dark.png) | ![Seção de projetos no tema escuro](docs/projects-dark.png) |

---

## Sumário

- [Stack e dependências](#stack-e-dependências)
- [Como rodar](#como-rodar)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Onde editar cada conteúdo](#onde-editar-cada-conteúdo)
- [Conteúdo pendente](#conteúdo-pendente)
- [O hero](#o-hero)
- [Formulário de contato (Web3Forms)](#formulário-de-contato-web3forms)
- [Acessibilidade, movimento e desempenho](#acessibilidade-movimento-e-desempenho)
- [Carrossel ArcGallery — adaptações](#carrossel-arcgallery--adaptações)
- [Deploy na Vercel](#deploy-na-vercel)
- [Créditos](#créditos)

---

## Stack e dependências

| Tecnologia | Por que está aqui |
| --- | --- |
| **React 19** (`react`, `react-dom`) | Biblioteca de UI; componentes funcionais, contexto para tema/idioma e `lazy`/`Suspense` para carregar o carrossel sob demanda. |
| **Vite 8** (`vite`) | Servidor de desenvolvimento e bundler; gera o `dist/` e faz o code splitting do chunk WebGL. |
| **TypeScript 7** (`typescript`) | Tipagem estrita em todo o `src/` — sem `any`; o build roda `tsc --noEmit` antes do Vite. |
| **Tailwind CSS 4** (`tailwindcss`, `@tailwindcss/vite`) | Design tokens semânticos (`paper`, `surface`, `ink`, `muted`, `line`, `accent`) e utilitários; tema via `data-theme` no `<html>`. |
| **Motion** (`motion`, importado como `motion/react`) | Revelações por máscara no hero e nas seções, botões magnéticos, parallax do hero, preloader, transições do menu mobile e cursor customizado. |
| **Lenis** (`lenis`) | Scroll suave da página e navegação por âncoras; `autoRaf` cuida do loop. Desligado com `prefers-reduced-motion`. |
| **Archivo Black** (`@fontsource/archivo-black`) | **Única fonte do site inteiro** (títulos e texto), peso 400, auto-hospedada via Fontsource — é o mesmo arquivo do Google Fonts, sem requisição externa nem `<link>` no `<head>`. `font-synthesis-weight: none` evita “negrito falso” nas classes `font-medium`/`font-semibold`; o itálico das palavras de destaque é sintético. |
| **`@vitejs/plugin-react`** | Integração oficial do React com o Vite (Fast Refresh em dev, transformação JSX). |
| **`@types/react`, `@types/react-dom`, `@types/node`** | Definições de tipos para o TypeScript (React e API do Node usada no `vite.config.ts`). |

Ícones: conjunto inline próprio em `src/components/ui/icons.tsx` (sem dependência externa), incluindo os ícones de marca do LinkedIn e do GitHub e o de e-mail usados nas redes sociais do hero e da seção Sobre (`src/components/ui/SocialLinks.tsx`). Os ícones da seção Stack são as **logos oficiais** inline em `src/components/ui/stack-icons.tsx` (do conjunto Logos do Iconify e do Simple Icons; gradientes com ids próprios, sem requisições externas), sobre um círculo de fundo claro fixo (`--color-tile`) que garante contraste das marcas nos dois temas. Não há biblioteca de UI, roteador nem cliente HTTP — o site é uma única página com âncoras.

---

## Como rodar

Pré-requisitos: **Node.js 20.19+ ou 22.12+** (exigência do Vite 8; desenvolvido com Node 26) e npm.

```bash
npm install       # instala as dependências
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # checagem de tipos + build de produção em dist/
npm run preview   # serve o build de produção localmente
npm run typecheck # só a checagem de tipos (tsc --noEmit)
```

| Script | O que faz |
| --- | --- |
| `dev` | Sobe o Vite em modo desenvolvimento. |
| `build` | `tsc --noEmit && vite build` — falha se houver erro de tipo. |
| `preview` | Serve o conteúdo de `dist/` (ideal para testar o build). |
| `typecheck` | Roda apenas o TypeScript em modo estrito. |

O build injeta `VITE_SITE_URL` (ou `http://localhost:5173` se ausente) nas metatags `canonical`, Open Graph e Twitter Card definidas em `index.html`.

---

## Variáveis de ambiente

Copie `.env.example` para `.env` (o arquivo `.env` está no `.gitignore`). Nada é obrigatório para rodar localmente.

| Variável | Para que serve | Se estiver vazia |
| --- | --- | --- |
| `VITE_WEB3FORMS_KEY` | Access key do [Web3Forms](https://web3forms.com) usada no formulário de contato. | O formulário exibe o selo **“Web3Forms: chave pendente”** e, ao enviar, o aviso **“Formulário em configuração”** — nada é enviado. |
| `VITE_SITE_URL` | URL pública do site (sem barra no final), usada em `canonical`, Open Graph, Twitter Card e na imagem de prévia. | Cai em `http://localhost:5173`. Defina ao publicar (ex.: `https://seu-projeto.vercel.app`). |

---

## Estrutura de pastas

```text
.
├─ docs/                      # capturas usadas neste README
├─ public/
│  ├─ projects/               # prints dos projetos (WebP, largura 1280 px)
│  ├─ portfolio-img-540.webp  # retrato do hero em 5:6 (WebP 540/720/1080 px de largura)
│  ├─ portfolio-img-720.webp
│  ├─ portfolio-img-1080.webp
│  ├─ portfolio-img.jpeg      # retrato original (fonte)
│  ├─ favicon.ico             # favicon multi-tamanho (16/32/48 px, fundo transparente)
│  ├─ favicon-16x16.png       # PNGs com fundo transparente (16, 32, 48 e 96 px)
│  ├─ favicon-32x32.png
│  ├─ favicon-48x48.png
│  ├─ favicon-96x96.png
│  ├─ apple-touch-icon.png    # 180×180, fundo preto opaco (iOS)
│  ├─ icon-192.png            # ícones do manifest (192 e 512 px)
│  ├─ icon-512.png
│  ├─ site.webmanifest
│  ├─ favicon-chl.jpeg        # arte original do logo "chl." (fonte dos ícones)
│  ├─ og-image.png            # imagem de prévia 1200×630 (OG/Twitter)
│  └─ robots.txt
├─ src/
│  ├─ components/
│  │  ├─ sections/            # Hero, About, Projects, Stack, Education, Contact, Footer
│  │  └─ ui/                  # ArcGallery, Header, Preloader, Cursor, Magnetic, Button, ProjectGrid, stack-icons…
│  ├─ data/                   # CONTEÚDO separado do layout (ver abaixo)
│  ├─ hooks/                  # tema, idioma, scroll suave, reduced motion, WebGL2, in-view
│  ├─ lib/                    # cn (classes) e markup (`*itálico*` → <em>)
│  ├─ App.tsx                 # provedores + ordem das seções
│  ├─ main.tsx                # fontes, CSS do Lenis, CSS do site e montagem do React
│  ├─ index.css               # tokens do tema, utilitários, cursor, foco da lista do carrossel
│  └─ vite-env.d.ts           # tipos das variáveis de ambiente
├─ index.html                 # SEO, OG/Twitter, favicon, script anti-flash de tema/idioma
├─ vite.config.ts             # alias @/, plugin que injeta VITE_SITE_URL
├─ tsconfig.json              # strict, paths @/*, sem any implícito
└─ .env.example
```

Todo o conteúdo textual e os dados pessoais ficam em `src/data/` — os componentes cuidam só da apresentação.

---

## Onde editar cada conteúdo

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/profile.ts` | Nome, linhas do nome gigante do hero (`nameLines`), idade, cidade, **foto do retrato no hero** (`photoUrl` + `photoSrcSet`), **e-mail**, **GitHub**, **LinkedIn**, **URL do currículo (PDF)** e a chave do Web3Forms (lida de `VITE_WEB3FORMS_KEY`). Campos `null` = pendente. |
| `src/data/projects.ts` | Os 4 projetos (título, legenda = stack principal, imagem, **link**). Flags `projectDrafts.images` e `projectDrafts.links` controlam os selos de pendência. |
| `src/data/stack.ts` | Tecnologias da seção Stack (nome + id do ícone, na ordem em que aparecem) e a flag `stackDraft` (hoje `false`: lista definitiva com React, TypeScript, JavaScript, Vite, Tailwind CSS, Vercel, Next.js, Nest.js e Bootstrap). A seção renderiza duas faixas com ícones circulares correndo em sentidos opostos, que pausam no hover e viram grade estática com `prefers-reduced-motion`; a lista acessível fica em `sr-only`. Para incluir uma tecnologia nova, adicione o logo em `src/components/ui/stack-icons.tsx` (e o id em `StackIconId` e em `stackIconSizing`). |
| `src/data/education.ts` | Formação (UNINASSAU, ADS, 4º período) e o array `experiences` (hoje vazio; se receber itens reais, eles aparecem automaticamente). |
| `src/data/copy.ts` | **Todo** o texto da interface em pt-BR e inglês: navegação, hero, sobre, projetos, stack, formação, contato, formulário (incluindo mensagens de erro), rodapé e metadados. Também a flag `copyDrafts` (selos “Rascunho — revisar”). |
| `src/data/site.ts` | URL do site, chaves de `localStorage`, ids e ordem das seções. |
| `index.html` | Título, descrição, Open Graph/Twitter padrão (pt-BR) e script que evita flash de tema/idioma. |
| `public/projects/*.webp` | Prints dos projetos em WebP real (largura 1280 px, ~14–86 KB cada). |
| `public/portfolio-img-{540,720,1080}.webp` | Retrato do hero em 5:6 nas larguras 540, 720 e 1080 px; `portfolio-img.jpeg` é o original. O preload em `index.html` usa o mesmo `imagesrcset`/`imagesizes` do Hero. |
| `public/og-image.png` | Imagem de compartilhamento 1200×630. |
| `public/favicon.ico`, `public/favicon-{16x16,32x32,48x48,96x96}.png`, `public/icon-{192,512}.png` | Favicons com fundo transparente, gerados a partir de `public/favicon-chl.jpeg` (logo `chl.` roxo). |
| `public/apple-touch-icon.png` | Ícone 180×180 para iOS, com fundo preto opaco. |
| `public/site.webmanifest` | Manifest com os ícones de 192 e 512 px (Android/PWA). |

**Como os placeholders se resolvem sozinhos:**

- `profile.photoUrl` / `profile.photoSrcSet` preenchidos → o espaço reservado do retrato no hero (trama diagonal, monograma `chl.` e selo “Foto pendente”) vira a foto real. **Formato ideal:** retrato vertical 5:6 (ex.: 1080×1296), rosto na metade superior/central — o card aplica `object-cover` e cantos arredondados. Para trocar a foto: gere as variações WebP (540/720/1080 px de largura), atualize `photoUrl`/`photoSrcSet` em `src/data/profile.ts` e o `<link rel="preload">` em `index.html` (mesmo `imagesrcset`/`imagesizes` para não baixar duas vezes).
- `profile.email` preenchido → a linha de e-mail vira link `mailto:` com botão **Copiar** (com estados “Copiado”/“Falha ao copiar”).
- `profile.github` / `profile.linkedin` preenchidos → viram links externos na seção Contato com um **ícone de canal** no lugar do nome (o domínio segue como texto do link) e o ícone de e-mail entra junto; ativam também os botões de ícone **LinkedIn** e **GitHub** do hero e os ícones de redes da seção Sobre. Se voltarem a `null`, os botões do hero ficam desabilitados com o selo “Link pendente”/“Links pendentes” e o ícone some do Sobre.
- `profile.cvUrl` preenchido → o botão **Currículo** no hero passa a abrir o arquivo em nova aba (hoje aponta para `/Curriculo.CH.png`; para PDF, salve `public/Curriculo.CH.pdf` e troque o valor para `/Curriculo.CH.pdf`). O arquivo fica em `public/`, mas o caminho **não** leva `/public` — o Vite serve `public/` na raiz do site.
- `projects[i].href` preenchido → o painel do carrossel e o card da grade passam a abrir o projeto em nova aba; `projectDrafts.links = false` remove o selo `[LINK PENDENTE]`.
- Prints reais em `public/projects/` → troque os arquivos mantendo os nomes (ou ajuste `image` em `projects.ts`) e mude `projectDrafts.images = false` para remover o selo `[PRINT PENDENTE]`. **Mantenha o conteúdo importante centralizado:** o shader do carrossel aplica um zoom de ~1,38× e corta as bordas da imagem.
- `stackDraft = false` → remove o selo “Lista provisória — confirmar”.
- `copyDrafts.heroPhrase = false` / `copyDrafts.aboutStatement = false` → removem o selo “Rascunho — revisar” do hero e da seção Sobre.

---

## Conteúdo pendente

Tudo abaixo está pendente de envio/aprovação do Carlos e está **sinalizado na interface**:

- [ ] **E-mail** para contato → `profile.email` (`src/data/profile.ts`).
- [x] **GitHub** e **LinkedIn** → `profile.github` (`https://github.com/Hennriiqq`) e `profile.linkedin` (`https://www.linkedin.com/in/carlos-henrique-leite-b5216236a`) — ativos no hero e na seção Contato.
- [ ] **Currículo em PDF** → o botão já abre `public/Curriculo.CH.png`; para virar PDF, salve `public/Curriculo.CH.pdf` e troque `profile.cvUrl` para `/Curriculo.CH.pdf`.
- [ ] **Links dos 4 projetos** → `href` em `src/data/projects.ts` (e `projectDrafts.links = false`).
- [ ] **Prints dos 4 projetos** → as imagens reais já estão em `public/projects/*.webp` (WebP, largura 1280 px); falta só mudar `projectDrafts.images = false` em `src/data/projects.ts` para remover o selo `[PRINT PENDENTE]`.
- [x] **Lista completa da stack** (somente nomes) → `src/data/stack.ts` com React, TypeScript, JavaScript, Vite, Tailwind CSS, Vercel, Next.js, Nest.js e Bootstrap (`stackDraft = false`, sem selo de rascunho).
- [ ] **Chave do Web3Forms** → `VITE_WEB3FORMS_KEY` no `.env` (e nas variáveis da Vercel).
- [ ] **Aprovação dos textos redigidos** (frase do hero e texto do Sobre, marcados como “Rascunho — revisar”) → revisar `src/data/copy.ts` e mudar `copyDrafts` para `false`.
- [ ] **Revisão da tradução em inglês** → `en` em `src/data/copy.ts` (tradução feita por mim, pergunta 19).
- [x] **Foto para o hero** → retrato 5:6 em WebP responsivo (`public/portfolio-img-{540,720,1080}.webp`, `profile.photoUrl`/`photoSrcSet`), com preload no `index.html`.
- [ ] **Domínio / URL pública** → `VITE_SITE_URL` no build de produção.
- [ ] **Experiências profissionais** (opcional; o briefing autorizou mas nenhuma foi enviada) → `experiences` em `src/data/education.ts`.

> Datas de início/conclusão da faculdade **não** foram inventadas; a formação mostra só curso, instituição, período atual e localização.

---

## O hero

A composição segue a referência enviada ("nome gigante atrás do retrato, cargo e redes abaixo") adaptada à paleta quente, ao Archivo Black e ao nome do Carlos:

- **Nome como fundo:** `profile.nameLines` (Carlos / Henrique.) em duas linhas gigantes em `font-display` (`#hero-nome`), cor `text-name` (`--name`: roxo aprofundado no tema claro, acento puro no escuro). O tamanho é `min(15.4vw, 30vh)` no mobile e `min(15.8vw, 30vh)` a partir de `md` — a linha mais larga ("HENRIQUE.") ocupa ~95vw, como na referência, sem estourar a viewport em telas grandes. A última linha é itálica com ponto de acento — o itálico é sintético (o pacote `@fontsource/archivo-black` só traz o peso 400 romano; `font-synthesis-weight: none` preserva o itálico).
- **Retrato na frente:** card 5:6 centralizado em `z-10`, na mesma célula de CSS Grid do nome (nome e retrato ficam centralizados um sobre o outro); largura `min(16vw + 5.5rem, 36vh)`, com teto em `vh` para telas baixas. Com `profile.photoUrl` mostra a foto (`object-cover`); sem ela, um espaço reservado com trama diagonal (`diag-lines`), monograma `chl.` e o selo **Foto pendente**.
- **Chip de cargo:** pílula `bg-ink text-paper` com um traço de acento logo abaixo do palco ("Desenvolvedor FullStack Júnior"); no mobile ela compacta (fonte, padding e tracking menores) para caber até em 320px.
- **Redes sociais:** dois botões circulares de acento **só com ícone** (LinkedIn e GitHub) centralizados logo abaixo do chip — sem nomes visíveis; o nome fica em `aria-label`/`title` (e o aviso de nova aba no `aria-label`). Com `profile.linkedin` / `profile.github` preenchidos (estado atual), são links externos (`target="_blank"`, `rel="noopener noreferrer"`); se algum voltar a `null`, o botão correspondente fica desabilitado com o selo **Link pendente** / **Links pendentes** logo abaixo.
- **Barra de CTAs:** em `xl+`, **Contato** (pílula de acento) e **Currículo** à esquerda, a seta **Role para explorar** no centro e **Projetos** (pílula de acento) à direita, sobre uma linha divisória. Abaixo de `xl`, os botões centralizam em linhas (Contato + Projetos, Currículo + selo, seta). Contato, Projetos e a seta usam as âncoras suaves do Lenis; o currículo, enquanto `profile.cvUrl` for `null`, fica desabilitado com o selo **PDF pendente**.
- **Alturas e respiros:** o hero usa `min-h-svh` com o palco em `flex-1` (cargo, redes e barra sempre no fluxo, sem margens negativas). Em telas baixas (`max-height: 820px` e `700px`, a partir de `md`), o nome, o chip, as redes, os respiros do `shell`/palco e a barra encolhem para o hero — incluindo o selo de pendência — caber na janela (1366×768, 1280×720, 1024×600…). Em celulares com pouca altura (`max-width: 767px` e `max-height: 700px`, ex.: 360×640), os mesmos respiros verticais diminuem para a barra de CTAs caber na primeira tela.
- **Movimento:** após o preloader, cada linha do nome sobe por uma máscara (`overflow-hidden`) em cascata, o card entra com fade/escala e o resto (chip, redes, barra) em fade; o ponteiro move o nome (±9/7 px) e o retrato (±14/10 px) em sentido oposto com molas (`motion/react`), só em ponteiro fino. Com `prefers-reduced-motion`, tudo aparece estático e sem preloader.

Para trocar a foto, veja [Como os placeholders se resolvem sozinhos](#onde-editar-cada-conteúdo).

---

## Formulário de contato (Web3Forms)

- **Sem `mailto:` e sem WhatsApp** — por decisão do briefing, o contato acontece por e-mail (quando enviado), GitHub, LinkedIn e pelo formulário.
- **Validação no cliente:** nome (mín. 2 caracteres), e-mail obrigatório e com formato válido, mensagem (mín. 10 caracteres). Erros aparecem abaixo de cada campo, com `aria-invalid` e `aria-describedby`; o foco vai para o primeiro campo inválido. O erro some assim que o campo é corrigido.
- **Envio:** `POST https://api.web3forms.com/submit` em JSON com `access_key`, `subject`, `from_name`, `name`, `email`, `message` e `botcheck` (honeypot invisível). Timeout de 15 s via `AbortController`.
- **Estados:** `idle` → `submitting` (botão desabilitado com “Enviando…” e indicador giratório) → `success` (confirmação com `role="status"`, foco movido para ela e botão “Enviar outra mensagem”) ou `error` (aviso com `role="alert"` e botão “Tentar novamente”). Sem chave configurada → aviso “Formulário em configuração” e selo no topo do card.
- **Privacidade:** os dados vão direto para o Web3Forms (processador do formulário) e são usados apenas para responder ao contato.

Para ativar: crie uma access key em [web3forms.com](https://web3forms.com) usando o e-mail que deve receber as mensagens e coloque o valor em `VITE_WEB3FORMS_KEY`.

---

## Acessibilidade, movimento e desempenho

- **HTML semântico:** `header`, `nav`, `main`, `section` com `aria-labelledby`, `footer`; um único `h1` (nome no hero); `<html lang>` sincronizado com o idioma escolhido.
- **Teclado:** link “Pular para o conteúdo” é o primeiro foco; foco visível (`outline` de acento) em todos os controles; menu mobile prende o foco, fecha com `Esc` e devolve o foco ao botão; âncoras movem o foco para a seção de destino.
- **Carrossel acessível:** o painel é focável e responde a `←`/`→`; a lista de projetos é `sr-only` para leitores de tela e vira uma **faixa visível de links** presa ao rodapé da janela quando recebe foco pelo teclado, girando a fita até o projeto focado. Itens sem link usam `role="link"` + `aria-disabled="true"` e continuam alcançáveis.
- **Fallback do carrossel:** sem WebGL2, com perda de contexto (`webglcontextlost`) ou com `prefers-reduced-motion: reduce`, a seção mostra a **grade acessível** (`ProjectGrid`) com os mesmos projetos, imagens com `width`/`height` e texto alternativo.
- **Sem layout shift na seção Projetos:** o palco tem altura fixa de `100svh` desde o primeiro render. Enquanto o chunk do carrossel carrega, aparece um espaço reservado da mesma altura com o título, as dicas e o texto “Carregando projetos…” (`role="status"`); quando o canvas entra, nada acima ou abaixo muda de lugar — âncoras longas como **Contato** no hero continuam caindo exatamente no topo da seção de contato.
- **`prefers-reduced-motion`:** desliga o preloader, o Lenis, o carrossel WebGL, o cursor customizado, o parallax, os botões magnéticos e as animações CSS decorativas; o texto do Sobre aparece inteiro (sem revelação por scroll).
- **Contraste:** paleta conferida para WCAG AA nos textos de leitura (`ink` sobre `paper` ≈ 15,4:1; `muted` sobre `paper` ≈ 4,7:1 no claro e ≈ 6,9:1 no escuro; `accent` sobre `paper` ≈ 7:1 no escuro). Exceções conhecidas no **tema claro**, ainda a ajustar: textos pequenos em `text-accent` (selo de rascunho e `PendingBadge` no tom de acento) ficam em ≈ 2,4:1 sobre `paper`, e o itálico de acento dentro das frases segue o mesmo tom. O nome gigante do hero usa o token `--name` (roxo aprofundado ≈ 3,4:1 sobre `paper`, adequado a texto grande) e as pílulas de acento usam texto escuro fixo `#141312` (≈ 7:1).
- **Desempenho:** fontes auto-hospedadas com `unicode-range` (o navegador baixa só os subsets usados); retrato do hero em WebP responsivo (540/720/1080 px) com `srcset`, `sizes` e `<link rel="preload">` para o LCP; prints dos projetos em WebP real (largura 1280 px, carregados sob demanda) e com `loading="lazy"` na grade de fallback; carrossel WebGL em chunk separado (`import()` acionado quando a seção chega perto da viewport) com loop do canvas pausado fora da tela; faixas da seção Stack (72 tiles + SVGs) montadas só perto da dobra, reservando a altura para não haver layout shift; preloader encurtado (~1,2 s).
- **Toque:** arrastar com um dedo gira a fita; o scroll vertical da página continua funcionando (`touch-pan-y`). No carrossel, a roda vertical **nunca** é capturada — só gestos horizontais (trackpad ou `Shift` + roda) e arrasto giram a fita.

---

## Carrossel ArcGallery — adaptações

O componente original `ArcGallery` (React Hive / reacthive.dev) foi trazido para `src/components/ui/arc-gallery.tsx` e adaptado:

1. **Scroll vertical nunca travado:** o handler de roda só intercepta gestos horizontais (`deltaX` dominante ou `Shift` + roda), com `preventDefault` + `stopPropagation` para o Lenis não rolar a página junto; a roda vertical passa direto para a página.
2. **Fallback acessível:** `onUnsupported` avisa a seção em caso de WebGL2 ausente ou perda de contexto, e a seção troca para a grade; com `prefers-reduced-motion` o canvas nem é montado.
3. **Cores e textos do site:** `accent`, `ink` e textos acessíveis vêm das props e do idioma ativo (tema claro/escuro em hex/rgba, já que o canvas não lê variáveis CSS).
4. **Acessibilidade:** `role="group"`, `aria-roledescription`, dica `sr-only`, lista `sr-only` com faixa visível ao foco, navegação por setas e foco que gira a fita.
5. **Toque:** arrasto com um dedo com `setPointerCapture`; cliques abrem links em nova aba (`window.open` com `noopener,noreferrer`).
6. **Lazy loading:** `React.lazy(() => import(...))` em `Projects.tsx`, acionado quando a seção se aproxima da viewport (`IntersectionObserver` com margem). O fallback do `Suspense` é um palco provisório de `100svh` (mesma altura do carrossel, com texto de status) — a grade acessível só é usada sem WebGL2, com perda de contexto ou com `prefers-reduced-motion`.
7. **Robustez:** título longo encolhe para caber no painel, imagens com erro não deixam o painel em branco, e a limpeza de efeitos tolera o duplo mount do `StrictMode`.

---

## Deploy na Vercel

O projeto é uma SPA estática (Vite) — não precisa de rewrites nem de servidor.

1. Suba o repositório para o GitHub/GitLab/Bitbucket e importe o projeto na [Vercel](https://vercel.com/new).
2. A Vercel detecta o preset **Vite** automaticamente. Confirme:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Install command:** `npm install`
   - **Node.js:** 20.19+ ou 22.12+ (a Vercel já usa versões recentes por padrão).
3. Em **Settings → Environment Variables**, adicione (para Production e Preview):
   - `VITE_WEB3FORMS_KEY` — access key do Web3Forms;
   - `VITE_SITE_URL` — URL pública final, ex.: `https://carloshenriqueleite.vercel.app` (sem barra no final).
4. Faça o deploy. Variáveis `VITE_*` são embutidas no build: **após mudar qualquer uma delas, refaça o deploy** para que `canonical`, Open Graph e a chave do formulário sejam atualizados.
5. Teste no ar: abra a página, envie uma mensagem pelo formulário (com a chave real) e confira a prévia do link (OG) em algum validador.

---

## Créditos

- **ArcGallery** — componente original publicado pela [React Hive](https://reacthive.dev) (arquivo `arc-gallery.tsx`), adaptado para este portfólio conforme descrito acima.
- **Fonte** — [Archivo Black](https://fonts.google.com/specimen/Archivo+Black), distribuída via [Fontsource](https://fontsource.org) sob a SIL Open Font License.
- **Ícones** — SVGs inline próprios (`src/components/ui/icons.tsx`).
- **Prints dos projetos** — capturas reais dos projetos do Carlos, otimizadas em WebP (largura 1280 px); `og-image.png` segue pendente de criação.
- **Conteúdo e código** — projeto pessoal de Carlos Henrique Leite. Licença ainda não definida.
