// ============================================================================
// WIDGET CASINHA DRAKARS — iPhone (Scriptable)
// Cenarios 2D tematicos (Hogwarts & Westeros) + Bonecos 2D iguais ao PC.
// Cole no Scriptable, renomeie para "Casinha Drakars" e toque para abrir!
// ============================================================================

const DEFAULT_PET = "hat";    // "hat" (Chapeu Seletor) ou "dany" (Daenerys)
const DEFAULT_SCENE = "auto"; // "auto" ou quidditch, classroom, myrtle, station, greathall, commonroom, dragonstone, cliffs, warroom, chambers
const GIST_ID = "";           // Opcional: preenchido automaticamente ao copiar pelo Assistente
const GITHUB_TOKEN = "";      // Opcional: preenchido automaticamente ao copiar pelo Assistente

const BASE_URL = "https://gustavohenriquemm.github.io/drakars-mobile";
const fm = FileManager.local();
const CACHE_DIR = typeof fm.cacheDirectory === "function" ? fm.cacheDirectory() : fm.temporaryDirectory();

const SCENES = {
  quidditch: {
    id: "quidditch",
    pet: "hat",
    name: "Campo de Quadribol",
    short: "Quadribol",
    activity: "Vigiando o Pomo de Ouro",
    sprite: "hat-home-patrol.png",
    accent: "#FBBF24",
    badgeBg: "#451A03",
    charXMed: 62,
    charYMed: 92,
    charXSmall: 16,
    charYSmall: 76,
  },
  classroom: {
    id: "classroom",
    pet: "hat",
    name: "Sala de Poções",
    short: "Sala de Aula",
    activity: "Revisando feitiços na aula",
    sprite: "hat-home-reading.png",
    accent: "#34D399",
    badgeBg: "#064E3B",
    charXMed: 22,
    charYMed: 88,
    charXSmall: 14,
    charYSmall: 76,
  },
  myrtle: {
    id: "myrtle",
    pet: "hat",
    name: "Banheiro da Murta",
    short: "Murta Que Geme",
    activity: "Conversando perto das pias",
    sprite: "hat-home-startled.png",
    accent: "#38BDF8",
    badgeBg: "#0C4A6E",
    charXMed: 20,
    charYMed: 90,
    charXSmall: 12,
    charYSmall: 70,
  },
  station: {
    id: "station",
    pet: "hat",
    name: "Plataforma 9¾",
    short: "Estação 9¾",
    activity: "Embarcando no Expresso",
    sprite: "hat-home-coffee.png",
    accent: "#F87171",
    badgeBg: "#7F1D1D",
    charXMed: 12,
    charYMed: 92,
    charXSmall: 10,
    charYSmall: 72,
  },
  greathall: {
    id: "greathall",
    pet: "hat",
    name: "Salão Principal",
    short: "Salão Principal",
    activity: "Sob o teto encantado",
    sprite: "hat-home-spell.png",
    accent: "#C084FC",
    badgeBg: "#3B0764",
    charXMed: 56,
    charYMed: 90,
    charXSmall: 46,
    charYSmall: 76,
  },
  commonroom: {
    id: "commonroom",
    pet: "hat",
    name: "Torre Comunal",
    short: "Sala Comunal",
    activity: "Aquecendo perto da lareira",
    sprite: "hat-home-coffee.png",
    accent: "#FB923C",
    badgeBg: "#7C2D12",
    charXMed: 92,
    charYMed: 92,
    charXSmall: 82,
    charYSmall: 78,
  },
  dragonstone: {
    id: "dragonstone",
    pet: "dany",
    name: "Pedra do Dragão",
    short: "Pedra do Dragão",
    activity: "Com o pequeno Drogon",
    sprite: "dany-dragon.png",
    accent: "#F87171",
    badgeBg: "#7F1D1D",
    charXMed: 50,
    charYMed: 88,
    charXSmall: 44,
    charYSmall: 76,
  },
  cliffs: {
    id: "cliffs",
    pet: "dany",
    name: "Penhascos do Mar",
    short: "Penhascos",
    activity: "Observando o horizonte",
    sprite: "dany-patrol.png",
    accent: "#FB923C",
    badgeBg: "#7C2D12",
    charXMed: 28,
    charYMed: 88,
    charXSmall: 20,
    charYSmall: 76,
  },
  warroom: {
    id: "warroom",
    pet: "dany",
    name: "Mesa de Estratégia",
    short: "Estratégia",
    activity: "Conferindo planos e mapas",
    sprite: "dany-reading.png",
    accent: "#7EE823",
    badgeBg: "#1A2E05",
    charXMed: 34,
    charYMed: 88,
    charXSmall: 20,
    charYSmall: 76,
  },
  chambers: {
    id: "chambers",
    pet: "dany",
    name: "Aposentos Reais",
    short: "Aposentos",
    activity: "Pausa pro café real",
    sprite: "dany-coffee.png",
    accent: "#A78BFA",
    badgeBg: "#2E1065",
    charXMed: 78,
    charYMed: 90,
    charXSmall: 74,
    charYSmall: 76,
  },
};

const HAT_ROTATION = ["station", "classroom", "quidditch", "myrtle", "greathall", "commonroom"];
const DANY_ROTATION = ["dragonstone", "cliffs", "warroom", "chambers"];

function parseConfigParam() {
  const raw = String((args && args.widgetParameter) || "").trim().toLowerCase();
  let pet = DEFAULT_PET === "dany" ? "dany" : "hat";
  let sceneArg = String(DEFAULT_SCENE || "auto").trim().toLowerCase();

  if (raw) {
    if (raw.includes(":")) {
      const parts = raw.split(":");
      const p = parts[0].trim();
      const s = parts[1].trim();
      if (p === "dany" || p === "daenerys") pet = "dany";
      else if (p === "hat" || p === "chapeu" || p === "chapéu") pet = "hat";
      if (s && SCENES[s]) sceneArg = s;
    } else if (SCENES[raw]) {
      sceneArg = raw;
      pet = SCENES[raw].pet;
    } else if (raw === "dany" || raw === "daenerys") {
      pet = "dany";
    } else if (raw === "hat" || raw === "chapeu" || raw === "chapéu") {
      pet = "hat";
    }
  }
  return { pet, sceneArg };
}

