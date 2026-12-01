// ============================================================
// WIDGET CASINHA DRAKARS — iPhone (Scriptable)
// Colar este codigo em um novo script no app gratuito Scriptable.
// Ao tocar no widget na Tela Inicial, ele abre o Assistente Drakars.
// ============================================================

const DEFAULT_PET = "dany"; // "dany" (Daenerys) ou "hat" (Chapeu Seletor)
const GIST_ID = "";         // Opcional: preenchido automaticamente ao copiar pelo Assistente
const GITHUB_TOKEN = "";    // Opcional: preenchido automaticamente ao copiar pelo Assistente

const BASE_URL = "https://gustavohenriquemm.github.io/drakars-mobile";

function resolvePet() {
  const raw = String(args.widgetParameter || DEFAULT_PET || "dany").trim().toLowerCase();
  return (raw === "hat" || raw === "chapeu" || raw === "chapéu") ? "hat" : "dany";
}

function getTimeScene(hour, pet) {
  const isHat = pet === "hat";
  if (hour >= 6 && hour < 12) {
    return {
      period: "morning",
      skyTop: "#FDBA74",
      skyBot: "#FEF08A",
      wallTop: "#1A1D29",
      wallBot: "#252030",
      lampGlow: "#FDE68A",
      rugMain: "#991B1B",
      rugTrim: "#F59E0B",
      sprite: isHat ? "hat-walk.png" : "dany-coffee.png",
      greeting: isHat ? "Bom dia! Qual casa hoje?" : "Café pronto! Bom dia",
      moodTag: "Manhã tranquila"
    };
  }
  if (hour >= 12 && hour < 18) {
    return {
      period: "afternoon",
      skyTop: "#38BDF8",
      skyBot: "#BAE6FD",
      wallTop: "#151A28",
      wallBot: "#1E2436",
      lampGlow: "#FCD34D",
      rugMain: "#7C2D12",
      rugTrim: "#D97706",
      sprite: isHat ? "hat-walk.png" : "dany-dragon.png",
      greeting: isHat ? "Foco total na tarde!" : "Tarde produtiva!",
      moodTag: "Ativo na casinha"
    };
  }
  if (hour >= 18 && hour < 22) {
    return {
      period: "evening",
      skyTop: "#312E81",
      skyBot: "#FB7185",
      wallTop: "#141222",
      wallBot: "#1E182D",
      lampGlow: "#F59E0B",
      rugMain: "#581C87",
      rugTrim: "#FBBF24",
      sprite: isHat ? "hat-walk.png" : "dany-walk.png",
      greeting: isHat ? "Boa noite! Tudo em dia?" : "Boa noite na casinha!",
      moodTag: "Luz aconchegante"
    };
  }
  return {
    period: "night",
    skyTop: "#090D1A",
    skyBot: "#1E1B4B",
    wallTop: "#0D101B",
    wallBot: "#151828",
    lampGlow: "#A78BFA",
    rugMain: "#1E293B",
    rugTrim: "#818CF8",
    sprite: isHat ? "hat-walk.png" : "dany-sleep.png",
    greeting: isHat ? "Descansando... zZ" : "Zzz... toque p/ acordar",
    moodTag: "Modo soneca"
  };
}

async function loadSprite(fileName) {
  const fm = FileManager.local();
  const dir = fm.joinPath(fm.cachesDirectory(), "drakars-companions");
  if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
  const localPath = fm.joinPath(dir, fileName);

  try {
    const req = new Request(`${BASE_URL}/assets/companions/${fileName}`);
    req.timeoutInterval = 8;
    const img = await req.loadImage();
    if (img) {
      try { fm.writeImage(localPath, img); } catch {}
      return img;
    }
  } catch {}

  if (fm.fileExists(localPath)) {
    try { return fm.readImage(localPath); } catch {}
  }
  return null;
}

