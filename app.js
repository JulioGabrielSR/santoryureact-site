/* Funcionamento do site. Você NÃO precisa mexer aqui: edite o dados.js. */
"use strict";

const DIAS = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];
const DIAS_NOME = { domingo: "Domingo", segunda: "Segunda", terca: "Terça", quarta: "Quarta", quinta: "Quinta", sexta: "Sexta", sabado: "Sábado" };
const TIPOS = { filme: "Filme", serie: "Série", anime: "Anime", leitura: "Leitura", video: "Vídeo", jogo: "Jogo", evento: "Evento" };
const STATUS = { assistido: "Assistido", incompleto: "Incompleto", "em-breve": "Em breve" };
const PAGINAS = [
  [location.protocol === "file:" ? "index.html" : "/", "inicio", "Início"],   // no site publicado, o Início fica só "santoryureact.com.br"
  ["cronograma.html", "cronograma", "Cronograma"],
  ["catalogo.html", "catalogo", "Catálogo"],
  ["em-breve.html", "em-breve", "Em breve"],
  ["videos.html", "videos", "Vídeos"],
  ["redes.html", "redes", "Redes"],
  ["quem-somos.html", "quem-somos", "Quem somos"]
];
/* ---------- LINKS SEM ".html" ----------
   No site publicado (Netlify), "santoryureact.com.br/catalogo" já abre o catalogo.html.
   Aqui o site troca os links "catalogo.html" por "catalogo" e limpa o endereço da barra.
   No seu PC (arquivo aberto direto ou localhost) nada muda, porque lá sem .html não abre. */
