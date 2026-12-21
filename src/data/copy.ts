/**
 * Todo o texto da interface, em pt-BR (principal) e inglês (tradução feita por mim,
 * pergunta 19 — revisar com o Carlos). Nenhum fato sobre ele é criado aqui:
 * os dados pessoais vivem em profile.ts / projects.ts / stack.ts / education.ts.
 *
 * Marcação: `*texto*` vira itálico serifado em destaque (ver parseMarkup em lib/text.tsx).
 * Textos marcados com "draft" foram redigidos por mim (pergunta 5) e exibem o selo
 * "Rascunho — revisar" até o Carlos aprovar.
 */

export type Locale = "pt" | "en";

export type Copy = {
  meta: { title: string; description: string; ogLocale: string; htmlLang: string };
  badge: { draft: string; pending: string };
  nav: { about: string; projects: string; stack: string; education: string; contact: string; home: string };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    switchToDark: string;
    switchToLight: string;
    languageLabel: string;
    backToTop: string;
    external: string;
  };
  preloader: { label: string; role: string };
  hero: {
    portfolioLabel: string;
    availability: string;
    role: string;
    phrase: string;
    contactCta: string;
    projectsCta: string;
    cvCta: string;
    cvPending: string;
    photoAlt: string;
    photoPending: string;
    scrollCue: string;
    socialLabel: string;
    socialLinkPending: string;
    socialLinksPending: string;
  };
  about: {
    index: string;
    label: string;
    heading: string;
    statement: string;
    meta: ReadonlyArray<{ label: string; value: string }>;
  };
  projects: {
    index: string;
    label: string;
    heading: string;
    helpDesktop: string;
    helpTouch: string;
    viewCursor: string;
    regionLabel: string;
    listLabel: string;
    keyboardHint: string;
    linkPending: string;
    loadingLabel: string;
    fallbackNote: string;
    imagePlaceholderAlt: string;
    imagePending: string;
    roleDescription: string;
  };
  stack: { index: string; label: string; heading: string; draftNote: string; iconsLabel: string };
  education: {
    index: string;
    label: string;
    heading: string;
    labels: { institution: string; degree: string; status: string; location: string };
    seekingLabel: string;
    seekingLine: string;
    seekingTag: string;
  };
  contact: {
    index: string;
    label: string;
    heading: string;
    lede: string;
    channels: { email: string; github: string; linkedin: string };
    emailPending: string;
    linkPending: string;
    copyButton: string;
    copiedButton: string;
    copyError: string;
    form: {
      title: string;
      configBadge: string;
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
      submit: string;
      submitting: string;
      errors: { name: string; emailRequired: string; emailInvalid: string; message: string };
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errorTitle: string;
      errorBody: string;
      configTitle: string;
      configBody: string;
      retry: string;
      privacyNote: string;
    };
  };
  footer: { rights: string; builtWith: string; backToTop: string };
};

