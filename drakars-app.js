// ============================================================================
// DRAKARS MOBILE — 1:1 PC Feature Parity App (All 21 Modules + 2D Companion)
// ============================================================================

const CFG_KEY = "drakars_cloud_cfg", COOKIE_CFG_KEY = "drakars_cloud_cfg_v1", IDB_NAME = "drakars_persist_db", CACHE_CFG_NAME = "drakars-persist-cfg-v1";
const DATA_KEY = "drakars_cloud_data", MOD_KEY = "drakars_mob_mod", SCENE_KEY = "drakars_mob_scene", BAD_TOK_KEY = "drakars_bad_tokens";
const PC_HEARTBEAT_FILE = "drakars-pc-status.json";
const PC_ONLINE_WINDOW_MS = 120_000;
const ICON_PATHS = {
  "menu": "M4 6h16M4 12h11M4 18h16",
  "close": "m6 6 12 12M18 6 6 18",
  "refresh": "M19 10a7 7 0 1 0 0 6m0-11v5h-5",
  "home": "m3 11 9-7 9 7M6 10v10h12V10m-8 10v-5h4v5",
  "work": "M4 8h16v12H4zM9 8V5h6v3M4 13h16m-9 0v2h2v-2",
  "dev": "m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14",
  "projects": "M3 7h7l2 2h9v10H3z",
  "gallery": "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15 9h.01",
  "chat": "M4 5h16v11H9l-5 4zM8 9h8m-8 3h5",
  "memory": "M6 4h12v16H6zM9 8h6m-6 4h6m-6 4h3",
  "music": "M9 18V6l11-2v12M9 17c-5-2-7 3-3 3 2 0 3-1 3-3Zm11-2c-5-2-7 3-3 3 2 0 3-1 3-3Z",
  "mobile": "M7 3h10v18H7zM11 17h2",
  "mypc": "M3 5h18v12H3zM8 21h8m-4-4v4",
  "systems": "M4 5h16v6H4zM4 13h16v6H4zM7 8h.01M7 16h.01",
  "tasks": "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  "snippets": "M4 6h16v12H4zm0 1 8 6 8-6",
  "clipboard": "M8 5H5v15h14V5h-3M8 4h8v4H8zM8 12h8m-8 4h6",
  "routines": "m13 3-8 11h6l-1 7 9-11h-6z",
  "reminders": "M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zm5 3h4",
  "timers": "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-8V8m-3-6h6",
  "calendar": "M4 6h16v14H4zm0 5h16M8 3v5m8-5v5",
  "finance": "M3 6h18v13H3zm0 4h18m-4 5h2",
  "shopping": "M3 5h2l2 10h11l2-7H6m3 11h.01m8 0h.01",
  "habits": "M12 3c2 4 6 7 6 11a6 6 0 1 1-12 0c0-4 4-7 6-11Z",
  "leads": "M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 7a5 5 0 0 1 10 0m3-7a3 3 0 1 0 0-6m0 8a5 5 0 0 1 5 5",
  "reels": "M4 9h16v11H4zm0 0L3 6l16-3 1 3m-9 6 5 2.5-5 2.5z",
  "upload": "M12 16V4m-4 4 4-4 4 4M4 15v5h16v-5",
  "link": "m10 14 4-4m-6 7-1 1a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m2 6a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-1 1",
  "trash": "M4 7h16m-13 0 1 13h8l1-13m-8 0V4h6v3m-5 3v7m4-7v7",
  "mic": "M10 5a2 2 0 0 1 4 0v7a2 2 0 0 1-4 0Zm-3 6v1a5 5 0 0 0 10 0v-1m-5 6v4m-3 0h6",
  "speaker": "M4 9h4l4-4v14l-4-4H4zm11 0a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"
};
function icon(name) {
  return `<svg class="drakars-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON_PATHS[name] || ICON_PATHS.tasks}"/></svg>`;
}
const BANK_COLORS = { nubank:"#820AD1", itau:"#EC7000", bradesco:"#CC092F", santander:"#EC0000", bb:"#FFCC00", caixa:"#005CA9", inter:"#FF7A00", c6:"#27272A", btg:"#001E62", xp:"#FFD000", mercadopago:"#009EE3", picpay:"#21C25E", pagbank:"#00A868", sicredi:"#3FA110", sicoob:"#003641", wise:"#9FE870", nomad:"#C9A227" };

const THEMES = {
  work: { badge: "Sonserina · Trabalho CDHU", sub: "Sistemas e produtividade" },
  home: { badge: "Grifinória · Home", sub: "Finanças e calendário" },
  dev: { badge: "Corvinal · Dev Studio", sub: "Portfólio, ideias e contatos" },
};

const SCENES_HP = [
  { id: "station", label: " Estação 9¾" },
  { id: "quidditch", label: " Quadribol" },
  { id: "classroom", label: " Sala de Aula" },
  { id: "myrtle", label: " Murta Que Geme" },
  { id: "greathall", label: " Salão Principal" },
  { id: "commonroom", label: " Sala Comunal" },
];

const HOUSE_COLORS = {
  work: { id: "slytherin", ribbonPrimary: "#15803D", ribbonTrim: "#E2E8F0", glowColor: "#4ADE80", name: "Sonserina" },
  home: { id: "gryffindor", ribbonPrimary: "#BE123C", ribbonTrim: "#FBBF24", glowColor: "#F59E0B", name: "Grifinória" },
  dev:  { id: "ravenclaw", ribbonPrimary: "#1D4ED8", ribbonTrim: "#D97706", glowColor: "#38BDF8", name: "Corvinal" },
};

const HOUSE_QUOTES = {
  work: {
    patrol: ["Sonserina na área!", "De olho nos chamados CDHU!", "Bebe água, Chefe!", "Tudo sob controle!"],
    coffee: ["Cafezinho na masmorra!", "Energia para o trabalho!", "Pausa rápida pro café!"],
    spell: ["Ambição e precisão!", "Feitiço de produtividade!", "Foco total na entrega!"],
    reading: ["Revisando sistemas CDHU!", "Anotando melhorias..."],
    sleep: ["Zzz... dormindo em Sonserina...", "Só um cochilinho..."],
    poke: ["Sonserina!", "Oi Gustavo, foco total!", "Ei, cuidado com a aba do chapéu!"],
  },
  home: {
    patrol: ["Coragem Grifinória!", "Torre protegida, Chefe!", "Lembre de beber água!"],
    coffee: ["Café quentinho na Torre!", "Pausa aconchegante!", "Chá flutuante mágico!"],
    spell: ["Lumos! Casa organizada!", "Magia no lar & finanças!"],
    reading: ["Conferindo metas do casal!", "Calendário em dia..."],
    sleep: ["Zzz... Hogwarts dormindo...", "Boa noite, Torre Comunal..."],
    poke: ["Grifinória?!", "Oi Chefe! Expresso 9¾ esperando!", "Não me aperte, humano!"],
  },
  dev: {
    patrol: ["Sabedoria de Corvinal!", "De olho em novos clientes!", "Ideias brilhando hoje!"],
    coffee: ["Café pra codar sites!", "Mente afiada no Dev Studio!"],
    spell: ["Lumos Maxima no código!", "Magia nos projetos web!"],
    reading: ["Estudando Reels virais!", "Analisando portfólio..."],
    sleep: ["Zzz... sonhando com deploys...", "Torre da Corvinal em paz..."],
    poke: ["Corvinal!", "Nova ideia de site, Chefe?", "Estou calculando os pixels!"],
  },
};

const DEFAULT_GAL_FOLDERS = ["Nail Design", "Hamburgueria", "Clínicas", "Sites", "Referências"];

const REEL_ORDER = ["ideia", "roteiro", "gravando", "editando", "postado"];
const REEL_META = {
  ideia: { lbl: " Ideia", cls: "sky" },
  roteiro: { lbl: " Roteiro", cls: "purple" },
  gravando: { lbl: " Gravando", cls: "rose" },
  editando: { lbl: " Editando", cls: "amber" },
  postado: { lbl: " Postado", cls: "green" },
};
const LEAD_ORDER = ["novo", "contato", "proposta", "fechado", "perdido"];
const LEAD_META = {
  novo: { lbl: " Novo", cls: "sky" },
  contato: { lbl: " Em contato", cls: "amber" },
  proposta: { lbl: " Proposta", cls: "purple" },
  fechado: { lbl: " Fechado", cls: "green" },
  perdido: { lbl: " Perdido", cls: "rose" },
};

let cfg = null, fallbackCfg = null, authRestoring = false, syncErrCode = null, data = null, mode = "work", subTab = "home", activity = "patrol", reaction = "idle";
let pcLastSeenAt = 0;
let galleryPhoto = { uploading: false, id: "", status: "" };
let galleryPhotoFolder = "Referências";
let currentScene = "station", customBubble = "", startledTimer = null, localMsgs = [];
let uiState = {
  reelFilter: "all", reelForm: false, reelEditId: null, reelExpanded: {},
  leadFilter: "all", leadForm: false, leadEditId: null,
  projCat: "Todos", projSearch: "", projForm: false, projExpanded: {},
  snipSearch: "", snipForm: false, snipEditId: null,
  clipSearch: "", galSearch: "", galFolder: null, galNewFolder: false, shopCat: "Todos",
  routineForm: false, sysForm: false,
};

function getParam(k) { return new URLSearchParams(location.search).get(k); }
const pHouse = getParam("house"), pScene = getParam("scene"), pTab = getParam("tab");
if (pHouse === "slytherin") mode = "work";
else if (pHouse === "ravenclaw") mode = "dev";
else if (pHouse === "gryffindor") mode = "home";
else mode = localStorage.getItem(MOD_KEY) || "work";
if (pScene && SCENES_HP.some((s) => s.id === pScene)) currentScene = pScene;
else {
  const savedScene = localStorage.getItem(SCENE_KEY);
  currentScene = SCENES_HP.some((s) => s.id === savedScene) ? savedScene : "station";
}
if (pTab) subTab = pTab;

function getHouseForMode(m) { return (HOUSE_COLORS[m] || HOUSE_COLORS.home).id; }
function fmtBrl(n) { return Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
function fmtSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60), r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function fmtUptime(sec) {
  const h = Math.floor((sec || 0) / 3600), m = Math.floor(((sec || 0) % 3600) / 60);
  return `${h}h ${m}m`;
}

// ---------------- Persistence & Cloud Sync ----------------
function getBadTokens() {
  try { const arr = JSON.parse(localStorage.getItem(BAD_TOK_KEY) || "[]"); return Array.isArray(arr) ? arr : []; } catch { return []; }
}
function isBadToken(tok) {
  return Boolean(tok && getBadTokens().includes(String(tok).trim()));
}
function markBadToken(tok) {
  const t = String(tok || "").trim();
  if (!t) return;
  try {
    const cur = getBadTokens().filter((x) => x !== t);
    cur.unshift(t);
    localStorage.setItem(BAD_TOK_KEY, JSON.stringify(cur.slice(0, 12)));
  } catch {}
}
function unmarkBadToken(tok) {
  const t = String(tok || "").trim();
  if (!t) return;
  try {
    const next = getBadTokens().filter((x) => x !== t);
    localStorage.setItem(BAD_TOK_KEY, JSON.stringify(next));
  } catch {}
}
function saveCookieCfg(next) {
  try {
    const sec = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = COOKIE_CFG_KEY + "=" + encodeURIComponent(JSON.stringify(next)) + "; max-age=31536000; path=/; SameSite=Lax" + sec;
  } catch {}
}
function readCookieCfg() {
  try {
    const m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE_CFG_KEY + "=([^;]*)"));
    if (m && m[1]) {
      const p = JSON.parse(decodeURIComponent(m[1]));
      if (p && p.gistId && p.token) return p;
    }
  } catch {}
  return null;
}
function readLocalSavedCfg() {
  try {
    const ls = JSON.parse(localStorage.getItem(CFG_KEY) || "null");
    if (ls && ls.gistId && ls.token) return ls;
  } catch {}
  return readCookieCfg();
}
function injectDynamicManifest(next) {
  try {
    if (!document.getElementById("dynManifestRoot")) return;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent || "");
    if (isIos || !location.protocol.startsWith("http")) return;
    const hash = next ? "#gist=" + encodeURIComponent(next.gistId) + "&token=" + encodeURIComponent(next.token) : "";
    const dir = location.origin + location.pathname.replace(/[^/]*$/, "");
    const m = { name: "Drakars", short_name: "Drakars", start_url: location.origin + location.pathname + hash, scope: "./", display: "standalone", background_color: "#0E1013", theme_color: "#0E1013", icons: [{ src: dir + "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }] };
    let link = document.querySelector('link[rel="manifest"]');
    if (!link) { link = document.createElement("link"); link.setAttribute("rel", "manifest"); document.head.appendChild(link); }
    link.setAttribute("href", "data:application/manifest+json;charset=utf-8," + encodeURIComponent(JSON.stringify(m)));
  } catch {}
}
function persistAllStores(next) {
  if (!next || !next.gistId || !next.token) return;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch {}
  try { localStorage.setItem(CFG_KEY, JSON.stringify(next)); } catch {}
  saveCookieCfg(next);
  injectDynamicManifest(next);
  try {
    if (window.indexedDB) {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains("cfg")) req.result.createObjectStore("cfg"); };
      req.onsuccess = () => { try { req.result.transaction("cfg", "readwrite").objectStore("cfg").put(next, "creds"); } catch {} };
    }
  } catch {}
  try {
    if ("caches" in window) {
      caches.open(CACHE_CFG_NAME).then((c) => {
        c.put("./__drakars_cfg", new Response(JSON.stringify(next)));
        c.put("/__drakars_cfg", new Response(JSON.stringify(next)));
      }).catch(() => {});
    }
  } catch {}
}
function ensureHashHasCreds(next) {
  if (!next || !next.gistId || !next.token) return;
  const desired = "#gist=" + encodeURIComponent(next.gistId) + "&token=" + encodeURIComponent(next.token);
  if (location.hash !== desired) {
    try { history.replaceState(null, "", location.pathname + location.search + desired); } catch {}
  }
  document.querySelectorAll("a[data-keep-hash]").forEach((a) => {
    a.setAttribute("href", a.getAttribute("href").split("#")[0] + desired);
  });
}
function readConfig() {
  const saved = readLocalSavedCfg();
  const rawHash = location.hash && location.hash.length > 1 ? location.hash.slice(1) : "";
  const rawSearch = location.search && location.search.length > 1 ? location.search.slice(1) : "";
  for (const src of [rawHash, rawSearch]) {
    if (!src) continue;
    const p = new URLSearchParams(src);
    const gistId = (p.get("gist") || "").trim(), token = (p.get("token") || "").trim();
    if (gistId && token) {
      if (isBadToken(token) && saved && saved.token !== token && !isBadToken(saved.token)) {
        persistAllStores(saved);
        ensureHashHasCreds(saved);
        return saved;
      }
      const next = { gistId, token };
      if (saved && (saved.gistId !== gistId || saved.token !== token) && !isBadToken(saved.token)) {
        fallbackCfg = saved;
      } else {
        persistAllStores(next);
      }
      ensureHashHasCreds(next);
      return next;
    }
  }
  if (saved && !isBadToken(saved.token)) { persistAllStores(saved); ensureHashHasCreds(saved); return saved; }
  return null;
}
async function restoreAsyncConfig(skipToken) {
  authRestoring = true;
  renderHeaderAndNav();
  let found = null;
  try {
    try {
      if (window.indexedDB) {
        found = await new Promise((resolve) => {
          const req = indexedDB.open(IDB_NAME, 1);
          req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains("cfg")) req.result.createObjectStore("cfg"); };
          req.onerror = () => resolve(null);
          req.onsuccess = () => {
            try {
              const g = req.result.transaction("cfg", "readonly").objectStore("cfg").get("creds");
              g.onsuccess = () => {
                const v = g.result;
                resolve(v && v.gistId && v.token && v.token !== skipToken && !isBadToken(v.token) ? v : null);
              };
              g.onerror = () => resolve(null);
            } catch { resolve(null); }
          };
        });
      }
    } catch {}
    if (!found && "caches" in window) {
      try {
        const c = await caches.open(CACHE_CFG_NAME);
        for (const key of ["./__drakars_cfg", "/__drakars_cfg"]) {
          const r = await c.match(key);
          if (r) {
            const p = await r.json();
            if (p && p.gistId && p.token && p.token !== skipToken && !isBadToken(p.token)) { found = p; break; }
          }
        }
      } catch {}
    }
    if (found) {
      cfg = found;
      syncErrCode = null;
      persistAllStores(found);
      ensureHashHasCreds(found);
      await sync();
      return true;
    }
    return false;
  } finally {
    authRestoring = false;
    renderAll();
  }
}