function resolveScene(pet, sceneArg, now) {
  const hour = now.getHours();
  const min = now.getMinutes();
  const isNightSleep = hour >= 23 || hour < 6;

  if (sceneArg && sceneArg !== "auto" && SCENES[sceneArg]) {
    const base = SCENES[sceneArg];
    if (isNightSleep) {
      return {
        ...base,
        isSleep: true,
        activity: "Dormindo tranquilo... zZ",
        sprite: pet === "hat" ? "hat-home-sleep.png" : "dany-sleep.png",
      };
    }
    return { ...base, isSleep: false };
  }

  if (isNightSleep) {
    const sleepBase = pet === "hat" ? SCENES.commonroom : SCENES.chambers;
    return {
      ...sleepBase,
      isSleep: true,
      activity: pet === "hat" ? "Hogwarts dormindo... zZ" : "Descansando... zZ",
      sprite: pet === "hat" ? "hat-home-sleep.png" : "dany-sleep.png",
    };
  }

  const list = pet === "hat" ? HAT_ROTATION : DANY_ROTATION;
  const slot = Math.floor((hour * 60 + min) / 30);
  const picked = SCENES[list[slot % list.length]];
  return { ...picked, isSleep: false };
}

function getCachePath(name) {
  return fm.joinPath(CACHE_DIR, name);
}

async function loadSpriteCachedFirst(filename) {
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = getCachePath("drakars_2d_" + safeName);
  if (fm.fileExists(path)) {
    try {
      const cached = fm.readImage(path);
      if (cached) return cached;
    } catch (_) {}
  }
  try {
    const req = new Request(`${BASE_URL}/assets/companions-2d/${filename}`);
    req.timeoutInterval = 3;
    const img = await req.loadImage();
    if (img) {
      try {
        fm.writeImage(path, img);
      } catch (_) {}
      return img;
    }
  } catch (_) {}
  return null;
}

function extractPendingTasks(gistJson) {
  const result = { items: [], totalPending: 0 };
  if (!gistJson || !gistJson.files) return result;
  const files = gistJson.files;
  const preferred =
    files["drakars-sync.json"] ||
    files["drakars-data.json"] ||
    Object.values(files).find((f) => f && f.filename && f.filename.endsWith(".json"));
  if (!preferred || !preferred.content) return result;

  let parsed = null;
  try {
    parsed = JSON.parse(preferred.content);
  } catch (_) {
    return result;
  }
  const tasks = Array.isArray(parsed && parsed.tasks) ? parsed.tasks : [];
  const pending = tasks.filter(
    (t) => t && !t.completed && !t.done && t.status !== "done"
  );
  result.totalPending = pending.length;
  result.items = pending.slice(0, 3).map((t) => String(t.title || t.text || "Tarefa"));
  return result;
}

async function fetchTasksFast() {
  const cachePath = getCachePath("drakars_casinha_tasks.json");
  let cachedJson = null;
  if (fm.fileExists(cachePath)) {
    try {
      cachedJson = JSON.parse(fm.readString(cachePath));
    } catch (_) {}
  }

  if (!GIST_ID || !GITHUB_TOKEN) {
    return extractPendingTasks(cachedJson);
  }

  try {
    const req = new Request(`https://api.github.com/gists/${GIST_ID}`);
    req.timeoutInterval = 2.5;
    req.headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      "User-Agent": "DrakarsCasinhaWidget/3.0",
    };
    const json = await req.loadJSON();
    if (json && json.files) {
      try {
        fm.writeString(cachePath, JSON.stringify(json));
      } catch (_) {}
      return extractPendingTasks(json);
    }
  } catch (_) {}

  return extractPendingTasks(cachedJson);
}

// ============================================================================
// PRIMITIVAS DE DESENHO 2D (apenas API oficial do Scriptable)
// ============================================================================

function fillRect(ctx, x, y, w, h, hex, a) {
  ctx.setFillColor(new Color(hex, a == null ? 1 : a));
  ctx.fillRect(new Rect(x, y, w, h));
}

function strokeRect(ctx, x, y, w, h, lw, hex, a) {
  ctx.setStrokeColor(new Color(hex, a == null ? 1 : a));
  ctx.setLineWidth(lw);
  ctx.strokeRect(new Rect(x, y, w, h));
}

function fillRound(ctx, x, y, w, h, r, hex, a) {
  const p = new Path();
  p.addRoundedRect(new Rect(x, y, w, h), r, r);
  ctx.addPath(p);
  ctx.setFillColor(new Color(hex, a == null ? 1 : a));
  ctx.fillPath();
}

function strokeRound(ctx, x, y, w, h, r, lw, hex, a) {
  const p = new Path();
  p.addRoundedRect(new Rect(x, y, w, h), r, r);
  ctx.addPath(p);
  ctx.setStrokeColor(new Color(hex, a == null ? 1 : a));
  ctx.setLineWidth(lw);
  ctx.strokePath();
}

function fillOval(ctx, x, y, w, h, hex, a) {
  ctx.setFillColor(new Color(hex, a == null ? 1 : a));
  ctx.fillEllipse(new Rect(x, y, w, h));
}

function strokeOval(ctx, x, y, w, h, lw, hex, a) {
  ctx.setStrokeColor(new Color(hex, a == null ? 1 : a));
  ctx.setLineWidth(lw);
  ctx.strokeEllipse(new Rect(x, y, w, h));
}

function fillPoly(ctx, pts, hex, a) {
  const p = new Path();
  p.move(new Point(pts[0][0], pts[0][1]));
  for (let i = 1; i < pts.length; i++) p.addLine(new Point(pts[i][0], pts[i][1]));
  p.closeSubpath();
  ctx.addPath(p);
  ctx.setFillColor(new Color(hex, a == null ? 1 : a));
  ctx.fillPath();
}

