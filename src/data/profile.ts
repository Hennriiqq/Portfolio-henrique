/**
 * Fatos confirmados pelo Carlos Henrique (17/12/2026).
 * Regra: nada aqui deve ser ampliado, arredondado ou inventado sem confirmação dele.
 *
 * Campos `null` = conteúdo ainda NÃO enviado. A interface mostra um placeholder
 * marcado (ex.: [EMAIL PENDENTE]) e desativa a ação até o valor real chegar.
 */
export const profile = {
  name: "Carlos Henrique Leite",
  /** Linhas do nome no hero (tipografia). */
  nameLines: ["Carlos", "Henrique"] as const,
  age: 20,
  city: "Fortaleza, CE",

  // Pergunta 15 ("todos podem ser públicos" = sim).
  email: 'leitecarlos53@gmail.com' as string | null,
  github: "https://github.com/Hennriiqq" as string | null,
  linkedin: "https://www.linkedin.com/in/carlos-henrique-leite-b5216236a" as string | null,

  // Currículo: o arquivo fica em `public/` e é servido na raiz (`/Curriculo.CH.png`).
  // Para usar PDF, salve `public/Curriculo.CH.pdf` e troque o valor para "/Curriculo.CH.pdf".
  cvUrl: "/Curriculo.CH.pdf" as string | null,

  // Foto do hero (retrato 5:6, WebP otimizado em 540/720/1080 px de largura).
  // O original `public/portfolio-img.jpeg` fica como fonte; para trocar a foto,
  // gere as variações WebP e atualize `photoUrl` e `photoSrcSet` (e o preload no index.html).
  photoUrl: `/portfolio-img-1080.webp` as string | null,
  photoSrcSet:
    `/portfolio-img-540.webp 540w, /portfolio-img-720.webp 720w, /portfolio-img-1080.webp 1080w` as string | null,

  // Pergunta 16: Web3Forms via .env (VITE_WEB3FORMS_KEY). Sem chave = configuração pendente.
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim() || null,
} as const;
