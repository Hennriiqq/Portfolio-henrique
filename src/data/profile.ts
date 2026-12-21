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

  // Foto do hero ainda não enviada: coloque o arquivo em `public/` (ex.: public/foto.jpg)
  // e preencha com "/foto.jpg". Enquanto for null, o hero mostra um espaço reservado marcado.
  photoUrl: `/portfolio-img.jpeg` as string | null,

  // Pergunta 16: Web3Forms via .env (VITE_WEB3FORMS_KEY). Sem chave = configuração pendente.
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim() || null,
} as const;