async function fetchGist() {
  if (!cfg) return null;
  const r = await fetch("https://api.github.com/gists/" + cfg.gistId, { cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + cfg.token } });
  if (!r.ok) { const e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
  const g = await r.json();
  const txt = g.files?.["drakars-sync.json"]?.content;
  const snapshot = txt ? JSON.parse(txt) : null;
  let lastSeenAt = Number(snapshot?.pcLastSeenAt) || 0;
  const heartbeat = g.files?.[PC_HEARTBEAT_FILE]?.content;
  if (heartbeat) {
    try { lastSeenAt = Math.max(lastSeenAt, Number(JSON.parse(heartbeat).pcLastSeenAt) || 0); } catch {}
  }
  return { snapshot, lastSeenAt };
}
async function patchGist(nextData) {
  return patchGistFiles({ "drakars-sync.json": { content: JSON.stringify(nextData, null, 2) } });
}
async function patchGistFiles(files, connection = cfg) {
  const r = await fetch("https://api.github.com/gists/" + connection.gistId, {
    method: "PATCH",
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + connection.token, "Content-Type": "application/json" },
    body: JSON.stringify({ files })
  });
  if (!r.ok) { const e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
}
async function sync() {
  if (!cfg) { renderAll(); return; }
  try {
    const remote = await fetchGist();
    syncErrCode = null;
    unmarkBadToken(cfg.token);
    fallbackCfg = null;
    persistAllStores(cfg);
    ensureHashHasCreds(cfg);
    if (remote) {
      pcLastSeenAt = remote.lastSeenAt;
      if (remote.snapshot) {
        data = remote.snapshot;
        if (galleryPhoto.id && data.gallery?.some((item) => item.fileName?.endsWith(`/mobile-${galleryPhoto.id}.jpg`))) {
          galleryPhoto.id = "";
          galleryPhoto.status = "Foto salva na galeria.";
        }
        try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch {}
      }
    }
  } catch (err) {
    if (err && err.status === 401) {
      const deadTok = cfg.token;
      markBadToken(deadTok);
      if (fallbackCfg && fallbackCfg.token !== deadTok && !isBadToken(fallbackCfg.token)) {
        cfg = fallbackCfg;
        fallbackCfg = null;
        ensureHashHasCreds(cfg);
        return sync();
      }
      const recovered = await restoreAsyncConfig(deadTok);
      if (!recovered) syncErrCode = 401;
    } else {
      syncErrCode = err?.status || "network";
    }
  }
  renderAll();
}
async function pushOp(type, payload, mutateLocal, toastMsg) {
  if (!cfg) { showToast("Conecte na aba Celular (QR Code ou Token)"); return; }
  const remote = await fetchGist().catch(() => null);
  const fresh = remote?.snapshot || data || {};
  if (typeof mutateLocal === "function") mutateLocal(fresh);
  fresh.pendingMobileOps = Array.isArray(fresh.pendingMobileOps) ? fresh.pendingMobileOps : [];
  fresh.pendingMobileOps.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 7), type, payload, createdAt: Date.now() });
  fresh.updatedAt = Date.now();
  data = fresh;
  try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch {}
  renderAll();
  if (toastMsg) showToast(toastMsg);
  try { await patchGist(fresh); } catch { showToast("Salvo localmente; sincronizando ao retomar rede."); }
}

// ---------------- Exact PC 2D Sorting Hat SVG Renderer ----------------
function renderCompanionSvg(size, wsMode, act, react, uid) {
  const hc = HOUSE_COLORS[wsMode] || HOUSE_COLORS.home;
  const glowColor = hc.glowColor, ribbonPrimary = hc.ribbonPrimary, ribbonTrim = hc.ribbonTrim;
  const isAsleep = act === "sleep" && react === "idle";
  const startled = react === "startled";
  const svgW = Math.round(size * 1.14), svgH = size;
  const motionCls = startled ? "avatar-startled-jump" : isAsleep ? "avatar-sleep-breathe" : act === "coffee" ? "companion-coffee-sip" : act === "spell" ? "avatar-magic-pulse" : "sorting-hat-hop";

  const cone = isAsleep ? "M21 63L26 39C28 31 38 28 53 31C58 32 62 36 58 41C55 44 50 42 49 47L59 63C49 65.5 31 65.5 21 63Z" : "M21 63L26 36C27 25 35 15 46 9C52 6 58 8 55 15C53 19 48 22 50 29L59 63C49 65.5 31 65.5 21 63Z";
  const brows = startled ? `<path d="M27 33.5Q32.5 29 38 34" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/><path d="M53 33.5Q47.5 29 42 34" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/>` : `<path d="M27.5 36.5C32 38.8 35.5 40.5 39 39" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/><path d="M52.5 36.5C48 38.8 44.5 40.5 41 39" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/>`;
  const eyes = isAsleep ? `<g stroke="#1E0E04" stroke-width="2.1" stroke-linecap="round"><path d="M30 43Q33.5 45.5 37 43"/><path d="M43 43Q46.5 45.5 50 43"/></g>` : startled ? `<g><circle cx="33.5" cy="41.5" r="4" fill="#FFF" stroke="#180C04" stroke-width="1"/><circle cx="46.5" cy="41.5" r="4" fill="#FFF" stroke="#180C04" stroke-width="1"/><circle cx="33.5" cy="41.5" r="1.5" fill="#180C04"/><circle cx="46.5" cy="41.5" r="1.5" fill="#180C04"/></g>` : `<g class="drakars-eye-blink"><ellipse cx="33.5" cy="41.8" rx="2.8" ry="2.3" fill="#180C04"/><ellipse cx="46.5" cy="41.8" rx="2.8" ry="2.3" fill="#180C04"/><ellipse cx="33.5" cy="41.8" rx="1.6" ry="1.4" fill="${glowColor}"/><ellipse cx="46.5" cy="41.8" rx="1.6" ry="1.4" fill="${glowColor}"/><circle cx="34.1" cy="41.2" r="0.6" fill="#FFF"/><circle cx="47.1" cy="41.2" r="0.6" fill="#FFF"/></g>`;
  const mouth = startled ? `<ellipse cx="40" cy="51.5" rx="4.2" ry="4.6" fill="#1D0E05" stroke="#2E1809" stroke-width="1.2"/>` : isAsleep ? `<circle cx="40" cy="51" r="2.2" fill="#1D0E05"/>` : `<path d="M29 49.5C34 53.5 46 53.5 51 49.5C47 56 33 56 29 49.5Z" fill="#1D0E05" stroke="#2E1809" stroke-width="1.1"/>`;
  const prop = act === "spell" && !isAsleep
    ? `<g><line x1="65" y1="62" x2="82" y2="38" stroke="#78350F" stroke-width="2.4" stroke-linecap="round"/><circle cx="83" cy="36" r="3" fill="${ribbonTrim}"/><path d="M74 22L75.5 25.5L79 27L75.5 28.5L74 32L72.5 28.5L69 27L72.5 25.5Z" fill="${ribbonTrim}" class="sorting-sparkle"/><path d="M84 48L85.2 50.5L87.8 51.5L85.2 52.5L84 55L82.8 52.5L80.2 51.5L82.8 50.5Z" fill="#765420" class="sorting-sparkle"/></g>`
    : act === "coffee" && !isAsleep
    ? `<g><rect x="69" y="50" width="14" height="12" rx="3" fill="#FFFBEB" stroke="#D97706" stroke-width="1.2"/><path d="M83 53C87 53 87 59 83 59" stroke="#765420" stroke-width="1.8" fill="none"/><rect x="71" y="51.5" width="10" height="2.4" rx="1" fill="#78350F"/><path d="M73 46Q75 42 73 39" stroke="#E2E8F0" stroke-width="1.3" stroke-linecap="round" class="coffee-steam"/><path d="M78 46Q80 42 78 39" stroke="#E2E8F0" stroke-width="1.3" stroke-linecap="round" class="coffee-steam"/></g>`
    : act === "reading" && !isAsleep
    ? `<g><path d="M67 49L77 46L87 49V62L77 59L67 62Z" fill="#FEF3C7" stroke="#92400E" stroke-width="1.2"/><line x1="77" y1="46" x2="77" y2="59" stroke="#B45309" stroke-width="1"/></g>`
    : "";
  const zzz = isAsleep ? `<g fill="#E2E8F0" font-family="sans-serif" font-weight="800" class="sleep-zzz"><text x="65" y="25" font-size="8">z</text><text x="72" y="19" font-size="10" opacity=".9">Z</text></g>` : "";
  return `<svg width="${svgW}" height="${svgH}" viewBox="0 0 96 84" fill="none" class="${motionCls}"><defs><linearGradient id="hl${uid}" x1="18" y1="10" x2="62" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#9C6635"/><stop offset="50%" stop-color="#663D1B"/><stop offset="100%" stop-color="#2B1608"/></linearGradient><linearGradient id="hb${uid}" x1="10" y1="64" x2="72" y2="75" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#3B210E"/><stop offset="50%" stop-color="#7A4C24"/><stop offset="100%" stop-color="#281407"/></linearGradient></defs><ellipse cx="40" cy="75" rx="26" ry="5" fill="#000" opacity=".45"/><path d="M11 66C20 58 60 58 69 66C63 74.5 17 74.5 11 66Z" fill="url(#hb${uid})" stroke="#241206" stroke-width="1.5"/><path d="M16 66.5C28 62 52 62 64 66.5" stroke="#9E6A3A" stroke-width="1.2" stroke-linecap="round" opacity=".55"/><path d="${cone}" fill="url(#hl${uid})" stroke="#241206" stroke-width="1.5" stroke-linejoin="round"/><path d="M22.2 57.5C32 60 48 60 57.8 57.5L59 62C48 64.5 32 64.5 21 62Z" fill="${ribbonPrimary}"/><path d="M22 58C32 60.4 48 60.4 58 58" stroke="${ribbonTrim}" stroke-width="1.3" stroke-linecap="round"/><path d="M35 20L40 24M37 26L42 22" stroke="#D4AA7D" stroke-width="1.1" stroke-linecap="round" opacity=".7"/><rect x="44" y="29" width="7" height="5.5" rx="1.2" transform="rotate(14 44 29)" fill="#6E4420" stroke="#3B210E" stroke-width="0.9"/>${brows}${eyes}${mouth}${prop}${zzz}</svg>`;
}

// ---------------- 2D Scenario Backdrop Painter ----------------
function drawStageScene(canvas, sceneId) {
  if (!canvas) return;
  const W = 460, H = 160;
  canvas.width = W * 2; canvas.height = H * 2;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const fRect = (x, y, w, h, c, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; };
  const sRect = (x, y, w, h, lw, c, a = 1) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1; };
  const fOval = (x, y, w, h, c, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; };
  const sOval = (x, y, w, h, lw, c, a = 1) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; };
  const fPoly = (pts, c, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; };
  const sLine = (x1, y1, x2, y2, lw, c, a = 1) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1; };
  const bricks = (base, mort, rows = 6, maxW = W, maxH = 112) => { fRect(0, 0, maxW, maxH, base); const rh = maxH / rows; for (let r = 0; r < rows; r++) { sLine(0, r * rh, maxW, r * rh, 1, mort, .35); const off = r % 2 ? 18 : 0; for (let x = off; x < maxW; x += 36) sLine(x, r * rh, x, r * rh + rh, 1, mort, .28); } };
  const archWin = (x, y, w, h, fr, st, sb) => { fRect(x - 3, y + w / 2 - 3, w + 6, h - w / 2 + 6, fr); fOval(x - 3, y - 3, w + 6, w + 6, fr); fRect(x, y + w / 2, w, h - w / 2, sb); fOval(x, y, w, w, st); fOval(x + w * .56, y + 10, 9, 9, "#FEF9C3", .9); sLine(x + w / 2, y, x + w / 2, y + h, 2, fr, .9); sLine(x, y + h * .52, x + w, y + h * .52, 2, fr, .9); };
  const candle = (x, y, h = 12, g = "#FDE047") => { fOval(x - 7, y - 9, 14, 14, g, .25); fRect(x - 2, y, 4, h, "#FEF3C7", .95); fOval(x - 1.5, y - 6, 3, 5, "#FBBF24"); };

  if (sceneId === "quidditch") {
    ["#0F172A", "#1E3A8A", "#2563EB", "#38BDF8", "#765420"].forEach((c, i) => fRect(0, i * 22, W, 23, c));
    fOval(360, 14, 24, 24, "#FEF08A", .9);
    [[26, "#B91C1C", "#FBBF24"], [110, "#15803D", "#CBD5E1"], [194, "#1D4ED8", "#D97706"], [280, "#CA8A04", "#18181B"]].forEach(([x, c, tr]) => {
      fRect(x, 68, 28, 40, c); fRect(x, 76, 28, 5, tr); fPoly([[x - 2, 68], [x + 14, 50], [x + 30, 68]], "#451A03");
      sLine(x + 14, 40, x + 14, 52, 1.5, "#765420"); fPoly([[x + 14, 40], [x + 27, 44], [x + 14, 48]], c);
    });
    fRect(0, 104, W, H - 104, "#166534");
    for (let x = 0; x < W; x += 36) fRect(x, 104, 18, H - 104, "#15803D", .9);
    sOval(60, 116, 340, 80, 2, "#DCFCE7", .45);
    [[-22, 58, 11], [0, 40, 12], [22, 62, 11]].forEach(([dx, top, r]) => { sLine(368 + dx, top + r * 2, 368 + dx, 110, 2.5, "#D97706"); sOval(368 + dx - r, top, r * 2, r * 2, 2.5, "#FBBF24"); });
    fPoly([[260, 31], [246, 24], [250, 32]], "#FEF9C3", .9); fPoly([[267, 31], [281, 24], [277, 32]], "#FEF9C3", .9); fOval(260, 28, 8, 8, "#FBBF24");
  } else if (sceneId === "classroom") {
    bricks("#1E293B", "#0F172A", 6, W, 114); fRect(0, 114, W, H - 114, "#3B271A");
    fRect(28, 18, 165, 64, "#14532D"); sRect(28, 18, 165, 64, 3, "#78350F");
    ctx.fillStyle = "#E2E8F0"; ctx.font = "bold 11px sans-serif"; ctx.fillText("Lumos • Wingardium", 42, 38); ctx.fillText("Poções Avançadas", 42, 58);
    fRect(240, 42, 180, 5, "#5C3A21"); fRect(240, 74, 180, 5, "#5C3A21");
    [[252, 24, "#10B981"], [282, 25, "#EC4899"], [314, 23, "#38BDF8"], [348, 25, "#F59E0B"], [264, 56, "#A855F7"], [300, 56, "#EF4444"], [338, 57, "#22D3EE"]].forEach(([x, y, c]) => {
      fOval(x - 3, y - 3, 16, 18, c, .28); fRect(x, y, 10, 16, c); fRect(x + 3, y - 3, 4, 4, "#E2E8F0");
    });
    candle(180, 12, 12); candle(396, 12, 14);
    fOval(356, 96, 34, 32, "#18181B"); fOval(360, 96, 26, 8, "#10B981"); fOval(368, 84, 6, 6, "#34D399", .85); fOval(376, 74, 5, 5, "#6EE7B7", .75);
  } else if (sceneId === "myrtle") {
    bricks("#0F2F38", "#164E63", 7, W, 114); fRect(0, 114, W, H - 114, "#164E63");
    for (let x = 0; x < W; x += 24) fRect(x, 114, 12, H - 114, "#0E3A47", .75);
    archWin(24, 14, 48, 74, "#164E63", "#082F49", "#0E7490"); archWin(384, 14, 48, 74, "#164E63", "#082F49", "#0E7490");
    fRect(200, 50, 48, 68, "#475569"); fRect(184, 72, 80, 14, "#94A3B8"); fRect(198, 61, 8, 11, "#D97706"); fRect(220, 60, 8, 12, "#D97706"); fRect(242, 61, 8, 11, "#D97706");
    fOval(172, 124, 104, 20, "#38BDF8", .35);
    fRect(110, 20, 44, 50, "#94A3B8", .35); sRect(110, 20, 44, 50, 1.5, "#CBD5E1", .65); sLine(118, 26, 144, 58, 1.5, "#E2E8F0", .75);
    fOval(292, 24, 52, 62, "#7DD3FC", .18); fOval(304, 42, 28, 32, "#BAE6FD", .58); fOval(299, 36, 10, 10, "#E0F2FE", .58); fOval(327, 36, 10, 10, "#E0F2FE", .58);
    fOval(307, 26, 22, 22, "#E0F2FE", .82); sOval(310, 33, 7, 7, 1.4, "#0369A1"); sOval(319, 33, 7, 7, 1.4, "#0369A1"); fOval(313, 36, 2, 2, "#0F172A"); fOval(322, 36, 2, 2, "#0F172A");
  } else if (sceneId === "station") {
    ["#1E293B", "#334155", "#475569"].forEach((c, i) => fRect(0, i * 38, W, 40, c));
    bricks("#7C2D12", "#451A03", 7, 140, 114); sOval(120, -24, 220, 90, 4, "#1E293B", .9);
    fOval(46, 20, 42, 42, "#FEF2F2"); sOval(46, 20, 42, 42, 3, "#B91C1C");
    ctx.fillStyle = "#991B1B"; ctx.font = "bold 14px sans-serif"; ctx.fillText("9¾", 56, 46);
    fRect(0, 114, W, H - 114, "#334155"); fRect(0, 114, W, 4, "#FACC15", .9);
    fOval(260, 12, 34, 22, "#F1F5F9", .75); fOval(288, 6, 46, 26, "#FFF", .68); fOval(242, 26, 28, 20, "#E2E8F0", .8);
    fRect(268, 46, 184, 64, "#B91C1C"); fRect(230, 52, 64, 54, "#991B1B"); fRect(240, 38, 18, 18, "#18181B"); fRect(237, 35, 24, 5, "#D97706");
    fOval(236, 54, 40, 48, "#18181B"); fOval(250, 61, 14, 14, "#FEF08A"); fOval(214, 52, 44, 32, "#FEF08A", .16);
    fRect(242, 82, 30, 11, "#DC2626"); ctx.fillStyle = "#765420"; ctx.font = "bold 9px sans-serif"; ctx.fillText("5972", 246, 91);
    [252, 290, 334, 378].forEach((rx) => fOval(rx, 100, 16, 16, "#18181B"));
    sLine(260, 108, 386, 108, 2.5, "#FACC15");
  } else if (sceneId === "greathall") {
    ["#090D1A", "#1E1B4B", "#312E81", "#1E293B"].forEach((c, i) => fRect(0, i * 30, W, 31, c));
    [[26, 14], [74, 9], [132, 18], [210, 11], [280, 15], [340, 9], [402, 16]].forEach(([x, y]) => fOval(x, y, 2.5, 2.5, "#FEF9C3"));
    archWin(24, 20, 48, 78, "#334155", "#312E81", "#4C1D95"); archWin(388, 20, 48, 78, "#334155", "#312E81", "#4C1D95");
    [[118, "#B91C1C", "#FBBF24"], [174, "#15803D", "#CBD5E1"], [252, "#1D4ED8", "#F59E0B"], [308, "#CA8A04", "#18181B"]].forEach(([bx, c1, c2]) => { fRect(bx, 24, 22, 42, c1); fRect(bx + 7, 24, 8, 42, c2); fPoly([[bx, 66], [bx + 11, 76], [bx + 22, 66]], c1); });
    [94, 158, 230, 290, 362].forEach((cx, i) => candle(cx, 14 + (i % 2) * 6, 13));
    fRect(0, 114, W, H - 114, "#27272A"); fPoly([[48, 128], [412, 128], [430, 154], [30, 154]], "#5C3A21", .85);
  } else {
    const hc = HOUSE_COLORS[mode] || HOUSE_COLORS.home;
    const wall = hc.id === "slytherin" ? "#0E241C" : hc.id === "ravenclaw" ? "#131D36" : "#2D161A";
    const mort = hc.id === "slytherin" ? "#071510" : hc.id === "ravenclaw" ? "#091022" : "#1C0D10";
    bricks(wall, mort, 6, W, 114); fRect(0, 114, W, H - 114, "#3B2316");
    archWin(358, 18, 52, 72, "#4A2C20", "#090D16", "#1E293B");
    fRect(32, 48, 96, 68, "#44403C"); fRect(46, 70, 68, 46, "#1C1917"); fOval(24, 62, 112, 72, "#FB923C", .24);
    fPoly([[56, 116], [68, 82], [80, 116]], "#EA580C"); fPoly([[74, 116], [86, 78], [98, 116]], "#F97316"); fPoly([[66, 116], [78, 90], [90, 116]], "#FDE047");
    fRect(26, 44, 108, 6, "#78350F"); candle(46, 31, 13); candle(112, 31, 13);
    fOval(166, 120, 200, 32, hc.ribbonPrimary, .95); sOval(172, 124, 188, 24, 2, hc.ribbonTrim, .85);
  }
}