const pt: Copy = {
  meta: {
    title: "Carlos Henrique Leite — Desenvolvedor FullStack Júnior",
    description:
      "Portfólio de Carlos Henrique Leite, desenvolvedor FullStack júnior em formação, estudante de ADS na UNINASSAU, em Fortaleza-CE. Projetos com React, TypeScript e JavaScript.",
    ogLocale: "pt_BR",
    htmlLang: "pt-BR",
  },
  badge: { draft: "Rascunho — revisar", pending: "Pendente" },
  nav: { about: "Sobre", projects: "Projetos", stack: "Stack", education: "Formação", contact: "Contato", home: "Início" },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menu: "Menu principal",
    switchToDark: "Ativar tema escuro",
    switchToLight: "Ativar tema claro",
    languageLabel: "Idioma",
    backToTop: "Voltar ao topo",
    external: "abre em nova aba",
  },
  preloader: { label: "Portfólio — 2026", role: "Desenvolvedor FullStack Júnior" },
  hero: {
    portfolioLabel: "Portfólio — 2026",
    availability: "Disponível para estágio ou vaga júnior",
    role: "Desenvolvedor FullStack Júnior",
    // Rascunho redigido a partir do briefing, usando só fatos confirmados (pergunta 5).
    phrase:
      "Estudante de ADS na UNINASSAU, em Fortaleza. Desenvolvo projetos com React, TypeScript e JavaScript e me especializo em *FullStack*.",
    contactCta: "Contato",
    projectsCta: "Projetos",
    cvCta: "Currículo",
    cvPending: "PDF pendente",
    photoAlt: "Retrato de Carlos Henrique Leite",
    photoPending: "Foto pendente",
    scrollCue: "Role para explorar",
    socialLabel: "Redes sociais",
    socialLinkPending: "Link pendente",
    socialLinksPending: "Links pendentes",
  },
  about: {
    index: "01",
    label: "Sobre",
    heading: "Sobre *mim*.",
    // Rascunho (pergunta 5/6): só fatos confirmados. Revisar com o Carlos.
    statement:
      "Tenho 20 anos, moro em Fortaleza e curso o 4º período de *Análise e Desenvolvimento de Sistemas* na UNINASSAU. Estou me especializando em *FullStack* e construindo projetos com React, TypeScript e JavaScript. Busco minha primeira oportunidade como desenvolvedor júnior ou estagiário, para aprender com um time e contribuir com projetos reais.",
    meta: [
      { label: "Localização", value: "Fortaleza, CE — Brasil" },
      { label: "Idade", value: "20 anos" },
      { label: "Formação", value: "ADS · 4º período — UNINASSAU" },
      { label: "Foco", value: "Desenvolvimento FullStack" },
      { label: "Buscando", value: "Estágio ou vaga júnior" },
    ],
  },
  projects: {
    index: "02",
    label: "Projetos",
    heading: "Projetos *selecionados*.",
    helpDesktop: "Role ou arraste.",
    helpTouch: "Deslize.",
    viewCursor: "Ver",
    regionLabel: "Galeria de projetos",
    listLabel: "Lista de projetos",
    keyboardHint:
      "Use as setas esquerda e direita para navegar entre os projetos. Pressione Tab para acessar a lista de links.",
    linkPending: "Link em breve",
    loadingLabel: "Carregando projetos…",
    fallbackNote: "Visualização em grade — modo sem animação ou sem WebGL.",
    imagePlaceholderAlt: "imagem provisória — print pendente",
    imagePending: "[PRINT PENDENTE]",
    roleDescription: "carrossel",
  },
  stack: {
    index: "03",
    label: "Stack",
    heading: "Minha *stack*.",
    draftNote: "Lista provisória — confirmar",
    iconsLabel: "Tecnologias da stack",
  },
  education: {
    index: "04",
    label: "Formação",
    heading: "Formação & *momento*.",
    labels: { institution: "Instituição", degree: "Curso", status: "Período", location: "Local" },
    seekingLabel: "Buscando",
    seekingLine: "Em busca da primeira oportunidade como desenvolvedor.",
    seekingTag: "Estágio ou vaga júnior",
  },
  contact: {
    index: "05",
    label: "Contato",
    heading: "Vamos *conversar*?",
    lede: "Disponível para estágio ou vaga júnior. Me chame por e-mail, pelas redes ou pelo formulário.",
    channels: { email: "E-mail", github: "GitHub", linkedin: "LinkedIn" },
    emailPending: "[EMAIL PENDENTE]",
    linkPending: "[LINK PENDENTE]",
    copyButton: "Copiar",
    copiedButton: "Copiado",
    copyError: "Falha ao copiar",
    form: {
      title: "Envie uma mensagem",
      configBadge: "Web3Forms: chave pendente",
      name: { label: "Nome", placeholder: "Como devo te chamar?" },
      email: { label: "E-mail", placeholder: "voce@email.com" },
      message: { label: "Mensagem", placeholder: "Conte um pouco sobre a vaga ou o projeto…" },
      submit: "Enviar mensagem",
      submitting: "Enviando…",
      errors: {
        name: "Escreva seu nome (mínimo 2 caracteres).",
        emailRequired: "Informe seu e-mail.",
        emailInvalid: "Informe um e-mail válido.",
        message: "Escreva uma mensagem com pelo menos 10 caracteres.",
      },
      successTitle: "Mensagem enviada.",
      successBody: "Obrigado pelo contato. Respondo assim que possível.",
      sendAnother: "Enviar outra mensagem",
      errorTitle: "Não foi possível enviar.",
      errorBody: "Tente novamente em instantes ou me chame por e-mail.",
      configTitle: "Formulário em configuração.",
      configBody:
        "A chave do Web3Forms ainda não foi configurada (VITE_WEB3FORMS_KEY). Enquanto isso, use o e-mail ao lado.",
      retry: "Tentar novamente",
      privacyNote: "Os dados do formulário são usados apenas para responder ao contato.",
    },
  },
  footer: {
    rights: "Todos os direitos reservados.",
    builtWith: "Feito com React, Vite, TypeScript e Tailwind CSS.",
    backToTop: "Voltar ao topo",
  },
};