function strokeLine(ctx, x1, y1, x2, y2, lw, hex, a) {
  const p = new Path();
  p.move(new Point(x1, y1));
  p.addLine(new Point(x2, y2));
  ctx.addPath(p);
  ctx.setStrokeColor(new Color(hex, a == null ? 1 : a));
  ctx.setLineWidth(lw);
  ctx.strokePath();
}

function fillSkyBands(ctx, W, H, colors) {
  const step = Math.ceil(H / colors.length);
  for (let i = 0; i < colors.length; i++) {
    fillRect(ctx, 0, i * step, W, step + 1, colors[i], 1);
  }
}

function drawCandle(ctx, x, y, h, glowHex) {
  fillOval(ctx, x - 7, y - 9, 14, 14, glowHex || "#FDE047", 0.25);
  fillRect(ctx, x - 2, y, 4, h, "#FEF3C7", 0.95);
  strokeLine(ctx, x, y - 2, x, y, 1, "#78350F", 1);
  fillOval(ctx, x - 1.5, y - 6, 3, 5, "#FBBF24", 1);
  fillOval(ctx, x - 0.8, y - 4.5, 1.6, 2.8, "#FEF9C3", 1);
}

function drawBrickWall(ctx, W, wallH, baseHex, mortarHex, rows) {
  fillRect(ctx, 0, 0, W, wallH, baseHex, 1);
  const rh = Math.floor(wallH / rows);
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    strokeLine(ctx, 0, y, W, y, 1, mortarHex, 0.35);
    const offset = r % 2 === 0 ? 0 : 16;
    for (let x = offset; x < W; x += 32) {
      strokeLine(ctx, x, y, x, y + rh, 1, mortarHex, 0.28);
    }
  }
}

function drawGothicArchWindow(ctx, x, y, w, h, frameHex, skyTop, skyBot, isNight) {
  const archR = Math.round(w / 2);
  fillRect(ctx, x - 3, y + archR - 3, w + 6, h - archR + 6, frameHex, 1);
  fillOval(ctx, x - 3, y - 3, w + 6, w + 6, frameHex, 1);
  fillRect(ctx, x, y + archR, w, h - archR, skyBot, 1);
  fillOval(ctx, x, y, w, w, skyTop, 1);
  if (isNight) {
    fillOval(ctx, x + w * 0.56, y + 10, 9, 9, "#FEF9C3", 0.95);
    fillOval(ctx, x + 9, y + 14, 2, 2, "#FFFFFF", 0.85);
    fillOval(ctx, x + 18, y + 25, 1.5, 1.5, "#FFFFFF", 0.8);
  }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, 2, frameHex, 0.9);
  strokeLine(ctx, x, y + Math.round(h * 0.52), x + w, y + Math.round(h * 0.52), 2, frameHex, 0.9);
}

// ============================================================================
// CENARIOS HARRY POTTER (6 LUGARES ICONICOS)
// ============================================================================

function drawQuidditchScene(ctx, W, H, isSmall) {
  // Ceu de fim de tarde dourado/azul em Hogwarts
  fillSkyBands(ctx, W, 114, ["#0F172A", "#1E3A8A", "#2563EB", "#38BDF8", "#FDE68A"]);
  fillOval(ctx, isSmall ? 122 : 136, 16, 22, 22, "#FEF08A", 0.9);

  // Silhueta distante do Castelo de Hogwarts no horizonte
  fillPoly(ctx, [
    [0, 108], [0, 88], [14, 70], [26, 88], [38, 60], [46, 50], [54, 60],
    [66, 84], [88, 76], [96, 86], [W, 88], [W, 108],
  ], "#1E293B", 0.45);

  // Arquibancadas com torres das 4 Casas ao fundo
  const towers = isSmall
    ? [
        { x: 10, c: "#B91C1C", trim: "#FBBF24" },
        { x: 54, c: "#15803D", trim: "#CBD5E1" },
        { x: 106, c: "#1D4ED8", trim: "#D97706" },
      ]
    : [
        { x: 12, c: "#B91C1C", trim: "#FBBF24" },
        { x: 64, c: "#15803D", trim: "#CBD5E1" },
        { x: 118, c: "#1D4ED8", trim: "#D97706" },
        { x: 168, c: "#CA8A04", trim: "#18181B" },
      ];
  for (const t of towers) {
    fillRect(ctx, t.x, 76, 24, 34, t.c, 0.95);
    fillRect(ctx, t.x, 82, 24, 4, t.trim, 0.95);
    fillPoly(ctx, [[t.x - 2, 76], [t.x + 12, 60], [t.x + 26, 76]], "#451A03", 1);
    strokeLine(ctx, t.x + 12, 52, t.x + 12, 62, 1.5, "#FDE68A", 1);
    fillPoly(ctx, [[t.x + 12, 52], [t.x + 23, 55], [t.x + 12, 58]], t.c, 1);
  }

  // Gramado listrado do campo de Quadribol
  fillRect(ctx, 0, 108, W, H - 108, "#166534", 1);
  for (let x = 0; x < W; x += 28) {
    fillRect(ctx, x, 108, 14, H - 108, "#15803D", 0.9);
  }
  strokeOval(ctx, isSmall ? 20 : 32, 120, isSmall ? 130 : 180, 72, 1.5, "#DCFCE7", 0.45);

  // Tres aros dourados de Quadribol
  const hoopBaseX = isSmall ? 108 : 138;
  const hoops = [
    { dx: -16, top: 68, r: 9 },
    { dx: 0, top: 52, r: 10 },
    { dx: 16, top: 72, r: 9 },
  ];
  for (const h of hoops) {
    strokeLine(ctx, hoopBaseX + h.dx, h.top + h.r * 2, hoopBaseX + h.dx, 114, 2, "#D97706", 1);
    strokeOval(ctx, hoopBaseX + h.dx - h.r, h.top, h.r * 2, h.r * 2, 2.2, "#FBBF24", 1);
  }

  // Vassoura Nimbus 2000 apoiada & Pomo de Ouro voando!
  strokeLine(ctx, 18, 132, 56, 118, 3, "#78350F", 1);
  fillPoly(ctx, [[54, 118], [67, 111], [69, 121]], "#D97706", 1);
  const snitchX = isSmall ? 128 : 112;
  const snitchY = 34;
  fillPoly(ctx, [[snitchX, snitchY + 3], [snitchX - 11, snitchY - 3], [snitchX - 8, snitchY + 4]], "#FEF9C3", 0.9);
  fillPoly(ctx, [[snitchX + 6, snitchY + 3], [snitchX + 17, snitchY - 3], [snitchX + 14, snitchY + 4]], "#FEF9C3", 0.9);
  fillOval(ctx, snitchX, snitchY, 7, 7, "#FBBF24", 1);
}

