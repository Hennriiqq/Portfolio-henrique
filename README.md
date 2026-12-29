# Carlos Henrique — Portfólio

Portfólio pessoal **Carlos Henrique**, desenvolvedor FullStack júnior em formação. Página única, em **pt-BR** (principal) e **inglês**, com tema Dark por padrão, tema claro opcional, carrossel WebGL de projetos e formulário de contato via Web3Forms.

([Vercel: Porfólio - Carlos Henrique](https://portfolio-henrique-ashy.vercel.app/)).

![Prévia do portfólio — tema claro, hero](docs/Hero-light.png)

| Tema escuro | Projetos (WebGL) |
| --- | --- |
| ![Hero no tema escuro](docs/Hero-dark.png) | ![Seção de projetos no tema escuro](docs/Projects-dark.png) |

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

---

## Formulário de contato (Web3Forms)

- **Sem `mailto:` e sem WhatsApp** — por decisão do briefing, o contato acontece por e-mail (quando enviado), GitHub, LinkedIn e pelo formulário.
- **Validação no cliente:** nome (mín. 2 caracteres), e-mail obrigatório e com formato válido, mensagem (mín. 10 caracteres). Erros aparecem abaixo de cada campo, com `aria-invalid` e `aria-describedby`; o foco vai para o primeiro campo inválido. O erro some assim que o campo é corrigido.
- **Envio:** `POST https://api.web3forms.com/submit` em JSON com `access_key`, `subject`, `from_name`, `name`, `email`, `message` e `botcheck` (honeypot invisível). Timeout de 15 s via `AbortController`.
- **Estados:** `idle` → `submitting` (botão desabilitado com “Enviando…” e indicador giratório) → `success` (confirmação com `role="status"`, foco movido para ela e botão “Enviar outra mensagem”) ou `error` (aviso com `role="alert"` e botão “Tentar novamente”). Sem chave configurada → aviso “Formulário em configuração” e selo no topo do card.
- **Privacidade:** os dados vão direto para o Web3Forms (processador do formulário) e são usados apenas para responder ao contato.

![Tela do Contato](docs/Web3forms-dark.png)

Para ativar: crie uma access key em [web3forms.com](https://web3forms.com) usando o e-mail que deve receber as mensagens e coloque o valor em `VITE_WEB3FORMS_KEY`.

---

## Carrossel ArcGallery — adaptações

O componente original `ArcGallery` (React Hive / reacthive.dev) foi trazido para `src/components/ui/arc-gallery.tsx` e adaptado:

- **Scroll vertical nunca travado:** o handler de roda só intercepta gestos horizontais (`deltaX` dominante ou `Shift` + roda), com `preventDefault` + `stopPropagation` para o Lenis não rolar a página junto; a roda vertical passa direto para a página.
- **Fallback acessível:** `onUnsupported` avisa a seção em caso de WebGL2 ausente ou perda de contexto, e a seção troca para a grade; com `prefers-reduced-motion` o canvas nem é montado.
- **Cores e textos do site:** `accent`, `ink` e textos acessíveis vêm das props e do idioma ativo (tema claro/escuro em hex/rgba, já que o canvas não lê variáveis CSS).
- **Acessibilidade:** `role="group"`, `aria-roledescription`, dica `sr-only`, lista `sr-only` com faixa visível ao foco, navegação por setas e foco que gira a fita.
- **Toque:** arrasto com um dedo com `setPointerCapture`; cliques abrem links em nova aba (`window.open` com `noopener,noreferrer`).
- **Lazy loading:** `React.lazy(() => import(...))` em `Projects.tsx`, acionado quando a seção se aproxima da viewport (`IntersectionObserver` com margem). O fallback do `Suspense` é um palco provisório de `100svh` (mesma altura do carrossel, com texto de status) — a grade acessível só é usada sem WebGL2, com perda de contexto ou com `prefers-reduced-motion`.
- **Robustez:** título longo encolhe para caber no painel, imagens com erro não deixam o painel em branco, e a limpeza de efeitos tolera o duplo mount do `StrictMode`.

---

## Seção Stack — adaptações

A seção Stack usa como referência o `integration-hero` (`IntegrationHero`) do [21st.dev](https://21st.dev), adaptado ao portfólio:

<<<<<<< HEAD
- **Conteúdo próprio:** as logos de integrações viraram as 11 tecnologias de `src/data/stack.ts` (só nomes e ícones, sem níveis), com SVGs inline em `src/components/ui/stack-icons.tsx` sobre círculos claros fixos (`bg-tile`) para manter o contraste nos dois temas.
- **Layout do site:** removidos o badge, título, botão e fundo quadriculado da referência; a seção segue o cabeçalho “Minhas *stacks*.”, os tokens de tema e o `shell` das demais seções.
- **Duas faixas opostas:** uma para cada lado, com a segunda começando na metade da lista; o trilho duplicado e os keyframes em `src/index.css` (`0` → `-50%`) fecham o loop sem emenda, com duração proporcional à largura (~42 px/s) e pausa no hover.
- **Fallback e desempenho:** com `prefers-reduced-motion` vira grade estática (`3`/`6` colunas); para leitores de tela há uma lista `sr-only` com os nomes; as faixas só são montadas a 600 px da viewport, com altura reservada para evitar layout shift.
=======
![Tela das Stacks](docs/Stacks-dark.png)

- **Conteúdo próprio:** as logos de integrações viraram as 11 tecnologias de `src/data/stack.ts` (só nomes e ícones, sem níveis), com SVGs inline em `src/components/ui/stack-icons.tsx` sobre círculos claros fixos (`bg-tile`) para manter o contraste nos dois temas.

- **Layout do site:** removidos o badge, título, botão e fundo quadriculado da referência; a seção segue o cabeçalho “Minhas *stacks*.”, os tokens de tema e o `shell` das demais seções.

- **Duas faixas opostas:** uma para cada lado, com a segunda começando na metade da lista; o trilho duplicado e os keyframes em `src/index.css` (`0` → `-50%`) fecham o loop sem emenda, com duração proporcional à largura (~42 px/s) e pausa no hover.



- **Fallback e desempenho:** com `prefers-reduced-motion` vira grade estática (`3`/`6` colunas); para leitores de tela há uma lista `sr-only` com os nomes; as faixas só são montadas a 600 px da viewport, com altura reservada para evitar layout shift.



>>>>>>> 1a9b1e870d3bd674081f53679e8b0b849b5bde1d

---

## Créditos

- **ArcGallery** — componente original publicado pela [React Hive](https://reacthive.dev) (arquivo `arc-gallery.tsx`), adaptado para este portfólio conforme descrito acima.
- **`integration-hero`** — componente de referência da seção Stack, do [21st.dev](https://21st.dev) (arquivo original `integration-hero.tsx`), adaptado para este portfólio conforme descrito acima.
- **Logos das tecnologias** — marcas oficiais dos conjuntos Logos do Iconify e Simple Icons, embutidas em `src/components/ui/stack-icons.tsx` apenas para identificar as ferramentas.
