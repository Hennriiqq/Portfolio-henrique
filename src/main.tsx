import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/archivo-black/400.css";
import "lenis/dist/lenis.css";
import "./index.css";
import { App } from "@/App";

const container = document.getElementById("root");
if (!container) throw new Error("Elemento #root não encontrado no index.html.");

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
