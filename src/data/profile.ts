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
  nameLines: ["Carlos", "Henrique", ] as const,
  age: 20,
  city: "Fortaleza, CE",

  // Pergunta 15 ("todos podem ser públicos" = sim), mas os valores ainda não chegaram.
  email: null as string | null,
  github: null as string | null,
  linkedin: null as string | null,

  // Pergunta 7: "o currículo eu mando pro último".
  cvUrl: null as string | null,

  // Foto do hero ainda não enviada: coloque o arquivo em `public/` (ex.: public/foto.jpg)
  // e preencha com "/foto.jpg". Enquanto for null, o hero mostra um espaço reservado marcado.
  photoUrl: null as string | null,

  // Pergunta 16: Web3Forms via .env (VITE_WEB3FORMS_KEY). Sem chave = configuração pendente.
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim() || null,
} as const;