function drawClassroomScene(ctx, W, H, isSmall) {
  // Parede de pedra escura de masmorra + lousa
  drawBrickWall(ctx, W, 118, "#1E293B", "#0F172A", 6);
  fillRect(ctx, 0, 118, W, H - 118, "#3B271A", 1);
  strokeLine(ctx, 0, 118, W, 118, 2, "#1E120A", 1);

  // Lousa com giz
  const bx = isSmall ? 18 : 18;
  const bw = isSmall ? 134 : 110;
  fillRound(ctx, bx, 20, bw, 56, 4, "#14532D", 1);
  strokeRound(ctx, bx, 20, bw, 56, 4, 2.5, "#78350F", 1);
  ctx.setFont(Font.systemFont(9));
  ctx.setTextColor(new Color("#E2E8F0", 0.85));
  ctx.drawText("Lumos!", new Point(bx + 10, 30));
  ctx.drawText("Wingardium", new Point(bx + 10, 44));
  strokeLine(ctx, bx + 10, 60, bx + 68, 60, 1, "#94A3B8", 0.6);

  // Estante de pocoes coloridas brilhantes
  const sx = isSmall ? 100 : 138;
  fillRect(ctx, sx, 44, 52, 4, "#5C3A21", 1);
  fillRect(ctx, sx, 74, 52, 4, "#5C3A21", 1);
  const potions = [
    { dx: 4, y: 28, c: "#10B981" },
    { dx: 18, y: 30, c: "#EC4899" },
    { dx: 34, y: 27, c: "#38BDF8" },
    { dx: 6, y: 58, c: "#F59E0B" },
    { dx: 22, y: 58, c: "#A855F7" },
    { dx: 36, y: 60, c: "#EF4444" },
  ];
  for (const p of potions) {
    fillOval(ctx, sx + p.dx - 2, p.y - 2, 13, 13, p.c, 0.25);
    fillRound(ctx, sx + p.dx, p.y, 9, 14, 4, p.c, 0.95);
    fillRect(ctx, sx + p.dx + 3, p.y - 3, 3, 4, "#D6D3D1", 1);
  }

  // Velas flutuantes
  drawCandle(ctx, 44, 12, 12, "#FDE047");
  drawCandle(ctx, isSmall ? 132 : 112, 10, 14, "#FDE047");

  // Bancada de madeira + Caldeirao borbulhante verde!
  const cx = isSmall ? 112 : 132;
  fillRect(ctx, cx - 22, 126, 48, 8, "#5C3A21", 1);
  fillOval(ctx, cx - 12, 98, 28, 28, "#18181B", 1);
  strokeOval(ctx, cx - 12, 98, 28, 28, 1.5, "#3F3F46", 1);
  fillOval(ctx, cx - 9, 98, 22, 7, "#10B981", 0.95);
  fillOval(ctx, cx - 4, 88, 5, 5, "#34D399", 0.8);
  fillOval(ctx, cx + 4, 82, 4, 4, "#6EE7B7", 0.75);
}

function drawMyrtleBathroomScene(ctx, W, H, isSmall) {
  // Azulejos vitorianos verde-agua & piso molhado
  drawBrickWall(ctx, W, 118, "#0F2F38", "#164E63", 7);
  fillRect(ctx, 0, 118, W, H - 118, "#164E63", 1);
  for (let x = 0; x < W; x += 22) {
    fillRect(ctx, x, 118, 11, H - 118, "#0E3A47", 0.7);
  }

  // Janelas goticas com neblina azulada
  drawGothicArchWindow(ctx, 16, 16, 42, 68, "#164E63", "#082F49", "#0E7490", true);
  if (!isSmall) {
    drawGothicArchWindow(ctx, 134, 16, 40, 68, "#164E63", "#082F49", "#0E7490", true);
  }

  // Pilar central de pias de pedra (estilo Camara Secreta)
  const sinkX = isSmall ? 78 : 82;
  fillRect(ctx, sinkX, 54, 34, 68, "#475569", 1);
  fillRect(ctx, sinkX + 4, 54, 26, 68, "#64748B", 0.6);
  fillRound(ctx, sinkX - 10, 74, 54, 12, 5, "#94A3B8", 1);
  fillRound(ctx, sinkX - 6, 84, 46, 5, 2, "#334155", 1);
  // Torneiras de cobre & gotinhas
  fillRect(ctx, sinkX - 2, 65, 6, 9, "#D97706", 1);
  fillRect(ctx, sinkX + 14, 64, 6, 10, "#D97706", 1);
  fillRect(ctx, sinkX + 30, 65, 6, 9, "#D97706", 1);
  fillOval(ctx, sinkX + 1, 79, 2, 4, "#7DD3FC", 0.9);
  fillOval(ctx, sinkX + 32, 82, 2, 4, "#7DD3FC", 0.9);

  // Poca d'agua brilhando no chao
  fillOval(ctx, sinkX - 24, 128, 76, 18, "#38BDF8", 0.35);
  strokeOval(ctx, sinkX - 20, 130, 68, 14, 1, "#BAE6FD", 0.45);

  // Espelho trincado na parede
  fillRound(ctx, isSmall ? 128 : 66, 22, 32, 38, 4, "#94A3B8", 0.35);
  strokeRound(ctx, isSmall ? 128 : 66, 22, 32, 38, 4, 1.5, "#CBD5E1", 0.6);
  strokeLine(ctx, (isSmall ? 128 : 66) + 6, 26, (isSmall ? 128 : 66) + 22, 48, 1, "#E2E8F0", 0.7);

  // Fantasminha 2D translúcida da Murta Que Geme flutuando com oculos redondos!
  const gx = isSmall ? 116 : 138;
  const gy = isSmall ? 34 : 38;
  fillOval(ctx, gx - 8, gy - 6, 42, 52, "#7DD3FC", 0.16);
  fillOval(ctx, gx, gy + 14, 26, 30, "#BAE6FD", 0.55); // corpo etereo
  fillOval(ctx, gx - 4, gy + 10, 9, 10, "#E0F2FE", 0.55); // maria-chiquinha esq
  fillOval(ctx, gx + 21, gy + 10, 9, 10, "#E0F2FE", 0.55); // maria-chiquinha dir
  fillOval(ctx, gx + 3, gy, 20, 20, "#E0F2FE", 0.78); // rosto
  strokeOval(ctx, gx + 6, gy + 6, 6, 6, 1.2, "#0369A1", 0.95); // oculos esq
  strokeOval(ctx, gx + 14, gy + 6, 6, 6, 1.2, "#0369A1", 0.95); // oculos dir
  fillOval(ctx, gx + 8, gy + 8, 2, 2, "#0F172A", 0.85);
  fillOval(ctx, gx + 16, gy + 8, 2, 2, "#0F172A", 0.85);
}

