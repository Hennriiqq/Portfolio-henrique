/**
 * PROVISÓRIO — pergunta 12: o Carlos pediu "só os nomes", mas ainda não enviou a lista.
 * Enquanto isso, ficam APENAS tecnologias que ele mesmo citou no briefing
 * (projetos e stack deste portfólio). Nada foi deduzido.
 * Quando a lista real chegar, substituir o array e mudar `stackDraft` para false.
 */
export const stackDraft = true;

export type StackIconId = "react" | "typescript" | "javascript" | "vite" | "tailwindcss" | "vercel";

export type StackItem = {
  name: string;
  icon: StackIconId;
};

export const stack: StackItem[] = [
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Vite", icon: "vite" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Vercel", icon: "vercel" },
];
