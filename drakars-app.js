// ============================================================================
// DRAKARS MOBILE — 1:1 PC Feature Parity App (All 21 Modules + 2D Companion)
// ============================================================================

const CFG_KEY = "drakars_cloud_cfg", COOKIE_CFG_KEY = "drakars_cloud_cfg_v1", IDB_NAME = "drakars_persist_db", CACHE_CFG_NAME = "drakars-persist-cfg-v1";
const DATA_KEY = "drakars_cloud_data", MOD_KEY = "drakars_mob_mod", SCENE_KEY = "drakars_mob_scene";
const BANK_COLORS = { nubank:"#820AD1", itau:"#EC7000", bradesco:"#CC092F", santander:"#EC0000", bb:"#FFCC00", caixa:"#005CA9", inter:"#FF7A00", c6:"#27272A", btg:"#001E62", xp:"#FFD000", mercadopago:"#009EE3", picpay:"#21C25E", pagbank:"#00A868", sicredi:"#3FA110", sicoob:"#003641", wise:"#9FE870", nomad:"#C9A227" };

const THEMES = {
  work: {
    label: "Trabalho CDHU", badge: "💼 Trabalho CDHU",
    sub: "Sistemas CDHU, produtividade & Meu PC",
    ambient: "radial-gradient(ellipse 85% 55% at 50% -12%, rgba(126,232,35,.16), rgba(16,185,129,.05) 48%, transparent 74%)",
    sidebarWash: "radial-gradient(circle at 50% 0%, rgba(126,232,35,.16), transparent 68%)",
    wave: "linear-gradient(110deg, transparent 0%, rgba(126,232,35,.26) 45%, rgba(16,185,129,.16) 55%, transparent 100%)",
    indBg: "linear-gradient(135deg,#253816,#182C18)", indBorder: "rgba(126,232,35,.50)", indGlow: "0 0 12px rgba(126,232,35,.24)",
    activeText: "#9AF549", badgeBg: "background:#233217;border-color:rgba(126,232,35,.35);color:#9AF549",
  },
  home: {
    label: "Modo Home", badge: "🏠 Home • Casal",
    sub: "Finanças do casal, calendário, compras & Hogwarts 2D",
    ambient: "radial-gradient(ellipse 85% 55% at 50% -12%, rgba(251,113,133,.19), rgba(245,158,11,.05) 48%, transparent 74%)",
    sidebarWash: "radial-gradient(circle at 50% 0%, rgba(251,113,133,.18), transparent 68%)",
    wave: "linear-gradient(110deg, transparent 0%, rgba(251,113,133,.28) 45%, rgba(245,158,11,.18) 55%, transparent 100%)",
    indBg: "linear-gradient(135deg,#3E192D,#311B22)", indBorder: "rgba(251,113,133,.55)", indGlow: "0 0 12px rgba(251,113,133,.28)",
    activeText: "#FDA4AF", badgeBg: "background:#351A2A;border-color:rgba(251,113,133,.35);color:#FDA4AF",
  },
  dev: {
    label: "Dev Studio", badge: "🚀 Dev Studio • Sites & Leads",
    sub: "Ideias de Reels, Portfólio de sites, Contato10 & propostas",
    ambient: "radial-gradient(ellipse 85% 55% at 50% -12%, rgba(168,85,247,.22), rgba(56,189,248,.07) 48%, transparent 74%)",
    sidebarWash: "radial-gradient(circle at 50% 0%, rgba(168,85,247,.22), transparent 68%)",
    wave: "linear-gradient(110deg, transparent 0%, rgba(168,85,247,.30) 45%, rgba(56,189,248,.22) 55%, transparent 100%)",
    indBg: "linear-gradient(135deg,#321952,#1A284A)", indBorder: "rgba(168,85,247,.60)", indGlow: "0 0 14px rgba(168,85,247,.34)",
    activeText: "#D8B4FE", badgeBg: "background:#2A1842;border-color:rgba(168,85,247,.40);color:#D8B4FE",
  }
};

const SCENES_HP = [
  { id: "station", label: "🚂 Estação 9¾" },
  { id: "quidditch", label: "🧹 Quadribol" },
  { id: "classroom", label: "🧪 Sala de Aula" },
  { id: "myrtle", label: "👻 Murta Que Geme" },
  { id: "greathall", label: "🕯️ Salão Principal" },
  { id: "commonroom", label: "🔥 Sala Comunal" },
];
const SCENES_DANY = [
  { id: "dragonstone", label: "🐉 Pedra do Dragão" },
  { id: "cliffs", label: "🌅 Penhascos" },
  { id: "warroom", label: "🗺️ Mesa Estratégia" },
  { id: "chambers", label: "🕯️ Aposentos" },
];

const WORK_QUOTES = {
  dragon: ["Bom garoto, Drogon!", "Sem fogo no PC, Drogon!", "Hora do carinho!"],
  coffee: ["Pausa pro cafezinho!", "Café quentinho, Chefe!", "Mais energia pra TI!"],
  sleep: ["Zzz... sonhando com dragões...", "Só um cochilinho..."],
  patrol: ["Bebe água, Chefe!", "Tudo sob controle!", "De olho nos chamados!"],
  poke: ["Hã?! Opa, foco total!", "Pronta pra ajudar na CDHU!", "Oi Gustavo!"],
};
const HAT_QUOTES = {
  spell: ["Lumos! Ideia brilhante!", "Hmm... muita ambição!", "Magia nos projetos!"],
  coffee: ["Chá flutuante!", "Cafezinho mágico!", "Energia bruxa!"],
  sleep: ["Zzz... Hogwarts dormindo...", "Só um cochilinho..."],
  patrol: ["Bebe água, Chefe!", "Qual casa hoje?", "De olho nas metas!"],
  poke: ["Grifinória na produtividade!", "Não me aperte, humano!", "Expresso 9¾ esperando!"],
};

const REEL_ORDER = ["ideia", "roteiro", "gravando", "editando", "postado"];
const REEL_META = {
  ideia: { lbl: "💡 Ideia", cls: "sky" },
  roteiro: { lbl: "📝 Roteiro", cls: "purple" },
  gravando: { lbl: "🎬 Gravando", cls: "rose" },
  editando: { lbl: "✂️ Editando", cls: "amber" },
  postado: { lbl: "🚀 Postado", cls: "green" },
};
const LEAD_ORDER = ["novo", "contato", "proposta", "fechado", "perdido"];
const LEAD_META = {
  novo: { lbl: "🆕 Novo", cls: "sky" },
  contato: { lbl: "💬 Em contato", cls: "amber" },
  proposta: { lbl: "📄 Proposta", cls: "purple" },
  fechado: { lbl: "✅ Fechado", cls: "green" },
  perdido: { lbl: "❌ Perdido", cls: "rose" },
};

let cfg = null, data = null, mode = "work", subTab = "home", activity = "patrol", reaction = "idle";
let currentScene = "station", customBubble = "", startledTimer = null, localMsgs = [];
let uiState = {
  reelFilter: "all", reelForm: false, reelEditId: null, reelExpanded: {},
  leadFilter: "all", leadForm: false, leadEditId: null,
  projCat: "Todos", projSearch: "", projForm: false, projExpanded: {},
  snipSearch: "", snipForm: false, snipEditId: null,
  clipSearch: "", galSearch: "", shopCat: "Todos",
  routineForm: false, sysForm: false,
};

function getParam(k) { return new URLSearchParams(location.search).get(k); }
const pPet = getParam("pet"), pScene = getParam("scene"), pTab = getParam("tab");
if (pPet === "dany") mode = "work";
else if (pPet === "hat") mode = localStorage.getItem(MOD_KEY) === "dev" ? "dev" : "home";
else mode = localStorage.getItem(MOD_KEY) || "work";
if (pScene && [...SCENES_HP, ...SCENES_DANY].some((s) => s.id === pScene)) currentScene = pScene;
else currentScene = localStorage.getItem(SCENE_KEY) || (mode === "work" ? "dragonstone" : "station");
if (pTab) subTab = pTab;

function getPetForMode(m) { return m === "work" ? "dany" : "hat"; }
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
function saveCookieCfg(next) {
  try { document.cookie = COOKIE_CFG_KEY + "=" + encodeURIComponent(JSON.stringify(next)) + "; max-age=31536000; path=/; SameSite=Lax"; } catch {}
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
  try { if ("caches" in window) caches.open(CACHE_CFG_NAME).then((c) => c.put("/__drakars_cfg", new Response(JSON.stringify(next)))).catch(() => {}); } catch {}
}
function ensureHashHasCreds(next) {
  if (!next || !next.gistId || !next.token) return;
  if (!location.hash.includes("gist=")) {
    try { history.replaceState(null, "", location.pathname + location.search + "#gist=" + encodeURIComponent(next.gistId) + "&token=" + encodeURIComponent(next.token)); } catch {}
  }
  const hash = "#gist=" + encodeURIComponent(next.gistId) + "&token=" + encodeURIComponent(next.token);
  document.querySelectorAll("a[data-keep-hash]").forEach((a) => {
    a.setAttribute("href", a.getAttribute("href").split("#")[0] + hash);
  });
}
function readConfig() {
  const rawHash = location.hash && location.hash.length > 1 ? location.hash.slice(1) : "";
  const rawSearch = location.search && location.search.length > 1 ? location.search.slice(1) : "";
  for (const src of [rawHash, rawSearch]) {
    if (!src) continue;
    const p = new URLSearchParams(src);
    const gistId = (p.get("gist") || "").trim(), token = (p.get("token") || "").trim();
    if (gistId && token) {
      const next = { gistId, token };
      persistAllStores(next);
      ensureHashHasCreds(next);
      return next;
    }
  }
  let saved = null;
  try {
    const ls = JSON.parse(localStorage.getItem(CFG_KEY) || "null");
    if (ls && ls.gistId && ls.token) saved = ls;
  } catch {}
  if (!saved) saved = readCookieCfg();
  if (saved) { persistAllStores(saved); ensureHashHasCreds(saved); return saved; }
  return null;
}
async function restoreAsyncConfig() {
  let found = null;
  try {
    if (window.indexedDB) {
      found = await new Promise((resolve) => {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains("cfg")) req.result.createObjectStore("cfg"); };
        req.onerror = () => resolve(null);
        req.onsuccess = () => {
          try {
            const g = req.result.transaction("cfg", "readonly").objectStore("cfg").get("creds");
            g.onsuccess = () => resolve(g.result && g.result.gistId && g.result.token ? g.result : null);
            g.onerror = () => resolve(null);
          } catch { resolve(null); }
        };
      });
    }
  } catch {}
  if (!found && "caches" in window) {
    try {
      const c = await caches.open(CACHE_CFG_NAME);
      const r = await c.match("/__drakars_cfg");
      if (r) { const p = await r.json(); if (p && p.gistId && p.token) found = p; }
    } catch {}
  }
  if (found) { cfg = found; persistAllStores(found); ensureHashHasCreds(found); await sync(); }
}

