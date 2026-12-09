// Versión estática de la rosa generativa de rosa.py, dibujada en Canvas.
(() => {
  "use strict";
  const canvas = document.getElementById("rosa");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Resolución interna limitada para que funcione también en teléfonos.
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(1000 * scale);
  canvas.height = Math.round(800 * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 1000, 800);

  let seed = 42;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const between = (a, b) => a + (b - a) * random();
  const pick = array => array[Math.floor(random() * array.length)];
  const pi = Math.PI;
  const tilt = 0.85;
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const tokens = ["love", "bloom()", "import love", "dream()", "grow()",
    "while True:", "hope", "life", "beautiful", "create()", "*", "+", ".", "♥"];
  const colors = ["#e11937", "#ff3c96", "#ffaacd", "#ffcd64", "#1ec878"];
  const glyphs = [];

  function add(x, y, depth, angle, size, palette, light, text) {
    if (x < -40 || x > 1040 || y < -30 || y > 740) return;
    glyphs.push({ x, y, depth, angle, size, palette, light, text });
  }

  function stem(h) {
    return [500 + 34 * Math.sin(pi * h) + 5 * h * h * Math.sin(24.5 + 1.2 * h),
      715 + (265 + 0.12 * Math.cos(tilt) * 175 - 715) * h];
  }
  for (let i = 0; i < 360; i++) {
    const h = (i + random()) / 360;
    const [x, y] = stem(h);
    add(x + between(-5, 5), y, -3, -85, between(8, 11), 4,
      between(0.45, 0.95), pick(["|", "(", ")", "+", ".", "grow()"]));
  }

  const leaves = [[0.20, -1, 0.95, 0.30], [0.30, 1, 0.95, 0.26],
    [0.43, -1, 0.80, 0.40], [0.52, 1, 0.78, 0.36]];
  for (const [h, side, len, lift] of leaves) {
    const [bx, by] = stem(h);
    for (let i = 0; i < 205; i++) {
      const u = between(0.06, 0.98);
      const v = i < 65 ? pick([-1, 1]) * between(0.85, 1) : between(-0.9, 0.9);
      const px = len * u;
      const py = len * (0.68 * u - 0.52 * u * u);
      const tx = len, ty = len * (0.68 - 1.04 * u);
      const norm = Math.hypot(tx, ty);
      const w = 0.20 * len * Math.pow(Math.sin(pi * u), 0.7);
      const lx = side * (px - ty / norm * v * w);
      const ly = py + tx / norm * v * w;
      const rotation = side * lift;
      const x = bx + (lx * Math.cos(rotation) - ly * Math.sin(rotation)) * 175;
      const y = by - (lx * Math.sin(rotation) + ly * Math.cos(rotation)) * 175;
      add(x, y, -2.5, side * 25, between(9, 14), 4,
        i < 65 ? between(0.7, 1) : between(0.35, 0.8),
        pick(["♥", "*", "+", ".", "grow()", "life"]));
    }
  }

  // Los mismos tamaños, giros y capas paramétricas de los pétalos de rosa.py.
  const a0 = [1.30, 1.05, 0.80, 0.55, 0.30, 2.45];
  const curl = [0.50, 0.40, 0.25, 0.10, 0.001, 0.45];
  const length = [1.05, 0.903, 0.735, 0.567, 0.42, 0.483];
  const width = [0.66, 0.54, 0.44, 0.35, 0.27, 0.13];
  const radius = [0.30, 0.24, 0.18, 0.13, 0.08, 0.16];
  const count = [5, 5, 4, 4, 3, 5];
  const phase = [0, 0.63, 0.30, 1.05, 0.50, 0.31];
  const grids = [[15, 10], [12, 9], [10, 8], [8, 7], [7, 5], [6, 4]];
  const petalColors = [0, 1, 1, 2, 2, 4];
  const centerX = 500 + 5 * Math.sin(25.7);

  function petal(k, phi, u, v) {
    const c = curl[k], a = a0[k] + c * u;
    const s = length[k] / c * (Math.cos(a0[k]) - Math.cos(a));
    const z = length[k] / c * (Math.sin(a) - Math.sin(a0[k])) + (k === 5 ? -0.08 : 0);
    const w = width[k] * 1.2 * Math.pow(Math.sin(pi * u), 0.45) * (0.55 + 0.45 * u);
    const r = s + radius[k];
    const ang = phi + Math.max(-1.3, Math.min(1.3, v * w / Math.max(r, 0.14)));
    const wx = r * Math.cos(ang), wy = r * Math.sin(ang);
    return [centerX + wx * 175, 265 - (z * ct - wy * st) * 175,
      wy * ct + z * st];
  }

  for (let k = 0; k < 6; k++) {
    const [nu, nv] = grids[k];
    for (let p = 0; p < count[k]; p++) {
      const phi = phase[k] + 2 * pi * p / count[k] + between(-0.1, 0.1);
      const points = [];
      for (let iu = 0; iu < nu; iu++) {
        for (let iv = 0; iv < nv; iv++) {
          points.push([0.06 + 0.94 * (iu + random()) / nu,
            -0.93 + 1.86 * (iv + random()) / nv, false]);
        }
      }
      for (const edge of [-1, 1]) {
        for (let j = 0; j < 22; j++) {
          points.push([0.12 + 0.86 * (j + random()) / 22, edge * 0.99, true]);
        }
      }
      for (const [u, v, edge] of points) {
        const [x, y, depth] = petal(k, phi, u, v);
        const [x2, y2] = petal(k, phi, Math.min(0.99, u + 0.02), v);
        const angle = Math.atan2(-(y2 - y), x2 - x) * 180 / pi;
        const light = Math.min(1, (edge ? 0.7 : 0.25 + 0.65 * u) + between(0, 0.25));
        const text = k === 5 ? pick(["+", ".", "*", "♥"]) :
          (random() < 0.30 ? pick(tokens) : pick(["*", "+", ".", "♥"]));
        add(x, y, depth, angle, k < 2 ? between(11, 17) : between(9, 14),
          petalColors[k], light, text);
      }
    }
  }

  for (let i = 0; i < 150; i++) {
    const r = 24 * Math.sqrt(random()), angle = i * 2.39996;
    add(centerX + r * Math.cos(angle), 235 + r * Math.sin(angle) * 0.5,
      2, between(-90, 90), between(9, 13), 3,
      between(0.5, 1), pick(["*", "+", ".", "♥"]));
  }

  // Estrellas y brillos sutiles, también generados por código.
  for (let i = 0; i < 120; i++) {
    const x = between(35, 965), y = between(25, 730);
    ctx.fillStyle = pick(["#66304f", "#ad5a78", "#643d63", "#a58757"]);
    ctx.globalAlpha = between(0.2, 0.6);
    ctx.beginPath();
    ctx.arc(x, y, between(0.5, 1.7), 0, 2 * pi);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  glyphs.sort((a, b) => a.depth - b.depth);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const g of glyphs) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate((g.text.length > 1 ? g.angle : 0) * pi / 180);
    ctx.font = `${Math.round(g.size)}px Consolas, "DejaVu Sans Mono", monospace`;
    ctx.fillStyle = colors[g.palette];
    ctx.globalAlpha = Math.max(0.3, g.light);
    if (g.light > 0.84) {
      ctx.shadowColor = colors[g.palette];
      ctx.shadowBlur = 9;
    }
    ctx.fillText(g.text, 0, 0);
    ctx.restore();
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd3e1";
  ctx.font = "italic 27px Georgia, serif";
  ctx.fillText("Te deseo lo mejor .", 500, 766);
})();