const SITE_LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
function limparLinks() {
  document.querySelectorAll('a[href*=".html"]').forEach(a => {
    const h = a.getAttribute("href");
    if (/^[a-z0-9-]+\.html([?#]|$)/.test(h))
      a.setAttribute("href", h.replace(/^index\.html/, "/").replace(".html", ""));
  });
}
if (!SITE_LOCAL) {
  // endereço da barra: /catalogo.html?tipo=filme -> /catalogo?tipo=filme  (e /index.html -> /)
  if (/\.html$/.test(location.pathname))
    history.replaceState(null, "", location.pathname.replace(/index\.html$/, "").replace(/\.html$/, "") + location.search + location.hash);
  // os links são criados pelo próprio site, então limpa sempre que a página mudar
  new MutationObserver(limparLinks).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", limparLinks);
}

const GRADIENTES = [
  "linear-gradient(160deg,#E0818E,#76352B)",
  "linear-gradient(160deg,#C9A27E,#76352B)",
  "linear-gradient(160deg,#76352B,#3A1A14)",
  "linear-gradient(160deg,#E7A9A0,#B4584F)",
  "linear-gradient(160deg,#B4584F,#5A2620)"
];

const GRADIENTES_AZUL = [
  "linear-gradient(160deg,#FD701C,#002893)",
  "linear-gradient(160deg,#3358C4,#002893)",
  "linear-gradient(160deg,#002893,#0B1640)",
  "linear-gradient(160deg,#FF9A5C,#D9530A)",
  "linear-gradient(160deg,#1E3FA8,#FD701C)"
];

/* ---------- Tema de cores ----------
   Tema do site: "noite" (azul-noite e dourado), "azul" (azul e laranja) ou "original" (bege e rosa). */
const TEMA_PADRAO = "noite";
const GRADIENTES_NOITE = [
  "linear-gradient(160deg,#FDAC2F,#081B40)",
  "linear-gradient(160deg,#24406F,#081B40)",
  "linear-gradient(160deg,#C98A20,#3A2A10)",
  "linear-gradient(160deg,#16305F,#FDAC2F)",
  "linear-gradient(160deg,#2B4A80,#0B1530)"
];
const TEMAS = {
  original: { nome: "Bege e rosa", cor: "#76352B", meta: "#76352B" },
  azul: { nome: "Azul e laranja", cor: "#002893", meta: "#002893" },
  noite: { nome: "Noite e dourado", cor: "linear-gradient(90deg,#081B40 50%,#FDAC2F 50%)", meta: "#081B40" }
};
function temaAtual() {
  try { localStorage.removeItem("tema"); } catch (e) {}   // limpa escolhas antigas da fase de teste
  return TEMAS[TEMA_PADRAO] ? TEMA_PADRAO : "original";
}
function aplicarTema(t) {
  Object.keys(TEMAS).forEach(id => document.documentElement.classList.toggle("tema-" + id, id === t && id !== "original"));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = TEMAS[t].meta;
}
let TEMA = temaAtual();
aplicarTema(TEMA);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PAGINA = document.body.dataset.pagina;

function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function semAcento(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
function slug(s) { return semAcento(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item"; }
function gradiente(s) { const g = TEMA === "azul" ? GRADIENTES_AZUL : TEMA === "noite" ? GRADIENTES_NOITE : GRADIENTES; let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return g[h % g.length]; }
function idYoutube(url) { const m = String(url || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : null; }
function plural(n, um, varios) { return `${n} ${n === 1 ? um : varios}`; }

/* ---------- Junta e prepara os dados ---------- */
const ITENS = [];

/* Lê a planilha Google publicada em CSV (aba de vídeos). Devolve null se não der certo. */
function lerCSV(txt) {
  const linhas = []; let linha = [], campo = "", aspas = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (aspas) { if (c === '"') { if (txt[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === ",") { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; linha.push(campo); linhas.push(linha); linha = []; campo = ""; }
    else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas;
}
async function carregarPlanilhaVideos() {
  if (typeof PLANILHA_VIDEOS === "undefined" || !PLANILHA_VIDEOS) return null;
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 7000);
    const r = await fetch(PLANILHA_VIDEOS, { signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const linhas = lerCSV(await r.text());
    const cab = (linhas.shift() || []).map(semAcento);
    const col = nomes => cab.findIndex(h => nomes.some(n => h.includes(n)));
    const C = { titulo: col(["titulo"]), status: col(["status", "situacao"]),
      detalhe: col(["duracao", "detalhe"]), patrocinadoPor: col(["patrocin"]), resgatadoPor: col(["resgat"]), observacao: col(["observ"]) };
    if (C.titulo < 0) throw new Error("sem coluna Título");
    const lista = [];
    for (const l of linhas) {
      const v = {}; for (const k in C) { const val = C[k] >= 0 ? String(l[C[k]] || "").trim() : ""; if (val && !/^(=|#(ERROR|N\/A|REF|VALUE|NAME))/i.test(val)) v[k] = val; }   // ignora fórmulas e erros da planilha
      if (!v.titulo) continue;
      v.status = /assistid|visto|feito/.test(semAcento(v.status)) ? "assistido" : "em-breve";
      lista.push(v);
    }
    return lista;
  } catch (e) { return null; }   // se a planilha não responder, usa a lista do dados.js
}

/* Fila, catálogo e leituras ficam em dados/*.json (editados pelo PAINEL: /painel).
   Obs.: abrindo o site direto pelo arquivo (file://) o navegador bloqueia isso;
   para testar no PC use o servidor (localhost). */
async function carregarJSON(nome) {
  try {
    const r = await fetch(`/dados/${nome}.json`, { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    return (await r.json()).itens || [];
  } catch (e) { console.warn("Não carregou dados/" + nome + ".json", e); return []; }
}

function prepararDados(videosPlanilha, titulos, leituras) {
  const usados = {};
  const videos = videosPlanilha || (typeof VIDEOS !== "undefined" ? VIDEOS : []);
  const lista = [
    ...titulos,
    ...leituras.map(l => ({ ...l, tipo: "leitura" })),
    ...videos.map(v => ({ ...v, tipo: "video" }))
  ];
  lista.forEach((t, ordem) => {
    const item = { ...t, ordem };
    item.status = STATUS[item.status] ? item.status : "assistido";
    item.tipo = TIPOS[item.tipo] ? item.tipo : "filme";
    let id = slug(item.titulo);
    usados[id] = (usados[id] || 0) + 1;
    if (usados[id] > 1) id += "-" + usados[id];
    item.id = id;
    if (item.tipo === "video" && !item.capa) {
      const yt = idYoutube(item.link);
      if (yt) item.capa = `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
    }
    ITENS.push(item);
  });
}

function paginaDoItem(t) {
  if (t.tipo === "video") return "videos.html";
  return t.status === "em-breve" ? "em-breve.html" : "catalogo.html";
}
function linkDoItem(t) {
  const destino = paginaDoItem(t);
  const atual = PAGINAS.find(p => p[1] === PAGINA)?.[0];
  return (destino === atual ? "" : destino) + "#" + t.id;
}

/* ---------- Capas ---------- */
function capaFalsa(titulo) {
  return `<div class="capa-falsa" style="background:${gradiente(titulo)}"><span>${esc(titulo)}</span></div>`;
}
function capaHTML(t) {
  if (!t.capa) return capaFalsa(t.titulo);
  return `<img src="${esc(t.capa)}" alt="" loading="lazy" decoding="async" data-titulo="${esc(t.titulo)}" onerror="capaFalhou(this)">`;
}
window.capaFalhou = function (img) {
  const div = document.createElement("div");
  div.innerHTML = capaFalsa(img.dataset.titulo || "");
  img.replaceWith(div.firstChild);
};

function seloHTML(t) {
  if (t.adiantado && t.status === "em-breve") return `<span class="selo selo-adiantado">✓ Adiantado</span>`;
  const txt = t.status === "em-breve" && (t.tipo === "video" || t.tipo === "leitura") ? "Na fila" : STATUS[t.status];
  return `<span class="selo selo-${t.status}">${txt}</span>`;
}
function tipoTexto(t) { return t.formato ? esc(t.formato) : TIPOS[t.tipo]; }

/* Selo "Apenas Julio" / "Apenas Flávia" (campo para: no dados.js), no canto direito da capa */
function seloPara(t) {
  return t.para ? `<span class="selo selo-para">Apenas ${esc(t.para)}</span>` : "";
}

/* Botão de "assistir" (play) que aparece no hover das capas ASSISTIDAS ou INCOMPLETAS
   de filmes, séries, animes e leituras. Leva para o vídeo do título na Cinefy (campo "cinefy"
   no dados.js); se o título não tiver esse campo, abre a página geral (CONFIG.linkVods). */
function botaoAssistir(t) {
  const link = t.cinefy || CONFIG.linkVods;
  // aparece nos assistidos e nos incompletos (filmes, séries, animes e leituras)
  if (!["assistido", "incompleto"].includes(t.status) || !["filme", "serie", "anime", "leitura"].includes(t.tipo) || !link) return "";
  return `<span class="card-play" role="link" title="Assistir na Cinefy" data-link="${esc(link)}" onclick="abrirCinefy(event)">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>`;
}
window.abrirCinefy = function (e) {
  e.preventDefault();      // não abre os detalhes do card
  e.stopPropagation();
  window.open(e.currentTarget.dataset.link, "_blank", "noopener");
};
function cardHTML(t) {
  const extra = t.detalhe ? " • " + esc(t.detalhe)
    : t.tipo === "video" ? (t.canal ? " • " + esc(t.canal) : "") : (t.ano ? " • " + esc(t.ano) : "");
  return `<a class="card${t.tipo === "video" ? " card-video" : ""}" href="${linkDoItem(t)}">
    <div class="card-capa">${capaHTML(t)}${seloHTML(t)}${seloPara(t)}${botaoAssistir(t)}
      <span class="card-hover" aria-hidden="true">
        ${t.patrocinadoPor ? `<small>Patrocinado por</small><b>${esc(t.patrocinadoPor)}</b>`
          : t.resgatadoPor ? `<small>Resgatado por</small><b>${esc(t.resgatadoPor)}</b>`
          : t.detalhe ? `<b>${esc(t.detalhe)}</b>` : ""}
        <em>Ver detalhes →</em>
      </span></div>
    <div class="card-info"><strong>${esc(t.titulo)}</strong><small>${tipoTexto(t)}${extra}</small></div>
  </a>`;
}
function creditosHTML(t) {
  return [
    t.patrocinadoPor && `Patrocinado por <b>${esc(t.patrocinadoPor)}</b>`,
    t.indicadoPor && `Indicado por <b>${esc(t.indicadoPor)}</b>`,
    t.resgatadoPor && `Resgatado por <b>${esc(t.resgatadoPor)}</b>`,
    t.adiantadoPor && `Adiantado por <b>${esc(t.adiantadoPor)}</b>`
  ].filter(Boolean).join("<br>");
}

/* ---------- Topo e rodapé ---------- */
function nomeHTML() {
  const nome = esc(CONFIG.nome), d = CONFIG.nomeDestaque;
  if (d && CONFIG.nome.endsWith(d)) return esc(CONFIG.nome.slice(0, -d.length)) + `<em>${esc(d)}</em>`;
  return nome;
}
function linkTwitch() { return `https://twitch.tv/${encodeURIComponent(CONFIG.twitch)}`; }

function montarTopo() {
  const links = PAGINAS.map(([href, id, nome]) =>
    `<li><a href="${href}"${id === PAGINA ? ' aria-current="page"' : ""}>${nome}</a></li>`);
  if (CONFIG.linkVods) links.push(`<li><a class="externo" href="${esc(CONFIG.linkVods)}" target="_blank" rel="noopener">VODs</a></li>`);
  if (CONFIG.linkApoie) links.push(`<li><a class="externo" href="${esc(CONFIG.linkApoie)}" target="_blank" rel="noopener">Apoie</a></li>`);
  $("#topo").innerHTML = `
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
    <div class="container">
      <a class="logo" href="${PAGINAS[0][0]}">${CONFIG.logo
        ? `<img src="${PAGINA === "404" ? "/" : ""}${esc(CONFIG.logo)}" alt="${esc(CONFIG.nome)}" width="600" height="245">`
        : `<span class="logo-marca" aria-hidden="true">▶</span><span>${nomeHTML()}</span>`}</a>
      <button class="btn-menu" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">☰</button>
      <ul class="menu" id="menu">${links.join("")}</ul>
      <a class="btn btn-cheio btn-twitch" href="${linkTwitch()}" target="_blank" rel="noopener">Twitch</a>
    </div>`;
  const botao = $(".btn-menu"), menu = $("#menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
    botao.textContent = aberto ? "✕" : "☰";
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
}

function montarRodape() {
  const extras = [
    `<a href="${linkTwitch()}" target="_blank" rel="noopener">Twitch</a>`,
    CONFIG.linkVods && `<a href="${esc(CONFIG.linkVods)}" target="_blank" rel="noopener">VODs</a>`,
    CONFIG.linkApoie && `<a href="${esc(CONFIG.linkApoie)}" target="_blank" rel="noopener">Apoie</a>`,
    `<a href="redes.html">Redes</a>`
  ].filter(Boolean).join("");
  $("#rodape").innerHTML = `<div class="container">
    <div><strong>${esc(CONFIG.nome)}</strong> © ${new Date().getFullYear()}<br>Feito para a comunidade que assiste junto.</div>
    <nav aria-label="Links do rodapé">${extras}</nav></div>`;
}

/* ---------- Cronograma: cálculos ---------- */
function horaEm(dia, hhmm) {
  const [h, m] = String(hhmm || "00:00").split(":").map(Number);
  const d = new Date(dia); d.setHours(h || 0, m || 0, 0, 0); return d;
}
function eventosDoDia(chave) {
  return [...(CRONOGRAMA[chave] || [])].sort((a, b) => String(a.inicio).localeCompare(String(b.inicio)));
}
function proximaLive(agora = new Date()) {
  for (let i = 0; i < 8; i++) {
    const dia = new Date(agora); dia.setDate(agora.getDate() + i);
    const chave = DIAS[dia.getDay()];
    for (const ev of eventosDoDia(chave)) {
      const ini = horaEm(dia, ev.inicio);
      const fim = horaEm(dia, ev.fim || ev.inicio);
      if (fim <= ini) fim.setDate(fim.getDate() + 1);
      if (fim > agora) return { ...ev, ini, chave, rolando: ini <= agora, diasAte: i };
    }
  }
  return null;
}
function itemPorTitulo(titulo) { const s = slug(titulo); return ITENS.find(t => slug(t.titulo) === s); }

function proximaLiveHTML() {
  const p = proximaLive();
  if (!p) return `<section class="prox prox-vazia" aria-label="Próxima live">
      <div class="prox-rotulo">Próxima live</div>
      <h3>Nada marcado ainda</h3><p>Fique de olho na Twitch para os avisos.</p>
      <p style="margin-top:20px"><a class="btn" href="${linkTwitch()}" target="_blank" rel="noopener">Seguir na Twitch</a></p></section>`;
  const quando = p.diasAte === 0 ? "Hoje" : p.diasAte === 1 ? "Amanhã" : DIAS_NOME[p.chave];
  return `<section class="prox" aria-label="Próxima live">
    <div class="prox-rotulo"><span class="pulso"></span>${p.rolando ? "No horário da live agora" : "Próxima live"}</div>
    <h3>${esc(p.titulo)}</h3>
    <p>${quando} • ${esc(p.inicio)}${p.fim ? "–" + esc(p.fim) : ""}${p.detalhe ? " • " + esc(p.detalhe) : ""}</p>
    ${p.rolando ? '<div style="height:20px"></div>' : `<div class="contagem" data-alvo="${p.ini.getTime()}" aria-live="off">
      <div><strong data-u="d">0</strong>dias</div><div><strong data-u="h">0</strong>horas</div>
      <div><strong data-u="m">0</strong>min</div><div><strong data-u="s">0</strong>seg</div></div>`}
    <a class="btn" href="${linkTwitch()}" target="_blank" rel="noopener">${p.rolando ? "Assistir agora na Twitch" : "Seguir na Twitch"}</a>
  </section>`;
}
function iniciarContagem() {
  const box = $("[data-alvo]"); if (!box) return;
  const alvo = Number(box.dataset.alvo);
  const tick = () => {
    let s = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
    if (s === 0) { location.reload(); return; }
    const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    for (const k in v) $(`[data-u="${k}"]`, box).textContent = String(v[k]).padStart(2, "0");
  };
  tick(); setInterval(tick, 1000);
}

function eventoHTML(ev) {
  const item = itemPorTitulo(ev.titulo);
  const tag = `${esc(ev.inicio)}${ev.fim ? "–" + esc(ev.fim) : ""}`;
  const titulo = item ? `<a href="${linkDoItem(item)}">${esc(ev.titulo)}</a>` : esc(ev.titulo);
  const creditos = creditosHTML(ev);
  return `<div class="evento">
    <div><span class="evento-hora">${tag}</span>
      <strong>${titulo}</strong>
      <small>${TIPOS[ev.tipo] || esc(ev.tipo || "Live")}${ev.detalhe ? " • " + esc(ev.detalhe) : ""}</small>
      ${creditos ? `<small class="creditos">${creditos}</small>` : ""}
    </div></div>`;
}
function diaHTML(data, hoje) {
  const chave = DIAS[data.getDay()];
  const evs = eventosDoDia(chave);
  const ehHoje = data.toDateString() === hoje.toDateString();
  const passou = !ehHoje && data < hoje;
  const dataTxt = data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  const corpo = evs.length ? evs.map(eventoHTML).join("")
    : `<p class="folga">${esc((typeof FOLGAS !== "undefined" && FOLGAS[chave]) || "Sem live neste dia.")}</p>`;
  return `<article class="dia${ehHoje ? " hoje" : ""}${passou ? " passou" : ""}">
    <div class="dia-topo"><h3>${DIAS_NOME[chave]}</h3><span>${dataTxt}</span>${ehHoje ? '<span class="tag-hoje">Hoje</span>' : ""}</div>
    ${corpo}</article>`;
}

/* ---------- Modal de detalhes ---------- */
function montarModal() {
  const d = document.createElement("dialog");
  d.className = "modal"; d.setAttribute("aria-labelledby", "modal-titulo");
  d.innerHTML = `<button class="fechar" aria-label="Fechar">✕</button><div class="modal-corpo"></div>`;
  document.body.append(d);
  $(".fechar", d).addEventListener("click", () => d.close());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("close", () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  return d;
}
function abrirPeloEndereco(base) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const t = base.find(x => x.id === id);
  if (!t) return;
  const d = $("dialog.modal") || montarModal();
  const video = t.tipo === "video";
  const tags = [
    seloHTML(t),
    `<span>${tipoTexto(t)}</span>`,
    t.ano && `<span>${esc(t.ano)}</span>`,
    t.canal && `<span>${esc(t.canal)}</span>`,
    t.detalhe && `<span>${esc(t.detalhe)}</span>`
  ].filter(Boolean).join("");
  const quem = creditosHTML(t);
  $(".modal-corpo", d).className = "modal-corpo" + (video ? " video" : "");
  $(".modal-corpo", d).innerHTML = `
    ${video && !t.capa ? "" : `<div class="modal-capa${video ? " video" : ""}">${capaHTML(t)}</div>`}
    <div>
      <h2 id="modal-titulo">${esc(t.titulo)}</h2>
      <div class="modal-tags">${tags}</div>
      ${t.sinopse ? `<p>${esc(t.sinopse)}</p>` : ""}
      ${t.observacao ? `<p><i>${esc(t.observacao)}</i></p>` : ""}
      ${quem ? `<p class="quem">${quem}</p>` : ""}
      ${t.link ? `<p><a class="btn btn-cheio" href="${esc(t.link)}" target="_blank" rel="noopener">${/(^|\.)(x|twitter)\.com\//.test(t.link.replace(/^https?:\/\//, "")) ? "Ver no X" : /youtu\.?be/.test(t.link) ? "Ver no YouTube" : "Abrir link"} ↗</a></p>` : ""}
    </div>`;
  if (!d.open) d.showModal();
}

/* ---------- Página inicial ---------- */
function fileiraHTML(titulo, lista, verTudo, videos = false) {
  if (!lista.length) return "";
  return `<section class="secao">
    <div class="secao-topo"><h2>${titulo}<small>${lista.length > 12 ? "" : ""}</small></h2><a class="ver-tudo" href="${verTudo}">Ver tudo →</a></div>
    <div class="fileira-box">
      <button class="seta seta-esq" aria-label="Voltar" hidden>‹</button>
      <div class="fileira${videos ? " videos" : ""}">${lista.slice(0, 12).map(cardHTML).join("")}</div>
      <button class="seta seta-dir" aria-label="Avançar" hidden>›</button>
    </div></section>`;
}
function ativarSetas() {
  $$(".fileira-box").forEach(box => {
    const f = $(".fileira", box), esq = $(".seta-esq", box), dir = $(".seta-dir", box);
    const atualizar = () => {
      esq.hidden = f.scrollLeft < 10;
      dir.hidden = f.scrollLeft + f.clientWidth >= f.scrollWidth - 10;
    };
    esq.addEventListener("click", () => f.scrollBy({ left: -f.clientWidth * .8, behavior: "smooth" }));
    dir.addEventListener("click", () => f.scrollBy({ left: f.clientWidth * .8, behavior: "smooth" }));
    f.addEventListener("scroll", atualizar, { passive: true });
    addEventListener("resize", atualizar);
    atualizar();
  });
}
function contarApoiadores() {
  const nomes = new Set();
  ITENS.forEach(t => [t.patrocinadoPor, t.indicadoPor, t.resgatadoPor, t.adiantadoPor].forEach(campo =>
    String(campo || "").split(/[,&]/).map(n => n.trim().toLowerCase())
      .filter(n => n && !/^\?+$/.test(n)).forEach(n => nomes.add(n))));
  return nomes.size;
}
function paginaInicio() {
  const midia = ITENS.filter(t => t.tipo !== "video");
  const vistos = midia.filter(t => t.status !== "em-breve");
  const fila = midia.filter(t => t.status === "em-breve");
  const videos = ITENS.filter(t => t.tipo === "video");
  const p = proximaLive();
  const quando = p ? (p.diasAte === 0 ? "Hoje" : p.diasAte === 1 ? "Amanhã" : DIAS_NOME[p.chave]) : "";
  $("#conteudo").innerHTML = `
    <div class="container">
      <h1 class="so-leitor">${esc(CONFIG.nome)} — ${esc(CONFIG.frase)}</h1>
      <section class="faixa${p && p.rolando ? " ao-vivo" : ""}" aria-label="Próxima live">
        <div class="faixa-live">
          <span class="pulso" aria-hidden="true"></span>
          <div>
            <small>${!p ? "Próxima live" : p.rolando ? "No horário da live agora" : "Próxima live"}</small>
            <strong>${p ? esc(p.titulo) : "Nada marcado ainda"}</strong>
            <span class="faixa-quando">${p
              ? `${quando} • ${esc(p.inicio)}${p.fim ? "–" + esc(p.fim) : ""}${p.rolando ? "" : ` • começa em <span class="contagem-mini" data-alvo="${p.ini.getTime()}"><b data-u="d">0</b>d <b data-u="h">00</b>h <b data-u="m">00</b>m <b data-u="s">00</b>s</span>`}`
              : "Fique de olho na Twitch para os avisos."}</span>
          </div>
        </div>
        <div class="status-twitch" aria-live="polite"><span class="st-bolinha"></span><span class="st-texto">Verificando a Twitch…</span></div>
        <div class="faixa-acoes">
          <a class="btn btn-vazio" href="cronograma.html">Cronograma</a>
          <a class="btn btn-cheio btn-assistir" href="${linkTwitch()}" target="_blank" rel="noopener">Twitch ↗</a>
        </div>
      </section>
      ${fileiraHTML("✓ Adiantados", fila.filter(t => t.adiantado && t.tipo !== "leitura"), "em-breve.html?tipo=adiantado")}
      ${fileiraHTML("Próximos da fila", fila.filter(t => !t.adiantado && t.tipo !== "leitura"), "em-breve.html")}
      ${fileiraHTML("Lista de leitura", fila.filter(t => t.tipo === "leitura"), "em-breve.html?tipo=leitura")}
      ${(() => { const fv = videos.filter(v => v.status === "em-breve"); return fv.length ? `<section class="secao">
        <div class="secao-topo"><h2>Vídeos na fila<small>${fv.length} no total</small></h2><a class="ver-tudo" href="videos.html">Ver todos →</a></div>
        ${listaVideosHTML(fv.slice(0, 5), fv)}</section>` : ""; })()}
      ${fileiraHTML("Animes assistidos", vistos.filter(t => t.tipo === "anime"), "catalogo.html?tipo=anime")}
      ${fileiraHTML("Séries assistidas", vistos.filter(t => t.tipo === "serie"), "catalogo.html?tipo=serie")}
      ${fileiraHTML("Filmes assistidos", vistos.filter(t => t.tipo === "filme"), "catalogo.html?tipo=filme")}
      ${fileiraHTML("Leituras concluídas", vistos.filter(t => t.tipo === "leitura"), "catalogo.html?tipo=leitura")}
    </div>`;
  iniciarContagem();
  ativarSetas();
  verificarAoVivo();
}

/* Pergunta (pelo serviço gratuito decapi.me) se o canal está ao vivo na Twitch agora */
async function verificarAoVivo() {
  const box = $(".status-twitch"); if (!box) return;
  const texto = $(".st-texto", box);
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(`https://decapi.me/twitch/uptime/${encodeURIComponent(CONFIG.twitch)}`, { signal: ctrl.signal, cache: "no-store" });
    const resp = (await r.text()).trim().toLowerCase();
    if (!r.ok || !resp || resp.includes("error") || resp.includes("not found")) throw new Error(resp);
    const aoVivo = !resp.includes("offline");
    box.classList.add(aoVivo ? "ao-vivo" : "offline");
    texto.innerHTML = aoVivo ? "<b>AO VIVO</b> na Twitch agora!" : "Offline na Twitch no momento";
    if (aoVivo) {
      $(".faixa").classList.add("ao-vivo");
      $(".btn-assistir").textContent = "Assistir agora ↗";
    }
  } catch (e) {
    box.hidden = true;   // se o serviço não responder, o aviso some sem quebrar nada
  }
}

/* ---------- Cronograma ---------- */
function paginaCronograma() {
  const hoje = new Date();
  const seg = new Date(hoje); seg.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7)); seg.setHours(0, 0, 0, 0);
  // se já acabaram as lives desta semana, mostra a semana que vem
  const proxSeg = new Date(seg); proxSeg.setDate(seg.getDate() + 7);
  const prox = proximaLive(hoje);
  if (!prox || prox.ini >= proxSeg) seg.setDate(seg.getDate() + 7);
  const dias = Array.from({ length: 7 }, (_, i) => { const d = new Date(seg); d.setDate(seg.getDate() + i); return d; });
  $("#conteudo").innerHTML = `<div class="container">
    <header class="cabecalho"><h1>Cronograma</h1><p>A programação da semana. Horários de Brasília.</p></header>
    <div class="cron-topo">
      ${proximaLiveHTML()}
      <div class="dica"><h2>Quer ver algo na live?</h2>
        <p>No momento, aceitamos apenas <b>patrocínios</b>, feitos pelo Incentive. Os patrocinados entram na fila do <a href="em-breve.html">Em breve</a> e da página de <a href="videos.html">Vídeos</a>.</p>
        ${CONFIG.linkApoie ? `<a class="btn btn-cheio" href="${esc(CONFIG.linkApoie)}" target="_blank" rel="noopener">Patrocinar no Incentive ↗</a>` : ""}</div>
    </div>
    <h2 style="font-size:1.6rem;margin-bottom:12px">Semana</h2>
    <div class="semana">${dias.map(d => diaHTML(d, hoje)).join("")}</div>
  </div>`;
  iniciarContagem();
}

/* ---------- Páginas de lista (Catálogo, Em breve, Vídeos) ---------- */
const LISTAS = {
  catalogo: {
    titulo: "Catálogo", texto: "Tudo o que já assistimos e lemos nas lives.",
    base: () => ITENS.filter(t => t.tipo !== "video" && t.status !== "em-breve"),
    chips: [["todos", "Todos"], ["filme", "Filmes"], ["serie", "Séries"], ["anime", "Animes"], ["leitura", "Leituras"], ["incompleto", "Incompletos"]],
    filtra: (t, f) => f === "todos" || t.tipo === f || t.status === f, nome: ["título", "títulos"],
    vazio: "Assim que terminarmos algo da fila, ele aparece aqui."
  },
  "em-breve": {
    titulo: "Em breve", texto: "A fila do que vamos assistir e ler nas lives, na ordem.",
    base: () => ITENS.filter(t => t.tipo !== "video" && t.status === "em-breve"),
    chips: [["todos", "Todos"], ["adiantado", "✓ Adiantados"], ["anime", "Animes"], ["serie", "Séries"], ["filme", "Filmes"], ["leitura", "Leituras"],
            ["juntos", "👥 Juntos"], ["julio", "Apenas Julio"], ["flavia", "Apenas Flávia"]],   // estes 3 ficam no canto direito
    filtra: (t, f) => f === "todos" || (f === "adiantado" ? t.adiantado
      : f === "juntos" ? !t.para                                   // sem "para" = os dois juntos
      : f === "julio" || f === "flavia" ? semAcento(t.para || "") === f
      : t.tipo === f), nome: ["item na fila", "itens na fila"],
    ordemFila: true, avisoLeitura: true
  },
  videos: {
    titulo: "Vídeos do YouTube", texto: "A fila de vídeos patrocinados pela comunidade para reagirmos em live.",
    base: () => ITENS.filter(t => t.tipo === "video" && t.status === "em-breve"),
    chips: [],
    filtra: () => true, nome: ["vídeo na fila", "vídeos na fila"], videos: true, ordemFila: true,
    vazio: "Nenhum vídeo na lista ainda. Patrocine um vídeo na live para ele aparecer aqui!"
  }
};

/* Vídeos em formato de lista (uma linha por vídeo, sem capa) */
function linhaVideoHTML(t, posicao) {
  const quem = t.patrocinadoPor ? `Patrocinado por <b>${esc(t.patrocinadoPor)}</b>`
    : t.resgatadoPor ? `Resgatado por <b>${esc(t.resgatadoPor)}</b>`
    : t.indicadoPor ? `Indicado por <b>${esc(t.indicadoPor)}</b>` : "";
  return `<a class="linha-video" href="${linkDoItem(t)}">
    <span class="lv-pos">${posicao}</span>
    <span class="lv-info">
      <strong>${esc(t.titulo)}${t.link ? ' <span class="lv-link" title="Tem link">↗</span>' : ""}</strong>
      <small>${[t.canal && esc(t.canal), quem].filter(Boolean).join(" • ")}</small>
    </span>
    ${t.detalhe ? `<span class="lv-dur">${esc(t.detalhe)}</span>` : ""}
  </a>`;
}
function listaVideosHTML(lista, base) {
  return `<div class="lista-videos">${lista.map(t => linhaVideoHTML(t, base.indexOf(t) + 1)).join("")}</div>`;
}

function paginaLista(cfg) {
  const base = cfg.base();
  const params = new URLSearchParams(location.search);
  const estado = {
    filtro: cfg.chips.some(c => c[0] === params.get("tipo")) ? params.get("tipo") : "todos",
    busca: params.get("q") || "",
    ordem: params.get("ordem") || "recentes"
  };
  $("#conteudo").innerHTML = `<div class="container">
    <header class="cabecalho"><h1>${cfg.titulo}</h1><p>${cfg.texto}</p></header>
    <div class="filtros">
      <label class="busca"><span class="pular">Buscar</span>
        <input type="search" placeholder="Buscar pelo nome${cfg.videos ? ", canal ou quem patrocinou" : ""}..." value="${esc(estado.busca)}"></label>
      <div class="chips" role="group" aria-label="Filtrar">${(() => {
        // Juntos / Apenas Julio / Apenas Flávia ficam num grupo próprio, no canto direito
        const PESSOAS = ["juntos", "julio", "flavia"];
        const botao = ([v, n]) => `<button class="chip" data-v="${v}" aria-pressed="${v === estado.filtro}">${n}</button>`;
        const pessoas = cfg.chips.filter(c => PESSOAS.includes(c[0]));
        return cfg.chips.filter(c => !PESSOAS.includes(c[0])).map(botao).join("") +
          (pessoas.length ? `<span class="chips-pessoas">${pessoas.map(botao).join("")}</span>` : "");
      })()}</div>
      <label${cfg.videos ? " hidden" : ""}><span class="pular">Ordenar</span><select class="ordem">
        <option value="recentes">${cfg.ordemFila ? "Ordem da fila" : "Mais recentes"}</option><option value="az">A–Z</option>
        ${cfg.videos ? "" : '<option value="ano">Ano (novos primeiro)</option>'}</select></label>
    </div>
    ${cfg.avisoLeitura && CONFIG.leituraFechada ? '<p class="aviso">📕 <b>Lista de leitura fechada!</b> Novos pedidos de leitura estão pausados por enquanto.</p>' : ""}
    <p class="contador" aria-live="polite"></p>
    <div class="grade${cfg.videos ? " videos" : ""}"></div>
  </div>`;
  $(".ordem").value = estado.ordem;

  const desenhar = () => {
    const termo = semAcento(estado.busca.trim());
    let lista = base.filter(t => cfg.filtra(t, estado.filtro)).filter(t => !termo ||
      semAcento([t.titulo, t.tituloOriginal, t.canal, t.formato, t.patrocinadoPor, t.indicadoPor, t.resgatadoPor, t.adiantadoPor, t.para].join(" ")).includes(termo));
    if (estado.ordem === "az") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
    else if (estado.ordem === "ano") lista.sort((a, b) => (b.ano || 0) - (a.ano || 0));
    else lista.sort((a, b) => a.ordem - b.ordem);
    $(".contador").textContent = plural(lista.length, cfg.nome[0], cfg.nome[1]);
    $(".grade").innerHTML = lista.length ? (cfg.videos ? listaVideosHTML(lista, base) : lista.map(cardHTML).join(""))
      : base.length === 0 && cfg.vazio
        ? `<div class="vazio" style="grid-column:1/-1"><strong>Ainda vazio</strong>${cfg.vazio}</div>`
        : `<div class="vazio" style="grid-column:1/-1"><strong>Nada encontrado</strong>Tente outro nome ou outro filtro.</div>`;
    const p = new URLSearchParams();
    if (estado.filtro !== "todos") p.set("tipo", estado.filtro);
    if (estado.busca) p.set("q", estado.busca);
    if (estado.ordem !== "recentes") p.set("ordem", estado.ordem);
    const qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  };

  $(".busca input").addEventListener("input", e => { estado.busca = e.target.value; desenhar(); });
  $(".ordem").addEventListener("change", e => { estado.ordem = e.target.value; desenhar(); });
  $$(".chip").forEach(c => c.addEventListener("click", () => {
    estado.filtro = c.dataset.v;
    $$(".chip").forEach(x => x.setAttribute("aria-pressed", x === c));
    desenhar();
  }));
  desenhar();
  addEventListener("hashchange", () => abrirPeloEndereco(base));
  abrirPeloEndereco(base);
}

/* ---------- Quem somos ---------- */
function textoSimplesHTML(txt) {
  return String(txt || "").trim().split(/\n\s*\n/).map(bloco => {
    const b = esc(bloco.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return b.startsWith("## ") ? `<h2>${b.slice(3)}</h2>` : `<p>${b.replace(/\n/g, "<br>")}</p>`;
  }).join("");
}
function paginaQuemSomos() {
  const pessoas = typeof QUEM_SOMOS_PESSOAS !== "undefined" ? QUEM_SOMOS_PESSOAS : [];
  $("#conteudo").innerHTML = `<div class="container quem-somos">
    <header class="cabecalho"><h1>Quem somos</h1><p>O casal por trás do ${esc(CONFIG.nome)}.</p></header>
    ${pessoas.length ? `<div class="pessoas">${pessoas.map(p => `
      <div class="pessoa">
        <span class="pessoa-inicial" aria-hidden="true">${p.foto ? `<img src="${esc(p.foto)}" alt="">` : esc(p.nome.charAt(0))}</span>
        <strong>${esc(p.nome)}</strong>
        ${p.instagram ? `<a href="${esc(p.instagram)}" target="_blank" rel="noopener">@${esc(p.instagram.replace(/\/+$/, "").split("/").pop())} ↗</a>` : ""}
      </div>`).join('<span class="pessoas-e" aria-hidden="true">&</span>')}</div>` : ""}
    <article class="texto-quem">${textoSimplesHTML(typeof QUEM_SOMOS !== "undefined" ? QUEM_SOMOS : "")}</article>
    <div class="quem-acoes">
      <a class="btn btn-cheio" href="${linkTwitch()}" target="_blank" rel="noopener">Assistir na Twitch ↗</a>
      <a class="btn btn-vazio" href="redes.html">Ver nossas redes</a>
    </div>
  </div>`;
}

/* ---------- Redes ---------- */
const ICONES_REDES = {
  twitch:    { img: "img/redes/twitch.svg",    fundo: "#9146FF" },
  youtube:   { img: "img/redes/youtube.svg",   fundo: "#FF0000" },
  instagram: { img: "img/redes/instagram.svg", fundo: "linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF)" },
  tiktok:    { img: "img/redes/tiktok.svg",    fundo: "#000000" },
  x:         { img: "img/redes/x.svg",         fundo: "#000000" },
  twitter:   { img: "img/redes/x.svg",         fundo: "#000000" },
  discord:   { img: "img/redes/discord.svg",   fundo: "#5865F2" },
  cinefy:    { img: "img/redes/cinefy.png",    fundo: "#1A1A1A", cheio: true }
};
function iconeRede(r) {
  const i = ICONES_REDES[slug(r.icone || r.nome).replace(/-/g, "")];
  if (!i) return `<span class="rede-icone" aria-hidden="true">${esc(r.nome.charAt(0))}</span>`;
  return `<span class="rede-icone tem-logo${i.cheio ? " cheio" : ""}" style="background:${i.fundo}" aria-hidden="true"><img src="${i.img}" alt=""></span>`;
}
function paginaRedes() {
  const redes = (CONFIG.redes || []).filter(r => r.url);
  $("#conteudo").innerHTML = `<div class="container">
    <header class="cabecalho"><h1>Redes</h1><p>Siga o ${esc(CONFIG.nome)} em todo lugar.</p></header>
    <div class="redes">${redes.map(r => `
      <a class="rede" href="${esc(r.url)}" target="_blank" rel="noopener">
        ${iconeRede(r)}
        <span><strong>${esc(r.nome)}</strong><small>${esc(r.texto || "")}</small></span>
        <span class="rede-seta" aria-hidden="true">↗</span></a>`).join("")}</div>
  </div>`;
}

/* ---------- Animação: itens surgem suavemente ao aparecer na tela ---------- */
function ativarRevelar() {
  const SELETOR = ".card, .linha-video, .dia, .rede, .pessoa, .faixa, .dica, .prox, .texto-quem > *, .secao-topo";
  const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  const obs = semAnimacao ? null : new IntersectionObserver(entradas => entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
  }), { rootMargin: "0px 0px -40px 0px" });
  const preparar = raiz => {
    $$(SELETOR, raiz).forEach(el => {
      if (el.classList.contains("revelar")) return;
      if (semAnimacao) return;
      const irmaos = el.parentElement ? [...el.parentElement.children] : [];
      el.style.setProperty("--atraso", `${Math.min(irmaos.indexOf(el), 8) * 0.06}s`);
      el.classList.add("revelar");
      obs.observe(el);
    });
  };
  preparar(document);
  new MutationObserver(() => preparar(document)).observe($("#conteudo"), { childList: true, subtree: true });
}

/* ---------- Tema de Natal ----------
   Liga sozinho entre CONFIG.natal.inicio e CONFIG.natal.fim (dia/mês).
   Coloca a classe "tema-natal" no <html> (o visual fica no estilo.css) e cria a neve. */
function natalAtivo(hoje = new Date()) {
  const n = CONFIG.natal;
  if (!n || !n.inicio || !n.fim) return false;
  const num = dm => { const [d, m] = dm.split("/").map(Number); return m * 100 + d; };   // "06/01" -> 106
  const agora = (hoje.getMonth() + 1) * 100 + hoje.getDate();
  const ini = num(n.inicio), fim = num(n.fim);
  return ini <= fim ? agora >= ini && agora <= fim : agora >= ini || agora <= fim;       // dez -> jan vira o ano
}
function temaNatal() {
  if (!natalAtivo()) return;
  document.documentElement.classList.add("tema-natal");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // quem pede menos movimento não vê neve
  const neve = document.createElement("div");
  neve.className = "neve";
  neve.setAttribute("aria-hidden", "true");
  // 36 flocos com posição, tamanho e velocidade variados (sempre os mesmos valores, sem sorteio)
  for (let i = 0; i < 36; i++) {
    const f = document.createElement("i");
    f.style.cssText = `left:${(i * 37) % 100}%;--t:${3 + (i * 7) % 5}px;--d:${9 + (i * 5) % 9}s;--a:-${(i * 3) % 14}s;--x:${(i % 2 ? 1 : -1) * (10 + (i * 11) % 30)}px`;
    neve.appendChild(f);
  }
  document.body.appendChild(neve);
}

/* ---------- Início ---------- */
(async function iniciar() {
  temaNatal();
  const [videos, fila, catalogo, leituras] = await Promise.all([
    carregarPlanilhaVideos(), carregarJSON("fila"), carregarJSON("catalogo"), carregarJSON("leituras")]);
  prepararDados(videos, [...fila, ...catalogo], leituras);
  montarTopo();
  montarRodape();
  if (PAGINA === "inicio") paginaInicio();
  else if (PAGINA === "cronograma") paginaCronograma();
  else if (PAGINA === "redes") paginaRedes();
  else if (PAGINA === "quem-somos") paginaQuemSomos();
  else if (LISTAS[PAGINA]) paginaLista(LISTAS[PAGINA]);
  if ($("#conteudo")) ativarRevelar();
})();