const en: Copy = {
  meta: {
    title: "Carlos Henrique Leite — Junior FullStack Developer",
    description:
      "Portfolio of Carlos Henrique Leite, junior FullStack developer in training and ADS student at UNINASSAU in Fortaleza, Brazil. Projects with React, TypeScript and JavaScript.",
    ogLocale: "en_US",
    htmlLang: "en",
  },
  badge: { draft: "Draft — review", pending: "Pending" },
  nav: { about: "About", projects: "Projects", stack: "Stack", education: "Education", contact: "Contact", home: "Home" },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Main menu",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    languageLabel: "Language",
    backToTop: "Back to top",
    external: "opens in a new tab",
  },
  preloader: { label: "Portfolio — 2026", role: "Junior FullStack Developer" },
  hero: {
    portfolioLabel: "Portfolio — 2026",
    availability: "Open to internships and junior roles",
    role: "Junior FullStack Developer",
    phrase:
      "ADS student at UNINASSAU in Fortaleza. I build projects with React, TypeScript and JavaScript while specializing in *FullStack*.",
    contactCta: "Contact",
    projectsCta: "Projects",
    cvCta: "Résumé",
    cvPending: "PDF pending",
    photoAlt: "Portrait of Carlos Henrique Leite",
    photoPending: "Photo pending",
    scrollCue: "Scroll to explore",
    socialLabel: "Social profiles",
    socialLinkPending: "Link pending",
    socialLinksPending: "Links pending",
  },
  about: {
    index: "01",
    label: "About",
    heading: "About *me*.",
    statement:
      "I'm 20 years old, based in Fortaleza, Brazil, and currently in the 4th semester of *Analysis and Systems Development* at UNINASSAU. I'm specializing in *FullStack* development and building projects with React, TypeScript and JavaScript. I'm looking for my first opportunity as a junior developer or intern, to learn from a team and contribute to real projects.",
    meta: [
      { label: "Location", value: "Fortaleza, CE — Brazil" },
      { label: "Age", value: "20 years old" },
      { label: "Education", value: "ADS · 4th semester — UNINASSAU" },
      { label: "Focus", value: "FullStack development" },
      { label: "Looking for", value: "Internship or junior role" },
    ],
  },
  projects: {
    index: "02",
    label: "Projects",
    heading: "Selected *projects*.",
    helpDesktop: "Scroll or drag.",
    helpTouch: "Swipe.",
    viewCursor: "View",
    regionLabel: "Projects gallery",
    listLabel: "Projects list",
    keyboardHint:
      "Use the left and right arrow keys to browse projects. Press Tab to reach the list of links.",
    linkPending: "Link coming soon",
    loadingLabel: "Loading projects…",
    fallbackNote: "Grid view — reduced-motion mode or WebGL unavailable.",
    imagePlaceholderAlt: "placeholder image — screenshot pending",
    imagePending: "[PRINT PENDING]",
    roleDescription: "carousel",
  },
  stack: {
    index: "03",
    label: "Stack",
    heading: "My *stack*.",
    draftNote: "Provisional list — to confirm",
    iconsLabel: "Stack technologies",
  },
  education: {
    index: "04",
    label: "Education",
    heading: "Education & *next step*.",
    labels: { institution: "Institution", degree: "Program", status: "Status", location: "Location" },
    seekingLabel: "Looking for",
    seekingLine: "Looking for a first opportunity as a developer.",
    seekingTag: "Internship or junior role",
  },
  contact: {
    index: "05",
    label: "Contact",
    heading: "Let's *talk*?",
    lede: "Open to internships and junior roles. Reach me by email, on social or through the form.",
    channels: { email: "Email", github: "GitHub", linkedin: "LinkedIn" },
    emailPending: "[EMAIL PENDING]",
    linkPending: "[LINK PENDING]",
    copyButton: "Copy",
    copiedButton: "Copied",
    copyError: "Copy failed",
    form: {
      title: "Send a message",
      configBadge: "Web3Forms: key pending",
      name: { label: "Name", placeholder: "What should I call you?" },
      email: { label: "Email", placeholder: "you@email.com" },
      message: { label: "Message", placeholder: "Tell me a bit about the role or project…" },
      submit: "Send message",
      submitting: "Sending…",
      errors: {
        name: "Please enter your name (at least 2 characters).",
        emailRequired: "Please enter your email.",
        emailInvalid: "Please enter a valid email address.",
        message: "Please write a message with at least 10 characters.",
      },
      successTitle: "Message sent.",
      successBody: "Thanks for reaching out. I'll reply as soon as I can.",
      sendAnother: "Send another message",
      errorTitle: "Message could not be sent.",
      errorBody: "Please try again in a moment or reach me by email.",
      configTitle: "Form being configured.",
      configBody:
        "The Web3Forms key has not been set yet (VITE_WEB3FORMS_KEY). In the meantime, please use the email on the side.",
      retry: "Try again",
      privacyNote: "Form details are used only to reply to your message.",
    },
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with React, Vite, TypeScript and Tailwind CSS.",
    backToTop: "Back to top",
  },
};

export const copy: Record<Locale, Copy> = { pt, en };

/**
 * Textos redigidos por mim (pergunta 5/6) e ainda não aprovados pelo Carlos.
 * Enquanto forem `true`, a interface mostra o selo "Rascunho — revisar".
 * Quando ele aprovar, mude para `false`.
 */
export const copyDrafts = {
  heroPhrase: true,
  aboutStatement: true,
} as const;