// ---------------- Navigation Definitions (ALL 21 PC Tabs) ----------------
function getModuleNavItems(m) {
  const today = new Date().toISOString().slice(0, 10);
  const month = today.slice(0, 7);
  const d = data || {};
  const tasks = Array.isArray(d.tasks) ? d.tasks : [];
  const pendTasks = tasks.filter((t) => !t.completed && (t.workspace || "work") === m).length;
  const activeRems = (d.reminders || []).filter((r) => r.active !== false).length;
  const habs = d.habits || [], habsDone = habs.filter((h) => h.doneToday).length;
  const runTimers = (d.timers || []).filter((t) => t.running).length;
  const syss = d.systems || [], sysOn = syss.filter((s) => s.online).length;
  const monthEv = (d.calendarEvents || []).filter((e) => (e.date || "").startsWith(month)).length;
  const unpaidBills = (d.recurringBills || []).filter((b) => !(b.paidMonths || []).includes(month)).length;
  const pendShop = (d.shoppingList || []).filter((s) => !s.checked).length;
  const actLeads = (d.leads || []).filter((l) => l.status !== "perdido" && l.status !== "fechado").length;
  const actReels = (d.reels || []).filter((r) => r.status !== "postado").length;

  const commonTail = [
    { id: "projects", lbl: "Portfólio", badge: (d.projects || []).length || undefined },
    { id: "gallery", lbl: "Galeria", badge: (d.gallery || []).length || undefined },
    { id: "chat", lbl: "Conversa" },
    { id: "memory", lbl: "Memória", badge: (d.memories || []).length || undefined },
    { id: "music", lbl: "Música" },
    { id: "mobile", lbl: "Celular & Widget", badge: cfg ? "ON" : undefined },
    { id: "mypc", lbl: "Meu PC" },
  ];

  if (m === "work") {
    return [
      { id: "home", lbl: "Início" },
      { id: "systems", lbl: "Sistemas CDHU", badge: syss.length ? `${sysOn}/${syss.length}` : undefined },
      { id: "tasks", lbl: "Tarefas", badge: pendTasks || undefined },
      { id: "snippets", lbl: "Textos", badge: (d.snippets || []).length || undefined },
      { id: "clipboard", lbl: "Copiados", badge: (d.clipboard || []).length || undefined },
      { id: "routines", lbl: "Rotinas", badge: (d.routines || []).length || undefined },
      { id: "reminders", lbl: "Lembretes", badge: activeRems || undefined },
      { id: "timers", lbl: "Timers", badge: runTimers || undefined },
      ...commonTail,
    ];
  }
  if (m === "home") {
    return [
      { id: "home", lbl: "Início" },
      { id: "calendar", lbl: "Calendário", badge: monthEv || undefined },
      { id: "finance", lbl: "Financeiro", badge: unpaidBills ? `${unpaidBills}!` : undefined },
      { id: "shopping", lbl: "Compras", badge: pendShop || undefined },
      { id: "tasks", lbl: "Tarefas", badge: pendTasks || undefined },
      { id: "reminders", lbl: "Lembretes", badge: activeRems || undefined },
      { id: "habits", lbl: "Hábitos", badge: habs.length ? `${habsDone}/${habs.length}` : undefined },
      { id: "timers", lbl: "Timers", badge: runTimers || undefined },
      ...commonTail,
    ];
  }
  return [
    { id: "home", lbl: "Início" },
    { id: "leads", lbl: "Contato10 & Leads", badge: actLeads || undefined },
    { id: "reels", lbl: "Ideias de Reels", badge: actReels || undefined },
    { id: "projects", lbl: "Portfólio", badge: (d.projects || []).length || undefined },
    { id: "gallery", lbl: "Galeria", badge: (d.gallery || []).length || undefined },
    { id: "snippets", lbl: "Propostas & Textos", badge: (d.snippets || []).length || undefined },
    { id: "tasks", lbl: "Tarefas Dev", badge: pendTasks || undefined },
    { id: "reminders", lbl: "Lembretes", badge: activeRems || undefined },
    { id: "timers", lbl: "Timers", badge: runTimers || undefined },
    ...commonTail.filter((c) => c.id !== "projects" && c.id !== "gallery"),
  ];
}

function getBottomTabsForMode(m) {
  if (m === "home") return [["home", " Início"], ["finance", " Azul"], ["calendar", " Agenda"], ["shopping", " Compras"], ["tasks", " Tarefas"]];
  if (m === "dev") return [["home", " Início"], ["reels", " Reels"], ["leads", " Leads"], ["projects", " Sites"], ["gallery", " Galeria"]];
  return [["home", " Início"], ["tasks", " Tarefas"], ["systems", " CDHU"], ["projects", " Sites"], ["mypc", " Meu PC"]];
}

// ---------------- Companion & Drawer Actions ----------------
function setMode(next) {
  const prev = mode;
  mode = next;
  localStorage.setItem(MOD_KEY, next);
  if (prev !== next) {
    customBubble = "";
    evaluateAutonomousCompanion(true);
  }
  const nav = getModuleNavItems(mode);
  if (!nav.some((n) => n.id === subTab)) subTab = "home";
  renderAll();
}
function setSubTab(t) {
  clearTimeout(hoverTabTimer);
  subTab = t;
  closeDrawer();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
const drawer = document.getElementById("sidebarDrawer");
const drawerTrigger = document.getElementById("menuTrigger");
const drawerNav = document.getElementById("drawerNav");
const desktopMenu = matchMedia("(min-width: 760px) and (hover: hover) and (pointer: fine)");
let hoverTabTimer;
let renderedDrawerMarkup = "";
function openDrawer() {
  if (desktopMenu.matches) return;
  document.getElementById("drawerBg").classList.add("open");
  drawer.classList.add("open");
  drawerTrigger.setAttribute("aria-expanded", "true");
}
function closeDrawer() {
  document.getElementById("drawerBg").classList.remove("open");
  drawer.classList.remove("open");
  drawerTrigger.setAttribute("aria-expanded", "false");
}
desktopMenu.addEventListener("change", closeDrawer);
drawerNav.addEventListener("pointerover", (event) => {
  if (!desktopMenu.matches || event.pointerType !== "mouse") return;
  const item = event.target.closest("button[data-tab]");
  if (!item || item.contains(event.relatedTarget)) return;
  clearTimeout(hoverTabTimer);
  if (item.dataset.tab !== subTab) {
    hoverTabTimer = setTimeout(() => setSubTab(item.dataset.tab), 130);
  }
});
drawerNav.addEventListener("pointerout", (event) => {
  const item = event.target.closest("button[data-tab]");
  if (item && !item.contains(event.relatedTarget)) clearTimeout(hoverTabTimer);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("open")) {
    closeDrawer();
    drawerTrigger.focus();
  }
});function selectScene(id) {
  currentScene = id;
  localStorage.setItem(SCENE_KEY, id);
  const found = SCENES_HP.find((s) => s.id === id);
  customBubble = found ? `Explorando: ${found.label}` : "";
  renderAll();
}
function evaluateAutonomousCompanion(forceRefreshOnly = false) {
  const hr = new Date().getHours();
  if (hr >= 23 || hr < 6) {
    activity = "sleep";
  } else {
    const pool = (hr >= 7 && hr < 10) || (hr >= 14 && hr < 17)
      ? ["coffee", "patrol", "spell", "reading"]
      : ["patrol", "spell", "reading", "coffee"];
    if (forceRefreshOnly && pool.includes(activity)) return;
    activity = pool[Math.floor(Math.random() * pool.length)];
  }
  if (!forceRefreshOnly && Math.random() < 0.65) {
    const lines = (HOUSE_QUOTES[mode] || HOUSE_QUOTES.home)[activity] || HOUSE_QUOTES.home.patrol;
    customBubble = lines[Math.floor(Math.random() * lines.length)];
  }
}
function pokeCompanion() {
  reaction = "startled";
  const pool = (HOUSE_QUOTES[mode] || HOUSE_QUOTES.home).poke;
  customBubble = pool[Math.floor(Math.random() * pool.length)];
  renderHeaderAndNav();
  renderMain();
  if (startledTimer) clearTimeout(startledTimer);
  startledTimer = setTimeout(() => { reaction = "idle"; renderHeaderAndNav(); renderMain(); }, 620);
}

// ---------------- Voice & Copy Helpers ----------------
function startVoiceInput() {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    const inp = document.getElementById("cmdInp");
    if (inp) inp.focus();
    showToast("Digite seu comando acima");
    return;
  }
  const rec = new Rec();
  rec.lang = "pt-BR";
  rec.interimResults = false;
  const btn = document.getElementById("micBtn");
  if (btn) btn.classList.add("rec");
  rec.onresult = (ev) => {
    const txt = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
    const inp = document.getElementById("cmdInp") || document.getElementById("chatInp");
    if (inp && txt) inp.value = txt;
  };
  rec.onerror = () => { if (btn) btn.classList.remove("rec"); };
  rec.onend = () => { if (btn) btn.classList.remove("rec"); };
  rec.start();
}
async function copyText(txt, msg = "Copiado!") {
  try {
    await navigator.clipboard.writeText(String(txt || ""));
    showToast(msg);
  } catch {
    showToast("Copie manualmente o texto.");
  }
}
function speakText(txt) {
  if (!("speechSynthesis" in window)) { showToast("Áudio indisponível neste navegador."); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(txt || ""));
    u.lang = "pt-BR";
    speechSynthesis.speak(u);
  } catch {}
}

// ---------------- Action Handlers (All 21 Views) ----------------
async function sendCommand(e) {
  e.preventDefault();
  const inp = document.getElementById("cmdInp") || document.getElementById("chatInp");
  const text = inp ? inp.value.trim() : "";
  if (!text) return;
  inp.value = "";
  localMsgs.push({ id: "u-" + Date.now(), role: "user", text, createdAt: Date.now() });
  customBubble = "Enviado pro Drakars no PC!";
  await pushOp("send_chat", { text }, null, "Comando enviado ao Drakars!");
}
function clearChat() {
  localMsgs = [];
  pushOp("clear_chat", {}, (d) => { d.messages = []; d.lastMobileReply = undefined; }, "Histórico limpo no PC!");
}

// Tasks
function addTask(e) {
  e.preventDefault();
  const title = document.getElementById("taskInp").value.trim();
  if (!title) return;
  const prio = document.getElementById("taskPrio") ? document.getElementById("taskPrio").value : "medium";
  const dueDate = document.getElementById("taskDate") ? document.getElementById("taskDate").value : "";
  document.getElementById("taskInp").value = "";
  const cat = mode === "dev" ? "Clientes" : mode === "home" ? "Casa" : "CDHU";
  pushOp("create_task", { title, priority: prio, dueDate: dueDate || undefined, category: cat, workspace: mode }, (d) => {
    d.tasks = d.tasks || [];
    d.tasks.unshift({ id: "mob-" + Date.now(), title, priority: prio, dueDate: dueDate || undefined, category: cat, workspace: mode, completed: false });
  }, "Tarefa adicionada!");
}
function toggleTask(id) {
  pushOp("toggle_task", { id }, (d) => { d.tasks = (d.tasks || []).map((t) => t.id === id ? { ...t, completed: !t.completed } : t); });
}
function deleteTask(id) {
  pushOp("delete_task", { id }, (d) => { d.tasks = (d.tasks || []).filter((t) => t.id !== id); }, "Tarefa removida");
}

// Reels
function openReelForm(id) {
  uiState.reelForm = true;
  uiState.reelEditId = id || null;
  renderMain();
}
function saveReelForm(e) {
  e.preventDefault();
  const title = document.getElementById("rTitle").value.trim();
  const hook = document.getElementById("rHook").value.trim() || `Gancho para "${title}"...`;
  const script = document.getElementById("rScript").value.trim();
  const cta = document.getElementById("rCta").value.trim();
  const format = document.getElementById("rFormat").value;
  const status = document.getElementById("rStatus").value;
  if (!title) return;
  const id = uiState.reelEditId || undefined;
  uiState.reelForm = false; uiState.reelEditId = null;
  pushOp("save_reel", { id, title, hook, script, cta, format, status }, (d) => {
    d.reels = d.reels || [];
    if (id) d.reels = d.reels.map((r) => r.id === id ? { ...r, title, hook, script, cta, format, status } : r);
    else d.reels.unshift({ id: "rl-" + Date.now(), title, hook, script, cta, format, status });
  }, "Ideia de Reel salva!");
}
function advanceReel(id) {
  const cur = (data && data.reels || []).find((r) => r.id === id);
  if (!cur) return;
  const idx = REEL_ORDER.indexOf(cur.status);
  const nextStatus = REEL_ORDER[Math.min(REEL_ORDER.length - 1, idx + 1)];
  pushOp("update_reel_status", { id, status: nextStatus }, (d) => {
    d.reels = (d.reels || []).map((r) => r.id === id ? { ...r, status: nextStatus } : r);
  }, `Movido para ${REEL_META[nextStatus].lbl}`);
}
function deleteReel(id) {
  pushOp("delete_reel", { id }, (d) => { d.reels = (d.reels || []).filter((r) => r.id !== id); }, "Ideia removida");
}
function toggleReelExpand(id) {
  uiState.reelExpanded[id] = !uiState.reelExpanded[id];
  renderMain();
}
function askAiReel(title) {
  const prompt = `Crie um roteiro completo de Reels (gancho 3s, desenvolvimento rápido e CTA) para a ideia: ${title}`;
  subTab = "chat";
  localMsgs.push({ id: "u-" + Date.now(), role: "user", text: prompt, createdAt: Date.now() });
  pushOp("send_chat", { text: prompt }, null, "Pedido enviado para a IA!");
}

// Leads
function openLeadForm(id) { uiState.leadForm = true; uiState.leadEditId = id || null; renderMain(); }
function saveLeadForm(e) {
  e.preventDefault();
  const name = document.getElementById("lName").value.trim();
  const business = document.getElementById("lBiz").value.trim();
  const whatsapp = document.getElementById("lWpp").value.trim();
  const projectType = document.getElementById("lType").value;
  const estimatedValue = parseFloat(String(document.getElementById("lVal").value || "0").replace(",", ".")) || 0;
  const status = document.getElementById("lStatus").value;
  const source = document.getElementById("lSource").value;
  const notes = document.getElementById("lNotes").value.trim();
  if (!name) return;
  const id = uiState.leadEditId || undefined;
  uiState.leadForm = false; uiState.leadEditId = null;
  pushOp("save_lead", { id, name, business, whatsapp, projectType, estimatedValue, status, source, notes }, (d) => {
    d.leads = d.leads || [];
    if (id) d.leads = d.leads.map((l) => l.id === id ? { ...l, name, business, whatsapp, projectType, estimatedValue, status, source, notes } : l);
    else d.leads.unshift({ id: "ld-" + Date.now(), name, business, whatsapp, projectType, estimatedValue, status, source, notes });
  }, "Lead salvo!");
}
function advanceLead(id) {
  const cur = (data && data.leads || []).find((l) => l.id === id);
  if (!cur) return;
  const idx = LEAD_ORDER.indexOf(cur.status);
  const next = LEAD_ORDER[(idx + 1) % LEAD_ORDER.length];
  pushOp("update_lead_status", { id, status: next }, (d) => { d.leads = (d.leads || []).map((l) => l.id === id ? { ...l, status: next } : l); });
}
function deleteLead(id) { pushOp("delete_lead", { id }, (d) => { d.leads = (d.leads || []).filter((l) => l.id !== id); }, "Lead removido"); }