async function loadCloudData() {
  if (!GIST_ID || !GITHUB_TOKEN) return null;
  const fm = FileManager.local();
  const cachePath = fm.joinPath(fm.cachesDirectory(), "drakars-casinha-sync.json");
  try {
    const req = new Request(`https://api.github.com/gists/${GIST_ID}?cb=${Date.now()}`);
    req.timeoutInterval = 8;
    req.headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${GITHUB_TOKEN}`
    };
    const res = await req.loadJSON();
    const raw = res && res.files && res.files["drakars-sync.json"] && res.files["drakars-sync.json"].content;
    if (raw) {
      try { fm.writeString(cachePath, raw); } catch {}
      return JSON.parse(raw);
    }
  } catch {}
  if (fm.fileExists(cachePath)) {
    try { return JSON.parse(fm.readString(cachePath)); } catch {}
  }
  return null;
}

function drawRoundedRect(ctx, x, y, w, h, r, fillColor, strokeColor, strokeWidth) {
  const path = new Path();
  path.addRoundedRect(new Rect(x, y, w, h), r, r);
  ctx.addPath(path);
  if (fillColor) {
    ctx.setFillColor(fillColor);
    ctx.fillPath();
  }
  if (strokeColor) {
    ctx.addPath(path);
    ctx.setStrokeColor(strokeColor);
    ctx.setLineWidth(strokeWidth || 1.5);
    ctx.strokePath();
  }
}

function drawCasinhaScene(isSmall, scene, spriteImg, pet) {
  const W = isSmall ? 340 : 720;
  const H = 340;
  const ctx = new DrawContext();
  ctx.size = new Size(W, H);
  ctx.opaque = true;
  ctx.respectScreenScale = true;

  // 1. Parede aconchegante da casinha
  const wallGrad = new Path();
  wallGrad.addRect(new Rect(0, 0, W, H));
  ctx.addPath(wallGrad);
  ctx.setFillColor(new Color(scene.wallBot));
  ctx.fillPath();

  // Faixa superior de parede + textura sutil
  ctx.setFillColor(new Color(scene.wallTop, 0.92));
  ctx.fillRect(new Rect(0, 0, W, Math.round(H * 0.58)));

  // Beiral de telhado no topo ("Casinha")
  const roofH = 26;
  ctx.setFillColor(new Color("#0B0D14", 0.92));
  ctx.fillRect(new Rect(0, 0, W, roofH));
  ctx.setFillColor(new Color(scene.rugTrim, 0.85));
  ctx.fillRect(new Rect(0, roofH - 3, W, 3));

  // Janela com ceu conforme o horario
  const winX = isSmall ? 26 : 38;
  const winY = 46;
  const winW = isSmall ? 92 : 122;
  const winH = isSmall ? 84 : 104;

  drawRoundedRect(
    ctx,
    winX - 4,
    winY - 4,
    winW + 8,
    winH + 8,
    14,
    new Color("#2D2520"),
    new Color("#57463B"),
    2
  );
  drawRoundedRect(ctx, winX, winY, winW, winH, 10, new Color(scene.skyBot));
  drawRoundedRect(ctx, winX, winY, winW, Math.round(winH * 0.54), 10, new Color(scene.skyTop, 0.92));

  if (scene.period === "morning" || scene.period === "afternoon") {
    ctx.setFillColor(new Color("#FEF08A", 0.92));
    ctx.fillEllipse(new Rect(winX + winW - 34, winY + 14, 20, 20));
    ctx.setFillColor(new Color("#FFFFFF", 0.72));
    ctx.fillEllipse(new Rect(winX + 14, winY + 26, 36, 14));
    ctx.fillEllipse(new Rect(winX + 32, winY + 20, 26, 16));
  } else {
    ctx.setFillColor(new Color("#FEF9C3", 0.95));
    ctx.fillEllipse(new Rect(winX + winW - 32, winY + 14, 18, 18));
    ctx.setFillColor(new Color(scene.skyTop));
    ctx.fillEllipse(new Rect(winX + winW - 26, winY + 12, 16, 16));
    const stars = [
      [winX + 18, winY + 20],
      [winX + 46, winY + 34],
      [winX + 26, winY + 52],
      [winX + 68, winY + 18]
    ];
    ctx.setFillColor(new Color("#FFFFFF", 0.85));
    for (const [sx, sy] of stars) {
      ctx.fillEllipse(new Rect(sx, sy, 3.5, 3.5));
    }
  }

  // Molduras cruzadas da janela
  ctx.setFillColor(new Color("#3B2E26"));
  ctx.fillRect(new Rect(winX + Math.round(winW / 2) - 2, winY, 4, winH));
  ctx.fillRect(new Rect(winX, winY + Math.round(winH / 2) - 2, winW, 4));

  // Prateleira com livrinho/enfeite (no formato medio fica entre janela e texto)
  if (!isSmall) {
    drawRoundedRect(ctx, 214, 88, 92, 9, 4, new Color("#4A3525"));
    drawRoundedRect(ctx, 224, 68, 12, 20, 2, new Color("#BE123C"));
    drawRoundedRect(ctx, 238, 72, 11, 16, 2, new Color("#0EA5E9"));
    ctx.setFillColor(new Color("#22C55E"));
    ctx.fillEllipse(new Rect(276, 66, 18, 16));
    drawRoundedRect(ctx, 278, 78, 14, 10, 3, new Color("#D97706"));
  }

  // Luminaria pendente + cone de luz suave
  const roomCenterX = isSmall ? Math.round(W * 0.56) : 185;
  ctx.setFillColor(new Color("#090B10"));
  ctx.fillRect(new Rect(roomCenterX - 1.5, roofH, 3, 28));
  const lampCone = new Path();
  lampCone.move(new Point(roomCenterX - 16, roofH + 34));
  lampCone.addLine(new Point(roomCenterX + 16, roofH + 34));
  lampCone.addLine(new Point(roomCenterX + 110, H - 70));
  lampCone.addLine(new Point(roomCenterX - 110, H - 70));
  lampCone.closeSubpath();
  ctx.addPath(lampCone);
  ctx.setFillColor(new Color(scene.lampGlow, scene.period === "night" ? 0.08 : 0.13));
  ctx.fillPath();

  const shade = new Path();
  shade.move(new Point(roomCenterX - 20, roofH + 36));
  shade.addLine(new Point(roomCenterX + 20, roofH + 36));
  shade.addLine(new Point(roomCenterX + 12, roofH + 22));
  shade.addLine(new Point(roomCenterX - 12, roofH + 22));
  shade.closeSubpath();
  ctx.addPath(shade);
  ctx.setFillColor(new Color("#F59E0B"));
  ctx.fillPath();

  // Chão de madeira + rodape
  const floorY = H - 82;
  ctx.setFillColor(new Color("#2A1D16"));
  ctx.fillRect(new Rect(0, floorY, W, 82));
  ctx.setFillColor(new Color("#3B281E"));
  ctx.fillRect(new Rect(0, floorY - 6, W, 6));
  ctx.setFillColor(new Color("#1C130E", 0.55));
  ctx.fillRect(new Rect(0, floorY + 26, W, 2));
  ctx.fillRect(new Rect(0, floorY + 54, W, 2));

  // Tapete aconchegante embaixo do personagem
  const rugW = isSmall ? 184 : 210;
  const rugX = roomCenterX - Math.round(rugW / 2);
  const rugY = floorY + 14;
  ctx.setFillColor(new Color(scene.rugTrim, 0.88));
  ctx.fillEllipse(new Rect(rugX - 4, rugY - 3, rugW + 8, 42));
  ctx.setFillColor(new Color(scene.rugMain));
  ctx.fillEllipse(new Rect(rugX, rugY, rugW, 36));

  // Sombra suave no chao + Mascote 3D
  ctx.setFillColor(new Color("#000000", 0.42));
  ctx.fillEllipse(new Rect(roomCenterX - 54, floorY + 18, 108, 20));

  if (spriteImg) {
    const spriteSize = isSmall ? 174 : 204;
    const sx = roomCenterX - Math.round(spriteSize / 2);
    const sy = floorY + 34 - spriteSize;
    ctx.drawImageInRect(spriteImg, new Rect(sx, sy, spriteSize, spriteSize));
  }

  // Zzz decorativo quando dormindo
  if (scene.period === "night" && pet === "dany") {
    ctx.setFont(Font.boldSystemFont(20));
    ctx.setTextColor(new Color("#E0E7FF", 0.85));
    ctx.drawText("z Z", new Point(roomCenterX + 44, floorY - 148));
  }

  // Painel escuro translúcido à direita no modo Médio para leitura perfeita das tarefas
  if (!isSmall) {
    drawRoundedRect(
      ctx,
      344,
      36,
      W - 364,
      H - 54,
      20,
      new Color("#0E1017", 0.86),
      new Color("#FFFFFF", 0.12),
      1.5
    );
  }

  return ctx.getImage();
}

function buildUrl(pet) {
  let url = `${BASE_URL}/assistente.html?pet=${encodeURIComponent(pet)}`;
  if (GIST_ID && GITHUB_TOKEN) {
    url += `#gist=${encodeURIComponent(GIST_ID)}&token=${encodeURIComponent(GITHUB_TOKEN)}`;
  }
  return url;
}