function drawStation934Scene(ctx, W, H, isSmall) {
  // Estacao King's Cross: parede de tijolinhos + arcos de ferro e vidro
  fillSkyBands(ctx, W, 118, ["#1E293B", "#334155", "#475569"]);
  drawBrickWall(ctx, isSmall ? 70 : 88, 118, "#7C2D12", "#451A03", 7);

  // Arcos vitorianos de ferro no teto
  strokeOval(ctx, isSmall ? 54 : 74, -18, 116, 76, 3, "#1E293B", 0.9);
  strokeLine(ctx, isSmall ? 112 : 132, 0, isSmall ? 112 : 132, 30, 2, "#1E293B", 0.8);

  // Placa iconica redonda 9 3/4 na coluna de tijolos
  const sx = isSmall ? 20 : 28;
  const sy = 22;
  fillOval(ctx, sx, sy, 34, 34, "#FEF2F2", 1);
  strokeOval(ctx, sx, sy, 34, 34, 2.5, "#B91C1C", 1);
  ctx.setFont(Font.boldSystemFont(11));
  ctx.setTextColor(new Color("#991B1B", 1));
  ctx.setTextAlignedCenter();
  ctx.drawTextInRect("9¾", new Rect(sx, sy + 10, 34, 16));
  ctx.setTextAlignedLeft();

  // Plataforma de pedra + linha amarela
  fillRect(ctx, 0, 118, W, H - 118, "#334155", 1);
  fillRect(ctx, 0, 118, W, 4, "#FACC15", 0.85);

  // Fumaca branca fofa subindo da locomotiva
  const tx = isSmall ? 92 : 98;
  fillOval(ctx, tx + 22, 16, 26, 20, "#F1F5F9", 0.72);
  fillOval(ctx, tx + 38, 10, 34, 24, "#FFFFFF", 0.65);
  fillOval(ctx, tx + 10, 28, 22, 18, "#E2E8F0", 0.78);

  // Expresso de Hogwarts (Locomotiva escarlate & preto brilhante)
  fillRect(ctx, tx + 24, 48, 76, 62, "#B91C1C", 1); // vagao/caldeira tras
  fillRound(ctx, tx, 56, 56, 50, 12, "#991B1B", 1); // frente da caldeira
  fillRect(ctx, tx + 4, 44, 14, 16, "#18181B", 1); // chamine
  fillRect(ctx, tx + 2, 42, 18, 4, "#D97706", 1); // aro dourado chamine
  fillOval(ctx, tx + 2, 58, 36, 44, "#18181B", 1); // nariz preto
  fillOval(ctx, tx + 14, 64, 12, 12, "#FEF08A", 1); // farol aceso
  fillOval(ctx, tx - 14, 56, 36, 28, "#FEF08A", 0.16); // facho do farol
  fillRound(ctx, tx + 8, 84, 24, 9, 3, "#DC2626", 1); // plaqueta 5972
  ctx.setFont(Font.boldSystemFont(7));
  ctx.setTextColor(new Color("#FDE68A", 1));
  ctx.drawText("5972", new Point(tx + 11, 84));
  // Rodas vermelhas & barra de ferro
  fillOval(ctx, tx + 12, 102, 14, 14, "#18181B", 1);
  fillOval(ctx, tx + 34, 102, 14, 14, "#18181B", 1);
  fillOval(ctx, tx + 56, 102, 14, 14, "#18181B", 1);
  strokeLine(ctx, tx + 16, 109, tx + 64, 109, 2, "#FACC15", 1);

  // Mala de viagem marrom na plataforma
  if (!isSmall) {
    fillRound(ctx, 76, 108, 20, 13, 3, "#78350F", 1);
    strokeLine(ctx, 81, 108, 81, 121, 1.5, "#FBBF24", 1);
    strokeLine(ctx, 91, 108, 91, 121, 1.5, "#FBBF24", 1);
  }
}