async function fetchGist() {
  if (!cfg) return null;
  const r = await fetch("https://api.github.com/gists/" + cfg.gistId, { cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + cfg.token } });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const g = await r.json();
  const txt = g.files && g.files["drakars-sync.json"] && g.files["drakars-sync.json"].content;
  return txt ? JSON.parse(txt) : null;
}
async function patchGist(nextData) {
  const r = await fetch("https://api.github.com/gists/" + cfg.gistId, {
    method: "PATCH",
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + cfg.token, "Content-Type": "application/json" },
    body: JSON.stringify({ files: { "drakars-sync.json": { content: JSON.stringify(nextData, null, 2) } } })
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
}
async function sync() {
  if (!cfg) { renderAll(); return; }
  try {
    const remote = await fetchGist();
    if (remote) { data = remote; try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch {} }
  } catch {}
  renderAll();
}
async function pushOp(type, payload, mutateLocal, toastMsg) {
  if (!cfg) { showToast("Conecte na aba Celular (QR Code ou Token)"); return; }
  const fresh = (await fetchGist().catch(() => null)) || data || {};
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

// ---------------- Exact PC 2D SVG Renderer ----------------
function renderCompanionSvg(size, wsMode, act, react, uid) {
  const isHat = wsMode === "home" || wsMode === "dev";
  const isDev = wsMode === "dev";
  const isAsleep = act === "sleep" && react === "idle";
  const startled = react === "startled";
  const svgW = Math.round(size * 1.14), svgH = size;
  const motionCls = startled ? "avatar-startled-jump" : isAsleep ? "avatar-sleep-breathe" : act === "coffee" ? "companion-coffee-sip" : act === "dragon" ? "companion-dragon-play" : act === "spell" ? "avatar-magic-pulse" : isHat ? "sorting-hat-hop" : "daenerys-bob";

  if (isHat) {
    const glowColor = isDev ? "#C084FC" : "#F59E0B", ribbonPrimary = isDev ? "#7C3AED" : "#BE123C", ribbonTrim = isDev ? "#38BDF8" : "#FBBF24";
    const cone = isAsleep ? "M21 63L26 39C28 31 38 28 53 31C58 32 62 36 58 41C55 44 50 42 49 47L59 63C49 65.5 31 65.5 21 63Z" : "M21 63L26 36C27 25 35 15 46 9C52 6 58 8 55 15C53 19 48 22 50 29L59 63C49 65.5 31 65.5 21 63Z";
    const brows = startled ? `<path d="M27 33.5Q32.5 29 38 34" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/><path d="M53 33.5Q47.5 29 42 34" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/>` : `<path d="M27.5 36.5C32 38.8 35.5 40.5 39 39" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/><path d="M52.5 36.5C48 38.8 44.5 40.5 41 39" stroke="#221005" stroke-width="2.8" stroke-linecap="round"/>`;
    const eyes = isAsleep ? `<g stroke="#1E0E04" stroke-width="2.1" stroke-linecap="round"><path d="M30 43Q33.5 45.5 37 43"/><path d="M43 43Q46.5 45.5 50 43"/></g>` : startled ? `<g><circle cx="33.5" cy="41.5" r="4" fill="#FFF" stroke="#180C04" stroke-width="1"/><circle cx="46.5" cy="41.5" r="4" fill="#FFF" stroke="#180C04" stroke-width="1"/><circle cx="33.5" cy="41.5" r="1.5" fill="#180C04"/><circle cx="46.5" cy="41.5" r="1.5" fill="#180C04"/></g>` : `<g class="drakars-eye-blink"><ellipse cx="33.5" cy="41.8" rx="2.8" ry="2.3" fill="#180C04"/><ellipse cx="46.5" cy="41.8" rx="2.8" ry="2.3" fill="#180C04"/><ellipse cx="33.5" cy="41.8" rx="1.6" ry="1.4" fill="${glowColor}"/><ellipse cx="46.5" cy="41.8" rx="1.6" ry="1.4" fill="${glowColor}"/><circle cx="34.1" cy="41.2" r="0.6" fill="#FFF"/><circle cx="47.1" cy="41.2" r="0.6" fill="#FFF"/></g>`;
    const mouth = startled ? `<ellipse cx="40" cy="51.5" rx="4.2" ry="4.6" fill="#1D0E05" stroke="#2E1809" stroke-width="1.2"/>` : isAsleep ? `<circle cx="40" cy="51" r="2.2" fill="#1D0E05"/>` : `<path d="M29 49.5C34 53.5 46 53.5 51 49.5C47 56 33 56 29 49.5Z" fill="#1D0E05" stroke="#2E1809" stroke-width="1.1"/>`;
    const prop = act === "spell" && !isAsleep ? `<g><line x1="65" y1="62" x2="82" y2="38" stroke="#78350F" stroke-width="2.4" stroke-linecap="round"/><circle cx="83" cy="36" r="3" fill="${ribbonTrim}"/><path d="M74 22L75.5 25.5L79 27L75.5 28.5L74 32L72.5 28.5L69 27L72.5 25.5Z" fill="${ribbonTrim}" class="sorting-sparkle"/><path d="M84 48L85.2 50.5L87.8 51.5L85.2 52.5L84 55L82.8 52.5L80.2 51.5L82.8 50.5Z" fill="#FDE68A" class="sorting-sparkle"/></g>` : act === "coffee" && !isAsleep ? `<g><rect x="69" y="50" width="14" height="12" rx="3" fill="#FFFBEB" stroke="#D97706" stroke-width="1.2"/><path d="M83 53C87 53 87 59 83 59" stroke="#FDE68A" stroke-width="1.8" fill="none"/><rect x="71" y="51.5" width="10" height="2.4" rx="1" fill="#78350F"/><path d="M73 46Q75 42 73 39" stroke="#E2E8F0" stroke-width="1.3" stroke-linecap="round" class="coffee-steam"/><path d="M78 46Q80 42 78 39" stroke="#E2E8F0" stroke-width="1.3" stroke-linecap="round" class="coffee-steam"/></g>` : "";
    const zzz = isAsleep ? `<g fill="#E2E8F0" font-family="sans-serif" font-weight="800" class="sleep-zzz"><text x="65" y="25" font-size="8">z</text><text x="72" y="19" font-size="10" opacity=".9">Z</text></g>` : "";
    return `<svg width="${svgW}" height="${svgH}" viewBox="0 0 96 84" fill="none" class="${motionCls}"><defs><linearGradient id="hl${uid}" x1="18" y1="10" x2="62" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#9C6635"/><stop offset="50%" stop-color="#663D1B"/><stop offset="100%" stop-color="#2B1608"/></linearGradient><linearGradient id="hb${uid}" x1="10" y1="64" x2="72" y2="75" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#3B210E"/><stop offset="50%" stop-color="#7A4C24"/><stop offset="100%" stop-color="#281407"/></linearGradient></defs><ellipse cx="40" cy="75" rx="26" ry="5" fill="#000" opacity=".45"/><path d="M11 66C20 58 60 58 69 66C63 74.5 17 74.5 11 66Z" fill="url(#hb${uid})" stroke="#241206" stroke-width="1.5"/><path d="M16 66.5C28 62 52 62 64 66.5" stroke="#9E6A3A" stroke-width="1.2" stroke-linecap="round" opacity=".55"/><path d="${cone}" fill="url(#hl${uid})" stroke="#241206" stroke-width="1.5" stroke-linejoin="round"/><path d="M22.2 57.5C32 60 48 60 57.8 57.5L59 62C48 64.5 32 64.5 21 62Z" fill="${ribbonPrimary}"/><path d="M22 58C32 60.4 48 60.4 58 58" stroke="${ribbonTrim}" stroke-width="1.3" stroke-linecap="round"/><path d="M35 20L40 24M37 26L42 22" stroke="#D4AA7D" stroke-width="1.1" stroke-linecap="round" opacity=".7"/><rect x="44" y="29" width="7" height="5.5" rx="1.2" transform="rotate(14 44 29)" fill="#6E4420" stroke="#3B210E" stroke-width="0.9"/>${brows}${eyes}${mouth}${prop}${zzz}</svg>`;
  }

  const showDragon = act === "dragon" && !isAsleep, showCoffee = act === "coffee" && !isAsleep;
  const leftArm = startled ? "M23 39L11 32C10 31 10.5 29 12 29.5L25 36Z" : "M23 39L16 52C15 53.5 16 55 17.5 55C18.8 55 19.6 54.3 20.5 53L26 43Z";
  const rightArm = startled ? "M45 39L57 32C58 31 57.5 29 56 29.5L43 36Z" : showDragon || showCoffee ? "M45 39L58 45C59.5 45.8 59.5 48 58 48.5C56.8 49 55.8 48.6 54.5 48L43 43Z" : "M45 39L52 52C53 53.5 52 55 50.5 55C49.2 55 48.4 54.3 47.5 53L42 43Z";
  const eyes = isAsleep ? `<g stroke="#334155" stroke-width="1.6" stroke-linecap="round"><path d="M26.8 24Q29.2 26 31.6 24"/><path d="M36.4 24Q38.8 26 41.2 24"/></g>` : startled ? `<g><circle cx="29.2" cy="23.5" r="2.9" fill="#FFF" stroke="#1E293B" stroke-width=".7"/><circle cx="38.8" cy="23.5" r="2.9" fill="#FFF" stroke="#1E293B" stroke-width=".7"/><circle cx="29.2" cy="23.5" r="1.2" fill="#0F172A"/><circle cx="38.8" cy="23.5" r="1.2" fill="#0F172A"/></g>` : `<g class="drakars-eye-blink"><ellipse cx="29.2" cy="23.6" rx="2.1" ry="2.4" fill="#8B5CF6"/><ellipse cx="38.8" cy="23.6" rx="2.1" ry="2.4" fill="#8B5CF6"/><circle cx="29.2" cy="23.8" r="1" fill="#1E1B4B" opacity=".65"/><circle cx="38.8" cy="23.8" r="1" fill="#1E1B4B" opacity=".65"/><circle cx="29.9" cy="22.8" r=".7" fill="#FFF"/><circle cx="39.5" cy="22.8" r=".7" fill="#FFF"/><path d="M26.8 22.1Q29.2 21 31.6 22.1" stroke="#1E293B" stroke-width="1" stroke-linecap="round"/><path d="M36.4 22.1Q38.8 21 41.2 22.1" stroke="#1E293B" stroke-width="1" stroke-linecap="round"/></g>`;
  const prop = showDragon ? `<g><path d="M68 48L59 35L69 40Z" fill="#991B1B" stroke="#450A0A" stroke-width=".9" class="dragon-wing-l"/><path d="M78 48L89 35L81 42Z" fill="#DC2626" stroke="#450A0A" stroke-width=".9" class="dragon-wing-r"/><path d="M80 61C87 62 91 57 88 53L91 51L89 55" stroke="#18181B" stroke-width="2.4" stroke-linecap="round" fill="none"/><ellipse cx="73" cy="57" rx="8" ry="6.5" fill="#18181B" stroke="#3F3F46" stroke-width=".9"/><ellipse cx="72" cy="58" rx="4.5" ry="4" fill="#7F1D1D" opacity=".85"/><path d="M67 43L64 38L69 41Z" fill="#27272A"/><path d="M75 43L78 38L77 42Z" fill="#27272A"/><ellipse cx="71" cy="46.5" rx="6.2" ry="5" fill="#18181B" stroke="#3F3F46" stroke-width=".9"/><circle cx="69" cy="46" r="1.5" fill="#F59E0B"/><circle cx="69" cy="46" r=".6" fill="#000"/><circle cx="61" cy="47" r="1.8" fill="#FB923C" class="sorting-sparkle"/></g>` : showCoffee ? `<g><rect x="57" y="46" width="12" height="11" rx="2.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1"/><path d="M69 49C72.5 49 72.5 54 69 54" stroke="#E2E8F0" stroke-width="1.5" fill="none"/><rect x="58.5" y="47.2" width="9" height="2.2" rx="1" fill="#78350F"/><path d="M60.5 43Q62.5 39.5 60.5 36" stroke="#E2E8F0" stroke-width="1.2" stroke-linecap="round" class="coffee-steam"/><path d="M65 43Q67 39.5 65 36" stroke="#E2E8F0" stroke-width="1.2" stroke-linecap="round" class="coffee-steam"/></g>` : "";
  const zzz = isAsleep ? `<g fill="#E2E8F0" font-family="sans-serif" font-weight="800" class="sleep-zzz"><text x="58" y="22" font-size="8">z</text><text x="65" y="16" font-size="10" opacity=".9">Z</text></g>` : "";
  return `<svg width="${svgW}" height="${svgH}" viewBox="0 0 96 84" fill="none" class="${motionCls}"><defs><linearGradient id="ds${uid}" x1="26" y1="14" x2="42" y2="34" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFE8D6"/><stop offset="100%" stop-color="#F5CBB0"/></linearGradient><linearGradient id="dh${uid}" x1="18" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFF"/><stop offset="55%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient><linearGradient id="dc${uid}" x1="20" y1="36" x2="46" y2="66" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#334155"/><stop offset="50%" stop-color="#1E293B"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs><ellipse cx="34" cy="76" rx="18" ry="3.8" fill="#000" opacity=".4"/><path d="M21 37C13 46 11 60 14 70L28 67L25 38Z" fill="#991B1B"/><path d="M47 37C54 46 55 60 51 69L40 66L42 38Z" fill="#7F1D1D"/><path d="M18 20C14 29 14 44 19 52H49C54 44 54 29 50 20Z" fill="url(#dh${uid})"/><rect x="26" y="61" width="5.5" height="12" rx="2.6" fill="#0F172A"/><rect x="25" y="70" width="7.5" height="4.8" rx="2.4" fill="#020617"/><rect x="36.5" y="61" width="5.5" height="12" rx="2.6" fill="#0F172A"/><rect x="35.5" y="70" width="7.5" height="4.8" rx="2.4" fill="#020617"/><path d="${leftArm}" fill="#1E293B"/><circle cx="${startled ? 11.5 : 17.5}" cy="${startled ? 30.5 : 54}" r="2.5" fill="#FFE4D1"/><path d="M23 37C28 34.5 40 34.5 45 37L49 63C42 65 26 65 19 63L23 37Z" fill="url(#dc${uid})" stroke="#475569" stroke-width="1"/><path d="M24 38L43 52L41 55L22 41Z" fill="#CBD5E1" opacity=".88"/><path d="M27 36Q34 41 41 36" stroke="#B91C1C" stroke-width="2.8" stroke-linecap="round" fill="none"/><circle cx="38.5" cy="48.5" r="2.6" fill="#F59E0B" stroke="#FEF3C7" stroke-width=".6"/><rect x="23.5" y="51" width="21" height="2.4" rx="1.2" fill="#94A3B8"/><path d="${rightArm}" fill="#1E293B"/><circle cx="${startled ? 56.5 : showDragon || showCoffee ? 57.5 : 50.5}" cy="${startled ? 30.5 : showDragon || showCoffee ? 47 : 54}" r="2.5" fill="#FFE4D1"/><rect x="31" y="31.5" width="6" height="6" rx="2.2" fill="#F5CBB0"/><circle cx="34" cy="23.5" r="11.2" fill="url(#ds${uid})"/><path d="M22.5 22C22.5 14.5 27.5 10.5 34 10.5C40.5 10.5 45.5 14.5 45.5 22C43 16.5 38.5 15 34 15C29.5 15 25 16.5 22.5 22Z" fill="url(#dh${uid})"/><path d="M23.8 18C27 14.8 31 14 34 14C37 14 41 14.8 44.2 18" stroke="#CBD5E1" stroke-width="2.1" stroke-dasharray="2.5 1.8" stroke-linecap="round"/><path d="M22.5 21C20 27 20.5 35 23 41" stroke="#F1F5F9" stroke-width="3.4" stroke-linecap="round"/><path d="M45.5 21C48 27 47.5 35 45 41" stroke="#F1F5F9" stroke-width="3.4" stroke-linecap="round"/><path d="M26.8 20.4Q29.2 19 31.8 20.3" stroke="#64748B" stroke-width="1.35" stroke-linecap="round"/><path d="M36.2 20.3Q38.8 19 41.2 20.4" stroke="#64748B" stroke-width="1.35" stroke-linecap="round"/>${eyes}<circle cx="26" cy="26.5" r="1.6" fill="#FDA4AF" opacity=".48"/><circle cx="42" cy="26.5" r="1.6" fill="#FDA4AF" opacity=".48"/><path d="M31.3 28.1Q34 30 36.7 28.1" stroke="#B95C5C" stroke-width="1.3" stroke-linecap="round"/>${prop}${zzz}</svg>`;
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
    ["#0F172A", "#1E3A8A", "#2563EB", "#38BDF8", "#FDE68A"].forEach((c, i) => fRect(0, i * 22, W, 23, c));
    fOval(360, 14, 24, 24, "#FEF08A", .9);
    [[26, "#B91C1C", "#FBBF24"], [110, "#15803D", "#CBD5E1"], [194, "#1D4ED8", "#D97706"], [280, "#CA8A04", "#18181B"]].forEach(([x, c, tr]) => {
      fRect(x, 68, 28, 40, c); fRect(x, 76, 28, 5, tr); fPoly([[x - 2, 68], [x + 14, 50], [x + 30, 68]], "#451A03");
      sLine(x + 14, 40, x + 14, 52, 1.5, "#FDE68A"); fPoly([[x + 14, 40], [x + 27, 44], [x + 14, 48]], c);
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
    fRect(242, 82, 30, 11, "#DC2626"); ctx.fillStyle = "#FDE68A"; ctx.font = "bold 9px sans-serif"; ctx.fillText("5972", 246, 91);
    [252, 290, 334, 378].forEach((rx) => fOval(rx, 100, 16, 16, "#18181B"));
    sLine(260, 108, 386, 108, 2.5, "#FACC15");
  } else if (sceneId === "greathall") {
    ["#090D1A", "#1E1B4B", "#312E81", "#1E293B"].forEach((c, i) => fRect(0, i * 30, W, 31, c));
    [[26, 14], [74, 9], [132, 18], [210, 11], [280, 15], [340, 9], [402, 16]].forEach(([x, y]) => fOval(x, y, 2.5, 2.5, "#FEF9C3"));
    archWin(24, 20, 48, 78, "#334155", "#312E81", "#4C1D95"); archWin(388, 20, 48, 78, "#334155", "#312E81", "#4C1D95");
    [[118, "#B91C1C", "#FBBF24"], [174, "#15803D", "#CBD5E1"], [252, "#1D4ED8", "#F59E0B"], [308, "#CA8A04", "#18181B"]].forEach(([bx, c1, c2]) => { fRect(bx, 24, 22, 42, c1); fRect(bx + 7, 24, 8, 42, c2); fPoly([[bx, 66], [bx + 11, 76], [bx + 22, 66]], c1); });
    [94, 158, 230, 290, 362].forEach((cx, i) => candle(cx, 14 + (i % 2) * 6, 13));
    fRect(0, 114, W, H - 114, "#27272A"); fPoly([[48, 128], [412, 128], [430, 154], [30, 154]], "#5C3A21", .85);
  } else if (sceneId === "commonroom") {
    bricks("#2D161A", "#1C0D10", 6, W, 114); fRect(0, 114, W, H - 114, "#3B2316");
    archWin(358, 18, 52, 72, "#4A2C20", "#090D16", "#1E293B");
    fRect(32, 48, 96, 68, "#44403C"); fRect(46, 70, 68, 46, "#1C1917"); fOval(24, 62, 112, 72, "#FB923C", .24);
    fPoly([[56, 116], [68, 82], [80, 116]], "#EA580C"); fPoly([[74, 116], [86, 78], [98, 116]], "#F97316"); fPoly([[66, 116], [78, 90], [90, 116]], "#FDE047");
    fRect(26, 44, 108, 6, "#78350F"); candle(46, 31, 13); candle(112, 31, 13);
    fOval(166, 120, 200, 32, "#7F1D1D", .95); sOval(172, 124, 188, 24, 2, "#D97706", .85);
  } else if (sceneId === "dragonstone") {
    bricks("#18181B", "#09090B", 6, W, 114); fRect(0, 114, W, H - 114, "#27272A");
    archWin(28, 18, 54, 76, "#27272A", "#0F172A", "#334155");
    fRect(364, 20, 34, 64, "#7F1D1D"); sRect(368, 24, 26, 56, 1, "#F59E0B", .65); fOval(373, 38, 16, 16, "#DC2626");
    fPoly([[292, 114], [316, 114], [310, 90], [298, 90]], "#3F3F46"); fOval(282, 66, 44, 44, "#F97316", .25);
    fPoly([[296, 90], [304, 68], [312, 90]], "#FB923C"); fPoly([[299, 90], [304, 76], [309, 90]], "#FEF08A");
    fOval(120, 122, 220, 30, "#450A0A", .85);
  } else if (sceneId === "cliffs") {
    ["#1E1B4B", "#7C2D12", "#EA580C", "#F59E0B", "#FDE68A"].forEach((c, i) => fRect(0, i * 20, W, 21, c));
    fOval(294, 48, 36, 36, "#FEF08A", .9); fRect(0, 92, W, 46, "#0F172A");
    sLine(180, 104, 310, 104, 1.5, "#FB923C", .55); sLine(230, 112, 370, 112, 1.5, "#FDE047", .4);
    fPoly([[230, 28], [244, 23], [252, 30]], "#18181B", .85); fPoly([[270, 38], [284, 33], [290, 40]], "#18181B", .8);
    fPoly([[0, H], [0, 102], [160, 116], [310, 130], [W, 136], [W, H]], "#1C1917");
    fPoly([[360, 92], [374, 56], [388, 92]], "#1E293B", .9);
  } else if (sceneId === "warroom") {
    bricks("#1E293B", "#0F172A", 6, W, 114); fRect(0, 114, W, H - 114, "#2E2018");
    fRect(32, 46, 96, 5, "#5C3A21"); fRect(42, 32, 24, 12, "#FEF3C7"); fRect(74, 34, 26, 10, "#FDE68A"); candle(392, 24, 18, "#7EE823");
    fPoly([[60, 122], [390, 122], [416, 154], [42, 154]], "#451A03"); fPoly([[76, 126], [374, 126], [394, 148], [60, 148]], "#D97706", .35);
    fOval(210, 132, 18, 9, "#7EE823"); fOval(264, 136, 16, 8, "#F87171");
  } else {
    fRect(0, 0, W, 114, "#1E142B"); fRect(0, 114, W, H - 114, "#2C1D1A");
    archWin(188, 16, 74, 80, "#3B2838", "#060913", "#1E1B4B");
    fRect(174, 14, 16, 88, "#7F1D1D"); fRect(260, 14, 16, 88, "#7F1D1D");
    fOval(124, 122, 216, 30, "#881337", .92); sOval(130, 125, 204, 24, 2, "#FBBF24", .75); candle(368, 74, 18);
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
    { id: "chat", ico: "💬", lbl: "Conversa" },
    { id: "memory", ico: "🧠", lbl: "Memória", badge: (d.memories || []).length || undefined },
    { id: "music", ico: "🎵", lbl: "Música" },
    { id: "mobile", ico: "📱", lbl: "Celular & Widget", badge: cfg ? "ON" : undefined },
    { id: "mypc", ico: "💻", lbl: "Meu PC" },
  ];

  if (m === "work") {
    return [
      { id: "home", ico: "🏠", lbl: "Início" },
      { id: "systems", ico: "🖥️", lbl: "Sistemas CDHU", badge: syss.length ? `${sysOn}/${syss.length}` : undefined },
      { id: "tasks", ico: "☑️", lbl: "Tarefas", badge: pendTasks || undefined },
      { id: "snippets", ico: "✉️", lbl: "Textos", badge: (d.snippets || []).length || undefined },
      { id: "clipboard", ico: "📋", lbl: "Copiados", badge: (d.clipboard || []).length || undefined },
      { id: "routines", ico: "⚡", lbl: "Rotinas", badge: (d.routines || []).length || undefined },
      { id: "reminders", ico: "🔔", lbl: "Lembretes", badge: activeRems || undefined },
      { id: "timers", ico: "⏱️", lbl: "Timers", badge: runTimers || undefined },
      ...commonTail,
    ];
  }
  if (m === "home") {
    return [
      { id: "home", ico: "🏠", lbl: "Início" },
      { id: "calendar", ico: "📅", lbl: "Calendário", badge: monthEv || undefined },
      { id: "finance", ico: "💰", lbl: "Financeiro", badge: unpaidBills ? `${unpaidBills}!` : undefined },
      { id: "shopping", ico: "🛒", lbl: "Compras", badge: pendShop || undefined },
      { id: "tasks", ico: "☑️", lbl: "Tarefas", badge: pendTasks || undefined },
      { id: "reminders", ico: "🔔", lbl: "Lembretes", badge: activeRems || undefined },
      { id: "habits", ico: "💧", lbl: "Hábitos", badge: habs.length ? `${habsDone}/${habs.length}` : undefined },
      { id: "timers", ico: "⏱️", lbl: "Timers", badge: runTimers || undefined },
      ...commonTail,
    ];
  }
  return [
    { id: "home", ico: "🏠", lbl: "Início" },
    { id: "leads", ico: "👥", lbl: "Contato10 & Leads", badge: actLeads || undefined },
    { id: "reels", ico: "🎬", lbl: "Ideias de Reels", badge: actReels || undefined },
    { id: "projects", ico: "📁", lbl: "Portfólio", badge: (d.projects || []).length || undefined },
    { id: "gallery", ico: "🖼️", lbl: "Galeria Sites", badge: (d.gallery || []).length || undefined },
    { id: "snippets", ico: "✉️", lbl: "Propostas & Textos", badge: (d.snippets || []).length || undefined },
    { id: "tasks", ico: "☑️", lbl: "Tarefas Dev", badge: pendTasks || undefined },
    { id: "reminders", ico: "🔔", lbl: "Lembretes", badge: activeRems || undefined },
    { id: "timers", ico: "⏱️", lbl: "Timers", badge: runTimers || undefined },
    ...commonTail,
  ];
}

function getBottomTabsForMode(m) {
  if (m === "home") return [["home", "🏠 Início"], ["finance", "💰 Azul"], ["calendar", "📅 Agenda"], ["shopping", "🛒 Compras"], ["tasks", "☑️ Tarefas"]];
  if (m === "dev") return [["home", "🏠 Início"], ["reels", "🎬 Reels"], ["leads", "👥 Leads"], ["projects", "📁 Sites"], ["snippets", "✉️ Textos"]];
  return [["home", "🏠 Início"], ["tasks", "☑️ Tarefas"], ["systems", "🖥️ CDHU"], ["snippets", "✉️ Textos"], ["mypc", "💻 Meu PC"]];
}

// ---------------- Companion & Drawer Actions ----------------
function setMode(next) {
  const prev = mode;
  mode = next;
  localStorage.setItem(MOD_KEY, next);
  if (prev !== next) {
    const sw = document.getElementById("waveSweep");
    sw.style.background = THEMES[next].wave;
    sw.classList.remove("play");
    void sw.offsetWidth;
    sw.classList.add("play");
    currentScene = next === "work" ? "dragonstone" : "station";
    localStorage.setItem(SCENE_KEY, currentScene);
    activity = "patrol";
    customBubble = "";
  }
  const nav = getModuleNavItems(mode);
  if (!nav.some((n) => n.id === subTab)) subTab = "home";
  renderAll();
}
function setSubTab(t) {
  subTab = t;
  closeDrawer();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function openDrawer() {
  document.getElementById("drawerBg").classList.add("open");
  document.getElementById("sidebarDrawer").classList.add("open");
}
function closeDrawer() {
  document.getElementById("drawerBg").classList.remove("open");
  document.getElementById("sidebarDrawer").classList.remove("open");
}
function selectScene(id) {
  currentScene = id;
  localStorage.setItem(SCENE_KEY, id);
  const found = [...SCENES_HP, ...SCENES_DANY].find((s) => s.id === id);
  customBubble = found ? `Explorando: ${found.label}` : "";
  renderAll();
}
function triggerActivity(next) {
  activity = next === "special" ? (mode === "work" ? "dragon" : "spell") : next;
  reaction = "idle";
  const pool = mode === "work" ? WORK_QUOTES : HAT_QUOTES;
  const list = pool[activity] || pool.patrol;
  customBubble = list[Math.floor(Math.random() * list.length)];
  renderHeaderAndNav();
  renderMain();
}
function pokeCompanion() {
  reaction = "startled";
  const pool = mode === "work" ? WORK_QUOTES.poke : HAT_QUOTES.poke;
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
  const icon = document.getElementById("habIco").value.trim() || "✨";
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
    cfg = { gistId: g, token: t };
    persistAllStores(cfg);
    ensureHashHasCreds(cfg);
    sync();
    showToast("Conectado! Sincronizando...");
  }
}

// ---------------- Render Header, Drawer & Tabs ----------------
function renderHeaderAndNav() {
  const t = THEMES[mode];
  document.getElementById("ambientWash").style.background = t.ambient;
  document.getElementById("sidebarWash").style.background = t.sidebarWash;
  document.getElementById("headerAvatarBox").innerHTML = renderCompanionSvg(40, mode, activity, reaction, "hdr");

  const pcOnline = Boolean(data && data.pcLastSeenAt && (Date.now() - data.pcLastSeenAt) < 70000);
  document.getElementById("pcDot").className = "status-dot" + (pcOnline ? "" : " off");
  document.getElementById("asstName").textContent = (data && data.assistantName) || "Drakars";
  document.getElementById("statusText").textContent = pcOnline ? "Pronto • PC Online" : (cfg ? "Sincronizado • Nuvem" : "Modo Local");

  const sb = document.getElementById("sidebarBubble");
  if (customBubble && subTab !== "home") { sb.textContent = customBubble; sb.style.display = "block"; }
  else sb.style.display = "none";

  const spBtn = document.getElementById("actSpecial");
  spBtn.innerHTML = mode === "work" ? "🔥 Drogon" : "✨ Magia";
  spBtn.className = "comp-btn" + (activity === "dragon" || activity === "spell" ? " act-amber" : "");
  document.getElementById("actCoffee").className = "comp-btn" + (activity === "coffee" ? " act-amber" : "");
  document.getElementById("actNap").className = "comp-btn" + (activity === "sleep" ? " act-sky" : "");
  document.getElementById("actPatrol").className = "comp-btn" + (activity === "patrol" ? " act-green" : "");

  const lvl = (data && data.level) || 1, xp = ((data && data.xp) || 20) % 100;
  document.getElementById("lvlBadge").textContent = "Nv" + lvl;
  document.getElementById("xpFill").style.width = Math.max(10, xp) + "%";

  const idx = mode === "work" ? 0 : mode === "home" ? 1 : 2;
  const ind = document.getElementById("switchInd");
  ind.style.transform = `translateX(${idx * 100}%)`;
  ind.style.background = t.indBg;
  ind.style.borderColor = t.indBorder;
  ind.style.boxShadow = t.indGlow;
  ["work", "home", "dev"].forEach((m) => {
    document.getElementById("sw-" + m).style.color = mode === m ? THEMES[m].activeText : "rgba(255,255,255,.55)";
  });

  const modTabs = getModuleNavItems(mode);
  document.getElementById("quickTabStrip").innerHTML = modTabs.map((it) => `
    <button type="button" class="tstrip-btn ${subTab === it.id ? "act" : ""}" onclick="setSubTab('${it.id}')">
      <span>${it.ico}</span><span>${it.lbl}</span>${it.badge !== undefined ? `<span class="tstrip-badge">${esc(it.badge)}</span>` : ""}
    </button>`).join("");

  document.getElementById("drawerNav").innerHTML = modTabs.map((it) => `
    <button type="button" class="dnav-item ${subTab === it.id ? "act" : ""}" onclick="setSubTab('${it.id}')">
      <span>${it.ico} &nbsp;${it.lbl}</span>
      ${it.badge !== undefined ? `<span class="dnav-badge">${esc(it.badge)}</span>` : ""}
    </button>`).join("");

  document.getElementById("bottomNav").innerHTML = getBottomTabsForMode(mode)
    .map(([id, lbl]) => `<button class="bnav-btn ${subTab === id ? "act" : ""}" onclick="setSubTab('${id}')">${lbl}</button>`)
    .join("");
}

// ---------------- Render All 21 Views ----------------
function renderMain() {
  const el = document.getElementById("mainView");
  const t = THEMES[mode];
  const d = data || {};
  const userName = d.userName || "Gustavo", partner = d.partnerName || "Esposa";
  const today = new Date().toISOString().slice(0, 10), month = today.slice(0, 7);

  let warnHtml = "";
  if (!cfg) {
    warnHtml = `<div class="banner"><b>Sem pareamento ativo:</b> Abra a aba <button class="mini-cta" style="padding:2px 8px" onclick="setSubTab('mobile')">📱 Celular</button> para colar seu Gist/Token ou escaneie o QR Code no PC.</div>`;
  } else if (!data) {
    warnHtml = `<div class="banner">Carregando dados da nuvem...</div>`;
  } else if (!(d.pcLastSeenAt && (Date.now() - d.pcLastSeenAt) < 70000)) {
    warnHtml = `<div class="banner">PC offline agora — alterações e comandos sincronizam assim que o Drakars PC abrir.</div>`;
  }

  let bodyHtml = "";

  if (subTab === "home") {
    const scenesList = mode === "work" ? SCENES_DANY : SCENES_HP;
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
            <div class="dash-ico" style="background:rgba(244,63,94,.2);border-color:rgba(251,113,133,.4)">💰</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">Saldo (${month}) • Você & ${esc(partner)}</div>
              <div class="dash-val" style="color:${bal >= 0 ? "#9AF549" : "#F87171"}">${fmtBrl(bal)}</div>
              <div class="dash-sub"><span style="color:#9AF549">+${fmtBrl(inc)}</span> · <span style="color:#FDA4AF">-${fmtBrl(exp)}</span></div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end">
            <a class="mini-cta" style="background:rgba(244,63,94,.24);color:#FECDD3" data-keep-hash href="./financeiro.html">Espelho ↗</a>
            <a class="mini-cta" data-keep-hash href="./gasto.html">+ Gasto</a>
          </div>
        </div>
        <div class="dash-card" onclick="setSubTab('calendar')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(245,158,11,.2);border-color:rgba(245,158,11,.35)">📅</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">Próximo no Calendário</div>
              <div style="font-size:12.5px;font-weight:700">${evs.length ? esc(evs[0].date.slice(5) + " • " + evs[0].title) : "Sem eventos próximos"}</div>
            </div>
          </div>
          <button type="button" class="mini-cta" onclick="event.stopPropagation();setSubTab('shopping')">🛒 ${pendShop}</button>
        </div>
      </div>`;
    } else if (mode === "dev") {
      const leads = d.leads || [], c10 = d.contato10;
      const reels = (d.reels || []).filter((r) => r.status !== "postado");
      dashHtml = `<div class="dash-grid">
        <div class="dash-card" style="border-color:rgba(168,85,247,.32);cursor:pointer" onclick="setSubTab('leads')">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(168,85,247,.25);border-color:rgba(168,85,247,.45)">👥</div>
            <div style="min-width:0">
              <div class="dash-sub" style="margin-top:0">${c10 && c10.connected ? `Contato10 (${c10.leadsCount} leads)` : "Contato10 • Gestão Comercial"}</div>
              <div class="dash-val" style="color:#D8B4FE">${c10 && c10.connected ? fmtBrl(c10.paidSales) : leads.length + " lead(s) locais"}</div>
            </div>
          </div>
          <a class="mini-cta" style="background:linear-gradient(90deg,#7C3AED,#0EA5E9)" href="${esc((c10 && c10.url) || d.contato10Url || "https://contato10-gustavo.vercel.app")}" target="_blank" onclick="event.stopPropagation()">Contato10 ↗</a>
        </div>
        <div class="dash-card" onclick="setSubTab('reels')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(56,189,248,.2);border-color:rgba(56,189,248,.35)">🎬</div>
            <div>
              <div class="dash-sub" style="margin-top:0">Reels em Produção</div>
              <div style="font-size:13px;font-weight:700">${reels.length} ideia(s) / roteiro(s)</div>
            </div>
          </div>
          <button type="button" class="mini-cta" onclick="event.stopPropagation();setSubTab('projects')">📁 ${(d.projects || []).length} sites</button>
        </div>
      </div>`;
    } else {
      const rems = (d.reminders || []).filter((r) => r.active !== false);
      const syss = d.systems || [], onCount = syss.filter((s) => s.online).length;
      dashHtml = `<div class="dash-grid">
        <div class="dash-card" onclick="setSubTab('reminders')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(239,68,68,.2);border-color:rgba(239,68,68,.38)">🔔</div>
            <div>
              <div class="dash-val">${rems.length} <span style="font-size:11.5px;font-weight:600;color:var(--muted)">lembretes ativos</span></div>
              <div class="dash-sub">${rems.length ? esc(rems[0].title) : "Nenhum lembrete agendado"}</div>
            </div>
          </div>
          <span class="mini-cta">Abrir</span>
        </div>
        <div class="dash-card" onclick="setSubTab('systems')" style="cursor:pointer">
          <div class="dash-left">
            <div class="dash-ico" style="background:rgba(126,232,35,.16);border-color:rgba(126,232,35,.35)">🖥️</div>
            <div>
              <div class="dash-sub" style="margin-top:0">Sistemas CDHU</div>
              <div style="font-size:13px;font-weight:700">${syss.length ? `${onCount}/${syss.length} online agora` : "Aguardando sync PC"}</div>
            </div>
          </div>
          <span class="mini-cta">Ver</span>
        </div>
      </div>`;
    }

    const stageBubble = customBubble || (mode === "work" ? "De olho na CDHU & Dragões!" : activeSceneObj.label + " ✨");
    bodyHtml = `
      <div class="greet-row">
        <div>
          <h1 class="greet-title">Olá, ${esc(userName)}!</h1>
          <span class="mod-badge" style="${t.badgeBg}">${t.badge}</span>
          <div class="greet-sub">${t.sub}</div>
        </div>
      </div>

      <form class="pill-form" onsubmit="sendCommand(event)">
        <input class="pill-inp" id="cmdInp" placeholder="Escreva ou fale com ${esc(d.assistantName || "Drakars")}..." />
        <button class="circle-btn" type="submit" title="Enviar">➤</button>
        <button class="circle-btn mic-btn" id="micBtn" type="button" onclick="startVoiceInput()" title="Falar comando">🎙️</button>
      </form>

      <section class="stage-card">
        <div class="stage-wrap">
          <canvas id="sceneCanvas"></canvas>
          <div class="stage-badge-top">${activeSceneObj.label}</div>
          <button type="button" class="stage-widget-link" onclick="openWidgetModalWithScene('${activeSceneObj.id}')">Usar no Widget ↗</button>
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
          <div class="panel-hdr"><span>Mídia no PC</span><button type="button" class="expand-mini" onclick="setSubTab('music')">🎵</button></div>
          <div class="media-title">${esc(media.title)}</div>
          <div class="media-artist">${esc(media.artist)}</div>
          <div class="media-ctrls">
            <button type="button" class="m-btn" onclick="pushOp('media_control',{action:'previous'},null,'Anterior')">⏮</button>
            <button type="button" class="m-btn play" onclick="pushOp('media_control',{action:'play_pause'},null,'Play/Pause enviado')">${isPlaying ? "⏸" : "▶"}</button>
            <button type="button" class="m-btn" onclick="pushOp('media_control',{action:'next'},null,'Próxima')">⏭</button>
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
          <div class="view-title">🎬 Estúdio de Reels &amp; Ideias</div>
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
              <button class="del-btn" onclick="deleteReel('${r.id}')">🗑️</button>
            </div>
            <div class="row-sub" style="margin-top:6px"><b style="color:#E2E8F0">Gancho 3s:</b> ${esc(r.hook)}</div>
            ${r.script ? `<div class="script-box">${exp ? esc(r.script) : esc(r.script.slice(0, 140) + (r.script.length > 140 ? "..." : ""))}</div>` : ""}
            ${r.cta ? `<div class="row-sub"><b style="color:#9AF549">CTA:</b> ${esc(r.cta)}</div>` : ""}
            <div class="tag-row" style="margin-top:8px">
              <button class="mini-cta" onclick="copyText(${JSON.stringify(fullTxt)},'Roteiro copiado!')">📋 Copiar</button>
              ${r.status !== "postado" ? `<button class="mini-cta" onclick="advanceReel('${r.id}')">Avançar ➡️</button>` : ""}
              ${r.script && r.script.length > 140 ? `<button class="mini-cta" onclick="toggleReelExpand('${r.id}')">${exp ? "Recolher" : "Ver tudo"}</button>` : ""}
              <button class="mini-cta" onclick="openReelForm('${r.id}')">✏️ Editar</button>
              <button class="mini-cta" style="color:#D8B4FE" onclick="askAiReel(${JSON.stringify(r.title)})">✨ Roteiro IA</button>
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
        <div><div class="view-title">📁 Meus Projetos &amp; Portfólio</div><div class="view-sub">${projs.length} projeto(s) salvo(s) no Drakars</div></div>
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
            <button class="del-btn" onclick="deleteProject('${p.id}')">🗑️</button>
          </div>
          ${p.folderPath ? `<div class="row-sub" style="word-break:break-all">📂 ${esc(p.folderPath)}</div>` : ""}
          ${p.notes ? `<div class="row-sub">${esc(p.notes)}</div>` : ""}
          <div class="tag-row" style="margin-top:8px">
            ${p.liveUrl ? `<a class="mini-cta" style="background:rgba(168,85,247,.25);color:#E9D5FF" href="${esc(p.liveUrl)}" target="_blank">🌐 Abrir Site ↗</a>` : ""}
            ${p.repoUrl ? `<a class="mini-cta" href="${esc(p.repoUrl)}" target="_blank">🔀 GitHub ↗</a>` : ""}
            ${p.folderPath ? `<button class="mini-cta" onclick="copyText(${JSON.stringify(p.folderPath)},'Caminho copiado!')">📋 Caminho</button>` : ""}
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum projeto encontrado.</div>'}
      </div>`;
  } else if (subTab === "leads") {
    const leads = Array.isArray(d.leads) ? d.leads : [];
    const c10 = d.contato10 || {};
    const filtered = leads.filter((l) => uiState.leadFilter === "all" || l.status === uiState.leadFilter);
    const ed = uiState.leadEditId ? leads.find((l) => l.id === uiState.leadEditId) : null;
    const pipe = leads.filter((l) => l.status !== "perdido").reduce((a, b) => a + Number(b.estimatedValue || 0), 0);
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">👥 Contato10 &amp; CRM de Leads</div><div class="view-sub">Pipeline local: ${fmtBrl(pipe)}</div></div>
        <button class="btn-go btn-purple" onclick="openLeadForm()">+ Novo Lead</button>
      </div>
      <div class="card" style="border-color:rgba(168,85,247,.3)">
        <div class="panel-hdr"><span>Contato10 (${c10.connected ? "Conectado" : "Offline"})</span><a class="mini-cta" style="background:linear-gradient(90deg,#7C3AED,#0EA5E9)" href="${esc(c10.url || d.contato10Url || "https://contato10-gustavo.vercel.app")}" target="_blank">Abrir App ↗</a></div>
        <div class="kpi-grid" style="margin-bottom:0">
          <div class="kpi-box"><div class="kpi-lbl">Leads C10</div><div class="kpi-val" style="color:#D8B4FE">${c10.leadsCount || 0}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">Recebido</div><div class="kpi-val" style="color:#9AF549">${fmtBrl(c10.paidSales || 0)}</div></div>
          <div class="kpi-box"><div class="kpi-lbl">A Receber</div><div class="kpi-val" style="color:#FDE68A">${fmtBrl(c10.pendingSales || 0)}</div></div>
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
              <button class="del-btn" onclick="deleteLead('${l.id}')">🗑️</button>
            </div>
            ${l.notes ? `<div class="row-sub">${esc(l.notes)}</div>` : ""}
            <div class="tag-row" style="margin-top:8px">
              ${cleanWpp ? `<a class="mini-cta" style="color:#9AF549" href="https://wa.me/55${cleanWpp}" target="_blank">💬 WhatsApp</a>` : ""}
              <button class="mini-cta" onclick="advanceLead('${l.id}')">Status ➡️</button>
              <button class="mini-cta" onclick="openLeadForm('${l.id}')">✏️ Editar</button>
            </div>
          </div>`;
        }).join("") || '<div class="dash-sub">Nenhum lead local cadastrado.</div>'}
      </div>`;
  } else if (subTab === "gallery") {
    const gal = Array.isArray(d.gallery) ? d.gallery : [];
    const q = uiState.galSearch.toLowerCase();
    const list = gal.filter((g) => !q || g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q));
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">🖼️ Galeria de Referências</div><div class="view-sub">${gal.length} item(ns) salvos no PC</div></div></div>
      <div class="form-row"><input class="inp" value="${esc(uiState.galSearch)}" oninput="uiState.galSearch=this.value;renderMain()" placeholder="Buscar referência..." /></div>
      <div class="card">${list.map((g) => `<div class="row-item"><div class="row-ttl">${esc(g.title)}<div class="row-sub">${esc(g.category)} • ${esc(g.fileName)}</div></div></div>`).join("") || '<div class="dash-sub">Galeria vazia no PC.</div>'}</div>`;
  } else if (subTab === "snippets") {
    const snips = Array.isArray(d.snippets) ? d.snippets : [];
    const q = uiState.snipSearch.toLowerCase();
    const list = snips.filter((s) => !q || s.title.toLowerCase().includes(q) || s.content.toLowerCase().includes(q));
    const ed = uiState.snipEditId ? snips.find((s) => s.id === uiState.snipEditId) : null;
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">✉️ Textos &amp; Propostas Rápidas</div><div class="view-sub">${snips.length} modelo(s) prontos para copiar</div></div>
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
            <button class="del-btn" onclick="deleteSnippet('${s.id}')">🗑️</button>
          </div>
          <div class="script-box">${esc(s.content)}</div>
          <div class="tag-row"><button class="mini-cta" onclick="copyText(${JSON.stringify(s.content)},'Texto copiado!')">📋 Copiar Texto</button><button class="mini-cta" onclick="uiState.snipForm=true;uiState.snipEditId='${s.id}';renderMain()">✏️ Editar</button></div>
        </div>`).join("") || '<div class="dash-sub">Nenhum texto salvo ainda.</div>'}
      </div>`;
  } else if (subTab === "clipboard") {
    const clips = Array.isArray(d.clipboard) ? d.clipboard : [];
    const q = uiState.clipSearch.toLowerCase();
    const list = clips.filter((c) => !q || c.text.toLowerCase().includes(q));
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">📋 Histórico de Copiados (PC)</div><div class="view-sub">${clips.length} item(ns) • envie algo pro Ctrl+V do PC</div></div>
        <button class="mini-cta" onclick="pushOp('clear_clipboard',{},d=>{d.clipboard=(d.clipboard||[]).filter(c=>c.pinned);},'Não fixados limpos')">🧹 Limpar</button>
      </div>
      <form class="form-row" onsubmit="sendClipboardToPc(event)"><input class="inp" id="clipSendInp" placeholder="Enviar texto para o Ctrl+V do PC..." /><button class="btn-go" type="submit">Enviar PC</button></form>
      <div class="form-row"><input class="inp" value="${esc(uiState.clipSearch)}" oninput="uiState.clipSearch=this.value;renderMain()" placeholder="Buscar nos copiados..." /></div>
      <div class="card">
        ${list.map((c) => `<div class="row-item" style="flex-direction:column;align-items:stretch">
          <div class="script-box" style="margin-top:0">${esc(c.text)}</div>
          <div class="tag-row">
            <button class="mini-cta" onclick="copyText(${JSON.stringify(c.text)},'Copiado pro celular!')">📋 Copiar</button>
            <button class="mini-cta" onclick="pushOp('pin_clipboard',{id:'${c.id}'},d=>{d.clipboard=(d.clipboard||[]).map(x=>x.id==='${c.id}'?{...x,pinned:!x.pinned}:x);})">${c.pinned ? "📌 Fixado" : "📍 Fixar"}</button>
            <button class="del-btn" onclick="pushOp('delete_clipboard',{id:'${c.id}'},d=>{d.clipboard=(d.clipboard||[]).filter(x=>x.id!=='${c.id}');})">🗑️</button>
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum item copiado ainda.</div>'}
      </div>`;
  } else if (subTab === "routines") {
    const rts = Array.isArray(d.routines) ? d.routines : [];
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">⚡ Rotinas &amp; Automações</div><div class="view-sub">Dispare sequências de apps, sites e falas direto no PC</div></div>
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
            <button class="del-btn" onclick="pushOp('delete_routine',{id:'${r.id}'},d=>{d.routines=(d.routines||[]).filter(x=>x.id!=='${r.id}');})">🗑️</button>
          </div>
          <div class="tag-row">${(r.steps || []).map((st) => `<span class="badge">${esc(st.type)}: ${esc(st.value || "")}</span>`).join("")}</div>
          <div class="tag-row" style="margin-top:8px"><button class="btn-go" onclick="pushOp('run_routine',{id:'${r.id}'},null,'Rotina disparada no PC!')">▶ Executar no PC</button></div>
        </div>`).join("") || '<div class="dash-sub">Nenhuma rotina salva no PC.</div>'}
      </div>`;
  } else if (subTab === "systems") {
    const syss = Array.isArray(d.systems) ? d.systems : [];
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">🖥️ Sistemas CDHU</div><div class="view-sub">${syss.filter((s) => s.online).length}/${syss.length} sistemas online no PC</div></div>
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
            <button class="mini-cta" style="color:#9AF549" onclick="pushOp('start_system',{id:'${s.id}'},null,'Iniciando sistema no PC...')">▶ Iniciar no PC</button>
            ${s.openUrl ? `<a class="mini-cta" href="${esc(s.openUrl)}" target="_blank">🌐 Abrir</a>` : ""}
            <button class="del-btn" onclick="pushOp('delete_system',{id:'${s.id}'},d=>{d.systems=(d.systems||[]).filter(x=>x.id!=='${s.id}');})">🗑️</button>
          </div>
        </div>`).join("") || '<div class="dash-sub">Nenhum sistema monitorado ainda.</div>'}
      </div>`;
  } else if (subTab === "tasks") {
    const wsTasks = (d.tasks || []).filter((t) => (t.workspace || "work") === mode);
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">☑️ Tarefas (${mode.toUpperCase()})</div><div class="view-sub">${wsTasks.filter((t) => !t.completed).length} pendente(s)</div></div></div>
      <form class="card" onsubmit="addTask(event)">
        <div class="form-row"><input class="inp" id="taskInp" placeholder="Nova tarefa..." required /></div>
        <div class="form-row">
          <select class="inp" id="taskPrio"><option value="medium">Prioridade Média</option><option value="high">Alta 🔥</option><option value="low">Baixa</option></select>
          <input class="inp" id="taskDate" type="date" />
          <button class="btn-go" type="submit">+ Criar</button>
        </div>
      </form>
      <div class="card">
        ${wsTasks.map((t) => `<div class="row-item">
          <button class="chk ${t.completed ? "done" : ""}" onclick="toggleTask('${t.id}')">${t.completed ? "✓" : ""}</button>
          <div class="row-ttl ${t.completed ? "done" : ""}">${esc(t.title)}<div class="row-sub">${[t.dueDate, t.priority === "high" ? "Alta 🔥" : "", t.category].filter(Boolean).join(" • ")}</div></div>
          <button class="del-btn" onclick="deleteTask('${t.id}')">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Nenhuma tarefa neste módulo.</div>'}
      </div>`;
  } else if (subTab === "reminders") {
    const rems = Array.isArray(d.reminders) ? d.reminders : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">🔔 Lembretes</div><div class="view-sub">${rems.filter((r) => r.active !== false).length} ativo(s)</div></div></div>
      <form class="card" onsubmit="addReminderForm(event)">
        <div class="form-row"><input class="inp" id="remTitle" placeholder="Título do lembrete..." required /></div>
        <div class="form-row"><input class="inp" id="remDate" type="date" value="${today}" /><input class="inp" id="remTime" type="time" value="09:00" /></div>
        <div class="form-row"><select class="inp" id="remRec"><option value="none">Uma vez</option><option value="daily">Diário</option><option value="weekly">Semanal</option></select><button class="btn-go" type="submit">+ Agendar</button></div>
      </form>
      <div class="card">
        ${rems.map((r) => `<div class="row-item">
          <button class="chk ${r.active !== false ? "done" : ""}" onclick="pushOp('toggle_reminder',{id:'${r.id}'},d=>{d.reminders=(d.reminders||[]).map(x=>x.id==='${r.id}'?{...x,active:!x.active}:x);})">${r.active !== false ? "✓" : ""}</button>
          <div class="row-ttl">${esc(r.title)}<div class="row-sub">${new Date(r.triggerAt).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })} • ${esc(r.recurrence)}</div></div>
          <button class="del-btn" onclick="pushOp('delete_reminder',{id:'${r.id}'},d=>{d.reminders=(d.reminders||[]).filter(x=>x.id!=='${r.id}');})">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum lembrete agendado.</div>'}
      </div>`;
  } else if (subTab === "habits") {
    const habs = Array.isArray(d.habits) ? d.habits : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">💧 Hábitos Diários</div><div class="view-sub">${habs.filter((h) => h.doneToday).length}/${habs.length} concluídos hoje</div></div></div>
      <form class="form-row" onsubmit="addHabitForm(event)"><input class="inp" id="habIco" style="flex:0 0 54px;min-width:54px;text-align:center" value="💧" /><input class="inp" id="habTitle" placeholder="Novo hábito..." required /><button class="btn-go" type="submit">+</button></form>
      <div class="card">
        ${habs.map((h) => `<div class="row-item">
          <button class="chk ${h.doneToday ? "done" : ""}" onclick="pushOp('checkin_habit',{id:'${h.id}'},d=>{d.habits=(d.habits||[]).map(x=>x.id==='${h.id}'?{...x,doneToday:!x.doneToday,totalDays:(x.totalDays||0)+(x.doneToday?-1:1)}:x);})">${h.doneToday ? "✓" : ""}</button>
          <div class="row-ttl">${esc(h.icon || "✨")} ${esc(h.title)}<div class="row-sub">${h.totalDays || 0} dia(s) acumulados</div></div>
          <button class="del-btn" onclick="pushOp('delete_habit',{id:'${h.id}'},d=>{d.habits=(d.habits||[]).filter(x=>x.id!=='${h.id}');})">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum hábito cadastrado.</div>'}
      </div>`;
  } else if (subTab === "timers") {
    const tms = Array.isArray(d.timers) ? d.timers : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">⏱️ Timers &amp; Pomodoro</div><div class="view-sub">Contagem em tempo real sincronizada com o PC</div></div></div>
      <div class="filter-strip">
        <button class="sc-chip" onclick="startPresetTimer('Pausa Café',300)">☕ Café 5m</button>
        <button class="sc-chip" onclick="startPresetTimer('Foco Rápido',900)">⚡ Foco 15m</button>
        <button class="sc-chip" onclick="startPresetTimer('Pomodoro',1500)">🍅 Pomodoro 25m</button>
        <button class="sc-chip" onclick="startPresetTimer('Deep Work',2700)">🔥 Deep 45m</button>
      </div>
      <form class="form-row" onsubmit="addTimerForm(event)"><input class="inp" id="tmLbl" placeholder="Nome do timer..." /><input class="inp" id="tmMins" type="number" style="flex:0 0 84px" value="25" placeholder="Min" /><button class="btn-go" type="submit">▶ Iniciar</button></form>
      <div class="card">
        ${tms.map((tm) => `<div class="row-item">
          <div class="row-ttl">${esc(tm.label)}<div style="font-size:20px;font-weight:800;color:${tm.running ? "#9AF549" : "#fff"};margin-top:2px" id="tmDisp-${tm.id}">${fmtSec(tm.remainingSec)}</div></div>
          <div class="tag-row">
            <button class="mini-cta" onclick="pushOp('toggle_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).map(x=>x.id==='${tm.id}'?{...x,running:!x.running}:x);})">${tm.running ? "⏸" : "▶"}</button>
            <button class="mini-cta" onclick="pushOp('reset_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).map(x=>x.id==='${tm.id}'?{...x,running:false,remainingSec:x.durationSec}:x);})">↺</button>
            <button class="del-btn" onclick="pushOp('delete_timer',{id:'${tm.id}'},d=>{d.timers=(d.timers||[]).filter(x=>x.id!=='${tm.id}');})">🗑️</button>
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
      <div class="view-hdr"><div><div class="view-title">💬 Conversa Completa</div><div class="view-sub">Histórico sincronizado com o PC</div></div><button class="del-btn" onclick="clearChat()">🧹 Limpar</button></div>
      <div class="card">
        <div style="display:flex;flex-direction:column;gap:9px;min-height:220px;max-height:400px;overflow-y:auto;margin-bottom:10px">
          ${hist.map((m) => `<div class="msg-row ${m.role === "user" ? "u" : "a"}">
            <div class="msg-bbl" style="font-size:13px">${esc(m.text)}</div>
            ${Array.isArray(m.actionLabels) && m.actionLabels.length ? `<div class="tag-row">${m.actionLabels.map((l) => `<span class="badge green">${esc(l)}</span>`).join("")}</div>` : ""}
            <div class="row-sub">${new Date(m.createdAt || Date.now()).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} ${m.role !== "user" ? `<button class="mini-cta" style="padding:2px 6px;font-size:10px" onclick="speakText(${JSON.stringify(m.text)})">🔊</button>` : ""}</div>
          </div>`).join("") || '<div class="dash-sub">Nenhuma mensagem ainda.</div>'}
        </div>
        <form class="pill-form" style="margin-bottom:0" onsubmit="sendCommand(event)">
          <input class="pill-inp" id="chatInp" placeholder="Digite sua mensagem ou comando..." />
          <button class="circle-btn" type="submit">➤</button>
          <button class="circle-btn mic-btn" type="button" onclick="startVoiceInput()">🎙️</button>
        </form>
      </div>`;
  } else if (subTab === "memory") {
    const mems = Array.isArray(d.memories) ? d.memories : [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">🧠 Memória Permanente</div><div class="view-sub">${mems.length} fato(s) que o Drakars lembra</div></div></div>
      <form class="card" onsubmit="addMemoryForm(event)">
        <div class="form-row"><input class="inp" id="memContent" placeholder="Ex: Meu foco é sites de clínicas e hamburguerias..." required /></div>
        <div class="form-row"><select class="inp" id="memCat"><option>Geral</option><option>Preferência</option><option>CDHU</option><option>Casa</option><option>Dev</option></select><button class="btn-go" type="submit">+ Salvar</button></div>
      </form>
      <div class="card">
        ${mems.map((m) => `<div class="row-item">
          <div class="row-ttl">${esc(m.content)}<div class="tag-row"><span class="badge amber">${esc(m.category || "Geral")}</span></div></div>
          <button class="del-btn" onclick="pushOp('delete_memory',{id:'${m.id}'},d=>{d.memories=(d.memories||[]).filter(x=>x.id!=='${m.id}');})">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Nenhuma memória registrada.</div>'}
      </div>`;
  } else if (subTab === "music") {
    const media = d.media || { title: "Nenhuma música tocando", artist: "PC / Windows", album: "", status: "Paused", app: "", volumeLevel: 50, muted: false };
    const isPlaying = String(media.status || "").toLowerCase() === "playing";
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">🎵 Música &amp; Mídia do PC</div><div class="view-sub">Controle remoto do áudio no Windows</div></div></div>
      <div class="card">
        <div style="font-size:17px;font-weight:800;color:#fff">${esc(media.title)}</div>
        <div class="row-sub" style="font-size:12.5px">${esc(media.artist)}${media.album ? " • " + esc(media.album) : ""}</div>
        <div class="tag-row" style="margin-top:8px"><span class="badge ${isPlaying ? "green" : "amber"}">${esc(media.status)}</span>${media.app ? `<span class="badge">${esc(media.app)}</span>` : ""}</div>
        <div class="form-row" style="margin-top:12px">
          <button class="btn-go" style="flex:1;background:#1D2128;color:#fff" onclick="pushOp('media_control',{action:'previous'},null,'⏮ Anterior')">⏮ Anterior</button>
          <button class="btn-go" style="flex:1.4" onclick="pushOp('media_control',{action:'play_pause'},null,'⏯ Play/Pause')">${isPlaying ? "⏸ Pausar" : "▶ Tocar"}</button>
          <button class="btn-go" style="flex:1;background:#1D2128;color:#fff" onclick="pushOp('media_control',{action:'next'},null,'⏭ Próxima')">⏭ Próxima</button>
        </div>
        <div class="form-row" style="align-items:center;margin-top:10px;margin-bottom:0">
          <span style="font-size:12px;color:var(--muted)">🔊 ${Math.round(media.volumeLevel || 50)}%</span>
          <input type="range" min="0" max="100" value="${Math.round(media.volumeLevel || 50)}" style="flex:1" onchange="pushOp('media_control',{action:'set_volume',level:Number(this.value)},d=>{if(d.media)d.media.volumeLevel=Number(this.value);},'Volume ajustado')" />
          <button class="mini-cta" onclick="pushOp('media_control',{action:'toggle_mute',muted:${!media.muted}},d=>{if(d.media)d.media.muted=!d.media.muted;})">${media.muted ? "🔇 Mudo" : "🔊 Som"}</button>
        </div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Abrir Player no PC</span></div>
        <div class="tag-row">
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'spotify'},null,'Abrindo Spotify no PC')">💚 Spotify</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'https://music.youtube.com'},null,'Abrindo YouTube Music no PC')">🔴 YouTube Music</button>
        </div>
      </div>`;
  } else if (subTab === "calendar") {
    const cals = (d.calendarEvents || []).slice().sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">📅 Calendário Pessoal &amp; Casal</div><div class="view-sub">${cals.filter((c) => c.date >= today).length} próximo(s) evento(s)</div></div></div>
      <form class="card" onsubmit="addCalendarForm(event)">
        <div class="form-row"><input class="inp" id="calTitle" placeholder="Compromisso..." required /></div>
        <div class="form-row"><input class="inp" id="calDate" type="date" value="${today}" /><input class="inp" id="calTime" type="time" /></div>
        <div class="form-row">
          <select class="inp" id="calCat"><option value="casal">Casal ❤️</option><option value="familia">Família</option><option value="pessoal">Pessoal</option><option value="saude">Saúde</option><option value="contas">Contas</option><option value="lazer">Lazer</option></select>
          <select class="inp" id="calPerson"><option value="casal">Nós dois</option><option value="eu">Eu</option><option value="esposa">${esc(partner)}</option></select>
          <button class="btn-go btn-rose" type="submit">+ Agendar</button>
        </div>
      </form>
      <div class="card">
        ${cals.map((c) => `<div class="row-item">
          <div class="row-ttl">${esc(c.title)}<div class="row-sub">${c.date}${c.time ? " • " + c.time : ""} • ${esc(c.category)} • ${esc(c.person)}</div></div>
          <button class="del-btn" onclick="pushOp('delete_calendar_event',{id:'${c.id}'},d=>{d.calendarEvents=(d.calendarEvents||[]).filter(x=>x.id!=='${c.id}');})">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Nenhum evento no calendário.</div>'}
      </div>`;
  } else if (subTab === "finance") {
    const txs = (d.transactions || []).filter((x) => (x.date || "").startsWith(month));
    const fixedInc = (d.fixedIncomes || []).filter((f) => f.active !== false).reduce((a, b) => a + Number(b.amount || 0), 0);
    const inc = txs.filter((x) => x.type === "income").reduce((a, b) => a + Number(b.amount || 0), 0) + fixedInc;
    const exp = txs.filter((x) => x.type === "expense").reduce((a, b) => a + Number(b.amount || 0), 0) + (d.recurringBills || []).reduce((a, b) => a + Number(b.amount || 0), 0);
    const bal = inc - exp, banks = d.bankAccounts || [], cards = d.creditCards || [], goals = d.savingsGoals || [];
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">💰 Nós no Azul (${month})</div><div class="view-sub">Você &amp; ${esc(partner)} • Gestão do casal</div></div></div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <a class="btn-go btn-rose" style="flex:1" data-keep-hash href="./gasto.html">💸 Lançar Gasto</a>
        <a class="btn-go" style="flex:1;background:#1D2128;color:#fff;border:1px solid rgba(255,255,255,.15)" data-keep-hash href="./financeiro.html">📊 Nós no Azul Completo ↗</a>
      </div>
      <div class="kpi-grid">
        <div class="kpi-box"><div class="kpi-lbl">Entradas</div><div class="kpi-val" style="color:#9AF549">${fmtBrl(inc)}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Saídas + Fixas</div><div class="kpi-val" style="color:#FDA4AF">${fmtBrl(exp)}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Saldo Livre</div><div class="kpi-val" style="color:${bal >= 0 ? "#9AF549" : "#F87171"}">${fmtBrl(bal)}</div></div>
      </div>
      ${banks.length || cards.length ? `<div class="card"><div class="panel-hdr"><span>Contas &amp; Cartões</span></div><div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px">
        ${banks.map((b) => `<div style="min-width:130px;background:var(--card2);border-left:4px solid ${BANK_COLORS[b.bankKey] || "#7EE823"};border-radius:10px;padding:8px 10px"><div style="font-size:12px;font-weight:700">${esc(b.name)}</div><div style="font-size:13px;font-weight:800;color:#9AF549;margin-top:2px">${fmtBrl(b.balance)}</div></div>`).join("")}
        ${cards.map((c) => `<div style="min-width:135px;background:var(--card2);border-left:4px solid ${BANK_COLORS[c.bankKey] || "#FB7185"};border-radius:10px;padding:8px 10px"><div style="font-size:12px;font-weight:700">${esc(c.name)}</div><div style="font-size:12px;font-weight:700;color:#FDA4AF;margin-top:2px">Fat: ${fmtBrl(c.monthUsed)}</div></div>`).join("")}
      </div></div>` : ""}
      ${goals.length ? `<div class="card"><div class="panel-hdr"><span>Metas do Casal</span></div>${goals.map((g) => {
        const pct = Math.min(100, Math.round((Number(g.currentAmount || 0) / Math.max(1, Number(g.targetAmount || 1))) * 100));
        return `<div class="row-item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>${esc(g.icon || "🎯")} ${esc(g.title)}</span><span style="color:#9AF549">${pct}%</span></div><div class="xp-track" style="margin-top:5px"><div class="xp-fill" style="width:${Math.max(4, pct)}%;background:linear-gradient(90deg,#FB7185,#7EE823)"></div></div><div class="row-sub">${fmtBrl(g.currentAmount)} de ${fmtBrl(g.targetAmount)}</div></div>`;
      }).join("")}</div>` : ""}
      <div class="card"><div class="panel-hdr"><span>Últimos Lançamentos</span></div>${txs.slice(0, 8).map((x) => `<div class="row-item"><div class="row-ttl">${esc(x.title)}<div class="row-sub">${x.date} • ${esc(x.category)}</div></div><b style="color:${x.type === "income" ? "#9AF549" : "#FDA4AF"};font-size:12.5px">${x.type === "income" ? "+" : "-"}${fmtBrl(x.amount)}</b></div>`).join("") || '<div class="dash-sub">Sem lançamentos no mês.</div>'}</div>`;
  } else if (subTab === "shopping") {
    const shops = Array.isArray(d.shoppingList) ? d.shoppingList : [];
    const list = shops.filter((s) => uiState.shopCat === "Todos" || s.category === uiState.shopCat);
    bodyHtml = `
      <div class="view-hdr">
        <div><div class="view-title">🛒 Lista de Compras</div><div class="view-sub">${shops.filter((s) => !s.checked).length} item(ns) faltando</div></div>
        <button class="mini-cta" onclick="pushOp('clear_checked_shopping',{},d=>{d.shoppingList=(d.shoppingList||[]).filter(x=>!x.checked);},'Marcados limpos')">🧹 Limpar</button>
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
          <button class="del-btn" onclick="pushOp('delete_shopping_item',{id:'${s.id}'},d=>{d.shoppingList=(d.shoppingList||[]).filter(x=>x.id!=='${s.id}');})">🗑️</button>
        </div>`).join("") || '<div class="dash-sub">Lista vazia.</div>'}
      </div>`;
  } else if (subTab === "mypc") {
    const st = d.pcStats || {};
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">💻 Meu PC</div><div class="view-sub">${st.hostname ? `${esc(st.hostname)} • Uptime ${fmtUptime(st.uptimeSec)}` : "Aguardando telemetria do PC"}</div></div></div>
      <div class="kpi-grid">
        <div class="kpi-box"><div class="kpi-lbl">CPU</div><div class="kpi-val" style="color:#9AF549">${st.cpuPercent != null ? st.cpuPercent + "%" : "—"}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Memória RAM</div><div class="kpi-val" style="color:#38BDF8">${st.memPercent != null ? `${st.memUsedGb}/${st.memTotalGb}GB` : "—"}</div></div>
        <div class="kpi-box"><div class="kpi-lbl">Disco C:</div><div class="kpi-val" style="color:#FDE68A">${st.diskPercent != null ? `${st.diskPercent}%` : "—"}</div></div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Ações Remotas no Windows</span></div>
        <div class="tag-row">
          <button class="btn-go" onclick="pushOp('pc_system_action',{action:'screenshot'},null,'📸 Captura disparada no PC')">📸 Capturar Tela</button>
          <button class="mini-cta" onclick="pushOp('pc_system_action',{action:'lock'},null,'🔒 PC bloqueado')">🔒 Bloquear PC</button>
          <button class="mini-cta" onclick="pushOp('pc_system_action',{action:'sleep'},null,'😴 PC entrando em suspensão')">😴 Suspender</button>
        </div>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Abrir Programas no PC</span></div>
        <div class="tag-row" style="margin-bottom:10px">
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'chrome'},null,'Abrindo Chrome')">🌐 Chrome</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'code'},null,'Abrindo VS Code')">💻 VS Code</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'explorer'},null,'Abrindo Explorer')">📁 Explorer</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'spotify'},null,'Abrindo Spotify')">🎵 Spotify</button>
          <button class="mini-cta" onclick="pushOp('pc_launch_app',{target:'wt'},null,'Abrindo Terminal')">⌨️ Terminal</button>
        </div>
        <form class="form-row" style="margin-bottom:0" onsubmit="launchPcAppForm(event)"><input class="inp" id="pcAppInp" placeholder="Outro comando, app ou URL..." /><button class="btn-go" type="submit">Abrir</button></form>
      </div>`;
  } else if (subTab === "mobile") {
    bodyHtml = `
      <div class="view-hdr"><div><div class="view-title">📱 Celular &amp; Widget iPhone</div><div class="view-sub">Sincronização Gist e Casinha 2D na Tela Inicial</div></div></div>
      <div class="card">
        <div class="panel-hdr"><span>Widget 2D do iPhone (Scriptable)</span><span class="badge green">Hogwarts &amp; Westeros</span></div>
        <div class="row-sub" style="margin-bottom:10px">Coloque o Chapéu Seletor em 6 cenários de Harry Potter ou a Daenerys na Tela Inicial do iPhone com tarefas ao vivo.</div>
        <button class="btn-go" style="width:100%" onclick="openWidgetModal()">🏠 Configurar &amp; Copiar Widget 2D</button>
      </div>
      <div class="card">
        <div class="panel-hdr"><span>Conexão Nuvem (GitHub Gist)</span><span class="badge ${cfg ? "green" : "amber"}">${cfg ? "Conectado" : "Desconectado"}</span></div>
        <form onsubmit="saveManualCfg(event)">
          <div class="form-row"><input class="inp" id="cfgGist" placeholder="Gist ID" value="${esc(cfg ? cfg.gistId : "")}" /></div>
          <div class="form-row"><input class="inp" id="cfgTok" type="password" placeholder="Token GitHub (gist)" value="${esc(cfg ? cfg.token : "")}" /></div>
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
  const selPet = document.getElementById("wmPet").value;
  const list = selPet === "dany" ? SCENES_DANY : SCENES_HP;
  const scSel = document.getElementById("wmScene");
  scSel.innerHTML = `<option value="auto">🔄 Rotação Automática</option>` + list.map((s) => `<option value="${s.id}">${s.label}</option>`).join("");
  if (preselect && (preselect === "auto" || list.some((s) => s.id === preselect))) scSel.value = preselect;
}
function openWidgetModal() {
  document.getElementById("wmPet").value = getPetForMode(mode);
  populateSceneSelect("auto");
  const m = document.getElementById("widgetModal");
  m.classList.add("open"); m.setAttribute("aria-hidden", "false");
}
function openWidgetModalWithScene(sceneId) {
  const isDany = SCENES_DANY.some((s) => s.id === sceneId);
  document.getElementById("wmPet").value = isDany ? "dany" : "hat";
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
      const chosenPet = document.getElementById("wmPet").value || "hat";
      const chosenScene = document.getElementById("wmScene").value || "auto";
      const includeCreds = document.getElementById("wmIncludeCreds").checked;
      let out = src.replace(/const DEFAULT_PET = ".*?";/, `const DEFAULT_PET = "${chosenPet}";`).replace(/const DEFAULT_SCENE = ".*?";/, `const DEFAULT_SCENE = "${chosenScene}";`);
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
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
renderAll();
if (cfg) sync(); else restoreAsyncConfig();
setInterval(() => { if (!document.hidden && cfg) sync(); }, 15000);
