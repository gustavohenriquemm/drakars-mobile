// ============================================================================
// WIDGET CASINHA DRAKARS — iPhone (Scriptable)
// Colar este codigo em um script no app gratuito Scriptable e renomear para
// "Casinha Drakars". Ao tocar no widget na Tela Inicial, abre o Assistente.
// ============================================================================

const DEFAULT_PET = "dany"; // "dany" (Daenerys) ou "hat" (Chapeu Seletor)
const GIST_ID = "";         // Opcional: preenchido automaticamente ao copiar pelo Assistente
const GITHUB_TOKEN = "";    // Opcional: preenchido automaticamente ao copiar pelo Assistente

const BASE_URL = "https://gustavohenriquemm.github.io/drakars-mobile";
const fm = FileManager.local();
const CACHE_DIR = typeof fm.cacheDirectory === "function" ? fm.cacheDirectory() : fm.temporaryDirectory();

function resolvePet() {
  const raw = String((args && args.widgetParameter) || DEFAULT_PET || "dany")
    .trim()
    .toLowerCase();
  if (raw === "hat" || raw === "chapeu" || raw === "chapéu") return "hat";
  return "dany";
}

function getRoutine(hour, pet) {
  const isHat = pet === "hat";
  if (hour >= 6 && hour < 12) {
    return {
      period: "Manhã",
      activity: isHat ? "Escolhendo casas" : "Tomando café",
      sprite: isHat ? "hat-walk.png" : "dany-coffee.png",
      skyTop: "#60a5fa",
      skyBot: "#bae6fd",
      wallTop: "#31251f",
      wallBot: "#241b17",
      floorTop: "#5b3b28",
      floorBot: "#3b2518",
      accent: "#f59e0b",
      isNight: false,
      isEvening: false,
    };
  }
  if (hour >= 12 && hour < 18) {
    return {
      period: "Tarde",
      activity: isHat ? "Espiando pergaminhos" : "Cuidando da casa",
      sprite: isHat ? "hat-walk.png" : "dany-walk.png",
      skyTop: "#38bdf8",
      skyBot: "#fef3c7",
      wallTop: "#332520",
      wallBot: "#241915",
      floorTop: "#613e2a",
      floorBot: "#3d2618",
      accent: "#fb923c",
      isNight: false,
      isEvening: false,
    };
  }
  if (hour >= 18 && hour < 23) {
    return {
      period: "Noite",
      activity: isHat ? "Sussurrando enigmas" : "Com o dragãozinho",
      sprite: isHat ? "hat-startled.png" : "dany-dragon.png",
      skyTop: "#1e1b4b",
      skyBot: "#4c1d95",
      wallTop: "#20172b",
      wallBot: "#150f1d",
      floorTop: "#422b23",
      floorBot: "#271814",
      accent: "#c084fc",
      isNight: true,
      isEvening: true,
    };
  }
  return {
    period: "Madrugada",
    activity: isHat ? "Cochilando no banco" : "Dormindo tranquila",
    sprite: isHat ? "hat-startled.png" : "dany-sleep.png",
    skyTop: "#090d16",
    skyBot: "#1e293b",
    wallTop: "#14111c",
    wallBot: "#0d0b14",
    floorTop: "#30211c",
    floorBot: "#1a110e",
    accent: "#818cf8",
    isNight: true,
    isEvening: false,
  };
}

function getCachePath(name) {
  return fm.joinPath(CACHE_DIR, name);
}