function drawGreatHallScene(ctx, W, H, isSmall) {
  // Teto encantado estrelado + vitrais e bandeiras das 4 Casas
  fillSkyBands(ctx, W, 118, ["#090D1A", "#1E1B4B", "#312E81", "#1E293B"]);
  const stars = [[18, 12], [44, 8], [76, 18], [108, 10], [142, 16], [174, 11], [28, 28], [122, 26]];
  for (const [sx, sy] of stars) {
    if (sx < W - 10) fillOval(ctx, sx, sy, 2, 2, "#FEF9C3", 0.9);
  }

  // Vitrais altos
  drawGothicArchWindow(ctx, 14, 24, 36, 70, "#334155", "#312E81", "#4C1D95", true);
  if (!isSmall) {
    drawGothicArchWindow(ctx, 142, 24, 36, 70, "#334155", "#312E81", "#4C1D95", true);
  }

  // Bandeiras das Casas
  const banners = isSmall
    ? [[64, "#B91C1C", "#FBBF24"], [94, "#15803D", "#CBD5E1"]]
    : [[60, "#B91C1C", "#FBBF24"], [84, "#15803D", "#CBD5E1"], [108, "#1D4ED8", "#F59E0B"], [132, "#CA8A04", "#18181B"]];
  for (const [bx, c1, c2] of banners) {
    fillRect(ctx, bx, 28, 16, 36, c1, 0.95);
    fillRect(ctx, bx + 5, 28, 6, 36, c2, 0.9);
    fillPoly(ctx, [[bx, 64], [bx + 8, 72], [bx + 16, 64]], c1, 0.95);
  }

  // Velas flutuantes no Salao Principal
  drawCandle(ctx, 32, 18, 11, "#FDE047");
  drawCandle(ctx, 74, 14, 13, "#FDE047");
  drawCandle(ctx, isSmall ? 128 : 118, 19, 11, "#FDE047");
  if (!isSmall) drawCandle(ctx, 160, 15, 12, "#FDE047");

  // Piso de pedra & banquinho da selecao
  fillRect(ctx, 0, 116, W, H - 116, "#27272A", 1);
  fillRect(ctx, 0, 116, W, 3, "#52525B", 0.7);
  fillPoly(ctx, [[12, 132], [176, 132], [186, 154], [4, 154]], "#5C3A21", 0.85);
}

function drawCommonRoomScene(ctx, W, H, isSmall) {
  // Sala Comunal quentinha da Grifinoria com lareira acesa
  drawBrickWall(ctx, W, 118, "#2D161A", "#1C0D10", 6);
  fillRect(ctx, 0, 118, W, H - 118, "#3B2316", 1);

  // Janela da torre sob a lua
  drawGothicArchWindow(ctx, isSmall ? 116 : 138, 18, 40, 62, "#4A2C20", "#090D16", "#1E293B", true);

  // Lareira de pedra com fogo crepitante
  const fx = 16;
  fillRound(ctx, fx, 54, 72, 66, 5, "#44403C", 1);
  fillRound(ctx, fx + 10, 74, 52, 46, 8, "#1C1917", 1);
  fillOval(ctx, fx - 4, 72, 80, 66, "#FB923C", 0.22); // brilho da lareira
  fillPoly(ctx, [[fx + 18, 118], [fx + 28, 86], [fx + 38, 118]], "#EA580C", 1);
  fillPoly(ctx, [[fx + 32, 118], [fx + 42, 82], [fx + 52, 118]], "#F97316", 1);
  fillPoly(ctx, [[fx + 26, 118], [fx + 36, 94], [fx + 46, 118]], "#FDE047", 0.95);
  // Brasas e trofeus na prateleira da lareira
  fillRect(ctx, fx - 4, 50, 80, 5, "#78350F", 1);
  drawCandle(ctx, fx + 14, 38, 12, "#FBBF24");
  drawCandle(ctx, fx + 58, 39, 11, "#FBBF24");

  // Tapete bordô e dourado no chao
  fillOval(ctx, 44, 126, isSmall ? 106 : 132, 30, "#7F1D1D", 0.95);
  strokeOval(ctx, 48, 129, isSmall ? 98 : 124, 24, 2, "#D97706", 0.85);
}

// ============================================================================
// CENARIOS WESTEROS / DRAKARS (4 LUGARES PARA DAENERYS)
// ============================================================================

function drawDragonstoneScene(ctx, W, H, isSmall) {
  drawBrickWall(ctx, W, 118, "#18181B", "#09090B", 6);
  fillRect(ctx, 0, 118, W, H - 118, "#27272A", 1);
  drawGothicArchWindow(ctx, 16, 18, 44, 72, "#27272A", "#0F172A", "#334155", true);

  // Estandarte Targaryen vermelho-sangue
  const bx = isSmall ? 120 : 140;
  fillRect(ctx, bx, 20, 24, 56, "#7F1D1D", 1);
  strokeRect(ctx, bx + 2, 22, 20, 52, 1, "#F59E0B", 0.6);
  fillOval(ctx, bx + 6, 36, 12, 12, "#DC2626", 1);

  // Braseiro aceso com chama
  const fzX = isSmall ? 124 : 136;
  fillPoly(ctx, [[fzX, 118], [fzX + 18, 118], [fzX + 14, 96], [fzX + 4, 96]], "#3F3F46", 1);
  fillOval(ctx, fzX - 8, 72, 34, 34, "#F97316", 0.25);
  fillPoly(ctx, [[fzX + 3, 96], [fzX + 9, 78], [fzX + 15, 96]], "#FB923C", 1);
  fillPoly(ctx, [[fzX + 5, 96], [fzX + 9, 84], [fzX + 13, 96]], "#FEF08A", 1);
  fillOval(ctx, 32, 126, 120, 26, "#450A0A", 0.85);
}

