import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * ArcGallery — carrossel WebGL2 (Three-free, shader puro) de painéis em fita infinita.
 *
 * Adaptações feitas sobre o componente original para este portfólio (Vite + React 19 + TS strict):
 * 1. Wheel: o scroll VERTICAL da página nunca é capturado (sem preventDefault). Só gestos
 *    horizontais (trackpad/deltaX, shift+roda) giram a fita; arrastar com mouse/dedo continua funcionando.
 * 2. Sem WebGL2 / contexto perdido: o componente avisa via `onUnsupported` para a seção exibir
 *    a grade acessível (ProjectGrid). Reduced motion é tratado na seção, que nem monta o canvas.
 * `accent`, `ink` e textos de ajuda são props/localizados pela seção (paleta e idioma do site).
 * 4. Acessibilidade: a lista `sr-only` continua para leitores de tela, vira uma faixa visível ao
 *    receber foco (CSS .arc-list:focus-within) e, ao focar um item, a fita desliza até o projeto.
 *    O painel é focável e responde a ArrowLeft / ArrowRight.
 * 5. Toque: arrastar com um dedo gira a fita; o scroll vertical continua com a página (touch-pan-y).
 *    Cada painel desenhado recebe um <a> transparente por cima (título, foto e legenda), então
 *    clicar/tocar abre o projeto em nova aba como num link nativo (clique do meio e Ctrl+clique inclusos).
 */

export type ArcItem = {
  /** The picture. */
  image: string;
  /** The name above the picture. */
  title: string;
  /** A line or two under the picture. */
  caption?: string;
  /** Where the panel links to. */
  href: string;
};

type ArcLabels = {
  region?: string;
  roleDescription?: string;
  list?: string;
  hint?: string;
};