// Projects
function saveProjectForm(e) {
  e.preventDefault();
  const name = document.getElementById("pName").value.trim();
  const category = document.getElementById("pCat").value;
  const folderPath = document.getElementById("pFolder").value.trim() || "Google Drive";
  const liveUrl = document.getElementById("pLive").value.trim();
  const repoUrl = document.getElementById("pRepo").value.trim();
  const notes = document.getElementById("pNotes").value.trim();
  if (!name) return;
  uiState.projForm = false;
  pushOp("save_project", { name, category, folderPath, liveUrl, repoUrl, notes }, (d) => {
    d.projects = d.projects || [];
    d.projects.unshift({ id: "pr-" + Date.now(), name, category, folderPath, liveUrl, repoUrl, notes });
  }, "Projeto salvo!");
}
function deleteProject(id) { pushOp("delete_project", { id }, (d) => { d.projects = (d.projects || []).filter((p) => p.id !== id); }, "Projeto removido"); }

// Snippets
function saveSnippetForm(e) {
  e.preventDefault();
  const title = document.getElementById("snTitle").value.trim();
  const category = document.getElementById("snCat").value.trim() || "Mensagens";
  const shortcut = document.getElementById("snShort").value.trim();
  const content = document.getElementById("snContent").value;
  if (!title || !content.trim()) return;
  const id = uiState.snipEditId || undefined;
  uiState.snipForm = false; uiState.snipEditId = null;
  pushOp("save_snippet", { id, title, category, shortcut, content }, (d) => {
    d.snippets = d.snippets || [];
    if (id) d.snippets = d.snippets.map((s) => s.id === id ? { ...s, title, category, shortcut, content } : s);
    else d.snippets.unshift({ id: "sn-" + Date.now(), title, category, shortcut, content });
  }, "Texto salvo!");
}
function deleteSnippet(id) { pushOp("delete_snippet", { id }, (d) => { d.snippets = (d.snippets || []).filter((s) => s.id !== id); }, "Texto removido"); }

// Clipboard
function sendClipboardToPc(e) {
  e.preventDefault();
  const inp = document.getElementById("clipSendInp");
  const text = inp ? inp.value.trim() : "";
  if (!text) return;
  inp.value = "";
  pushOp("copy_to_pc", { text }, (d) => {
    d.clipboard = d.clipboard || [];
    d.clipboard.unshift({ id: "cb-" + Date.now(), text, pinned: false, copiedAt: Date.now() });
  }, "Enviado para o Ctrl+V do PC!");
}

// Reminders, Habits, Timers, Memory, Routines, Systems, Shopping, Calendar
function addReminderForm(e) {
  e.preventDefault();
  const title = document.getElementById("remTitle").value.trim();
  const dateStr = document.getElementById("remDate").value || new Date().toISOString().slice(0, 10);
  const timeStr = document.getElementById("remTime").value || "12:00";
  const recurrence = document.getElementById("remRec").value || "none";
  if (!title) return;
  const triggerAt = new Date(`${dateStr}T${timeStr}:00`).getTime() || (Date.now() + 3600000);
  document.getElementById("remTitle").value = "";
  pushOp("create_reminder", { title, triggerAt, recurrence }, (d) => {
    d.reminders = d.reminders || [];
    d.reminders.unshift({ id: "rm-" + Date.now(), title, triggerAt, recurrence, active: true });
  }, "Lembrete agendado!");
}
function addHabitForm(e) {
  e.preventDefault();
  const icon = "";
  const title = document.getElementById("habTitle").value.trim();
  if (!title) return;
  document.getElementById("habTitle").value = "";
  pushOp("create_habit", { title, icon }, (d) => {
    d.habits = d.habits || [];
    d.habits.push({ id: "hb-" + Date.now(), title, icon, doneToday: false, totalDays: 0 });
  }, "Hábito criado!");
}
function addTimerForm(e) {
  e.preventDefault();
  const label = document.getElementById("tmLbl").value.trim() || "Foco";
  const mins = Math.max(1, parseInt(document.getElementById("tmMins").value || "25", 10));
  document.getElementById("tmLbl").value = "";
  startPresetTimer(label, mins * 60);
}
function startPresetTimer(label, durationSec) {
  pushOp("create_timer", { label, durationSec, autoStart: true }, (d) => {
    d.timers = d.timers || [];
    d.timers.unshift({ id: "tm-" + Date.now(), label, durationSec, remainingSec: durationSec, running: true });
  }, `Timer "${label}" iniciado!`);
}
function addMemoryForm(e) {
  e.preventDefault();
  const content = document.getElementById("memContent").value.trim();
  const category = document.getElementById("memCat").value || "Geral";
  if (!content) return;
  document.getElementById("memContent").value = "";
  pushOp("add_memory", { content, category }, (d) => {
    d.memories = d.memories || [];
    d.memories.unshift({ id: "mm-" + Date.now(), content, category, createdAt: Date.now() });
  }, "Memória salva no PC!");
}
function addRoutineForm(e) {
  e.preventDefault();
  const name = document.getElementById("rtName").value.trim();
  const description = document.getElementById("rtDesc").value.trim();
  const stepType = document.getElementById("rtType").value;
  const stepVal = document.getElementById("rtVal").value.trim();
  if (!name) return;
  uiState.routineForm = false;
  const steps = [{ id: "st-" + Date.now(), type: stepType, value: stepVal }];
  pushOp("save_routine", { name, description, steps }, (d) => {
    d.routines = d.routines || [];
    d.routines.unshift({ id: "rt-" + Date.now(), name, description, steps });
  }, "Rotina criada!");
}
function addSystemForm(e) {
  e.preventDefault();
  const name = document.getElementById("syName").value.trim();
  const target = document.getElementById("syTarget").value.trim();
  const checkType = document.getElementById("syType").value;
  const openUrl = document.getElementById("syOpen").value.trim();
  if (!name || !target) return;
  uiState.sysForm = false;
  pushOp("save_system", { name, category: "CDHU", checkType, target, openUrl }, (d) => {
    d.systems = d.systems || [];
    d.systems.unshift({ id: "sy-" + Date.now(), name, category: "CDHU", checkType, target, openUrl, online: false, detail: "Aguardando PC" });
  }, "Sistema salvo!");
}
function addCalendarForm(e) {
  e.preventDefault();
  const title = document.getElementById("calTitle").value.trim();
  const date = document.getElementById("calDate").value || new Date().toISOString().slice(0, 10);
  const time = document.getElementById("calTime").value || "";
  const category = document.getElementById("calCat").value || "casal";
  const person = document.getElementById("calPerson").value || "casal";
  if (!title) return;
  document.getElementById("calTitle").value = "";
  pushOp("add_calendar_event", { title, date, time, category, person }, (d) => {
    d.calendarEvents = d.calendarEvents || [];
    d.calendarEvents.unshift({ id: "cal-" + Date.now(), title, date, time, category, person });
  }, "Compromisso salvo!");
}
function addShoppingForm(e) {
  e.preventDefault();
  const title = document.getElementById("shopTitle").value.trim();
  const category = document.getElementById("shopCatSel").value || "mercado";
  const quantity = document.getElementById("shopQty").value.trim();
  if (!title) return;
  document.getElementById("shopTitle").value = "";
  document.getElementById("shopQty").value = "";
  pushOp("add_shopping_item", { title, category, quantity }, (d) => {
    d.shoppingList = d.shoppingList || [];
    d.shoppingList.unshift({ id: "sh-" + Date.now(), title, category, quantity, checked: false });
  }, "Item adicionado!");
}
function launchPcAppForm(e) {
  e.preventDefault();
  const inp = document.getElementById("pcAppInp");
  const target = inp ? inp.value.trim() : "";
  if (!target) return;
  inp.value = "";
  pushOp("pc_launch_app", { target }, null, `Abrindo "${target}" no PC!`);
}
function saveManualCfg(e) {
  e.preventDefault();
  const g = document.getElementById("cfgGist").value.trim(), t = document.getElementById("cfgTok").value.trim();
  if (g && t) {
    unmarkBadToken(t);
    fallbackCfg = null;
    syncErrCode = null;
    cfg = { gistId: g, token: t };
    persistAllStores(cfg);
    ensureHashHasCreds(cfg);
    sync();
    showToast("Conectado! Sincronizando...");
  }
}
function pastePairingLinkForm(e) {
  e.preventDefault();
  const inp = document.getElementById("cfgFullLink");
  const raw = inp ? inp.value.trim() : "";
  if (!raw) return;
  try {
    const queryStr = raw.includes("#") ? raw.split("#")[1] : raw.includes("?") ? raw.split("?")[1] : raw;
    const p = new URLSearchParams(queryStr);
    const g = (p.get("gist") || "").trim(), t = (p.get("token") || "").trim();
    if (!g || !t) { showToast("Link inválido — use o link gerado na aba Celular do PC."); return; }
    unmarkBadToken(t);
    fallbackCfg = null;
    syncErrCode = null;
    cfg = { gistId: g, token: t };
    persistAllStores(cfg);
    ensureHashHasCreds(cfg);
    if (inp) inp.value = "";
    sync();
    showToast("Link conectado e gravado permanentemente!");
  } catch {
    showToast("Não foi possível ler o link.");
  }
}

function createGalleryFolderForm(e) {
  e.preventDefault();
  const inp = document.getElementById("galFolderNameInp");
  const clean = inp ? inp.value.trim() : "";
  if (!clean) return;
  pushOp("gallery_create_folder", { name: clean }, (d) => {
    const cur = Array.isArray(d.galleryFolders) && d.galleryFolders.length ? d.galleryFolders : DEFAULT_GAL_FOLDERS.slice();
    if (!cur.some((f) => f.toLowerCase() === clean.toLowerCase())) d.galleryFolders = [...cur, clean];
    uiState.galNewFolder = false;
    uiState.galFolder = clean;
  }, `Pasta "${clean}" criada!`);
}
function deleteGalleryFolderMobile(name, ev) {
  if (ev) ev.stopPropagation();
  pushOp("gallery_delete_folder", { name }, (d) => {
    d.galleryFolders = (d.galleryFolders || []).filter((f) => f.toLowerCase() !== name.toLowerCase());
    d.gallery = (d.gallery || []).map((g) => ((g.folder || g.category || "").toLowerCase() === name.toLowerCase() ? { ...g, folder: "Referências", category: "Referências" } : g));
    if (uiState.galFolder && uiState.galFolder.toLowerCase() === name.toLowerCase()) uiState.galFolder = null;
  }, "Pasta removida!");
}
function chooseGalleryPhoto() {
  if (!cfg) { showToast("Pareie o celular com o Drakars antes de enviar."); return; }
  if (galleryPhoto.uploading) return;
  galleryPhotoFolder = uiState.galFolder || "Referências";
  document.getElementById("galleryPhotoInput").click();
}

async function prepareGalleryPhoto(file) {
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Formato de foto incompatível. Tente JPEG ou PNG."));
      image.src = objectUrl;
    });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx || !image.naturalWidth || !image.naturalHeight) throw new Error("Não foi possível abrir a foto.");
    const maxSide = Math.max(image.naturalWidth, image.naturalHeight);
    for (const size of [1600, 1200, 900, 650, 460]) {
      const ratio = Math.min(1, size / maxSide);
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.84, 0.70, 0.56]) {
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        if (dataUrl.startsWith("data:image/jpeg;base64,") && dataUrl.length <= 180000) return dataUrl;
      }
    }
    throw new Error("A foto é grande demais para enviar.");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function uploadGalleryPhoto(event) {
  const input = event.currentTarget;
  const file = input.files[0];
  input.value = "";
  if (!file || !cfg || galleryPhoto.uploading) return;
  const connection = cfg;
  const folder = galleryPhotoFolder;
  const id = crypto.randomUUID();
  galleryPhoto = { id: "", uploading: true, status: "Preparando e enviando a foto…" };
  if (subTab === "gallery") renderMain();
  try {
    const dataUrl = await prepareGalleryPhoto(file);
    const title = file.name.replace(/\.[^.]+$/, "").trim().slice(0, 100) || "Foto do celular";
    await patchGistFiles({ [`drakars-photo-${id}.json`]: { content: JSON.stringify({ title, folder, dataUrl }) } }, connection);
    galleryPhoto = { id, uploading: false, status: "Foto enviada. Aparecerá na pasta assim que o PC sincronizar." };
    if (subTab === "gallery") { uiState.galFolder = folder; uiState.galSearch = ""; }
    void sync();
  } catch (error) {
    const status = error.status ? "Não foi possível enviar a foto. Confira a conexão e tente novamente." : error.message || "Falha ao enviar a foto.";
    galleryPhoto = { id: "", uploading: false, status };
  }
  if (subTab === "gallery") renderMain();
}

function addGalleryUrlForm(e) {
  e.preventDefault();
  const urlInp = document.getElementById("galLinkInp");
  const ttlInp = document.getElementById("galLinkTitle");
  const url = urlInp ? urlInp.value.trim() : "";
  const title = ttlInp ? ttlInp.value.trim() : "";
  if (!url) return;
  const folder = uiState.galFolder || "Referências";
  const isVid = /instagram\.com|tiktok\.com|youtu\.be|youtube\.com|\.(mp4|mov|webm)(\?|$)/i.test(url);
  pushOp("gallery_add_url", { url, folder, title }, (d) => {
    const curFolders = Array.isArray(d.galleryFolders) && d.galleryFolders.length ? d.galleryFolders : DEFAULT_GAL_FOLDERS.slice();
    if (!curFolders.some((f) => f.toLowerCase() === folder.toLowerCase())) d.galleryFolders = [...curFolders, folder];
    d.gallery = [{ id: "tmp_" + Date.now(), title: title || (isVid ? "Baixando no PC..." : "Link salvo"), category: folder, folder, mediaType: isVid ? "video" : "image", fileName: "", sourceUrl: url, createdAt: Date.now() }, ...(d.gallery || [])];
    uiState.galFolder = folder;
  }, "Link enviado! O PC vai baixar para esta pasta.");
  if (urlInp) urlInp.value = "";
  if (ttlInp) ttlInp.value = "";
}
function deleteGalleryItemMobile(id) {
  pushOp("gallery_delete_item", { id }, (d) => {
    d.gallery = (d.gallery || []).filter((g) => g.id !== id);
  }, "Item removido da galeria!");
}

function isPcOnline() {
  return Boolean(cfg && !syncErrCode && pcLastSeenAt && Date.now() - pcLastSeenAt < PC_ONLINE_WINDOW_MS);
}

// ---------------- Render Header, Drawer & Tabs ----------------
function renderHeaderAndNav() {
  const root = document.documentElement;
  if (root.dataset.workspace !== mode) {
    root.dataset.workspace = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(root).getPropertyValue("--header").trim());
  }
  document.getElementById("headerAvatarBox").innerHTML = renderCompanionSvg(40, mode, activity, reaction, "hdr");

  const pcOnline = isPcOnline();
  document.getElementById("pcDot").className = "status-dot" + (pcOnline ? "" : " off");
  document.getElementById("asstName").textContent = (data && data.assistantName) || "Drakars";
  document.getElementById("statusText").textContent = pcOnline ? "Pronto • PC Online" :
    !cfg ? "Modo Local" : syncErrCode ? "Conexão indisponível" : pcLastSeenAt ? "PC sem sinal" : "Conectando à nuvem";

  const sb = document.getElementById("sidebarBubble");
  if (customBubble && subTab !== "home") { sb.textContent = customBubble; sb.style.display = "block"; }
  else sb.style.display = "none";

  const lvl = (data && data.level) || 1, xp = ((data && data.xp) || 20) % 100;
  document.getElementById("lvlBadge").textContent = "Nv" + lvl;
  document.getElementById("xpFill").style.width = Math.max(10, xp) + "%";

  const idx = mode === "work" ? 0 : mode === "home" ? 1 : 2;
  const ind = document.getElementById("switchInd");
  ind.style.transform = `translateX(${idx * 100}%)`;
  ["work", "home", "dev"].forEach((m) => {
    document.getElementById("sw-" + m).setAttribute("aria-pressed", String(mode === m));
  });

  const modTabs = getModuleNavItems(mode);
  document.getElementById("quickTabStrip").innerHTML = modTabs.map((it) => `
    <button type="button" class="tstrip-btn ${subTab === it.id ? "act" : ""}" onclick="setSubTab('${it.id}')">
      ${icon(it.id)}<span>${it.lbl}</span>${it.badge !== undefined ? `<span class="tstrip-badge">${esc(it.badge)}</span>` : ""}
    </button>`).join("");

  const drawerMarkup = modTabs.map((it) => `
    <button type="button" class="dnav-item ${subTab === it.id ? "act" : ""}" data-tab="${it.id}" aria-current="${subTab === it.id ? "page" : "false"}" onclick="setSubTab('${it.id}')">
      <span>${icon(it.id)} ${it.lbl}</span>
      ${it.badge !== undefined ? `<span class="dnav-badge">${esc(it.badge)}</span>` : ""}
    </button>`).join("");

  if (renderedDrawerMarkup !== drawerMarkup) {
    drawerNav.innerHTML = drawerMarkup;
    renderedDrawerMarkup = drawerMarkup;
  }

  document.getElementById("bottomNav").innerHTML = getBottomTabsForMode(mode)
    .map(([id, lbl]) => `<button class="bnav-btn ${subTab === id ? "act" : ""}" onclick="setSubTab('${id}')">${icon(id)}<span>${lbl}</span></button>`)
    .join("");
}

function getNosNoAzulBase(d) {
  return String((d && d.nosNoAzulUrl) || "https://nos-no-azul-ecru.vercel.app").trim().replace(/\/+$/, "");
}