function drawCliffsScene(ctx, W, H, isSmall) {
  fillSkyBands(ctx, W, 108, ["#1E1B4B", "#7C2D12", "#EA580C", "#F59E0B", "#FDE68A"]);
  fillOval(ctx, 108, 56, 30, 30, "#FEF08A", 0.85);
  // Mar escuro ao fundo
  fillRect(ctx, 0, 96, W, 42, "#0F172A", 1);
  strokeLine(ctx, 18, 106, 98, 106, 1.5, "#FB923C", 0.55);
  strokeLine(ctx, 64, 114, 152, 114, 1.5, "#FDE047", 0.4);
  // Silhuetas de dragoes voando
  fillPoly(ctx, [[118, 32], [128, 28], [134, 34], [125, 33]], "#18181B", 0.85);
  fillPoly(ctx, [[146, 44], [156, 40], [160, 46], [152, 45]], "#18181B", 0.8);
  // Penhasco vulcanico em primeiro plano
  fillPoly(ctx, [[0, H], [0, 106], [88, 118], [164, 134], [W, 138], [W, H]], "#1C1917", 1);
  fillPoly(ctx, [[0, 120], [112, 124], [W, 144], [W, H], [0, H]], "#292524", 1);
  if (!isSmall) {
    fillPoly(ctx, [[146, 96], [154, 68], [162, 96]], "#1E293B", 0.9);
  }
}

function drawWarRoomScene(ctx, W, H, isSmall) {
  drawBrickWall(ctx, W, 116, "#1E293B", "#0F172A", 6);
  fillRect(ctx, 0, 116, W, H - 116, "#2E2018", 1);
  // Prateleira de pergaminhos & vela
  fillRect(ctx, 16, 48, 66, 4, "#5C3A21", 1);
  fillRound(ctx, 22, 34, 16, 12, 3, "#FEF3C7", 0.9);
  fillRound(ctx, 42, 36, 18, 10, 3, "#FDE68A", 0.9);
  drawCandle(ctx, isSmall ? 140 : 162, 26, 16, "#7EE823");
  // Grande Mesa Pintada de Estrategia
  fillPoly(ctx, [[12, 128], [168, 128], [184, 158], [4, 158]], "#451A03", 1);
  fillPoly(ctx, [[22, 132], [158, 132], [168, 150], [16, 150]], "#D97706", 0.35);
  fillOval(ctx, 88, 136, 14, 8, "#7EE823", 0.9);
  fillOval(ctx, 116, 140, 12, 6, "#F87171", 0.9);
}

function drawChambersScene(ctx, W, H, isSmall) {
  fillRect(ctx, 0, 0, W, 118, "#1E142B", 1);
  fillRect(ctx, 0, 118, W, H - 118, "#2C1D1A", 1);
  drawGothicArchWindow(ctx, isSmall ? 58 : 34, 18, 52, 74, "#3B2838", "#060913", "#1E1B4B", true);
  // Cortinas carmesim laterais
  fillRect(ctx, isSmall ? 48 : 24, 16, 12, 82, "#7F1D1D", 0.95);
  fillRect(ctx, isSmall ? 108 : 84, 16, 12, 82, "#7F1D1D", 0.95);
  // Tapete real + luz quente
  fillOval(ctx, 40, 126, 122, 26, "#881337", 0.9);
  strokeOval(ctx, 44, 129, 114, 20, 1.5, "#FBBF24", 0.75);
  drawCandle(ctx, 146, 78, 16, "#FDE047");
}

function drawSceneBackdrop(ctx, scene, W, H, isSmall) {
  switch (scene.id) {
    case "quidditch": drawQuidditchScene(ctx, W, H, isSmall); break;
    case "classroom": drawClassroomScene(ctx, W, H, isSmall); break;
    case "myrtle": drawMyrtleBathroomScene(ctx, W, H, isSmall); break;
    case "station": drawStation934Scene(ctx, W, H, isSmall); break;
    case "greathall": drawGreatHallScene(ctx, W, H, isSmall); break;
    case "commonroom": drawCommonRoomScene(ctx, W, H, isSmall); break;
    case "dragonstone": drawDragonstoneScene(ctx, W, H, isSmall); break;
    case "cliffs": drawCliffsScene(ctx, W, H, isSmall); break;
    case "warroom": drawWarRoomScene(ctx, W, H, isSmall); break;
    case "chambers": drawChambersScene(ctx, W, H, isSmall); break;
    default: drawStation934Scene(ctx, W, H, isSmall);
  }
}

function drawVectorFallbackCharacter(ctx, pet, cx, cy) {
  if (pet === "hat") {
    fillOval(ctx, cx + 10, cy + 52, 52, 10, "#3B210E", 1);
    fillPoly(ctx, [[cx + 18, cy + 54], [cx + 28, cy + 16], [cx + 46, cy + 6], [cx + 54, cy + 54]], "#663D1B", 1);
    fillRect(ctx, cx + 20, cy + 47, 32, 5, "#BE123C", 1);
    fillOval(ctx, cx + 28, cy + 32, 5, 4, "#FBBF24", 1);
    fillOval(ctx, cx + 39, cy + 32, 5, 4, "#FBBF24", 1);
  } else {
    fillPoly(ctx, [[cx + 18, cy + 28], [cx + 10, cy + 58], [cx + 56, cy + 58], [cx + 48, cy + 28]], "#991B1B", 1);
    fillOval(ctx, cx + 21, cy + 8, 24, 24, "#F1F5F9", 1);
    fillOval(ctx, cx + 25, cy + 12, 16, 16, "#FFE8D6", 1);
    fillRect(ctx, cx + 23, cy + 30, 20, 26, "#1E293B", 1);
  }
}

