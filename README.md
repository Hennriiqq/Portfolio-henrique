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

1. **Scroll vertical nunca travado:** o handler de roda só intercepta gestos horizontais (`deltaX` dominante ou `Shift` + roda), com `preventDefault` + `stopPropagation` para o Lenis não rolar a página junto; a roda vertical passa direto para a página.
2. **Fallback acessível:** `onUnsupported` avisa a seção em caso de WebGL2 ausente ou perda de contexto, e a seção troca para a grade; com `prefers-reduced-motion` o canvas nem é montado.
3. **Cores e textos do site:** `accent`, `ink` e textos acessíveis vêm das props e do idioma ativo (tema claro/escuro em hex/rgba, já que o canvas não lê variáveis CSS).
4. **Acessibilidade:** `role="group"`, `aria-roledescription`, dica `sr-only`, lista `sr-only` com faixa visível ao foco, navegação por setas e foco que gira a fita.
5. **Toque:** arrasto com um dedo com `setPointerCapture`; cliques abrem links em nova aba (`window.open` com `noopener,noreferrer`).
6. **Lazy loading:** `React.lazy(() => import(...))` em `Projects.tsx`, acionado quando a seção se aproxima da viewport (`IntersectionObserver` com margem). O fallback do `Suspense` é um palco provisório de `100svh` (mesma altura do carrossel, com texto de status) — a grade acessível só é usada sem WebGL2, com perda de contexto ou com `prefers-reduced-motion`.
7. **Robustez:** título longo encolhe para caber no painel, imagens com erro não deixam o painel em branco, e a limpeza de efeitos tolera o duplo mount do `StrictMode`.

---

## Seção Stack — adaptações

A seção Stack parte da referência `integration-hero` (`IntegrationHero`), componente do [21st.dev](https://21st.dev), e foi adaptada ao portfólio:

![Tela das Stacks](docs/Stacks-dark.png)

1. **Conteúdo real:** as logos genéricas de integrações (imagens PNG no CDN do 21st.dev) viraram as 11 tecnologias de `src/data/stack.ts` — React, TypeScript, JavaScript, Vite, Tailwind CSS, Vercel, Next.js, Nest.js, Bootstrap, Node.js e MySQL — só nomes e ícones, sem níveis ou porcentagens.
2. **Sem o bloco hero da referência:** badge, título, parágrafo, botão “Get started”, fundo quadriculado e as cores fixas branco/preto saíram; a seção usa o cabeçalho do site (“Minhas *stacks*.”), o rótulo `03 — Stack`, os tokens de tema (`paper`, `ink`, `muted`, `line`, `accent`) e o mesmo `shell` das outras seções.
3. **Duas faixas em sentidos opostos:** a primeira corre para a esquerda e a segunda para a direita, começando na metade da lista para os trilhos não ficarem alinhados; cada faixa é duplicada (`[...half, ...half]`) e os `@keyframes` (`chl-marquee-left`/`chl-marquee-right`, em `src/index.css`) vão de `0` a `-50%` para o laço fechar sem emenda. A duração é calculada pela largura do trilho (~42 px/s), então a velocidade não muda com o tamanho da lista, e a segunda faixa é ~12% mais lenta.
4. **Animações em CSS puro:** a referência usava `<style jsx>` e um projeto Next.js; aqui o `styled-jsx` não existe no Vite, então os keyframes e o `.stack-marquee-track` vivem no CSS global. Em dispositivos com hover, as faixas pausam ao passar o mouse (`.stack-marquee:hover .stack-marquee-track`) para dar tempo de ler o nome.
5. **Ícones inline e contraste nos dois temas:** as logos coloridas ficam em `src/components/ui/stack-icons.tsx` (SVGs dos conjuntos Logos do Iconify e Simple Icons, embutidos sem requisição externa), cada uma dentro de um círculo de fundo claro fixo (`bg-tile`) que segura o contraste no tema escuro; no hover o círculo sobe de leve, a borda fica `accent` e o nome acende.
6. **Acessibilidade e movimento reduzido:** as faixas animadas são `aria-hidden="true"` e a lista acessível (`ul` `sr-only` com os nomes) fica logo abaixo; com `prefers-reduced-motion`, o marquee não é montado e a seção vira uma grade estática (`3`/`6` colunas) com os mesmos tiles.
7. **Carregamento sob demanda:** as duas faixas (tiles + SVGs) só são montadas quando a seção chega a 600 px da viewport (`useInViewOnce`), com altura mínima reservada para não gerar layout shift; os gradientes de fade nas bordas usam `paper` → transparente.

---

## Créditos

- **ArcGallery** — componente original publicado pela [React Hive](https://reacthive.dev) (arquivo `arc-gallery.tsx`), adaptado para este portfólio conforme descrito acima.
- **`integration-hero`** — componente de referência da seção Stack, do [21st.dev](https://21st.dev) (arquivo original `integration-hero.tsx`), adaptado para este portfólio conforme descrito acima.
- **Logos das tecnologias** — marcas oficiais dos conjuntos Logos do Iconify e Simple Icons, embutidas em `src/components/ui/stack-icons.tsx` apenas para identificar as ferramentas.