// ---------------- Render All 21 Views ----------------
function renderMain() {
  const el = document.getElementById("mainView");
  const t = THEMES[mode];
  const d = data || {};
  const userName = d.userName || "Gustavo", partner = d.partnerName || "Esposa";
  const today = new Date().toISOString().slice(0, 10), month = today.slice(0, 7);

  let warnHtml = "";
  if (authRestoring) {
    warnHtml = `<div class="banner">Recuperando conexão salva neste aparelho...</div>`;
  } else if (syncErrCode === 401) {
    warnHtml = `<div class="banner" style="border-color:rgba(245,158,11,.45);background:rgba(245,158,11,.12)"><b>Conexão expirada (401):</b> O token antigo foi revogado. Abra a aba <button class="mini-cta" style="padding:2px 8px" onclick="setSubTab('mobile')"> Celular</button> e cole o link novo do PC (ou use um Token Permanente).</div>`;
  } else if (!cfg) {
    warnHtml = `<div class="banner"><b>Sem pareamento ativo:</b> Abra a aba <button class="mini-cta" style="padding:2px 8px" onclick="setSubTab('mobile')"> Celular</button> para colar o link do PC ou escaneie o QR Code.</div>`;
  } else if (syncErrCode) {
    warnHtml = `<div class="banner">A conexão com a nuvem falhou. O Drakars vai tentar novamente.</div>`;
  } else if (!data || !pcLastSeenAt) {
    warnHtml = `<div class="banner">Verificando a conexão com o Drakars no PC...</div>`;
  } else if (!isPcOnline()) {
    warnHtml = `<div class="banner">O Drakars no PC está sem sinal há mais de dois minutos. A conexão será verificada automaticamente.</div>`;
  }

  let bodyHtml = "";

  if (subTab === "home") {
    const scenesList = SCENES_HP;
    if (!scenesList.some((s) => s.id === currentScene)) currentScene = scenesList[0].id;
    const activeSceneObj = scenesList.find((s) => s.id === currentScene) || scenesList[0];

    const pcMsgs = Array.isArray(d.messages) && d.messages.length ? d.messages.slice(-4) : [];
    const msgs = pcMsgs.length ? pcMsgs.map((m) => ({ role: m.role === "user" ? "u" : "a", text: m.text })) : [];
    if (d.lastMobileReply && !msgs.some((x) => x.text === d.lastMobileReply.reply)) {
      msgs.push({ role: "u", text: d.lastMobileReply.prompt });
      msgs.push({ role: "a", text: d.lastMobileReply.reply });
    }
    localMsgs.slice(-2).forEach((m) => msgs.push({ role: m.role === "user" ? "u" : "a", text: m.text }));
    if (!msgs.length) {
      msgs.push({ role: "a", text: mode === "work" ? "Olá Gustavo! Sistemas CDHU e tarefas prontos." : mode === "home" ? "Tudo pronto na Torre! Peça algo ou toque no Chapéu." : "Dev Studio ativo! Confira Ideias de Reels, Portfólio e Leads." });
    }

    const media = d.media || { title: "Nenhuma mídia tocando", artist: "PC / Spotify", status: "Paused", volumeLevel: 50 };
    const isPlaying = String(media.status || "").toLowerCase() === "playing";
    let dashHtml = "";

    if (mode === "home") {
      const txs = (d.transactions || []).filter((x) => (x.date || "").startsWith(month));
      const fixedInc = (d.fixedIncomes || []).filter((f) => f.active !== false).reduce((a, b) => a + Number(b.amount || 0), 0);
      const inc = txs.filter((x) => x.type === "income").reduce((a, b) => a + Number(b.amount || 0), 0) + fixedInc;
      const exp = txs.filter((x) => x.type === "expense").reduce((a, b) => a + Number(b.amount || 0), 0) + (d.recurringBills || []).reduce((a, b) => a + Number(b.amount || 0), 0);
      const bal = inc - exp;
      const evs = (d.calendarEvents || []).filter((c) => c.date >= today);
      const pendShop = (d.shoppingList || []).filter((s) => !s.checked).length;

      dashHtml = `<div class="dash-grid">
        <div class="dash-card" style="border-color:rgba(251,113,133,.25)">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(244,63,94,.2);border-color:rgba(251,113,133,.4)">${icon("finance")}</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">Saldo (${month}) • Você & ${esc(partner)}</div>
              <div class="dash-val" style="color:${bal >= 0 ? "var(--accent-ink)" : "#F87171"}">${fmtBrl(bal)}</div>
              <div class="dash-sub"><span style="color:var(--accent-ink)">+${fmtBrl(inc)}</span> · <span style="color:#FDA4AF">-${fmtBrl(exp)}</span></div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end">
            <a class="mini-cta" style="background:rgba(244,63,94,.24);color:var(--ink)" href="${esc(getNosNoAzulBase(d))}/">Espelho</a>
            <a class="mini-cta" href="${esc(getNosNoAzulBase(d))}/gasto.html">+ Gasto</a>
          </div>
        </div>
        <div class="dash-card" onclick="setSubTab('calendar')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(245,158,11,.2);border-color:rgba(245,158,11,.35)">${icon("calendar")}</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">Próximo no Calendário</div>
              <div style="font-size:12.5px;font-weight:700">${evs.length ? esc(evs[0].date.slice(5) + " • " + evs[0].title) : "Sem eventos próximos"}</div>
            </div>
          </div>
          <button type="button" class="mini-cta" onclick="event.stopPropagation();setSubTab('shopping')"> ${pendShop}</button>
        </div>
      </div>`;
    } else if (mode === "dev") {
      const leads = d.leads || [], c10 = d.contato10;
      const reels = (d.reels || []).filter((r) => r.status !== "postado");
      dashHtml = `<div class="dash-grid">
        <div class="dash-card" style="border-color:rgba(168,85,247,.32);cursor:pointer" onclick="setSubTab('leads')">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(168,85,247,.25);border-color:rgba(168,85,247,.45)">${icon("leads")}</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">${c10 && c10.connected ? `Contato10 (${c10.leadsCount} leads)` : "Contato10 • Gestão Comercial"}</div>
              <div class="dash-val" style="color:var(--accent-ink)">${c10 && c10.connected ? fmtBrl(c10.paidSales) : leads.length + " lead(s) locais"}</div>
            </div>
          </div>
          <a class="mini-cta" style="background:var(--accent-soft)" href="${esc((c10 && c10.url) || d.contato10Url || "https://contato10-gustavo.vercel.app")}" target="_blank" onclick="event.stopPropagation()">Contato10</a>
        </div>
        <div class="dash-card" onclick="setSubTab('reels')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(56,189,248,.2);border-color:rgba(56,189,248,.35)">${icon("reels")}</div>
            <div>
              <div class="dash-sub" style="margin-top:0">Reels em Produção</div>
              <div style="font-size:13px;font-weight:700">${reels.length} ideia(s) / roteiro(s)</div>
            </div>
          </div>
          <button type="button" class="mini-cta" onclick="event.stopPropagation();setSubTab('projects')"> ${(d.projects || []).length} sites</button>
        </div>
      </div>`;
    } else {
      const rems = (d.reminders || []).filter((r) => r.active !== false);
      const syss = d.systems || [], onCount = syss.filter((s) => s.online).length;
      dashHtml = `<div class="dash-grid">
        <div class="dash-card" onclick="setSubTab('reminders')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(239,68,68,.2);border-color:rgba(239,68,68,.38)">${icon("reminders")}</div>
            <div>
              <div class="dash-val">${rems.length} <span style="font-size:11.5px;font-weight:600;color:var(--muted)">lembretes ativos</span></div>
              <div class="dash-sub">${rems.length ? esc(rems[0].title) : "Nenhum lembrete agendado"}</div>
            </div>
          </div>
          <span class="mini-cta">Abrir</span>
        </div>
        <div class="dash-card" onclick="setSubTab('systems')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(126,232,35,.16);border-color:rgba(126,232,35,.35)">${icon("systems")}</div>
            <div>
              <div class="dash-sub" style="margin-top:0">Sistemas CDHU</div>
              <div style="font-size:13px;font-weight:700">${syss.length ? `${onCount}/${syss.length} online agora` : "Aguardando sync PC"}</div>
            </div>
          </div>
          <span class="mini-cta">Ver</span>
        </div>
      </div>`;
    }

    const stageBubble = customBubble || ((HOUSE_COLORS[mode]?.name || "Hogwarts") + " • " + activeSceneObj.label + "");
    bodyHtml = `
      <div class="greet-row">
        <div>
          <h1 class="greet-title">Olá, ${esc(userName)}!</h1>
          <span class="mod-badge">${t.badge}</span>
          <div class="greet-sub">${t.sub}</div>
        </div>
      </div>

      <form class="pill-form" onsubmit="sendCommand(event)">
        <input class="pill-inp" id="cmdInp" placeholder="Escreva ou fale com ${esc(d.assistantName || "Drakars")}..." />
        <button class="circle-btn" type="submit" title="Enviar">➤</button>
        <button class="circle-btn mic-btn" id="micBtn" type="button" onclick="startVoiceInput()" title="Falar comando" aria-label="Falar comando">${icon("mic")}</button>
      </form>

      <section class="stage-card">
        <div class="stage-wrap">
          <canvas id="sceneCanvas"></canvas>
          <div class="stage-badge-top">${activeSceneObj.label}</div>
          <button type="button" class="stage-widget-link" onclick="openWidgetModalWithScene('${activeSceneObj.id}')">Usar no Widget</button>
          <div class="stage-bubble">${esc(stageBubble)}</div>
          <button type="button" class="stage-char-btn" onclick="pokeCompanion()" aria-label="Tocar no boneco 2D">
            ${renderCompanionSvg(72, mode, activity, reaction, "stg")}
          </button>
        </div>
        <div class="scene-strip">
          ${scenesList.map((s) => `<button type="button" class="sc-chip ${s.id === currentScene ? "act" : ""}" onclick="selectScene('${s.id}')">${s.label}</button>`).join("")}
        </div>
      </section>

      <div class="dual-grid">
        <div class="panel">
          <div class="panel-hdr"><span>Mini Chat</span><button type="button" class="expand-mini" onclick="setSubTab('chat')">⤢</button></div>
          <div class="mini-chat-log">${msgs.slice(-4).map((m) => `<div class="msg-row ${m.role}"><div class="msg-bbl">${esc(m.text)}</div></div>`).join("")}</div>
        </div>
        <div class="panel">
          <div class="panel-hdr"><span>Mídia no PC</span><button type="button" class="expand-mini" onclick="setSubTab('music')" aria-label="Música">${icon("music")}</button></div>
          <div class="media-title">${esc(media.title)}</div>
          <div class="media-artist">${esc(media.artist)}</div>
          <div class="media-ctrls">
            <button type="button" class="m-btn" onclick="pushOp('media_control',{action:'previous'},null,'Anterior')">Anterior</button>
            <button type="button" class="m-btn play" onclick="pushOp('media_control',{action:'play_pause'},null,'Play/Pause enviado')">${isPlaying ? "Pausar" : "Tocar"}</button>
            <button type="button" class="m-btn" onclick="pushOp('media_control',{action:'next'},null,'Próxima')">Próxima</button>
          </div>
          <div class="vol-bar"><div class="vol-fill" style="width:${Math.min(100, Math.max(5, Number(media.volumeLevel || 50)))}%"></div></div>
        </div>
      </div>

      ${dashHtml}`;
  } else if (subTab === "reels") {
    const reels = Array.isArray(d.reels) ? d.reels : [];
    const filtered = reels.filter((r) => uiState.reelFilter === "all" || r.status === uiState.reelFilter);
    const ed = uiState.reelEditId ? reels.find((r) => r.id === uiState.reelEditId) : null;
    bodyHtml = `
      <div class="view-hdr">
        <div>
          <div class="view-title">${icon("reels")} Estúdio de Reels &amp; Ideias</div>
          <div class="view-sub">Ganchos de 3s, roteiros completos e CTA sincronizados com o PC</div>
        </div>
        <button class="btn-go btn-purple" onclick="openReelForm()">+ Nova Ideia</button>
      </div>
      ${uiState.reelForm ? `
        <form class="card" onsubmit="saveReelForm(event)">
          <div class="panel-hdr"><span>${ed ? "Editar Ideia" : "Nova Ideia de Reel"}</span><button type="button" class="mini-cta" onclick="uiState.reelForm=false;renderMain()">✕</button></div>
          <div class="form-row"><input class="inp" id="rTitle" placeholder="Título do Reel..." value="${esc(ed ? ed.title : "")}" required /></div>
          <div class="form-row"><input class="inp" id="rHook" placeholder="Gancho dos 3 primeiros segundos..." value="${esc(ed ? ed.hook : "")}" /></div>
          <div class="form-row"><textarea class="inp" id="rScript" placeholder="Roteiro completo (cenas, fala, telas)...">${esc(ed && ed.script ? ed.script : "")}</textarea></div>
          <div class="form-row"><input class="inp" id="rCta" placeholder="CTA final..." value="${esc(ed && ed.cta ? ed.cta : "Comenta SITE que eu te mando meu portfólio!")}" /></div>
          <div class="form-row">
            <select class="inp" id="rFormat">
              ${["Reels", "TikTok", "Shorts", "Carrossel"].map((f) => `<option ${ed && ed.format === f ? "selected" : ""}>${f}</option>`).join("")}
            </select>
            <select class="inp" id="rStatus">
              ${REEL_ORDER.map((st) => `<option value="${st}" ${ed && ed.status === st ? "selected" : ""}>${REEL_META[st].lbl}</option>`).join("")}
            </select>
            <button class="btn-go btn-purple" type="submit">Salvar</button>
          </div>
        </form>` : ""}
      <div class="filter-strip">
        <button class="sc-chip ${uiState.reelFilter === "all" ? "act" : ""}" onclick="uiState.reelFilter='all';renderMain()">Todos (${reels.length})</button>
        ${REEL_ORDER.map((st) => `<button class="sc-chip ${uiState.reelFilter === st ? "act" : ""}" onclick="uiState.reelFilter='${st}';renderMain()">${REEL_META[st].lbl} (${reels.filter((r) => r.status === st).length})</button>`).join("")}
      </div>
      <div class="card">
        ${filtered.map((r) => {
          const meta = REEL_META[r.status] || REEL_META.ideia;
          const exp = Boolean(uiState.reelExpanded[r.id]);
          const fullTxt = `${r.title}\n\nGANCHO (3s): ${r.hook}${r.script ? "\n\nROTEIRO:\n" + r.script : ""}${r.cta ? "\n\nCTA: " + r.cta : ""}`;
          return `<div class="row-item" style="flex-direction:column;align-items:stretch">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <div style="min-width:0;flex:1">
                <div style="font-size:14px;font-weight:800;color:#fff">${esc(r.title)}</div>
                <div class="tag-row">
                  <span class="badge ${meta.cls}">${meta.lbl}</span>
                  <span class="badge">${esc(r.format || "Reels")}</span>
                </div>
              </div>
              <button class="del-btn" onclick="deleteReel('${r.id}')" aria-label="Excluir">${icon("trash")}</button>
            </div>
            <div class="row-sub" style="margin-top:6px"><b style="color:#E2E8F0">Gancho 3s:</b> ${esc(r.hook)}</div>
            ${r.script ? `<div class="script-box">${exp ? esc(r.script) : esc(r.script.slice(0, 140) + (r.script.length > 140 ? "..." : ""))}</div>` : ""}
            ${r.cta ? `<div class="row-sub"><b style="color:var(--accent-ink)">CTA:</b> ${esc(r.cta)}</div>` : ""}
            <div class="tag-row" style="margin-top:8px">
              <button class="mini-cta" onclick="copyText(${JSON.stringify(fullTxt)},'Roteiro copiado!')"> Copiar</button>
              ${r.status !== "postado" ? `<button class="mini-cta" onclick="advanceReel('${r.id}')">Avançar</button>` : ""}
              ${r.script && r.script.length > 140 ? `<button class="mini-cta" onclick="toggleReelExpand('${r.id}')">${exp ? "Recolher" : "Ver tudo"}</button>` : ""}
              <button class="mini-cta" onclick="openReelForm('${r.id}')"> Editar</button>
              <button class="mini-cta" style="color:var(--accent-ink)" onclick="askAiReel(${JSON.stringify(r.title)})"> Roteiro IA</button>
            </div>
          </div>`;
        }).join("") || '<div class="dash-sub">Nenhuma ideia nesta etapa ainda. Toque em + Nova Ideia.</div>'}
      </div>`;
  } else if (subTab === "projects") {
    const projs = Array.isArray(d.projects) ? d.projects : [];
    const cats = ["Todos", "Portfólio", "Clientes", "CDHU", "Outros"];
    const q = uiState.projSearch.toLowerCase();
    const filtered = projs.filter((p) => (uiState.projCat === "Todos" || p.category === uiState.projCat) && (!q || p.name.toLowerCase().includes(q) || (p.notes || "").toLowerCase().includes(q) || (p.liveUrl || "").toLowerCase().includes(q)));
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("projects")} Meus Projetos &amp; Portfólio</div><div class="view-sub">${projs.length} projeto(s) salvo(s) no Drakars</div></div>
        <button class="btn-go btn-purple" onclick="uiState.projForm=!uiState.projForm;renderMain()">+ Projeto</button>
      </div>
      ${uiState.projForm ? `
        <form class="card" onsubmit="saveProjectForm(event)">
          <div class="form-row"><input class="inp" id="pName" placeholder="Nome do site / projeto..." required /><select class="inp" id="pCat">${cats.slice(1).map((c) => `<option>${c}</option>`).join("")}</select></div>
          <div class="form-row"><input class="inp" id="pFolder" placeholder="Pasta no Drive / PC (ex: G:\\Meu Drive\\...)" /></div>
          <div class="form-row"><input class="inp" id="pLive" placeholder="URL Online (https://...)" /><input class="inp" id="pRepo" placeholder="URL GitHub" /></div>
          <div class="form-row"><input class="inp" id="pNotes" placeholder="Notas rápidas..." /><button class="btn-go btn-purple" type="submit">Salvar</button></div>
        </form>` : ""}
      <div class="form-row"><input class="inp" value="${esc(uiState.projSearch)}" oninput="uiState.projSearch=this.value;renderMain()" placeholder="Buscar projeto, link ou nota..." /></div>
      <div class="filter-strip">${cats.map((c) => `<button class="sc-chip ${uiState.projCat === c ? "act" : ""}" onclick="uiState.projCat='${c}';renderMain()">${c}</button>`).join("")}</div>
      <div class="card">
        ${filtered.map((p) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div><div style="font-size:14px;font-weight:800;color:#fff">${esc(p.name)}</div><span class="badge purple" style="margin-top:4px">${esc(p.category || "Portfólio")}</span></div>
            <button class="del-btn" onclick="deleteProject('${p.id}')" aria-label="Excluir">${icon("trash")}</button>
          </div>
          ${p.folderPath ? `<div class="row-sub" style="word-break:break-all"> ${esc(p.folderPath)}</div>` : ""}
          ${p.notes ? `<div class="row-sub">${esc(p.notes)}</div>` : ""}
          <div class="tag-row" style="margin-top:8px">
            ${p.liveUrl ? `<a class="mini-cta" style="background:rgba(168,85,247,.25);color:var(--ink)" href="${esc(p.liveUrl)}" target="_blank"> Abrir Site</a>` : ""}
            ${p.repoUrl ? `<a class="mini-cta" href="${esc(p.repoUrl)}" target="_blank"> GitHub</a>` : ""}
            ${p.folderPath ? `<button class="mini-cta" onclick="copyText(${JSON.stringify(p.folderPath)},'Caminho copiado!')"> Caminho</button>` : ""}
          </div>
        </div>`).join("") || `<div class="dash-sub">Nenhum projeto nesta nuvem ainda.${cfg ? " Se seus sites estão no PC, confira em Config → Celular se o token GitHub do PC está válido para enviar o Portfólio." : ""}</div>`}
      </div>`;
  } else if (subTab === "leads") {
    const leads = Array.isArray(d.leads) ? d.leads : [];
    const c10 = d.contato10 || {};
    const filtered = leads.filter((l) => uiState.leadFilter === "all" || l.status === uiState.leadFilter);
    const ed = uiState.leadEditId ? leads.find((l) => l.id === uiState.leadEditId) : null;
    const pipe = leads.filter((l) => l.status !== "perdido").reduce((a, b) => a + Number(b.estimatedValue || 0), 0);
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("leads")} Contato10 &amp; CRM de Leads</div><div class="view-sub">Pipeline local: ${fmtBrl(pipe)}</div></div>
        <button class="btn-go btn-purple" onclick="openLeadForm()">+ Novo Lead</button>
      </div>
      <div class="card" style="border-color:rgba(168,85,247,.3)">
        <div class="panel-hdr"><span>Contato10 (${c10.connected ? "Conectado" : "Offline"})</span><a class="mini-cta" style="background:var(--accent-soft)" href="${esc(c10.url || d.contato10Url || "https://contato10-gustavo.vercel.app")}" target="_blank">Abrir App</a></div>
        <div class="kpi-grid" style="margin-bottom:0">
          <div class="kpi-box"><div class="kpi-lbl">Leads C10</div><div class="kpi-val" style="color:var(--accent-ink)">${c10.leadsCount || 0}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Recebido</div><div class="kpi-val" style="color:var(--accent-ink)">${fmtBrl(c10.paidSales || 0)}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">A Receber</div><div class="kpi-val" style="color:#765420">${fmtBrl(c10.pendingSales || 0)}</div></div>
        </div>
        ${Array.isArray(c10.recentLeads) && c10.recentLeads.length ? `<div style="margin-top:8px">${c10.recentLeads.slice(0, 4).map((cl) => `<div class="row-item"><div class="row-ttl">${esc(cl.name)} <span class="row-sub">(${esc(cl.category)})</span><div class="row-sub">${esc(cl.phone)} • ${esc(cl.status)}</div></div></div>`).join("")}</div>` : ""}
      </div>
      ${uiState.leadForm ? `
        <form class="card" onsubmit="saveLeadForm(event)">
          <div class="form-row"><input class="inp" id="lName" placeholder="Nome do cliente..." value="${esc(ed ? ed.name : "")}" required /><input class="inp" id="lBiz" placeholder="Empresa / Nicho" value="${esc(ed && ed.business ? ed.business : "")}" /></div>
          <div class="form-row"><input class="inp" id="lWpp" placeholder="WhatsApp" value="${esc(ed && ed.whatsapp ? ed.whatsapp : "")}" /><input class="inp" id="lVal" type="number" placeholder="Valor R$" value="${esc(ed ? ed.estimatedValue : "")}" /></div>
          <div class="form-row">
            <select class="inp" id="lType">${["Landing Page", "Site Bio", "Institucional", "Loja Virtual", "Sistema Web", "Outro"].map((x) => `<option ${ed && ed.projectType === x ? "selected" : ""}>${x}</option>`).join("")}</select>
            <select class="inp" id="lStatus">${LEAD_ORDER.map((x) => `<option value="${x}" ${ed && ed.status === x ? "selected" : ""}>${LEAD_META[x].lbl}</option>`).join("")}</select>
          </div>
          <div class="form-row">
            <select class="inp" id="lSource">${["Site de Captura", "Instagram/Reels", "Indicação", "WhatsApp", "Google", "Outro"].map((x) => `<option ${ed && ed.source === x ? "selected" : ""}>${x}</option>`).join("")}</select>
            <input class="inp" id="lNotes" placeholder="Observações..." value="${esc(ed && ed.notes ? ed.notes : "")}" />
            <button class="btn-go btn-purple" type="submit">Salvar</button>
          </div>
        </form>` : ""}
      <div class="filter-strip">
        <button class="sc-chip ${uiState.leadFilter === "all" ? "act" : ""}" onclick="uiState.leadFilter='all';renderMain()">Todos (${leads.length})</button>
        ${LEAD_ORDER.map((st) => `<button class="sc-chip ${uiState.leadFilter === st ? "act" : ""}" onclick="uiState.leadFilter='${st}';renderMain()">${LEAD_META[st].lbl}</button>`).join("")}
      </div>
      <div class="card">
        ${filtered.map((l) => {
          const lm = LEAD_META[l.status] || LEAD_META.novo;
          const cleanWpp = String(l.whatsapp || "").replace(/\D/g, "");
          return `<div class="row-item" style="flex-direction:column;align-items:stretch">
            <div style="display:flex;justify-content:space-between;align-items:flex-start">
              <div><div style="font-size:14px;font-weight:800;color:#fff">${esc(l.name)}${l.business ? ` <span style="font-weight:500;color:var(--muted)">• ${esc(l.business)}</span>` : ""}</div>
              <div class="tag-row"><span class="badge ${lm.cls}">${lm.lbl}</span><span class="badge">${esc(l.projectType)}</span><span class="badge green">${fmtBrl(l.estimatedValue)}</span></div></div>
              <button class="del-btn" onclick="deleteLead('${l.id}')" aria-label="Excluir">${icon("trash")}</button>
            </div>
            ${l.notes ? `<div class="row-sub">${esc(l.notes)}</div>` : ""}
            <div class="tag-row" style="margin-top:8px">
              ${cleanWpp ? `<a class="mini-cta" style="color:var(--accent-ink)" href="https://wa.me/55${cleanWpp}" target="_blank"> WhatsApp</a>` : ""}
              <button class="mini-cta" onclick="advanceLead('${l.id}')">Status</button>
              <button class="mini-cta" onclick="openLeadForm('${l.id}')"> Editar</button>
            </div>
          </div>`;
        }).join("") || '<div class="dash-sub">Nenhum lead local cadastrado.</div>'}
      </div>`;
  } else if (subTab === "gallery") {
    const gal = Array.isArray(d.gallery) ? d.gallery : [];
    const folderSet = new Map();
    const rawFolders = Array.isArray(d.galleryFolders) && d.galleryFolders.length ? d.galleryFolders : DEFAULT_GAL_FOLDERS;
    rawFolders.forEach((f) => { const c = String(f || "").trim(); if (c && !folderSet.has(c.toLowerCase())) folderSet.set(c.toLowerCase(), c); });
    gal.forEach((g) => { const c = String(g.folder || g.category || "Referências").trim() || "Referências"; if (!folderSet.has(c.toLowerCase())) folderSet.set(c.toLowerCase(), c); });
    const folderList = Array.from(folderSet.values());
    const q = uiState.galSearch.trim().toLowerCase();
    const activeF = uiState.galFolder;
    const filteredItems = gal.filter((g) => {
      const gf = String(g.folder || g.category || "Referências").trim() || "Referências";
      if (activeF && gf.toLowerCase() !== activeF.toLowerCase()) return false;
      if (q && !String(g.title || "").toLowerCase().includes(q) && !gf.toLowerCase().includes(q)) return false;
      return true;
    });

    bodyHtml = `
      <div class="view-hdr">
        <div style="display:flex;align-items:center;gap:8px;min-width:0">
          ${activeF ? `<button class="mini-cta" onclick="uiState.galFolder=null;uiState.galSearch='';renderMain()">← Pastas</button>` : ""}
          <div style="min-width:0">
            <div class="view-title">${icon(activeF ? "projects" : "gallery")} ${activeF ? esc(activeF) : "Galeria"}</div>
            <div class="view-sub">${activeF ? `${filteredItems.length} item(ns)` : `${folderList.length} pastas • ${gal.length} mídias salvas`}</div>
          </div>
        </div>
        ${!activeF ? `<button class="btn-go btn-purple" onclick="uiState.galNewFolder=!uiState.galNewFolder;renderMain()">+ Pasta</button>` : ""}
      </div>
      ${uiState.galNewFolder && !activeF ? `
        <form class="card" onsubmit="createGalleryFolderForm(event)">
          <div class="form-row" style="margin-bottom:0">
            <input class="inp" id="galFolderNameInp" placeholder="Ex: Nail Design, Hamburgueria, Barbearia..." required />
            <button class="btn-go btn-purple" type="submit">Criar</button>
          </div>
        </form>` : ""}
      <div class="card gallery-photo-card">
        <div><strong>Foto do celular</strong><div class="row-sub">Pasta: ${esc(activeF || "Referências")}</div></div>
        <button class="btn-go" type="button" onclick="chooseGalleryPhoto()" ${galleryPhoto.uploading ? "disabled" : ""}>${icon("upload")} Adicionar foto</button>
        <div class="row-sub gallery-photo-status" role="status">${esc(galleryPhoto.status)}</div>
      </div>
      <form class="card" onsubmit="addGalleryUrlForm(event)">
        <div class="panel-hdr"><span> Colar Link (Instagram / TikTok / Vídeo)</span><span class="badge sky">${esc(activeF || "Referências")}</span></div>
        <div class="form-row"><input class="inp" id="galLinkInp" type="url" placeholder="https://www.instagram.com/reel/... ou TikTok" required /></div>
        <div class="form-row" style="margin-bottom:0">
          <input class="inp" id="galLinkTitle" placeholder="Título (opcional)" />
          <button class="btn-go" type="submit"> Salvar &amp; Baixar</button>
        </div>
      </form>
      <div class="form-row"><input class="inp" value="${esc(uiState.galSearch)}" oninput="uiState.galSearch=this.value;renderMain()" placeholder="${activeF ? `Buscar dentro de ${esc(activeF)}...` : "Buscar pasta ou mídia..."}" /></div>
      ${!activeF && !q ? `
        <div class="gal-folder-grid">
          ${folderList.map((folder) => {
            const items = gal.filter((g) => (g.folder || g.category || "Referências").toLowerCase() === folder.toLowerCase());
            const cover = items.find((i) => i.thumbDataUrl) || items[0];
            const vidCount = items.filter((i) => i.mediaType === "video").length;
            const isCustom = !DEFAULT_GAL_FOLDERS.some((df) => df.toLowerCase() === folder.toLowerCase());
            return `<div class="gal-folder-card" onclick="uiState.galFolder=${esc(JSON.stringify(folder))};renderMain()">
              <div class="gal-folder-cover">
                ${cover && cover.thumbDataUrl ? `<img src="${cover.thumbDataUrl}" alt="${esc(folder)}" />` : `<span style="font-size:30px">${icon("projects")}</span>`}
                <span class="gal-count-pill">${items.length}</span>
                ${vidCount ? `<span class="gal-vid-pill"> ${vidCount}</span>` : ""}
              </div>
              <div class="gal-folder-meta">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap"> ${esc(folder)}</span>
                ${isCustom ? `<button type="button" class="del-btn" style="padding:2px 6px" onclick="deleteGalleryFolderMobile(${esc(JSON.stringify(folder))},event)"></button>` : ""}
              </div>
            </div>`;
          }).join("")}
        </div>` : `
        <div class="card">
          ${filteredItems.length ? `<div class="gal-media-grid">
            ${filteredItems.map((g) => {
              const isVid = g.mediaType === "video";
              const fName = g.folder || g.category || "Referências";
              return `<div class="gal-media-card">
                <div class="gal-thumb">
                  ${g.thumbDataUrl ? `<img src="${g.thumbDataUrl}" alt="${esc(g.title)}" />` : `<span style="font-size:28px">${icon(isVid ? "reels" : "gallery")}</span>`}
                  ${isVid ? `<span class="gal-vid-pill"> Vídeo</span>` : `<span class="gal-count-pill">${esc(fName)}</span>`}
                </div>
                <div class="gal-media-body">
                  <div class="gal-media-ttl">${esc(g.title)}</div>
                  <div class="tag-row" style="margin-top:6px">
                    ${g.sourceUrl ? `<a class="mini-cta" style="padding:4px 7px;font-size:10px" href="${esc(g.sourceUrl)}" target="_blank">Link</a>` : ""}
                    <button class="del-btn" style="padding:4px 7px;font-size:10px" onclick="deleteGalleryItemMobile('${g.id}')" aria-label="Excluir">${icon("trash")}</button>
                  </div>
                </div>
              </div>`;
            }).join("")}
          </div>` : `<div class="dash-sub">Nenhum item encontrado nesta pasta.${cfg ? " Se houver fotos no PC, verifique a autenticação GitHub do PC (Config → Celular)." : ""}</div>`}
        </div>`}`;
  } else if (subTab === "snippets") {
    const snips = Array.isArray(d.snippets) ? d.snippets : [];
    const q = uiState.snipSearch.toLowerCase();
    const list = snips.filter((s) => !q || s.title.toLowerCase().includes(q) || s.content.toLowerCase().includes(q));
    const ed = uiState.snipEditId ? snips.find((s) => s.id === uiState.snipEditId) : null;
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("snippets")} Textos &amp; Propostas Rápidas</div><div class="view-sub">${snips.length} modelo(s) prontos para copiar</div></div>
        <button class="btn-go" onclick="uiState.snipForm=true;uiState.snipEditId=null;renderMain()">+ Novo Texto</button>
      </div>
      ${uiState.snipForm ? `
        <form class="card" onsubmit="saveSnippetForm(event)">
          <div class="form-row"><input class="inp" id="snTitle" placeholder="Título..." value="${esc(ed ? ed.title : "")}" required /><input class="inp" id="snCat" placeholder="Categoria" value="${esc(ed ? ed.category : "Mensagens")}" /></div>
          <div class="form-row"><input class="inp" id="snShort" placeholder="Atalho (ex: /proposta)" value="${esc(ed && ed.shortcut ? ed.shortcut : "")}" /></div>
          <div class="form-row"><textarea class="inp" id="snContent" placeholder="Conteúdo do texto..." required>${esc(ed ? ed.content : "")}</textarea></div>
          <button class="btn-go" type="submit">Salvar Texto</button>
        </form>` : ""}
      <div class="form-row"><input class="inp" value="${esc(uiState.snipSearch)}" oninput="uiState.snipSearch=this.value;renderMain()" placeholder="Buscar texto pronto..." /></div>
      <div class="card">
        ${list.map((s) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><div style="font-size:13.5px;font-weight:800">${esc(s.title)}</div><div class="tag-row"><span class="badge green">${esc(s.category)}</span>${s.shortcut ? `<span class="badge">${esc(s.shortcut)}</span>` : ""}</div></div>
            <button class="del-btn" onclick="deleteSnippet('${s.id}')" aria-label="Excluir">${icon("trash")}</button>
          </div>
          <div class="script-box">${esc(s.content)}</div>
          <div class="tag-row"><button class="mini-cta" onclick="copyText(${JSON.stringify(s.content)},'Texto copiado!')"> Copiar Texto</button><button class="mini-cta" onclick="uiState.snipForm=true;uiState.snipEditId='${s.id}';renderMain()"> Editar</button></div>
        </div>`).join("") || '<div class="dash-sub">Nenhum texto salvo ainda.</div>'}
      </div>`;
  } else if (subTab === "clipboard") {
    const clips = Array.isArray(d.clipboard) ? d.clipboard : [];
    const q = uiState.clipSearch.toLowerCase();
    const list = clips.filter((c) => !q || c.text.toLowerCase().includes(q));
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("clipboard")} Histórico de Copiados (PC)</div><div class="view-sub">${clips.length} item(ns) • envie algo pro Ctrl+V do PC</div></div>
        <button class="mini-cta" onclick="pushOp('clear_clipboard',{},d=>{d.clipboard=(d.clipboard||[]).filter(c=>c.pinned);},'Não fixados limpos')"> Limpar</button>
      </div>
      <form class="form-row" onsubmit="sendClipboardToPc(event)"><input class="inp" id="clipSendInp" placeholder="Enviar texto para o Ctrl+V do PC..." /><button class="btn-go" type="submit">Enviar PC</button></form>
      <div class="form-row"><input class="inp" value="${esc(uiState.clipSearch)}" oninput="uiState.clipSearch=this.value;renderMain()" placeholder="Buscar nos copiados..." /></div>
      <div class="card">
        ${list.map((c) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div class="script-box" style="margin-top:0">${esc(c.text)}</div>
          <div class="tag-row">
            <button class="mini-cta" onclick="copyText(${JSON.stringify(c.text)},'Copiado pro celular!')"> Copiar</button>
            <button class="mini-cta" onclick="pushOp('pin_clipboard',{id:'${c.id}'},d=>{d.clipboard=(d.clipboard||[]).map(x=>x.id==='${c.id}'?{...x,pinned:!x.pinned}:x);})">${c.pinned ? " Fixado" : " Fixar"}</button>
            <button class="del-btn" onclick="pushOp('delete_clipboard',{id:'${c.id}'},d=>{d.clipboard=(d.clipboard||[]).filter(x=>x.id!=='${c.id}');})" aria-label="Excluir">${icon("trash")}</button>
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum item copiado ainda.</div>'}
      </div>`;
  } else if (subTab === "routines") {
    const rts = Array.isArray(d.routines) ? d.routines : [];
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("routines")} Rotinas &amp; Automações</div><div class="view-sub">Dispare sequências de apps, sites e falas direto no PC</div></div>
        <button class="btn-go" onclick="uiState.routineForm=!uiState.routineForm;renderMain()">+ Rotina</button>
      </div>
      ${uiState.routineForm ? `
        <form class="card" onsubmit="addRoutineForm(event)">
          <div class="form-row"><input class="inp" id="rtName" placeholder="Nome da rotina (ex: Bom dia CDHU)..." required /></div>
          <div class="form-row"><input class="inp" id="rtDesc" placeholder="Descrição..." /></div>
          <div class="form-row">
            <select class="inp" id="rtType"><option value="open_app">Abrir App</option><option value="open_url">Abrir URL</option><option value="speak">Falar Texto</option><option value="ai_prompt">Prompt IA</option><option value="media_play_pause">Play/Pause Mídia</option></select>
            <input class="inp" id="rtVal" placeholder="Valor / URL / App" />
            <button class="btn-go" type="submit">Criar</button>
          </div>
        </form>` : ""}
      <div class="card">
        ${rts.map((r) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><div style="font-size:14px;font-weight:800">${esc(r.name)}</div>${r.description ? `<div class="row-sub">${esc(r.description)}</div>` : ""}</div>
            <button class="del-btn" onclick="pushOp('delete_routine',{id:'${r.id}'},d=>{d.routines=(d.routines||[]).filter(x=>x.id!=='${r.id}');})" aria-label="Excluir">${icon("trash")}</button>
          </div>
          <div class="tag-row">${(r.steps || []).map((st) => `<span class="badge">${esc(st.type)}: ${esc(st.value || "")}</span>`).join("")}</div>
          <div class="tag-row" style="margin-top:8px"><button class="btn-go" onclick="pushOp('run_routine',{id:'${r.id}'},null,'Rotina disparada no PC!')"> Executar no PC</button></div>
        </div>`).join("") || '<div class="dash-sub">Nenhuma rotina salva no PC.</div>'}
      </div>`;
  } else if (subTab === "systems") {
    const syss = Array.isArray(d.systems) ? d.systems : [];
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("systems")} Sistemas CDHU</div><div class="view-sub">${syss.filter((s) => s.online).length}/${syss.length} sistemas online no PC</div></div>
        <button class="btn-go" onclick="uiState.sysForm=!uiState.sysForm;renderMain()">+ Sistema</button>
      </div>
      ${uiState.sysForm ? `
        <form class="card" onsubmit="addSystemForm(event)">
          <div class="form-row"><input class="inp" id="syName" placeholder="Nome do sistema..." required /><select class="inp" id="syType"><option value="http">HTTP</option><option value="tcp">TCP</option></select></div>
          <div class="form-row"><input class="inp" id="syTarget" placeholder="Alvo (http://127.0.0.1:8080 ou host:porta)" required /></div>
          <div class="form-row"><input class="inp" id="syOpen" placeholder="URL para abrir (opcional)" /><button class="btn-go" type="submit">Salvar</button></div>
        </form>` : ""}
      <div class="card">
        ${syss.map((s) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div><div style="font-size:13.5px;font-weight:800">${esc(s.name)}</div><div class="row-sub">${esc(s.detail || s.target)}</div></div>
            <span class="badge ${s.online ? "green" : "rose"}">${s.online ? "ONLINE" : "OFFLINE"}</span>
          </div>
          <div class="tag-row" style="margin-top:8px">
            <button class="mini-cta" style="color:var(--accent-ink)" onclick="pushOp('start_system',{id:'${s.id}'},null,'Iniciando sistema no PC...')"> Iniciar no PC</button>
            ${s.openUrl ? `<a class="mini-cta" href="${esc(s.openUrl)}" target="_blank"> Abrir</a>` : ""}
            <button class="del-btn" onclick="pushOp('delete_system',{id:'${s.id}'},d=>{d.systems=(d.systems||[]).filter(x=>x.id!=='${s.id}');})" aria-label="Excluir">${icon("trash")}</button>
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum sistema monitorado ainda.</div>'}
      </div>`;
  } else if (subTab === "tasks") {
    const wsTasks = (d.tasks || []).filter((t) => (t.workspace || "work") === mode);
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("tasks")} Tarefas (${mode.toUpperCase()})</div><div class="view-sub">${wsTasks.filter((t) => !t.completed).length} pendente(s)</div></div></div>
      <form class="card" onsubmit="addTask(event)">
        <div class="form-row"><input class="inp" id="taskInp" placeholder="Nova tarefa..." required /></div>
        <div class="form-row">
          <select class="inp" id="taskPrio"><option value="medium">Prioridade Média</option><option value="high">Alta</option><option value="low">Baixa</option></select>
          <input class="inp" id="taskDate" type="date" />
          <button class="btn-go" type="submit">+ Criar</button>
        </div>
      </form>
      <div class="card">
        ${wsTasks.map((t) => `<div class="row-item">
          <button class="chk ${t.completed ? "done" : ""}" onclick="toggleTask('${t.id}')">${t.completed ? "✓" : ""}</button>
          <div class="row-ttl ${t.completed ? "done" : ""}">${esc(t.title)}<div class="row-sub">${[t.dueDate, t.priority === "high" ? "Alta" : "", t.category].filter(Boolean).join(" • ")}</div></div>
          <button class="del-btn" onclick="deleteTask('${t.id}')" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Nenhuma tarefa neste módulo.</div>'}
      </div>`;
  } else if (subTab === "reminders") {
    const rems = Array.isArray(d.reminders) ? d.reminders : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("reminders")} Lembretes</div><div class="view-sub">${rems.filter((r) => r.active !== false).length} ativo(s)</div></div></div>
      <form class="card" onsubmit="addReminderForm(event)">
        <div class="form-row"><input class="inp" id="remTitle" placeholder="Título do lembrete..." required /></div>
        <div class="form-row"><input class="inp" id="remDate" type="date" value="${today}" /><input class="inp" id="remTime" type="time" value="09:00" /></div>
        <div class="form-row"><select class="inp" id="remRec"><option value="none">Uma vez</option><option value="daily">Diário</option><option value="weekly">Semanal</option></select><button class="btn-go" type="submit">+ Agendar</button></div>
      </form>
      <div class="card">
        ${rems.map((r) => `<div class="row-item">
          <button class="chk ${r.active !== false ? "done" : ""}" onclick="pushOp('toggle_reminder',{id:'${r.id}'},d=>{d.reminders=(d.reminders||[]).map(x=>x.id==='${r.id}'?{...x,active:!x.active}:x);})">${r.active !== false ? "✓" : ""}</button>
          <div class="row-ttl">${esc(r.title)}<div class="row-sub">${new Date(r.triggerAt).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })} • ${esc(r.recurrence)}</div></div>
          <button class="del-btn" onclick="pushOp('delete_reminder',{id:'${r.id}'},d=>{d.reminders=(d.reminders||[]).filter(x=>x.id!=='${r.id}');})" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum lembrete agendado.</div>'}
      </div>`;
  } else if (subTab === "habits") {
    const habs = Array.isArray(d.habits) ? d.habits : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("habits")} Hábitos Diários</div><div class="view-sub">${habs.filter((h) => h.doneToday).length}/${habs.length} concluídos hoje</div></div></div>
      <form class="form-row" onsubmit="addHabitForm(event)"><input class="inp" id="habTitle" placeholder="Novo hábito..." required /><button class="btn-go" type="submit">+</button></form>
      <div class="card">
        ${habs.map((h) => `<div class="row-item">
          <button class="chk ${h.doneToday ? "done" : ""}" onclick="pushOp('checkin_habit',{id:'${h.id}'},d=>{d.habits=(d.habits||[]).map(x=>x.id==='${h.id}'?{...x,doneToday:!x.doneToday,totalDays:(x.totalDays||0)+(x.doneToday?-1:1)}:x);})">${h.doneToday ? "✓" : ""}</button>
          <div class="row-ttl">${icon("habits")} ${esc(h.title)}<div class="row-sub">${h.totalDays || 0} dia(s) acumulados</div></div>
          <button class="del-btn" onclick="pushOp('delete_habit',{id:'${h.id}'},d=>{d.habits=(d.habits||[]).filter(x=>x.id!=='${h.id}');})" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum hábito cadastrado.</div>'}
      </div>`;
  } else if (subTab === "timers") {
    const tms = Array.isArray(d.timers) ? d.timers : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("timers")} Timers &amp; Pomodoro</div><div class="view-sub">Contagem em tempo real sincronizada com o PC</div></div></div>
      <div class="filter-strip">
        <button class="sc-chip" onclick="startPresetTimer('Pausa Café',300)"> Café 5m</button>
        <button class="sc-chip" onclick="startPresetTimer('Foco Rápido',900)"> Foco 15m</button>
        <button class="sc-chip" onclick="startPresetTimer('Pomodoro',1500)"> Pomodoro 25m</button>
        <button class="sc-chip" onclick="startPresetTimer('Deep Work',2700)"> Deep 45m</button>
      </div>
      <form class="form-row" onsubmit="addTimerForm(event)"><input class="inp" id="tmLbl" placeholder="Nome do timer..." /><input class="inp" id="tmMins" type="number" style="flex:0 0 84px" value="25" placeholder="Min" /><button class="btn-go" type="submit"> Iniciar</button></form>
      <div class="card">
        ${tms.map((tm) => `<div class="row-item">
          <div class="row-ttl">${esc(tm.label)}<div style="font-size:20px;font-weight:800;color:${tm.running ? "var(--accent-ink)" : "#fff"};margin-top:2px" id="tmDisp-${tm.id}">${fmtSec(tm.remainingSec)}</div></div>
          <div class="tag-row">
            <button class="mini-cta" onclick="pushOp('toggle_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).map(x=>x.id==='${tm.id}'?{...x,running:!x.running}:x);})">${tm.running ? "Pausar" : "Iniciar"}</button>
            <button class="mini-cta" onclick="pushOp('reset_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).map(x=>x.id==='${tm.id}'?{...x,running:false,remainingSec:x.durationSec}:x);})">↺</button>
            <button class="del-btn" onclick="pushOp('delete_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).filter(x=>x.id!=='${tm.id}');})" aria-label="Excluir">${icon("trash")}</button>
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum timer ativo. Escolha um preset acima!</div>'}
      </div>`;
  } else if (subTab === "chat") {
    const hist = Array.isArray(d.messages) ? d.messages.slice() : [];
    if (d.lastMobileReply && !hist.some((m) => m.text === d.lastMobileReply.reply)) {
      hist.push({ id: "lr-u", role: "user", text: d.lastMobileReply.prompt, createdAt: d.lastMobileReply.repliedAt });
      hist.push({ id: "lr-a", role: "assistant", text: d.lastMobileReply.reply, createdAt: d.lastMobileReply.repliedAt });
    }
    localMsgs.forEach((m) => { if (!hist.some((x) => x.text === m.text)) hist.push(m); });
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("chat")} Conversa Completa</div><div class="view-sub">Histórico sincronizado com o PC</div></div><button class="del-btn" onclick="clearChat()"> Limpar</button></div>
      <div class="card">
        <div style="display:flex;flex-direction:column;gap:9px;min-height:220px;max-height:400px;overflow-y:auto;margin-bottom:10px">
          ${hist.map((m) => `<div class="msg-row ${m.role === "user" ? "u" : "a"}">
            <div class="msg-bbl" style="font-size:13px">${esc(m.text)}</div>
            ${Array.isArray(m.actionLabels) && m.actionLabels.length ? `<div class="tag-row">${m.actionLabels.map((l) => `<span class="badge green">${esc(l)}</span>`).join("")}</div>` : ""}
            <div class="row-sub">${new Date(m.createdAt || Date.now()).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} ${m.role !== "user" ? `<button class="mini-cta" style="padding:2px 6px;font-size:10px" onclick="speakText(${JSON.stringify(m.text)})" aria-label="Ouvir">${icon("speaker")}</button>` : ""}</div>
          </div>`).join("") || '<div class="dash-sub">Nenhuma mensagem ainda.</div>'}
        </div>
        <form class="pill-form" style="margin-bottom:0" onsubmit="sendCommand(event)">
          <input class="pill-inp" id="chatInp" placeholder="Digite sua mensagem ou comando..." />
          <button class="circle-btn" type="submit">➤</button>
          <button class="circle-btn mic-btn" type="button" onclick="startVoiceInput()" aria-label="Falar comando">${icon("mic")}</button>
        </form>
      </div>`;
  } else if (subTab === "memory") {
    const mems = Array.isArray(d.memories) ? d.memories : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("memory")} Memória Permanente</div><div class="view-sub">${mems.length} fato(s) que o Drakars lembra</div></div></div>
      <form class="card" onsubmit="addMemoryForm(event)">
        <div class="form-row"><input class="inp" id="memContent" placeholder="Ex: Meu foco é sites de clínicas e hamburguerias..." required /></div>
        <div class="form-row"><select class="inp" id="memCat"><option>Geral</option><option>Preferência</option><option>CDHU</option><option>Casa</option><option>Dev</option></select><button class="btn-go" type="submit">+ Salvar</button></div>
      </form>
      <div class="card">
        ${mems.map((m) => `<div class="row-item">
          <div class="row-ttl">${esc(m.content)}<div class="tag-row"><span class="badge amber">${esc(m.category || "Geral")}</span></div></div>
          <button class="del-btn" onclick="pushOp('delete_memory',{id:'${m.id}'},d=>{d.memories=(d.memories||[]).filter(x=>x.id!=='${m.id}');})" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Nenhuma memória registrada.</div>'}
      </div>`;
  } else if (subTab === "music") {
    const media = d.media || { title: "Nenhuma música tocando", artist: "PC / Windows", album: "", status: "Paused", app: "", volumeLevel: 50, muted: false };
    const isPlaying = String(media.status || "").toLowerCase() === "playing";
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("music")} Música &amp; Mídia do PC</div><div class="view-sub">Controle remoto do áudio no Windows</div></div></div>
      <div class="card">
        <div style="font-size:17px;font-weight:800;color:#fff">${esc(media.title)}</div>
        <div class="row-sub" style="font-size:12.5px">${esc(media.artist)}${media.album ? " • " + esc(media.album) : ""}</div>
        <div class="tag-row" style="margin-top:8px"><span class="badge ${isPlaying ? "green" : "amber"}">${esc(media.status)}</span>${media.app ? `<span class="badge">${esc(media.app)}</span>` : ""}</div>
        <div class="form-row" style="margin-top:12px">
          <button class="btn-go" style="flex:1;background:var(--card2);color:var(--ink)" onclick="pushOp('media_control',{action:'previous'},null,' Anterior')"> Anterior</button>
          <button class="btn-go" style="flex:1.4" onclick="pushOp('media_control',{action:'play_pause'},null,' Play/Pause')">${isPlaying ? " Pausar" : " Tocar"}</button>
          <button class="btn-go" style="flex:1;background:var(--card2);color:var(--ink)" onclick="pushOp('media_control',{action:'next'},null,' Próxima')"> Próxima</button>
        </div>
        <div class="form-row" style="align-items:center;margin-top:10px;margin-bottom:0">
          <span style="font-size:12px;color:var(--muted)"> ${Math.round(media.volumeLevel || 50)}%</span>
          <input type="range" min="0" max="100" value="${Math.round(media.volumeLevel || 50)}" style="flex:1" onchange="pushOp('media_control',{action:'set_volume',level:Number(this.value)},d=>{if(d.media)d.media.volumeLevel=Number(this.value);},'Volume ajustado')" />
          <button class="mini-cta" onclick="pushOp('media_control',{action:'toggle_mute',muted:${!media.muted}},d=>{if(d.media)d.media.muted=!d.media.muted;})">${media.muted ? " Mudo" : " Som"}</button>
        </div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Abrir Player no PC</span></div>
        <div class="tag-row">
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'spotify'},null,'Abrindo Spotify no PC')"> Spotify</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'https://music.youtube.com'},null,'Abrindo YouTube Music no PC')"> YouTube Music</button>
        </div>
      </div>`;
  } else if (subTab === "calendar") {
    const cals = (d.calendarEvents || []).slice().sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("calendar")} Calendário Pessoal &amp; Casal</div><div class="view-sub">${cals.filter((c) => c.date >= today).length} próximo(s) evento(s)</div></div></div>
      <form class="card" onsubmit="addCalendarForm(event)">
        <div class="form-row"><input class="inp" id="calTitle" placeholder="Compromisso..." required /></div>
        <div class="form-row"><input class="inp" id="calDate" type="date" value="${today}" /><input class="inp" id="calTime" type="time" /></div>
        <div class="form-row">
          <select class="inp" id="calCat"><option value="casal">Casal</option><option value="familia">Família</option><option value="pessoal">Pessoal</option><option value="saude">Saúde</option><option value="contas">Contas</option><option value="lazer">Lazer</option></select>
          <select class="inp" id="calPerson"><option value="casal">Nós dois</option><option value="eu">Eu</option><option value="esposa">${esc(partner)}</option></select>
          <button class="btn-go btn-rose" type="submit">+ Agendar</button>
        </div>
      </form>
      <div class="card">
        ${cals.map((c) => `<div class="row-item">
          <div class="row-ttl">${esc(c.title)}<div class="row-sub">${c.date}${c.time ? " • " + c.time : ""} • ${esc(c.category)} • ${esc(c.person)}</div></div>
          <button class="del-btn" onclick="pushOp('delete_calendar_event',{id:'${c.id}'},d=>{d.calendarEvents=(d.calendarEvents||[]).filter(x=>x.id!=='${c.id}');})" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum evento no calendário.</div>'}
      </div>`;
  } else if (subTab === "finance") {
    const txs = (d.transactions || []).filter((x) => (x.date || "").startsWith(month));
    const fixedInc = (d.fixedIncomes || []).filter((f) => f.active !== false).reduce((a, b) => a + Number(b.amount || 0), 0);
    const inc = txs.filter((x) => x.type === "income").reduce((a, b) => a + Number(b.amount || 0), 0) + fixedInc;
    const exp = txs.filter((x) => x.type === "expense").reduce((a, b) => a + Number(b.amount || 0), 0) + (d.recurringBills || []).reduce((a, b) => a + Number(b.amount || 0), 0);
    const bal = inc - exp, banks = d.bankAccounts || [], cards = d.creditCards || [], goals = d.savingsGoals || [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("finance")} Nós no Azul (${month})</div><div class="view-sub">Você &amp; ${esc(partner)} • Gestão do casal</div></div></div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <a class="btn-go btn-rose" style="flex:1" href="${esc(getNosNoAzulBase(d))}/gasto.html"> Lançar Gasto</a>
        <a class="btn-go" style="flex:1;background:var(--card2);color:var(--ink);border:1px solid rgba(255,255,255,.15)" href="${esc(getNosNoAzulBase(d))}/"> Nós no Azul Completo</a>
      </div>
      <div class="kpi-grid">
        <div class="kpi-box"><div class="kpi-lbl">Entradas</div><div class="kpi-val" style="color:var(--accent-ink)">${fmtBrl(inc)}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Saídas + Fixas</div><div class="kpi-val" style="color:#FDA4AF">${fmtBrl(exp)}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Saldo Livre</div><div class="kpi-val" style="color:${bal >= 0 ? "var(--accent-ink)" : "#F87171"}">${fmtBrl(bal)}</div></div>
      </div>
      ${banks.length || cards.length ? `<div class="card"><div class="panel-hdr"><span>Contas &amp; Cartões</span></div><div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px">
        ${banks.map((b) => {
          const isRes = b.accountType === "investment" || b.accountType === "savings" || /cofrinho|reserva|cdi|poupan/i.test(b.name || "");
          const isVr = b.accountType === "voucher";
          const tag = isRes ? `<div style="font-size:9.5px;color:#FCD34D;margin-top:2px">Reserva / Invest.</div>` : isVr ? `<div style="font-size:9.5px;color:#A7F3D0;margin-top:2px">Vale / Crédito</div>` : `<div style="font-size:9.5px;color:var(--muted);margin-top:2px">Conta Corrente</div>`;
          return `<div style="min-width:130px;background:var(--card2);border-left:4px solid ${BANK_COLORS[b.bankKey] || "#a8c2a7"};border-radius:10px;padding:8px 10px"><div style="font-size:12px;font-weight:700">${esc(b.name)}</div>${tag}<div style="font-size:13px;font-weight:800;color:var(--accent-ink);margin-top:2px">${fmtBrl(b.balance)}</div></div>`;
        }).join("")}
        ${cards.map((c) => `<div style="min-width:135px;background:var(--card2);border-left:4px solid ${BANK_COLORS[c.bankKey] || "#d9a9b1"};border-radius:10px;padding:8px 10px"><div style="font-size:12px;font-weight:700">${esc(c.name)}</div><div style="font-size:12px;font-weight:700;color:#FDA4AF;margin-top:2px">Fat: ${fmtBrl(c.monthUsed)}</div></div>`).join("")}
      </div></div>` : ""}
      ${goals.length ? `<div class="card"><div class="panel-hdr"><span>Metas do Casal</span></div>${goals.map((g) => {
        const pct = Math.min(100, Math.round((Number(g.currentAmount || 0) / Math.max(1, Number(g.targetAmount || 1))) * 100));
        return `<div class="row-item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>${icon("finance")} ${esc(g.title)}</span><span style="color:var(--accent-ink)">${pct}%</span></div><div class="xp-track" style="margin-top:5px"><div class="xp-fill" style="width:${Math.max(4, pct)}%;background:linear-gradient(90deg,#d9a9b1,#a8c2a7)"></div></div><div class="row-sub">${fmtBrl(g.currentAmount)} de ${fmtBrl(g.targetAmount)}</div></div>`;
      }).join("")}</div>` : ""}
      <div class="card"><div class="panel-hdr"><span>Últimos Lançamentos</span></div>${txs.slice(0, 8).map((x) => `<div class="row-item"><div class="row-ttl">${esc(x.title)}<div class="row-sub">${x.date} • ${esc(x.category)}</div></div><b style="color:${x.type === "income" ? "var(--accent-ink)" : "#FDA4AF"};font-size:12.5px">${x.type === "income" ? "+" : "-"}${fmtBrl(x.amount)}</b></div>`).join("") || '<div class="dash-sub">Sem lançamentos no mês.</div>'}</div>`;
  } else if (subTab === "shopping") {
    const shops = Array.isArray(d.shoppingList) ? d.shoppingList : [];
    const list = shops.filter((s) => uiState.shopCat === "Todos" || s.category === uiState.shopCat);
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">${icon("shopping")} Lista de Compras</div><div class="view-sub">${shops.filter((s) => !s.checked).length} item(ns) faltando</div></div>
        <button class="mini-cta" onclick="pushOp('clear_checked_shopping',{},d=>{d.shoppingList=(d.shoppingList||[]).filter(x=>!x.checked);},'Marcados limpos')"> Limpar</button>
      </div>
      <form class="card" onsubmit="addShoppingForm(event)">
        <div class="form-row"><input class="inp" id="shopTitle" placeholder="Item (ex: Café, Detergente)..." required /></div>
        <div class="form-row">
          <select class="inp" id="shopCatSel"><option value="mercado">Mercado</option><option value="farmacia">Farmácia</option><option value="casa">Casa</option><option value="desejos">Desejos</option></select>
          <input class="inp" id="shopQty" placeholder="Qtd" style="flex:0 0 80px" />
          <button class="btn-go" type="submit">+ Add</button>
        </div>
      </form>
      <div class="filter-strip">${["Todos", "mercado", "farmacia", "casa", "desejos"].map((c) => `<button class="sc-chip ${uiState.shopCat === c ? "act" : ""}" onclick="uiState.shopCat='${c}';renderMain()">${c}</button>`).join("")}</div>
      <div class="card">
        ${list.map((s) => `<div class="row-item">
          <button class="chk ${s.checked ? "done" : ""}" onclick="pushOp('toggle_shopping_item',{id:'${s.id}'},d=>{d.shoppingList=(d.shoppingList||[]).map(x=>x.id==='${s.id}'?{...x,checked:!x.checked}:x);})">${s.checked ? "✓" : ""}</button>
          <div class="row-ttl ${s.checked ? "done" : ""}">${esc(s.title)}<div class="row-sub">${esc(s.category)}${s.quantity ? " • " + esc(s.quantity) : ""}</div></div>
          <button class="del-btn" onclick="pushOp('delete_shopping_item',{id:'${s.id}'},d=>{d.shoppingList=(d.shoppingList||[]).filter(x=>x.id!=='${s.id}');})" aria-label="Excluir">${icon("trash")}</button>
        </div>`).join("") || '<div class="dash-sub">Lista vazia.</div>'}
      </div>`;
  } else if (subTab === "mypc") {
    const st = d.pcStats || {};
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("mypc")} Meu PC</div><div class="view-sub">${st.hostname ? `${esc(st.hostname)} • Uptime ${fmtUptime(st.uptimeSec)}` : "Aguardando telemetria do PC"}</div></div></div>
      <div class="kpi-grid">
        <div class="kpi-box"><div class="kpi-lbl">CPU</div><div class="kpi-val" style="color:var(--accent-ink)">${st.cpuPercent != null ? st.cpuPercent + "%" : "—"}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Memória RAM</div><div class="kpi-val" style="color:#38BDF8">${st.memPercent != null ? `${st.memUsedGb}/${st.memTotalGb}GB` : "—"}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Disco C:</div><div class="kpi-val" style="color:#765420">${st.diskPercent != null ? `${st.diskPercent}%` : "—"}</div></div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Ações Remotas no Windows</span></div>
        <div class="tag-row">
          <button class="btn-go" onclick="pushOp('pc_system_action',{action:'screenshot'},null,' Captura disparada no PC')"> Capturar Tela</button>
          <button class="mini-cta" onclick="pushOp('pc_system_action',{action:'lock'},null,' PC bloqueado')"> Bloquear PC</button>
          <button class="mini-cta" onclick="pushOp('pc_system_action',{action:'sleep'},null,' PC entrando em suspensão')"> Suspender</button>
        </div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Abrir Programas no PC</span></div>
        <div class="tag-row" style="margin-bottom:10px">
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'chrome'},null,'Abrindo Chrome')"> Chrome</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'code'},null,'Abrindo VS Code')"> VS Code</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'explorer'},null,'Abrindo Explorer')"> Explorer</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'spotify'},null,'Abrindo Spotify')"> Spotify</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'wt'},null,'Abrindo Terminal')"> Terminal</button>
        </div>
        <form class="form-row" style="margin-bottom:0" onsubmit="launchPcAppForm(event)"><input class="inp" id="pcAppInp" placeholder="Outro comando, app ou URL..." /><button class="btn-go" type="submit">Abrir</button></form>
      </div>`;
  } else if (subTab === "mobile") {
    const tokStr = cfg && cfg.token ? String(cfg.token) : "";
    const isPermTok = tokStr.startsWith("ghp_") || tokStr.startsWith("github_pat_");
    const isTempCli = tokStr.startsWith("gho_");
    const permBadge = !cfg
      ? `<span class="badge amber">Desconectado</span>`
      : syncErrCode === 401
        ? `<span class="badge rose">Token Expirado (401)</span>`
        : isPermTok
          ? `<span class="badge green"> Token Permanente (não expira)</span>`
          : isTempCli
            ? `<span class="badge amber"> Token temporário gh CLI</span>`
            : `<span class="badge green">Conectado</span>`;

    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">${icon("mobile")} Celular &amp; Widget iPhone</div><div class="view-sub">Conexão persistente 4G/5G e Casinha 2D</div></div></div>
      <div class="card">
        <div class="panel-hdr"><span>Widget 2D do iPhone (Scriptable)</span><span class="badge green">3 Casas de Hogwarts</span></div>
        <div class="row-sub" style="margin-bottom:10px">Escolha Sonserina (CDHU), Grifinória (Home) ou Corvinal (Dev) em 6 cenários de Hogwarts com tarefas ao vivo e login automático ao tocar.</div>
        <button class="btn-go" style="width:100%" onclick="openWidgetModal()"> Configurar &amp; Copiar Widget 2D</button>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Conexão Nuvem (GitHub Gist)</span>${permBadge}</div>
        ${isTempCli ? `<div class="row-sub" style="color:#765420;margin-bottom:8px">Dica para nunca deslogar: no Drakars PC (aba Celular), clique em <b>Criar Token Permanente</b> e cole o token lá — depois escaneie o QR Code 1 única vez.</div>` : ""}
        <form onsubmit="pastePairingLinkForm(event)" style="margin-bottom:10px">
          <div class="row-sub" style="margin-bottom:4px">Colar Link Completo do PC (atualiza tudo com 1 toque):</div>
          <div class="form-row" style="margin-bottom:0">
            <input class="inp" id="cfgFullLink" placeholder="https://gustavohenriquemm.github.io/drakars-mobile/#gist=..." />
            <button class="btn-go" type="submit">Conectar</button>
          </div>
        </form>
        <form onsubmit="saveManualCfg(event)">
          <div class="form-row"><input class="inp" id="cfgGist" placeholder="Gist ID" value="${esc(cfg ? cfg.gistId : "")}" /></div>
          <div class="form-row"><input class="inp" id="cfgTok" type="password" placeholder="Token GitHub (ghp_ ou github_pat_)" value="${esc(cfg ? cfg.token : "")}" /></div>
          <button class="btn-go" style="width:100%" type="submit">Salvar &amp; Conectar</button>
        </form>
      </div>`;
  }

  el.innerHTML = warnHtml + bodyHtml;
  if (subTab === "home") drawStageScene(document.getElementById("sceneCanvas"), currentScene);
  if (cfg) ensureHashHasCreds(cfg);
}

function renderAll() {
  renderHeaderAndNav();
  renderMain();
}

// ---------------- Widget Modal ----------------
function populateSceneSelect(preselect) {
  const scSel = document.getElementById("wmScene");
  scSel.innerHTML = `<option value="auto"> Rotação Automática</option>` + SCENES_HP.map((s) => `<option value="${s.id}">${s.label}</option>`).join("");
  if (preselect && (preselect === "auto" || SCENES_HP.some((s) => s.id === preselect))) scSel.value = preselect;
}
function openWidgetModal() {
  document.getElementById("wmHouse").value = getHouseForMode(mode);
  populateSceneSelect("auto");
  const m = document.getElementById("widgetModal");
  m.classList.add("open"); m.setAttribute("aria-hidden", "false");
}
function openWidgetModalWithScene(sceneId) {
  document.getElementById("wmHouse").value = getHouseForMode(mode);
  populateSceneSelect(sceneId);
  const m = document.getElementById("widgetModal");
  m.classList.add("open"); m.setAttribute("aria-hidden", "false");
}
function closeWidgetModal() {
  const m = document.getElementById("widgetModal");
  m.classList.remove("open"); m.setAttribute("aria-hidden", "true");
}
function buildPersonalizedWidgetCode() {
  return fetch("./scriptable-casinha.js", { cache: "no-store" })
    .then((r) => r.text())
    .then((src) => {
      const chosenHouse = document.getElementById("wmHouse").value || "gryffindor";
      const chosenScene = document.getElementById("wmScene").value || "auto";
      const includeCreds = document.getElementById("wmIncludeCreds").checked;
      let out = src.replace(/const DEFAULT_HOUSE = ".*?";/, `const DEFAULT_HOUSE = "${chosenHouse}";`).replace(/const DEFAULT_SCENE = ".*?";/, `const DEFAULT_SCENE = "${chosenScene}";`);
      if (includeCreds && cfg && cfg.gistId && cfg.token) {
        out = out.replace(/const GIST_ID = ".*?";/, `const GIST_ID = "${cfg.gistId}";`).replace(/const GITHUB_TOKEN = ".*?";/, `const GITHUB_TOKEN = "${cfg.token}";`);
      }
      return out;
    });
}
async function copyWidgetScript() {
  try {
    const code = await buildPersonalizedWidgetCode();
    document.getElementById("manualCodeBox").value = code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(code);
      showToast("Script 2D copiado! Cole no Scriptable.");
    } else {
      toggleManualCode(true); showToast("Selecione e copie o código abaixo.");
    }
  } catch { showToast("Erro ao preparar script."); }
}
async function toggleManualCode(forceShow) {
  const box = document.getElementById("manualCodeBox");
  if (!box.value) { try { box.value = await buildPersonalizedWidgetCode(); } catch {} }
  if (forceShow) box.classList.add("show"); else box.classList.toggle("show");
}
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

// Live local 1-second timer tick while viewing timers tab
setInterval(() => {
  if (!data || !Array.isArray(data.timers) || subTab !== "timers") return;
  let dirty = false;
  for (const tm of data.timers) {
    if (tm.running && tm.remainingSec > 0) {
      tm.remainingSec--;
      dirty = true;
      const el = document.getElementById("tmDisp-" + tm.id);
      if (el) el.textContent = fmtSec(tm.remainingSec);
    }
  }
  if (dirty) try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch {}
}, 1000);

cfg = readConfig();
try { const c = localStorage.getItem(DATA_KEY); if (c) data = JSON.parse(c); } catch {}
evaluateAutonomousCompanion(true);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
renderAll();
if (cfg) sync(); else restoreAsyncConfig();
function syncWhenVisible() {
  if (!document.hidden && cfg) void sync();
}
document.addEventListener("visibilitychange", syncWhenVisible);
window.addEventListener("online", syncWhenVisible);
setInterval(syncWhenVisible, 15000);
setInterval(() => {
  if (document.hidden || reaction !== "idle") return;
  evaluateAutonomousCompanion(false);
  renderHeaderAndNav();
  if (subTab === "home") renderMain();
}, 25000);