function drawRoomScene(W, H, isSmall, pet, scene, spriteImg, tasksInfo) {
  const ctx = new DrawContext();
  ctx.size = new Size(W, H);
  ctx.opaque = true;
  ctx.respectScreenScale = true;

  // 1. Cenario tematico completo em 2D
  drawSceneBackdrop(ctx, scene, W, H, isSmall);

  // 2. Boneco 2D exato do PC no palco (mantendo proporcao 96:84 = 1.1428)
  const charW = isSmall ? 68 : 76;
  const charH = Math.round(charW * (84 / 96));
  const charX = isSmall ? scene.charXSmall : scene.charXMed;
  const charY = isSmall ? scene.charYSmall : scene.charYMed;

  fillOval(ctx, charX + Math.round(charW * 0.16), charY + charH - 10, Math.round(charW * 0.68), 9, "#000000", 0.35);

  if (spriteImg) {
    ctx.drawImageInRect(spriteImg, new Rect(charX, charY, charW, charH));
  } else {
    drawVectorFallbackCharacter(ctx, pet, charX, charY);
  }

  // 3. Overlay de informacoes / tarefas (nunca cobre o centro do cenario!)
  if (isSmall) {
    fillRound(ctx, 8, H - 30, W - 16, 22, 8, "#0B0F19", 0.82);
    strokeRound(ctx, 8, H - 30, W - 16, 22, 8, 1, scene.accent, 0.5);
    ctx.setFont(Font.boldSystemFont(9.5));
    ctx.setTextColor(new Color("#F8FAFC", 1));
    ctx.setTextAlignedCenter();
    const label =
      tasksInfo.totalPending > 0
        ? `${scene.short} • ${tasksInfo.totalPending} pend.`
        : scene.short;
    ctx.drawTextInRect(label, new Rect(12, H - 25, W - 24, 14));
    ctx.setTextAlignedLeft();
  } else {
    const cardX = 192;
    const cardY = 12;
    const cardW = W - cardX - 12;
    const cardH = H - 24;

    fillRound(ctx, cardX, cardY, cardW, cardH, 13, "#0B0F19", 0.80);
    strokeRound(ctx, cardX, cardY, cardW, cardH, 13, 1, scene.accent, 0.38);

    // Pill com o nome do lugar
    const badgeW = cardW - 18;
    fillRound(ctx, cardX + 9, cardY + 9, badgeW, 18, 6, scene.badgeBg, 0.92);
    ctx.setFont(Font.boldSystemFont(9.5));
    ctx.setTextColor(new Color(scene.accent, 1));
    ctx.drawTextInRect(scene.name.toUpperCase(), new Rect(cardX + 14, cardY + 12, badgeW - 10, 14));

    // Nome e frase do boneco
    ctx.setFont(Font.boldSystemFont(13.5));
    ctx.setTextColor(new Color("#FFFFFF", 1));
    ctx.drawTextInRect(
      pet === "hat" ? "Chapéu Seletor" : "Daenerys",
      new Rect(cardX + 10, cardY + 32, cardW - 20, 17)
    );

    ctx.setFont(Font.systemFont(10));
    ctx.setTextColor(new Color("#CBD5E1", 0.95));
    ctx.drawTextInRect(scene.activity, new Rect(cardX + 10, cardY + 49, cardW - 20, 14));

    // Divisor e tarefas pendentes
    fillRect(ctx, cardX + 10, cardY + 67, cardW - 20, 1, "#334155", 0.85);

    if (tasksInfo.items.length > 0) {
      ctx.setFont(Font.boldSystemFont(10));
      ctx.setTextColor(new Color("#FDE68A", 0.98));
      const hdr =
        tasksInfo.totalPending === 1
          ? "1 tarefa pendente:"
          : `${tasksInfo.totalPending} tarefas pendentes:`;
      ctx.drawTextInRect(hdr, new Rect(cardX + 10, cardY + 73, cardW - 20, 13));

      ctx.setFont(Font.systemFont(10));
      ctx.setTextColor(new Color("#F1F5F9", 0.95));
      let ty = cardY + 89;
      for (const item of tasksInfo.items.slice(0, 3)) {
        const line = "• " + (item.length > 20 ? item.slice(0, 19) + "…" : item);
        ctx.drawTextInRect(line, new Rect(cardX + 10, ty, cardW - 20, 14));
        ty += 15;
      }
    } else {
      ctx.setFont(Font.boldSystemFont(10.5));
      ctx.setTextColor(new Color("#E2E8F0", 0.95));
      ctx.drawTextInRect(
        GIST_ID ? "Tudo em dia hoje ✨" : "Toque para abrir",
        new Rect(cardX + 10, cardY + 79, cardW - 20, 15)
      );
      ctx.setFont(Font.systemFont(10));
      ctx.setTextColor(new Color("#94A3B8", 0.95));
      ctx.drawTextInRect("Assistente Drakars 2D", new Rect(cardX + 10, cardY + 96, cardW - 20, 14));
    }
  }

  return ctx.getImage();
}

function buildFallbackWidget(pet, sceneId, errMsg) {
  const w = new ListWidget();
  w.backgroundColor = new Color("#0E1013");
  w.url = `${BASE_URL}/assistente.html?pet=${pet}&scene=${sceneId || "auto"}`;
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  const t = w.addText("Casinha Drakars");
  t.textColor = new Color("#FFFFFF");
  t.font = Font.boldSystemFont(15);
  w.addSpacer(4);
  const s = w.addText("Toque para abrir o Assistente");
  s.textColor = new Color("#CBD5E1");
  s.font = Font.systemFont(12);
  if (errMsg) {
    w.addSpacer(4);
    const e = w.addText(String(errMsg).slice(0, 70));
    e.textColor = new Color("#94A3B8");
    e.font = Font.systemFont(9);
  }
  return w;
}

const parsedParam = parseConfigParam();
const pet = parsedParam.pet;
const scene = resolveScene(pet, parsedParam.sceneArg, new Date());
let widget = null;

try {
  const isSmall = config.widgetFamily === "small";
  const W = isSmall ? 170 : 360;
  const H = 170;

  const [spriteImg, tasksInfo] = await Promise.all([
    loadSpriteCachedFirst(scene.sprite),
    fetchTasksFast(),
  ]);

  const bgImage = drawRoomScene(W, H, isSmall, pet, scene, spriteImg, tasksInfo);

  widget = new ListWidget();
  widget.backgroundImage = bgImage;
  widget.setPadding(0, 0, 0, 0);
  widget.url = `${BASE_URL}/assistente.html?pet=${pet}&scene=${scene.id}`;
  widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
} catch (err) {
  widget = buildFallbackWidget(pet, scene.id, err && err.message ? err.message : "");
}

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  if (config.widgetFamily === "small") {
    await widget.presentSmall();
  } else {
    await widget.presentMedium();
  }
}

Script.complete();
