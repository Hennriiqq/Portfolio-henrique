/**
 * Stack definitiva do Carlos (somente nomes, como ele pediu na pergunta 12):
 * as tecnologias dos projetos e deste portfólio + Next.js, Nest.js e Bootstrap,
 * que ele confirmou como as últimas da lista, além de Node.js e MySQL.
 */
export type StackIconId =
  | "react"
  | "typescript"
  | "javascript"
  | "vite"
  | "tailwindcss"
  | "vercel"
  | "nextjs"
  | "nestjs"
  | "bootstrap"
  | "nodejs"
  | "mysql";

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
  { name: "Next.js", icon: "nextjs" },
  { name: "Nest.js", icon: "nestjs" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "Node.js", icon: "nodejs" },
  { name: "MySQL", icon: "mysql" },
];