type Props = {
  items: ArcItem[];
  /** How far the strip curves when you scroll fast. 0 keeps it flat. */
  curve?: number;
  /** How far the pictures split into colour at speed. 0 for none. */
  split?: number;
  /** The picture's width as a multiple of its height. */
  ratio?: number;
  /** How far the pictures drift inside their frames as they cross the screen. 0 for none. */
  parallax?: number;
  /** Colour of the names. */
  accent?: string;
  /** Colour of the captions. */
  ink?: string;
  /** Font weight of the names. */
  titleWeight?: number;
  /** Font weight of the captions. */
  captionWeight?: number;
  /** The round button that follows the pointer over a panel. Leave it out for none. */
  cursor?: ReactNode;
  /** Layers inside the screen, under the strip: a background, a heading. */
  children?: ReactNode;
  /** Textos acessíveis (localizados pela seção). */
  labels?: ArcLabels;
  /** Chamado quando o WebGL2 não está disponível ou o contexto é perdido. */
  onUnsupported?: () => void;
  className?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const VERT = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec2 uCenter;
uniform vec2 uSize;
uniform float uBend;
uniform float uDist;
uniform float uReveal;
out vec2 vUv;
out float vBack;
void main() {
  // The panel in screen pixels, from the middle of the screen, y down. While it reveals it rises into place.
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.22);
  // A swell in the middle of the screen: a soft bump that each panel swells through as it passes the centre and
  // flattens out of as it moves on, while the rest of the strip sinks back a little. At uBend 1 the top of the swell
  // is about 10% bigger and the rest about 92%. uBend follows the speed, so at rest the row is flat.
  float nx = p.x / (uView.x * 0.5);
  float g = exp(-pow(nx / 0.5, 2.0));
  float z = uBend * uDist * (0.2 * g - 0.1);
  float s = uDist / (uDist - z);
  gl_Position = vec4(p.x * s / (uView.x * 0.5), -p.y * s / (uView.y * 0.5), 0.0, 1.0);
  vUv = aPos + 0.5;
  vBack = clamp(-z / (uDist * 0.2), 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uText;
uniform sampler2D uPhoto;
uniform vec2 uSize;
uniform vec4 uImg;
uniform float uRadius;
uniform float uPhotoAspect;
uniform float uPar;
uniform float uSplit;
uniform float uReveal;
in vec2 vUv;
in float vBack;
out vec4 o;

// The photo, cropped to fill its frame with a little extra room, slid sideways by the parallax.
vec2 photoUv(vec2 local) {
  float rect = uImg.z / uImg.w;
  vec2 fit = rect > uPhotoAspect ? vec2(1.0, uPhotoAspect / rect) : vec2(rect / uPhotoAspect, 1.0);
  fit /= 1.38;
  return (local - 0.5) * fit + 0.5 + vec2(uPar * (1.0 - fit.x) * 0.5, 0.0);
}

void main() {
  // The reveal wipes the panel in from the bottom up, with a soft edge.
  float edge = 1.0 - uReveal * 1.12;
  float shown = smoothstep(edge - 0.06, edge + 0.06, vUv.y);
  if (shown <= 0.0) discard;
  vec2 split = vec2(uSplit, 0.0);

  // The name and caption.
  vec4 tc = texture(uText, vUv);
  vec4 text = vec4(texture(uText, vUv + split).r, tc.g, texture(uText, vUv - split).b, tc.a);
  text.a = max(text.a, max(text.r, text.b));

  // The picture, inside its rounded frame.
  vec2 px = vUv * uSize;
  vec2 hs = uImg.zw * 0.5;
  vec2 q = abs(px - (uImg.xy + hs)) - hs + uRadius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 local = (px - uImg.xy) / uImg.zw;
  vec2 puv = photoUv(local);
  vec3 photo = vec3(texture(uPhoto, puv + split * 1.4).r, texture(uPhoto, puv).g, texture(uPhoto, puv - split * 1.4).b);

  vec4 col = vec4(photo, 1.0) * inside + text * (1.0 - inside);
  // The far sides of the swell fall a little into shade.
  col.rgb *= 1.0 - vBack * 0.3;
  o = col * shown;
}`;

function ArcGallery({
  items,
  curve = 1,
  split = 1,
  ratio = 1.48,
  parallax = 1,
  accent = "#1b1a17",
  ink = "rgba(27,26,23,0.64)",
  titleWeight = 500,
  captionWeight = 400,
  cursor,
  children,
  labels,
  onUnsupported,
  className = "",
}: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const linksLayer = useRef<HTMLDivElement>(null);
  const settings = useRef({ curve, split, parallax });
  const unsupportedRef = useRef(onUnsupported);
  const focusItemRef = useRef<(index: number) => void>(() => undefined);
  const [activeIndex, setActiveIndex] = useState(-1);
  const hintId = useId();

  const regionLabel = labels?.region ?? "Galeria de projetos";
  const roleDescription = labels?.roleDescription ?? "carrossel";
  const listLabel = labels?.list ?? "Lista de projetos";
  const hint = labels?.hint ?? "Use as setas esquerda e direita para navegar. Pressione Tab para acessar a lista de projetos.";

  useEffect(() => {
    settings.current = { curve, split, parallax };
    unsupportedRef.current = onUnsupported;
  });

  useEffect(() => {
    const pane = panel.current;
    const el = canvas.current;
    const layer = linksLayer.current;
    if (!pane || !el || !layer) return;
    const dot = pane.querySelector<HTMLDivElement>("[data-cursor]");
    const gl = el.getContext("webgl2", { premultipliedAlpha: true, antialias: true });
    if (!gl) {
      // Navegador sem WebGL2 (ou contexto bloqueado): a seção troca para a grade acessível.
      unsupportedRef.current?.();
      return;
    }
    const n = items.length;
    if (n === 0) return;

    const onContextLost = (event: Event) => {
      event.preventDefault();
      unsupportedRef.current?.();
    };
    el.addEventListener("webglcontextlost", onContextLost);

    // The program and one finely divided plane, shared by every panel, so it can bend smoothly.
    const shader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) throw new Error("ArcGallery: não foi possível criar o shader.");
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("ArcGallery shader:", gl.getShaderInfoLog(s));
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      el.removeEventListener("webglcontextlost", onContextLost);
      unsupportedRef.current?.();
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    const SX = 48;
    const SY = 6;
    const verts: number[] = [];
    for (let j = 0; j <= SY; j++) for (let i = 0; i <= SX; i++) verts.push(i / SX - 0.5, j / SY - 0.5);
    const idx: number[] = [];
    for (let j = 0; j < SY; j++)
      for (let i = 0; i < SX; i++) {
        const a = j * (SX + 1) + i;
        idx.push(a, a + 1, a + SX + 1, a + 1, a + SX + 2, a + SX + 1);
      }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const u = (name: string) => gl.getUniformLocation(prog, name);
    const U = {
      view: u("uView"),
      center: u("uCenter"),
      size: u("uSize"),
      bend: u("uBend"),
      dist: u("uDist"),
      split: u("uSplit"),
      reveal: u("uReveal"),
      text: u("uText"),
      photo: u("uPhoto"),
      img: u("uImg"),
      radius: u("uRadius"),
      aspect: u("uPhotoAspect"),
      par: u("uPar"),
    };

    // Each panel has two textures: its name and caption drawn on a canvas, and the photo itself, so the photo can
    // drift inside its frame while everything bends as one.
    const pictures = items.map((it) => {
      const img = new Image();
      img.crossOrigin = "anonymous"; // so WebGL may read pictures from another server that allows it
      img.decoding = "async";
      img.src = it.image;
      return img;
    });
    const textures = items.map(() => gl.createTexture());
    const photos = items.map(() => gl.createTexture());
    // Set on cleanup, so late image loads from an unmounted run never write into textures that are gone.
    let disposed = false;
    const upload = (i: number) => {
      const img = pictures[i];
      const tex = photos[i];
      if (disposed || !tex || !img.complete || !img.naturalWidth) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    const family = getComputedStyle(pane).fontFamily;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let size = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
    let gap = 0;

    const paint = (i: number) => {
      const it = items[i];
      const tex = textures[i];
      if (disposed || !it || !tex) return;
      const cw = Math.round(size.w * dpr);
      const ch = Math.round(size.h * dpr);
      if (!cw || !ch) return;
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const g = c.getContext("2d");
      if (!g) return;
      let name = size.name * dpr;
      g.font = `${titleWeight} ${name}px ${family}`;
      // Títulos longos encolhem para caber na largura do painel, em vez de serem cortados.
      const measured = g.measureText(it.title).width;
      if (measured > cw) {
        name = Math.max(name * 0.62, name * ((cw * 0.98) / measured));
        g.font = `${titleWeight} ${name}px ${family}`;
      }
      g.fillStyle = accent;
      g.textBaseline = "top";
      g.fillText(it.title, 0, 0);
      const top = size.top * dpr;
      const ih = size.img * dpr;
      if (it.caption) {
        const fsz = size.cap * dpr;
        g.font = `${captionWeight} ${fsz}px ${family}`;
        g.fillStyle = ink;
        let line = "";
        let y = top + ih + fsz * 1.1;
        for (const word of it.caption.split(" ")) {
          const test = line ? `${line} ${word}` : word;
          if (g.measureText(test).width > size.wrap * dpr && line) {
            g.fillText(line, 0, y);
            line = word;
            y += fsz * 1.35;
          } else line = test;
        }
        if (line) g.fillText(line, 0, y);
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    const paintAll = () => items.forEach((_, i) => paint(i));

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(W * dpr);
      el.height = Math.round(H * dpr);
      const phone = W < 640;
      // A tablet held upright gets the phone's large single panel, not a laptop's small row.
      const upright = !phone && W < 1024 && H > W;
      const w = phone
        ? Math.min(W * 0.8, 380)
        : upright
          ? Math.min(W * 0.64, 560)
          : Math.min(W * 0.36, 600, (H * 0.72) / (0.044 * 1.6 + 1 / ratio + 0.033 * 5.15));
      // A panel: the name, the picture and up to three lines of caption under it. The type scales with the panel but
      // never drops below a readable size on small screens, and wraps wider there.
      const name = Math.max(w * 0.044, 15);
      const cap = Math.max(w * 0.033, 13);
      const wrap = phone ? w * 0.92 : w * 0.66;
      const top = name * 1.6;
      const img = w / ratio;
      size = { w, h: top + img + cap * (1.1 + 1.35 * 3), img, top, name, cap, wrap };
      gap = phone ? 14 : upright ? 18 : 22;
      for (const a of linkPool) {
        a.style.width = `${size.w}px`;
        a.style.height = `${size.h}px`;
      }
      paintAll();
    };

    let raf = 0;
    let then = performance.now();
    let started = false;
    const pos = { x: 0, v: 0 }; // where the strip is, in panels, on a soft spring
    const bend = { x: 0, v: 0 };
    // Dragging or swiping moves the strip too, with a throw that carries and slows.
    // `active` só liga depois de passar do limiar (slop): trepidação de um clique/toque não vira arrasto.
    const drag = { off: 0, vel: 0, down: false, active: false, x: 0, startX: 0, slop: 6, t: 0, v: 0, id: -1 };
    let born = performance.now();
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, inside: false };
    let hovered = -1;

    // Links nativos invisíveis por cima de cada painel desenhado: clique, toque, botão do meio e
    // Ctrl+clique abrem o projeto em nova aba sem depender de window.open (que o navegador pode bloquear).
    const linkPool: HTMLAnchorElement[] = [];
    let workingLinks = 0;
    const acquireLink = (slot: number) => {
      let a = linkPool[slot];
      if (!a) {
        a = document.createElement("a");
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.draggable = false;
        a.tabIndex = -1;
        a.setAttribute("aria-hidden", "true");
        a.style.cssText = `position:absolute;left:50%;top:50%;display:block;width:${size.w}px;height:${size.h}px;pointer-events:auto;cursor:pointer;border-radius:12px;will-change:transform;-webkit-user-drag:none;`;
        layer.appendChild(a);
        linkPool[slot] = a;
      }
      return a;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curve: curveNow, split: splitNow } = settings.current;

      // The strip loops: the wheel, a drag or a throw moves it, and it never runs out at either end.
      const stepPx = size.w + gap;
      if (!drag.down) {
        drag.off += drag.vel * dt;
        drag.vel *= Math.exp(-dt * 2.2);
      }
      const goal = drag.off;
      if (!started) {
        pos.x = goal;
        started = true;
      }
      const sub = Math.ceil(dt / 0.008);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        // Soft and nearly critically damped, so the strip glides after the scroll and lands without a bounce.
        pos.v += (34 * (goal - pos.x) - 2 * Math.sqrt(34) * 0.95 * pos.v) * h;
        pos.x += pos.v * h;
        // The curve follows the speed on its own spring, so it swells as you scroll and settles when you stop.
        const target = Math.min(1.4, Math.abs(pos.v) * 0.55) * curveNow;
        bend.v += (28 * (target - bend.x) - 2 * Math.sqrt(28) * 0.8 * bend.v) * h;
        bend.x += bend.v * h;
      }
      const spl = clamp(pos.v * 0.0022, -0.008, 0.008) * splitNow;

      // Draw.
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(U.view, W, H);
      gl.uniform2f(U.size, size.w, size.h);
      gl.uniform1f(U.bend, bend.x);
      gl.uniform1f(U.dist, Math.max(900, W * 1.1));
      gl.uniform1f(U.split, spl);
      gl.uniform1i(U.text, 0);
      gl.uniform1i(U.photo, 1);
      gl.uniform4f(U.img, 0, size.top, size.w, size.img);
      gl.uniform1f(U.radius, 10);
      const { parallax: parNow } = settings.current;
      const cy = H * 0.075;
      const dist = Math.max(900, W * 1.1);
      hovered = -1;
      let usedLinks = 0;
      let cursorMoving = false;
      // Every panel is drawn wherever its place on the loop falls on screen, as often as it fits, so even a short
      // list fills the strip.
      // Measured on the same clock that set `born`: the frame's own timestamp can be a little earlier, which made the
      // first frame think the reveal hadn't started, draw nothing and go to rest until the pointer woke it.
      const since = (performance.now() - born) / 1000;
      const base = Math.floor(pos.x);
      const reach = Math.ceil((W / 2 + size.w) / stepPx) + 1;
      for (let k = base - reach; k <= base + reach; k++) {
        const i = ((k % n) + n) % n;
        const x = (k - pos.x) * stepPx;
        if (Math.abs(x) > W / 2 + size.w) continue;
        // Panels reveal one after another from left to right, each wiping up from the bottom as it rises.
        const t = clamp((since - 0.15 - ((x + W / 2) / W) * 0.45) / 1.1);
        const rv = 1 - (1 - t) ** 3;
        if (rv <= 0) continue;
        gl.uniform1f(U.reveal, rv);
        // The photo drifts the other way inside its frame as the panel crosses the screen, so it lags behind it.
        gl.uniform1f(U.par, clamp(x / (W * 0.5), -1.4, 1.4) * parNow);
        gl.uniform1f(U.aspect, pictures[i]?.naturalWidth ? (pictures[i] as HTMLImageElement).naturalWidth / (pictures[i] as HTMLImageElement).naturalHeight : ratio);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, photos[i] ?? null);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[i] ?? null);
        gl.uniform2f(U.center, x, cy);
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);

        // O <a> invisível acompanha o painel: mesma onda/escala do shader e a subida da revelação.
        const item = items[i];
        const link = acquireLink(usedLinks++);
        if (item && link.dataset.item !== String(i)) {
          link.dataset.item = String(i);
          link.href = item.href;
        }
        const nx = x / (W * 0.5);
        const swell = Math.exp(-((nx / 0.5) ** 2));
        const z = bend.x * dist * (0.2 * swell - 0.1);
        const sc = dist / (dist - z);
        const lx = x * sc;
        const ly = cy * sc + (1 - rv) * size.h * 0.22 * sc;
        link.style.display = "block";
        link.style.transform = `translate(-50%, -50%) translate(${lx.toFixed(2)}px, ${ly.toFixed(2)}px) scale(${sc.toFixed(4)})`;

        // O painel inteiro (título, foto e legenda) responde ao hover — não só a foto.
        const top = cy - size.h / 2;
        if (ptr.inside && !drag.down && Math.abs(ptr.tx - x) < size.w / 2 && ptr.ty > top && ptr.ty < top + size.h) hovered = i;
      }
      for (let j = usedLinks; j < workingLinks; j++) {
        const stale = linkPool[j];
        if (stale) stale.style.display = "none";
      }
      workingLinks = usedLinks;

      // The round button eases after the pointer and grows in over a picture.
      if (dot) {
        const k = 1 - Math.exp(-dt * 10);
        ptr.x += (ptr.tx - ptr.x) * k;
        ptr.y += (ptr.ty - ptr.y) * k;
        const onGoal = hovered >= 0 ? 1 : 0;
        if (Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > 0.3 || Math.abs(onGoal - ptr.on) > 1e-3) cursorMoving = true;
        ptr.on += (onGoal - ptr.on) * (1 - Math.exp(-dt * 9));
        dot.style.transform = `translate3d(${(W / 2 + ptr.x).toFixed(1)}px, ${(H / 2 + ptr.y).toFixed(1)}px, 0) translate(-50%, -50%) scale(${ptr.on.toFixed(3)})`;
      }

      // Rest once the reveal is done and the strip, the swell and the cursor have all settled, or when off screen; the
      // wheel, the pointer or a resize wakes it.
      const moving =
        (Number.isFinite(since) && since < 2) ||
        Math.abs(goal - pos.x) > 1e-4 ||
        Math.abs(pos.v) > 1e-3 ||
        bend.x > 1e-3 ||
        Math.abs(bend.v) > 1e-3 ||
        drag.down ||
        Math.abs(drag.vel) > 1e-3 ||
        cursorMoving;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = Boolean(e?.isIntersecting);
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(pane);

    layout();
    const loaders = pictures.map((img, i) => {
      const fn = () => {
        upload(i);
        wake();
      };
      img.addEventListener("load", fn);
      // Imagem ausente não pode deixar o painel em branco para sempre.
      img.addEventListener("error", fn);
      return fn;
    });
    // The reveal starts once the pictures and the type are ready, so nothing pops in half drawn.
    Promise.all([document.fonts.ready, ...pictures.map((img) => img.decode().catch(() => undefined))]).then(() => {
      if (disposed) return;
      paintAll();
      items.forEach((_, i) => upload(i));
      born = performance.now();
      wake();
    });
    born = Infinity;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        layout();
        // Recriar os buffers de texto com a nova largura e reenviar as fotos.
        items.forEach((_, i) => upload(i));
        wake();
      }, 80);
    });
    ro.observe(pane);
    wake();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = pane.getBoundingClientRect();
      ptr.tx = e.clientX - b.left - b.width / 2;
      ptr.ty = e.clientY - b.top - b.height / 2;
      if (!ptr.inside) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.inside = true;
      wake();
    };
    const onLeave = () => {
      ptr.inside = false;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag.down = true;
      drag.active = false;
      drag.id = e.pointerId;
      drag.x = e.clientX;
      drag.startX = e.clientX;
      // No toque um dedo treme alguns pixels ao tocar: só vira arrasto depois de um limiar maior.
      drag.slop = e.pointerType === "touch" ? 10 : 6;
      drag.t = performance.now();
      drag.v = 0;
      drag.vel = 0;
      wake();
    };
    const onDrag = (e: PointerEvent) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      if (!drag.active) {
        const total = e.clientX - drag.startX;
        if (Math.abs(total) < drag.slop) return;
        drag.active = true;
        drag.x = drag.startX + Math.sign(total) * drag.slop;
        drag.t = performance.now();
        drag.v = 0;
        if (!pane.hasPointerCapture(e.pointerId)) pane.setPointerCapture(e.pointerId);
      }
      const now = performance.now();
      const dx = e.clientX - drag.x;
      const step = Math.max(1, size.w + gap);
      drag.off -= dx / step;
      const v = -dx / step / Math.max(0.008, (now - drag.t) / 1000);
      drag.v += (v - drag.v) * 0.35;
      drag.x = e.clientX;
      drag.t = now;
      wake();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag.down || e.pointerId !== drag.id) return;
      drag.down = false;
      drag.vel = drag.active ? clamp(drag.v, -6, 6) : 0;
      wake();
    };
    // Abrir o projeto é papel dos <a> nativos sobre os painéis. Depois de um arrasto o navegador
    // ainda pode disparar click no link: cancela para não abrir o projeto sem querer.
    const onClickCapture = (e: MouseEvent) => {
      if (drag.active) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    // O scroll VERTICAL nunca é capturado: a página passa pela seção normalmente.
    // Só gestos horizontais (trackpad: deltaX dominante; mouse: Shift + roda) giram a fita.
    const onWheel = (e: WheelEvent) => {
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
      const dx = e.deltaX * unit;
      const dy = e.deltaY * unit;
      const horizontal = Math.abs(dx) > Math.abs(dy) || (e.shiftKey && Math.abs(dy) > Math.abs(dx));
      if (!horizontal) return; // deixa o navegador rolar a página
      e.preventDefault();
      // Não deixa o gesto horizontal chegar ao Lenis (que ouviria a roda na window e rolaria a página junto).
      e.stopPropagation();
      const d = e.shiftKey && Math.abs(dy) > Math.abs(dx) ? dy : dx;
      drag.vel = 0;
      drag.off += (d / Math.max(1, size.w + gap)) * 0.9;
      wake();
    };
    // Teclado no painel: setas navegam um painel por vez.
    const nudge = (direction: number) => {
      drag.vel = 0;
      drag.off = Math.round(pos.x) + direction;
      wake();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nudge(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        nudge(-1);
      }
    };
    // Foco vindo da lista sr-only: leva a fita até o projeto focado.
    focusItemRef.current = (index: number) => {
      const base = Math.round(pos.x);
      drag.vel = 0;
      drag.off = index + n * Math.round((base - index) / n);
      wake();
    };

    pane.addEventListener("wheel", onWheel, { passive: false });
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);
    pane.addEventListener("pointerdown", onDown);
    pane.addEventListener("pointermove", onDrag);
    pane.addEventListener("pointerup", onUp);
    pane.addEventListener("pointercancel", onUp);
    pane.addEventListener("keydown", onKeyDown);
    pane.addEventListener("click", onClickCapture, true);
    return () => {
      disposed = true;
      focusItemRef.current = () => undefined;
      pictures.forEach((img, i) => {
        const fn = loaders[i];
        if (fn) {
          img.removeEventListener("load", fn);
          img.removeEventListener("error", fn);
        }
      });
      cancelAnimationFrame(raf);
      io.disconnect();
      clearTimeout(timer);
      ro.disconnect();
      el.removeEventListener("webglcontextlost", onContextLost);
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
      pane.removeEventListener("wheel", onWheel);
      pane.removeEventListener("pointerdown", onDown);
      pane.removeEventListener("pointermove", onDrag);
      pane.removeEventListener("pointerup", onUp);
      pane.removeEventListener("pointercancel", onUp);
      pane.removeEventListener("keydown", onKeyDown);
      pane.removeEventListener("click", onClickCapture, true);
      layer.replaceChildren();
      linkPool.length = 0;
      workingLinks = 0;
      // Free what we made, but keep the context: React's dev double mount hands the same canvas back.
      textures.forEach((t) => t && gl.deleteTexture(t));
      photos.forEach((t) => t && gl.deleteTexture(t));
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [items, accent, ink, titleWeight, captionWeight, ratio]);

  return (
    <section className={`relative ${className}`}>
      <div
        ref={panel}
        data-arc-panel
        tabIndex={0}
        role="group"
        aria-roledescription={roleDescription}
        aria-label={regionLabel}
        aria-describedby={hintId}
        className="relative h-svh touch-pan-y select-none overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
      >
        {children}
        <p id={hintId} className="sr-only">
          {hint}
        </p>
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {/* Links nativos invisíveis sobre cada painel (posicionados a cada frame pelo efeito acima). */}
        <div ref={linksLayer} data-links aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]" />
        {cursor && (
          <div
            data-cursor
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 will-change-transform"
            style={{ transform: "scale(0)" }}
          >
            {cursor}
          </div>
        )}
        <ul className="arc-list sr-only" aria-label={listLabel}>
          {items.map((it, i) => {
            const text = `${it.title} — ${it.caption ?? ""}`;
            return (
              <li key={`${it.title}-${i}`}>
                <a
                  href={it.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-current={activeIndex === i ? "true" : undefined}
                  onFocus={() => {
                    setActiveIndex(i);
                    focusItemRef.current(i);
                  }}
                  onBlur={() => setActiveIndex((current) => (current === i ? -1 : current))}
                >
                  {text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ArcGallery;