async function loadSpriteCachedFirst(filename) {
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = getCachePath("drakars_sprite_" + safeName);
  if (fm.fileExists(path)) {
    try {
      const cached = fm.readImage(path);
      if (cached) return cached;
    } catch (_) {}
  }
  try {
    const req = new Request(`${BASE_URL}/assets/companions/${filename}`);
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
      "User-Agent": "DrakarsCasinhaWidget/2.0",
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

function fillRect(ctx, x, y, w, h, colorHex, alpha) {
  ctx.setFillColor(new Color(colorHex, alpha == null ? 1 : alpha));
  ctx.fillRect(new Rect(x, y, w, h));
}

function fillRounded(ctx, x, y, w, h, r, colorHex, alpha) {
  const p = new Path();
  p.addRoundedRect(new Rect(x, y, w, h), r, r);
  ctx.addPath(p);
  ctx.setFillColor(new Color(colorHex, alpha == null ? 1 : alpha));
  ctx.fillPath();
}

function drawRoomScene(W, H, isSmall, pet, routine, spriteImg, tasksInfo) {
  const ctx = new DrawContext();
  ctx.size = new Size(W, H);
  ctx.opaque = true;
  ctx.respectScreenScale = true;

  const floorY = Math.round(H * 0.72);

  // Parede e piso
  fillRect(ctx, 0, 0, W, floorY, routine.wallTop, 1);
  fillRect(ctx, 0, Math.round(floorY * 0.55), W, floorY - Math.round(floorY * 0.55), routine.wallBot, 0.9);
  fillRect(ctx, 0, floorY - 4, W, 4, "#4b3629", 1);
  fillRect(ctx, 0, floorY, W, H - floorY, routine.floorTop, 1);
  fillRect(ctx, 0, floorY + 14, W, H - (floorY + 14), routine.floorBot, 0.85);

  // Ripas sutis do piso
  ctx.setStrokeColor(new Color("#1f120b", 0.35));
  ctx.setLineWidth(1);
  for (let x = 24; x < W; x += 48) {
    const p = new Path();
    p.move(new Point(x, floorY));
    p.addLine(new Point(x - 10, H));
    ctx.addPath(p);
    ctx.strokePath();
  }

  // Janela com ceu do periodo
  const winW = isSmall ? 58 : 78;
  const winH = isSmall ? 54 : 66;
  const winX = isSmall ? W - winW - 14 : 18;
  const winY = 20;

  fillRounded(ctx, winX - 3, winY - 3, winW + 6, winH + 6, 7, "#4d3527", 1);
  fillRounded(ctx, winX, winY, winW, winH, 5, routine.skyTop, 1);
  fillRect(ctx, winX + 2, winY + Math.round(winH * 0.55), winW - 4, Math.round(winH * 0.42), routine.skyBot, 0.75);

  if (routine.isNight) {
    // Lua e estrelas
    ctx.setFillColor(new Color("#fef08a", 0.95));
    ctx.fillEllipse(new Rect(winX + winW - 22, winY + 9, 12, 12));
    ctx.setFillColor(new Color(routine.skyTop, 1));
    ctx.fillEllipse(new Rect(winX + winW - 18, winY + 8, 10, 10));
    ctx.setFillColor(new Color("#ffffff", 0.85));
    ctx.fillEllipse(new Rect(winX + 12, winY + 14, 2, 2));
    ctx.fillEllipse(new Rect(winX + 26, winY + 24, 2, 2));
    ctx.fillEllipse(new Rect(winX + 18, winY + 34, 1.5, 1.5));
  } else {
    // Sol suave
    ctx.setFillColor(new Color("#fde047", 0.95));
    ctx.fillEllipse(new Rect(winX + winW - 24, winY + 8, 14, 14));
  }

  // Grade da janela
  fillRect(ctx, winX + Math.round(winW / 2) - 1, winY, 2, winH, "#4d3527", 0.9);
  fillRect(ctx, winX, winY + Math.round(winH / 2) - 1, winW, 2, "#4d3527", 0.9);

  // Tapete aconchegante
  const rugW = isSmall ? 88 : 118;
  const rugX = isSmall ? Math.round((W - rugW) / 2) : 44;
  const rugY = floorY + 10;
  fillRounded(ctx, rugX, rugY, rugW, 22, 11, "#7c2d12", 0.85);
  fillRounded(ctx, rugX + 4, rugY + 3, rugW - 8, 16, 8, "#9a3412", 0.85);

  // Luminaria quente no canto esquerdo (medium)
  if (!isSmall) {
    fillRect(ctx, 134, floorY - 46, 3, 46, "#3f2e21", 1);
    fillRounded(ctx, 128, floorY - 4, 15, 5, 2, "#3f2e21", 1);
    ctx.setFillColor(new Color("#fbbf24", routine.isNight ? 0.22 : 0.1));
    ctx.fillEllipse(new Rect(106, floorY - 68, 58, 58));
    fillRounded(ctx, 124, floorY - 58, 22, 14, 4, "#fde68a", 0.95);
  }

  // Companion 3D
  const spriteSize = isSmall ? 84 : 96;
  const spriteX = isSmall ? 12 : 56;
  const spriteY = floorY - spriteSize + 20;

  // Sombra embaixo do companion
  ctx.setFillColor(new Color("#000000", 0.35));
  ctx.fillEllipse(new Rect(spriteX + 14, floorY + 12, spriteSize - 28, 10));

  if (spriteImg) {
    ctx.drawImageInRect(spriteImg, new Rect(spriteX, spriteY, spriteSize, spriteSize));
  } else {
    ctx.setTextColor(new Color("#ffffff", 0.9));
    ctx.setFont(Font.boldSystemFont(34));
    ctx.drawText(pet === "hat" ? "🎩" : "🐉", new Point(spriteX + 22, spriteY + 26));
  }

  // Painel lateral de status e tarefas (Medium) ou faixa compacta (Small)
  if (isSmall) {
    fillRounded(ctx, 8, 8, W - 16, 26, 8, "#0f172a", 0.72);
    ctx.setFont(Font.boldSystemFont(10));
    ctx.setTextColor(new Color("#fef3c7", 1));
    const badge =
      tasksInfo.totalPending > 0
        ? `${routine.period} • ${tasksInfo.totalPending} pend.`
        : `${routine.period} • Casinha`;
    ctx.drawTextInRect(badge, new Rect(14, 14, W - 28, 16));
  } else {
    const cardX = 176;
    const cardY = 14;
    const cardW = W - cardX - 14;
    const cardH = H - 28;
    fillRounded(ctx, cardX, cardY, cardW, cardH, 12, "#0f172a", 0.74);

    // Tag periodo
    fillRounded(ctx, cardX + 10, cardY + 10, 62, 18, 6, routine.accent, 0.25);
    ctx.setFont(Font.boldSystemFont(10));
    ctx.setTextColor(new Color(routine.accent, 1));
    ctx.drawTextInRect(routine.period.toUpperCase(), new Rect(cardX + 15, cardY + 13, 54, 14));

    // Nome e humor
    ctx.setFont(Font.boldSystemFont(14));
    ctx.setTextColor(new Color("#ffffff", 1));
    ctx.drawTextInRect(
      pet === "hat" ? "Chapéu Seletor" : "Daenerys",
      new Rect(cardX + 10, cardY + 33, cardW - 20, 18)
    );

    ctx.setFont(Font.systemFont(11));
    ctx.setTextColor(new Color("#cbd5e1", 0.95));
    ctx.drawTextInRect(routine.activity, new Rect(cardX + 10, cardY + 51, cardW - 20, 15));

    // Lista curta de tarefas
    fillRect(ctx, cardX + 10, cardY + 71, cardW - 20, 1, "#334155", 0.9);
    if (tasksInfo.items.length > 0) {
      ctx.setFont(Font.boldSystemFont(10));
      ctx.setTextColor(new Color("#fde68a", 0.95));
      const header =
        tasksInfo.totalPending === 1
          ? "1 tarefa pendente:"
          : `${tasksInfo.totalPending} tarefas pendentes:`;
      ctx.drawTextInRect(header, new Rect(cardX + 10, cardY + 77, cardW - 20, 14));

      ctx.setFont(Font.systemFont(10));
      ctx.setTextColor(new Color("#f1f5f9", 0.95));
      let ty = cardY + 94;
      for (const item of tasksInfo.items.slice(0, 2)) {
        const line = "• " + (item.length > 21 ? item.slice(0, 20) + "…" : item);
        ctx.drawTextInRect(line, new Rect(cardX + 10, ty, cardW - 20, 14));
        ty += 15;
      }
    } else {
      ctx.setFont(Font.systemFont(11));
      ctx.setTextColor(new Color("#94a3b8", 0.95));
      ctx.drawTextInRect(
        GIST_ID ? "Tudo em dia hoje ✨" : "Toque para abrir",
        new Rect(cardX + 10, cardY + 84, cardW - 20, 16)
      );
      ctx.setFont(Font.systemFont(10));
      ctx.setTextColor(new Color("#64748b", 0.95));
      ctx.drawTextInRect("Assistente Drakars", new Rect(cardX + 10, cardY + 101, cardW - 20, 14));
    }
  }

  return ctx.getImage();
}

function buildFallbackWidget(pet, errMsg) {
  const w = new ListWidget();
  w.backgroundColor = new Color("#14111c");
  w.url = `${BASE_URL}/assistente.html?pet=${pet}`;
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  const t = w.addText("Casinha Drakars");
  t.textColor = new Color("#ffffff");
  t.font = Font.boldSystemFont(15);
  w.addSpacer(4);
  const s = w.addText("Toque para abrir o Assistente");
  s.textColor = new Color("#cbd5e1");
  s.font = Font.systemFont(12);
  if (errMsg) {
    w.addSpacer(4);
    const e = w.addText(String(errMsg).slice(0, 60));
    e.textColor = new Color("#94a3b8");
    e.font = Font.systemFont(9);
  }
  return w;
}

const pet = resolvePet();
let widget = null;

try {
  const isSmall = config.widgetFamily === "small";
  const W = isSmall ? 170 : 360;
  const H = 170;
  const hour = new Date().getHours();
  const routine = getRoutine(hour, pet);

  const [spriteImg, tasksInfo] = await Promise.all([
    loadSpriteCachedFirst(routine.sprite),
    fetchTasksFast(),
  ]);

  const bgImage = drawRoomScene(W, H, isSmall, pet, routine, spriteImg, tasksInfo);

  widget = new ListWidget();
  widget.backgroundImage = bgImage;
  widget.setPadding(0, 0, 0, 0);
  widget.url = `${BASE_URL}/assistente.html?pet=${pet}`;
  widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
} catch (err) {
  widget = buildFallbackWidget(pet, err && err.message ? err.message : "");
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