async function createWidget() {
  const pet = resolvePet();
  const hour = new Date().getHours();
  const scene = getTimeScene(hour, pet);
  const family = config.widgetFamily || "medium";
  const isSmall = family === "small";

  const [spriteImg, cloudData] = await Promise.all([
    loadSprite(scene.sprite),
    loadCloudData()
  ]);

  const w = new ListWidget();
  w.url = buildUrl(pet);
  w.setPadding(isSmall ? 8 : 14, isSmall ? 10 : 14, isSmall ? 8 : 12, isSmall ? 10 : 18);
  w.backgroundImage = drawCasinhaScene(isSmall, scene, spriteImg, pet);

  const pendingTasks = cloudData && Array.isArray(cloudData.tasks)
    ? cloudData.tasks.filter((t) => !t.completed)
    : [];
  const pcOnline = Boolean(cloudData && cloudData.pcLastSeenAt && (Date.now() - cloudData.pcLastSeenAt) < 90000);
  const level = (cloudData && cloudData.level) ? cloudData.level : 1;

  if (isSmall) {
    // Topo: etiqueta discreta da casinha
    const topRow = w.addStack();
    topRow.layoutHorizontally();
    topRow.centerAlignContent();
    const dot = topRow.addText("● ");
    dot.font = Font.boldSystemFont(9);
    dot.textColor = new Color(pcOnline ? "#7EE823" : "#F59E0B");
    const tag = topRow.addText(pet === "hat" ? "Chapéu" : "Casinha Dany");
    tag.font = Font.boldSystemFont(10);
    tag.textColor = new Color("#F8FAFC", 0.9);
    topRow.addSpacer();

    w.addSpacer();

    // Rodape: pílula clicavel para abrir o Assistente
    const pill = w.addStack();
    pill.backgroundColor = new Color("#0E1017", 0.84);
    pill.cornerRadius = 10;
    pill.setPadding(5, 8, 5, 8);
    pill.centerAlignContent();
    const msgText = cloudData
      ? `${pendingTasks.length} pend. • Abrir →`
      : "Abrir Assistente →";
    const pTxt = pill.addText(msgText);
    pTxt.font = Font.semiboldSystemFont(10.5);
    pTxt.textColor = new Color("#F3F4F6");
    pTxt.lineLimit = 1;
  } else {
    // Modo Médio: metade esquerda mostra a Casinha desenhada, metade direita mostra painel do Assistente
    const root = w.addStack();
    root.layoutHorizontally();

    const leftSpace = root.addStack();
    leftSpace.size = new Size(166, 0);
    leftSpace.addSpacer();

    const right = root.addStack();
    right.layoutVertically();
    right.setPadding(10, 12, 8, 6);

    // Cabecalho de status
    const head = right.addStack();
    head.layoutHorizontally();
    head.centerAlignContent();

    const dot = head.addText("● ");
    dot.font = Font.boldSystemFont(10);
    dot.textColor = new Color(cloudData ? (pcOnline ? "#7EE823" : "#F59E0B") : "#38BDF8");

    const nameTxt = head.addText(pet === "hat" ? "Chapéu Drakars" : "Casinha da Dany");
    nameTxt.font = Font.boldSystemFont(12);
    nameTxt.textColor = Color.white();
    head.addSpacer();

    const lvlTxt = head.addText(cloudData ? `Nv${level}` : scene.moodTag);
    lvlTxt.font = Font.boldSystemFont(9.5);
    lvlTxt.textColor = new Color("#9AF549");

    right.addSpacer(4);

    // Balao de fala / Saudacao
    const greet = right.addText(scene.greeting);
    greet.font = Font.semiboldSystemFont(11.5);
    greet.textColor = new Color("#FDE68A");
    greet.lineLimit = 1;

    right.addSpacer(5);

    if (cloudData) {
      if (pendingTasks.length > 0) {
        const subLbl = right.addText(`${pendingTasks.length} pendente(s):`);
        subLbl.font = Font.mediumSystemFont(9.5);
        subLbl.textColor = new Color("#94A3B8");
        right.addSpacer(2);

        for (const task of pendingTasks.slice(0, 2)) {
          const tRow = right.addText(`• ${String(task.title || "").trim()}`);
          tRow.font = Font.regularSystemFont(10.5);
          tRow.textColor = new Color("#E2E8F0");
          tRow.lineLimit = 1;
        }
      } else {
        const okTxt = right.addText("✓ Tudo em dia por aqui!");
        okTxt.font = Font.mediumSystemFont(11);
        okTxt.textColor = new Color("#86EFAC");
      }
    } else {
      const hint = right.addText("Toque no widget para abrir o assistente, tarefas e gastos.");
      hint.font = Font.regularSystemFont(10.5);
      hint.textColor = new Color("#CBD5E1");
      hint.lineLimit = 2;
    }

    right.addSpacer();

    const cta = right.addStack();
    cta.layoutHorizontally();
    cta.addSpacer();
    const ctaPill = cta.addStack();
    ctaPill.backgroundColor = new Color("#7EE823");
    ctaPill.cornerRadius = 99;
    ctaPill.setPadding(3, 9, 3, 9);
    const ctaTxt = ctaPill.addText("Abrir Assistente →");
    ctaTxt.font = Font.boldSystemFont(9.5);
    ctaTxt.textColor = new Color("#0E1013");
  }

  return w;
}

(async () => {
  const widget = await createWidget();
  if (config.runsInWidget) {
    Script.setWidget(widget);
  } else {
    await widget.presentMedium();
  }
  Script.complete();
})();
