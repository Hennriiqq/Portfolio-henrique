import { useState } from "react";

/** Testa se o navegador consegue criar um contexto WebGL2 (o ArcGallery depende dele). */
export function detectWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    // Libera o contexto de teste para não consumir o limite do navegador.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function useSupportsWebGL2(): boolean {
  const [supported] = useState<boolean>(() => detectWebGL2());
  return supported;
}
