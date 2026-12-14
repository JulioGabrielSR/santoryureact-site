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
  ["em-breve.html", "em-breve", "Nossa Lista"],
  ["videos.html", "videos", "Vídeos"],
  ["marvel.html", "marvel", "Marvel"],
  ["apoiadores.html", "apoiadores", "Apoiadores"],
  ["colecao.html", "colecao", "Coleção"],
  ["batalha.html", "batalha", "CardsBattle"],
  ["loja.html", "loja", "Resgates"],
  ["redes.html", "redes", "Redes"],
  ["quem-somos.html", "quem-somos", "Quem somos"]
];
// Pacotes e Álbum agora ficam dentro do CardsBattle: a Coleção sai do menu do topo.
// (para voltar a Coleção ao menu, trocar true por false)
const JOGO_NOVO = true;
const PAG_JOGO = /batalha-nova/.test(location.pathname) ? "batalha-nova.html" : "batalha.html";
if (JOGO_NOVO) PAGINAS.splice(PAGINAS.findIndex(p => p[1] === "colecao"), 1);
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

/* ---------- ÍCONES DO SITE (desenhados em linha, no lugar dos emojis) ----------
   Uso: icone("moeda") → devolve o desenho. A cor é a do texto em volta.
   Para criar um ícone novo: copie uma linha e desenhe com <path>, <circle>... (grade de 24x24). */
const ICONES = {
  moeda:      '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5"/><path d="M12 9.5v5"/>',
  livro:      '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
  livroFechado: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
  carrinho:   '<path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  prancheta:  '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  cartas:     '<rect x="3" y="6" width="11" height="15" rx="1.5" transform="rotate(-8 8 13)"/><rect x="10" y="3" width="11" height="15" rx="1.5"/>',
  coroa:      '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  medalha:    '<path d="M8 3l2.5 6M16 3l-2.5 6"/><circle cx="12" cy="15" r="6"/><path d="M12 12.5l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
  trofeu:     '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',
  coracao:    '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  filme:      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  ingresso:   '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  fogo:       '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.5 3-5.5 3.5-9 2 1.5 3 3.5 3 5 1-1 1.5-2.2 1.5-3.5 2.5 2 5 4.6 5 7.5 0 3.4-2.5 6-6.5 6z"/>',
  pessoas:    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .8 3.2 2.6 3.6 5.2"/>',
  cadeado:    '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  lapis:      '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>',
  disquete:   '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M8 3v5h7V3M8 21v-6h8v6"/>',
  lupa:       '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  brilho:     '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  caixa:      '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
  ampulheta:  '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  relogio:    '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  diamante:   '<path d="M6 4h12l3.5 5L12 21 2.5 9z"/><path d="M2.5 9h19M9 4l3 17M15 4l-3 17"/>',
  foguete:    '<path d="M12 3c3.5 2 5 5.5 5 9.5l-2.5 3h-5L7 12.5C7 8.5 8.5 5 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9.5 15.5L7 20l3-1.5M14.5 15.5L17 20l-3-1.5"/>',
  arvore:     '<path d="M12 3l5 6h-3l4 5h-3l4 5H5l4-5H6l4-5H7z"/><path d="M12 19v2.5"/>',
  festa:      '<path d="M4 20l4-12 8 8z"/><path d="M14 4v2M18 6l-1.5 1.5M20 10h-2M11 6.5c.5-1 .3-2-.5-2.5M17.5 13c1-.5 2-.3 2.5.5"/>',
  infinito:   '<path d="M8 15.5a3.5 3.5 0 1 1 0-7c2.5 0 5.5 7 8 7a3.5 3.5 0 1 0 0-7c-2.5 0-5.5 7-8 7z"/>',
  controle:   '<path d="M7 7h10a4.5 4.5 0 0 1 4.3 5.8l-1 3.5a2.6 2.6 0 0 1-4.4 1.1L14 15.5h-4l-1.9 1.9a2.6 2.6 0 0 1-4.4-1.1l-1-3.5A4.5 4.5 0 0 1 7 7z"/><path d="M8 10v3M6.5 11.5h3"/><circle cx="16" cy="11" r=".6"/><circle cx="17.5" cy="12.8" r=".6"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  arcoiris:   '<path d="M3 18a9 9 0 0 1 18 0"/><path d="M6.5 18a5.5 5.5 0 0 1 11 0"/><path d="M10 18a2 2 0 0 1 4 0"/>',
  imagem:     '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M20.5 15.5l-5-5-9 9"/>',
  olhos:      '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  ajuda:      '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17.2" r=".6"/>',
  pessoa:     '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  bandeira:   '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  presente:   '<rect x="4" y="9" width="16" height="12" rx="1.5"/><path d="M3 9h18v-2.5H3zM12 6.5V21"/><path d="M12 6.5C10 3 6.5 3.5 8 6.5M12 6.5c2-3.5 5.5-3 4 0"/>',
  twitch:     '<path d="M5 3.5L3.5 7v12.5h4.5V22l2.5-2.5h3.5l5-5V3.5z"/><path d="M11 8v4.5M15.5 8v4.5"/>'
};
function icone(nome, classe = "") {
  return `<svg class="icone${classe ? " " + classe : ""}" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome] || ""}</svg>`;
}
// no HTML fixo das páginas: <span data-icone="carrinho"></span> vira o desenho
function preencherIcones() { document.querySelectorAll("[data-icone]:empty").forEach(el => el.innerHTML = icone(el.dataset.icone)); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", preencherIcones); else preencherIcones();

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

/* ---------- Planilha Google (abas Cronograma, Obras, Leituras e Aviso) ----------
   Os links ficam em PLANILHA, no dados.js. Link vazio = o site usa os dados de sempre.
   Mudar a planilha NÃO gasta créditos do Netlify: quem busca é o navegador do visitante. */
function linkPlanilha(aba) {
  return (typeof PLANILHA !== "undefined" && PLANILHA[aba]) || "";
}
// Nome da coluna -> nome do campo no site (o nome da coluna é comparado sem acento, espaço ou maiúscula)
const COLUNAS = {
  titulo: "titulo", status: "status", tipo: "tipo", formato: "formato", para: "para", ano: "ano",
  detalhe: "detalhe", adiantado: "adiantado", patrocinadopor: "patrocinadoPor", resgatadopor: "resgatadoPor",
  indicadopor: "indicadoPor", adiantadopor: "adiantadoPor", capa: "capa", cinefy: "cinefy", sinopse: "sinopse",
  dia: "dia", inicio: "inicio", fim: "fim", aviso: "aviso", link: "link",
  filme: "titulo", julio: "julio", flavia: "flavia", catalogo: "catalogo"   // aba Marvel
};
// Baixa uma aba e devolve uma lista de objetos (uma por linha). Devolve null se der erro.
async function lerAba(aba) {
  const url = linkPlanilha(aba);
  if (!url) return null;
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 7000);
    const r = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const linhas = lerCSV(await r.text());
    const campos = (linhas.shift() || []).map(h => COLUNAS[semAcento(h).replace(/[^a-z0-9]/g, "")]);
    if (!campos.length || !campos.some(Boolean)) throw new Error("aba sem cabeçalho");
    return linhas.map(l => {
      const o = {};
      campos.forEach((c, i) => {
        const val = String(l[i] || "").trim();
        if (c && val && !/^(=|#(ERROR|N\/A|REF|VALUE|NAME))/i.test(val)) o[c] = val;   // ignora fórmulas e erros
      });
      return o;
    });
  } catch (e) { console.warn("Não carregou a aba " + aba + " da planilha", e); return null; }
}
// Ajusta o que vem da planilha para o formato que o site usa
function arrumarObra(o) {
  if (o.status) {
    const s = semAcento(o.status);
    o.status = /incomplet|metade/.test(s) ? "incompleto" : /breve|fila/.test(s) ? "em-breve" : "assistido";
  }
  if (o.tipo) o.tipo = semAcento(o.tipo);
  if ("adiantado" in o) {
    if (/^(sim|s|x|true|1)$/.test(semAcento(o.adiantado))) o.adiantado = true; else delete o.adiantado;
  }
  if (o.ano && /^\d+$/.test(o.ano)) o.ano = Number(o.ano);
  if (o.para) o.para = /flav/.test(semAcento(o.para)) ? "Flávia" : /julio/.test(semAcento(o.para)) ? "Julio" : o.para;
  return o;
}
async function carregarObras(aba, arquivos) {
  const daPlanilha = await lerAba(aba);
  if (daPlanilha) return daPlanilha.filter(o => o.titulo).map(arrumarObra);
  // planilha sem link ou com erro: usa os arquivos de sempre (dados/*.json)
  const listas = await Promise.all(arquivos.map(carregarJSON));
  return listas.flat();
}
// Aba Cronograma: troca o CRONOGRAMA e as FOLGAS do dados.js pelo que está na planilha
async function carregarCronograma() {
  const linhas = await lerAba("cronograma");
  if (!linhas) return;
  const novo = {}, folgas = {};
  DIAS.forEach(d => novo[d] = []);
  for (const l of linhas) {
    const d = semAcento(l.dia).slice(0, 3);
    const chave = DIAS.find(x => x.startsWith(d));
    if (!d || !chave) continue;
    // o Google às vezes escreve "11:30:00" ou "9:00": deixa sempre "HH:MM"
    for (const h of ["inicio", "fim"]) {
      const m = String(l[h] || "").match(/(\d{1,2})[:h](\d{2})/);
      if (!m) { delete l[h]; continue; }
      let hora = Number(m[1]);
      if (/pm/i.test(l[h]) && hora < 12) hora += 12;   // "4:30 PM" = 16:30
      if (/am/i.test(l[h]) && hora === 12) hora = 0;
      l[h] = String(hora).padStart(2, "0") + ":" + m[2];
    }
    if (l.titulo) { if (l.tipo) l.tipo = TIPOS[semAcento(l.tipo)] ? semAcento(l.tipo) : l.tipo; novo[chave].push(l); }
    else if (l.detalhe) folgas[chave] = l.detalhe;   // linha só com Dia + Detalhe = mensagem de folga
  }
  for (const k in CRONOGRAMA) delete CRONOGRAMA[k];
  Object.assign(CRONOGRAMA, novo);
  if (typeof FOLGAS !== "undefined") { for (const k in FOLGAS) delete FOLGAS[k]; Object.assign(FOLGAS, folgas); }
}
// Aba Aviso: o primeiro texto da coluna Aviso aparece numa faixa no topo de todas as páginas
async function carregarAviso() {
  const linhas = await lerAba("aviso");
  const l = (linhas || []).find(x => x.aviso);
  return l ? { texto: l.aviso, link: l.link || "" } : null;
}
function mostrarAviso(a) {
  if (!a) return;
  const faixa = document.createElement("div");
  faixa.className = "aviso-topo";
  faixa.innerHTML = a.link
    ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.texto)}</a>`
    : esc(a.texto);
  $("#topo").appendChild(faixa);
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
    // Sem capa na planilha? Tenta "capas/nome-da-obra.jpg" (se o arquivo não existir, aparece a capa colorida com o nome)
    if (item.tipo !== "video" && !item.capa) item.capa = `capas/${slug(item.titulo)}.jpg`;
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
      <div class="conta-topo" id="contaTopo"></div>
    </div>`;
  const botao = $(".btn-menu"), menu = $("#menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
    botao.textContent = aberto ? "✕" : "☰";
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
}

/* ---------- Login com a Twitch (o mesmo da Coleção, vale para o site todo) ----------
   Mostra "Entrar" na barra de cima. Depois de entrar, aparece a foto da pessoa;
   clicando nela abre um menuzinho com os pontos, o álbum e o botão de sair.
   A chave abaixo é PÚBLICA (pode ficar aqui). Nunca coloque a chave secreta. */
const SUPA_URL = "https://pjzpqulhoinqqybdtmwe.supabase.co";
const SUPA_CHAVE = "sb_publishable_cu-0MFvhWVB4BKuynK-kag_FuRhLi3k";
const CONTAS_CANAL = ["santoryureact"];   // nicks que veem o link "Painel de Resgates" no menu da conta
function carregarSupabase() {
  if (window.supabase) return Promise.resolve();   // a página da Coleção já carrega
  return new Promise((ok, erro) => {
    const s = document.createElement("script");
    s.src = "supabase.js?v=2.120.0";
    s.onload = ok; s.onerror = erro;
    document.head.appendChild(s);
  });
}
async function montarConta() {
  const caixa = $("#contaTopo");
  if (!caixa) return;
  try { await carregarSupabase(); } catch (e) { return; }   // sem internet para o Supabase: só não mostra
  const sb = window.supabase.createClient(SUPA_URL, SUPA_CHAVE);
  const { data: { session } } = await sb.auth.getSession();
  if (!session) {
    caixa.innerHTML = `<button class="btn-entrar" type="button">Entrar</button>`;
    caixa.querySelector("button").onclick = () =>
      sb.auth.signInWithOAuth({ provider: "twitch", options: { redirectTo: location.origin + location.pathname } });
    return;
  }
  const m = session.user.user_metadata || {};
  const nome = m.nickname || m.name || m.full_name || "?";
  const foto = m.avatar_url || m.picture;
  // a conta do canal ganha o link para o painel de Resgates
  // (só esconde o link; quem protege os dados de verdade é a função "loja" no Supabase)
  const twitch = (session.user.identities || []).find(i => i.provider === "twitch");
  const ehCanal = CONTAS_CANAL.includes(String(twitch?.identity_data?.name || "").toLowerCase());
  caixa.innerHTML = `
    <button class="avatar" type="button" aria-expanded="false" aria-label="Minha conta">${foto ? `<img src="${esc(foto)}" alt="">` : esc(nome[0])}</button>
    <div class="conta-menu" hidden>
      <div class="conta-quem"><b>@${esc(nome)}</b><small class="conta-pontos">${icone("moeda")} carregando...</small></div>
      ${CONFIG.avisoJogo ? "" : `<a href="${JOGO_NOVO ? PAG_JOGO : "colecao.html"}#album">${icone("livro")} Meu álbum</a><a href="${JOGO_NOVO ? PAG_JOGO + "#pacotes" : "colecao.html#loja"}">${icone("cartas")} Pacotes da coleção</a>`}
      <a href="loja.html">${icone("carrinho")} Resgates</a>
      ${ehCanal ? `<a href="painel.html">${icone("olhos")} Painel do Canal</a><a href="resgates.html">${icone("prancheta")} Painel de Resgates</a>` : ""}
      <button class="sair" type="button">Sair</button>
    </div>`;
  const botao = $(".avatar", caixa), menu = $(".conta-menu", caixa);
  let pontosLidos = false;
  botao.onclick = async e => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    botao.setAttribute("aria-expanded", !menu.hidden);
    if (menu.hidden || pontosLidos) return;
    pontosLidos = true;   // os pontos só são buscados na 1ª vez que abre o menu
    const { data } = await sb.functions.invoke("abrir-pacote", { body: { acao: "pontos" } });
    $(".conta-pontos", caixa).innerHTML = icone("moeda") + (data?.pontos != null ? ` ${Number(data.pontos).toLocaleString("pt-BR")} pontos` : " pontos indisponíveis");
  };
  menu.onclick = e => e.stopPropagation();
  document.addEventListener("click", () => { menu.hidden = true; botao.setAttribute("aria-expanded", "false"); });
  $(".sair", caixa).onclick = async () => { await sb.auth.signOut(); location.reload(); };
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
    <p>${quando} • ${esc(p.inicio)}${p.fim ? " – " + esc(p.fim) : ""}${p.detalhe ? " • " + esc(p.detalhe) : ""}</p>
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
  const tag = `${esc(ev.inicio)}${ev.fim ? " – " + esc(ev.fim) : ""}`;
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
function ativarSetas(raiz = document) {
  $$(".fileira-box", raiz).forEach(box => {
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
/* ---------- Ranking de apoiadores ----------
   Soma PONTOS para cada nome que aparece nas obras, leituras e vídeos.
   Nomes separados por vírgula ou & ganham os pontos cada um.
   Quem fica de fora: "???" e "Anônimo" (coloque outros nomes em IGNORAR, se quiser).
   Para mudar quanto vale cada apoio, troque os números em PONTOS. */
const PONTOS = {
  patrocinioObra: 5,      // patrocinar filme, série ou anime
  patrocinioLeitura: 2,   // patrocinar leitura
  patrocinioVideo: 2,     // patrocinar vídeo do YouTube
  adiantar: 3,            // adiantar uma obra na fila
  resgatar: 1             // resgatar
};
const RANKING_MAXIMO = 20;   // quantas pessoas aparecem na página de apoiadores
const TITULO_PRIMEIRO = "👑 Rico do Santoryu";   // título que aparece embaixo do nome do 1º lugar
const IGNORAR = ["???", "anonimo", "anonima"];
function rankingApoiadores() {
  const pessoas = {};
  const somar = (texto, tipo, pontos) =>
    String(texto || "").split(/[,&]/).map(n => n.trim()).filter(Boolean).forEach(nome => {
      const chave = semAcento(nome);
      if (IGNORAR.includes(chave) || /^\?+$/.test(chave)) return;
      const p = pessoas[chave] ||= { nome, patrocinou: 0, adiantou: 0, resgatou: 0, pontos: 0 };
      p[tipo]++; p.pontos += pontos;
    });
  ITENS.forEach(t => {
    if (t.status !== "em-breve") return;   // REGRA: só conta enquanto a obra está na fila (assistido/incompleto não contam)
    const valor = t.tipo === "video" ? PONTOS.patrocinioVideo : t.tipo === "leitura" ? PONTOS.patrocinioLeitura : PONTOS.patrocinioObra;
    somar(t.patrocinadoPor, "patrocinou", valor);
    somar(t.adiantadoPor, "adiantou", PONTOS.adiantar);
    somar(t.resgatadoPor, "resgatou", PONTOS.resgatar);
  });
  // mais pontos primeiro; empate: quem mais patrocinou; depois ordem alfabética
  return Object.values(pessoas).sort((a, b) =>
    b.pontos - a.pontos || b.patrocinou - a.patrocinou || a.nome.localeCompare(b.nome, "pt-BR"));
}
function apoiosTexto(p) {
  return [p.patrocinou && plural(p.patrocinou, "patrocínio", "patrocínios"),
    p.adiantou && plural(p.adiantou, "adiantamento", "adiantamentos"),
    p.resgatou && plural(p.resgatou, "resgate", "resgates")].filter(Boolean).join(" • ");
}
const MEDALHAS = [icone("medalha", "ouro"), icone("medalha", "prata"), icone("medalha", "bronze")];   // 1º, 2º e 3º lugar
function podioHTML(lista) {
  return `<div class="podio">${lista.slice(0, 3).map((p, i) => `
    <div class="podio-lugar lugar-${i + 1}">
      <span class="podio-medalha" aria-hidden="true">${MEDALHAS[i]}</span>
      <strong${i === 0 ? ' class="nome-rgb"' : ""}>${esc(p.nome)}</strong>
      ${i === 0 ? `<span class="podio-titulo">${esc(TITULO_PRIMEIRO).replace("👑", '<span class="coroa-rgb">' + icone("coroa") + '</span>')}</span>` : ""}
      <span class="podio-pontos">${plural(p.pontos, "ponto", "pontos")}</span>
      <small>${apoiosTexto(p)}</small>
    </div>`).join("")}</div>`;
}
/* Topo padrão das páginas (quadro com degradê, selo dourado e título com uma palavra em dourado).
   capas = lista de imagens para o leque do lado direito (opcional). */
function topoHTML(selo, titulo, texto, capas = []) {
  const leque = capas.filter(Boolean).slice(0, 3);
  return `<section class="mv-hero hero-canal${leque.length ? "" : " sem-lado"}">
      <div class="mv-hero-texto">
        <span class="mv-selo">${selo}</span>
        <h1>${titulo}</h1>
        <p>${texto}</p>
      </div>
      ${leque.length ? `<div class="mv-hero-capas" aria-hidden="true">${leque.map(c => `<img src="${esc(c)}" alt="" loading="lazy">`).join("")}</div>` : ""}
    </section>`;
}
function paginaApoiadores() {
  const lista = rankingApoiadores().slice(0, RANKING_MAXIMO);
  $("#conteudo").innerHTML = `<div class="container">
    ${topoHTML("Ranking da comunidade", "Nossos <em>apoiadores</em>", "Quem mais apoiou as lives patrocinando, adiantando e resgatando obras. Obrigado! " + icone("coracao", "ouro"))}
    ${lista.length ? podioHTML(lista) : "<p>Ainda não tem ninguém aqui.</p>"}
    ${lista.length > 3 ? `<ol class="ranking" start="4">${lista.slice(3).map(p => `
      <li><strong>${esc(p.nome)}</strong><small>${apoiosTexto(p)}</small><b class="ranking-pontos">${plural(p.pontos, "pt", "pts")}</b></li>`).join("")}</ol>` : ""}
    <section class="ranking-regras">
      <h2>Como funcionam os pontos?</h2>
      <p>Cada apoio que você faz para as lives vale pontos. Quanto mais você apoia, mais alto fica no ranking!</p>
      <ul>
        <li>${icone("filme")} Patrocinar um <b>filme, série ou anime</b>: <b>${plural(PONTOS.patrocinioObra, "ponto", "pontos")}</b></li>
        <li>⏩ <b>Adiantar</b> uma obra na fila: <b>${plural(PONTOS.adiantar, "ponto", "pontos")}</b></li>
        <li>${icone("livro")} Patrocinar uma <b>leitura</b>: <b>${plural(PONTOS.patrocinioLeitura, "ponto", "pontos")}</b></li>
        <li>▶️ Patrocinar um <b>vídeo do YouTube</b>: <b>${plural(PONTOS.patrocinioVideo, "ponto", "pontos")}</b></li>
        <li>${icone("ingresso")} <b>Resgatar</b> uma obra: <b>${plural(PONTOS.resgatar, "ponto", "pontos")}</b></li>
      </ul>
      <p>Se um apoio foi feito por mais de uma pessoa, cada uma ganha os pontos completos.
        Em caso de empate, fica na frente quem patrocinou mais vezes.
        Apoios anônimos não entram no ranking.</p>
      <p>Os pontos só valem enquanto a obra está na fila para assistir. Quando ela é assistida, os pontos daquela obra saem do ranking.
        O ranking conta os apoios a partir de um certo período, então alguns apoios mais antigos podem não aparecer aqui.</p>
    </section>
  </div>`;
}

/* Banner do CardsBattle (Início). Os textos ficam no dados.js, em CONFIG.bannerCardsBattle.
   Os desenhos (img/banner-cardsbattle) saíram do próprio jogo: Gojo contra Sukuna, cada um no seu domínio. */
/* Aviso de jogo fora do ar. O texto fica no dados.js, em CONFIG.avisoJogo. "tag" = h1 na página do jogo, h2 na inicial. */
function avisoJogoHTML(tag = "h2") {
  const a = CONFIG.avisoJogo; if (!a) return "";
  return `<section class="aviso-jogo"><${tag}>${esc(a.titulo)}</${tag}><p>${esc(a.texto)}</p><p>${esc(a.final)}</p></section>`;
}
function bannerCardsBattleHTML() {
  const b = CONFIG.bannerCardsBattle; if (!b) return avisoJogoHTML();
  return `<a class="bcb" href="batalha.html" aria-label="CardsBattle: ${esc(b.botao)}">
    <span class="bcb-cena bcb-azul"></span><span class="bcb-cena bcb-vermelho"></span><span class="bcb-raio"></span><span class="bcb-sombra"></span>
    <span class="bcb-lutador bcb-gojo"></span><span class="bcb-lutador bcb-sukuna"></span>
    <span class="bcb-meio">
      <small>${esc(b.selo)}</small>
      <img src="img/logo-cardsbattle.webp" alt="CardsBattle" width="900" height="256">
      <span class="bcb-texto">${esc(b.texto)}</span>
      <span class="btn btn-cheio">${esc(b.botao)}</span>
    </span>
  </a>`;
}

function paginaInicio() {
  const midia = ITENS.filter(t => t.tipo !== "video");
  const vistos = midia.filter(t => t.status !== "em-breve");
  const fila = midia.filter(t => t.status === "em-breve");
  const videos = ITENS.filter(t => t.tipo === "video");
  $("#conteudo").innerHTML = `
    <div class="container">
      <h1 class="so-leitor">${esc(CONFIG.nome)} — ${esc(CONFIG.frase)}</h1>
      <div id="lancamentos"></div><!-- "Últimos lançamentos na Cinefy" entra aqui sozinho (carregarLancamentos) -->
      ${bannerCardsBattleHTML()}
      ${fileiraHTML("✓ Adiantados", fila.filter(t => t.adiantado && t.tipo !== "leitura"), "em-breve.html?tipo=adiantado")}
      ${fileiraHTML("Lista de leitura", fila.filter(t => t.tipo === "leitura"), "em-breve.html?tipo=leitura")}
      ${(() => { const fv = videos.filter(v => v.status === "em-breve"); return fv.length ? `<section class="secao">
        <div class="secao-topo"><h2>Vídeos na fila<small>${fv.length} no total</small></h2><a class="ver-tudo" href="videos.html">Ver todos →</a></div>
        ${listaVideosHTML(fv.slice(0, 5), fv)}</section>` : ""; })()}
      ${(() => { const r = rankingApoiadores(); return r.length ? `<section class="secao">
        <div class="secao-topo"><h2>Top apoiadores</h2><a class="ver-tudo" href="apoiadores.html">Ver ranking →</a></div>
        ${podioHTML(r)}</section>` : ""; })()}
      ${fileiraHTML("Animes assistidos", vistos.filter(t => t.tipo === "anime"), "catalogo.html?tipo=anime")}
      ${fileiraHTML("Séries assistidas", vistos.filter(t => t.tipo === "serie"), "catalogo.html?tipo=serie")}
      ${fileiraHTML("Filmes assistidos", vistos.filter(t => t.tipo === "filme"), "catalogo.html?tipo=filme")}
      ${fileiraHTML("Leituras concluídas", vistos.filter(t => t.tipo === "leitura"), "catalogo.html?tipo=leitura")}
    </div>`;
  ativarSetas();
  carregarLancamentos();
}

/* Mouse perto da borda direita/esquerda da fileira = ela anda sozinha para aquele lado.
   Quanto mais perto da borda, mais rápido. Só com mouse (no celular continua deslizando com o dedo). */
function rolarPeloMouse(box) {
  const f = $(".fileira", box);
  const BORDA = 0.18;        // tamanho da área que faz andar (18% de cada lado)
  const VELOCIDADE = 14;     // pixels por quadro, no máximo
  let vel = 0, rodando = false;
  const anda = () => {
    if (!vel) { rodando = false; return; }
    f.scrollLeft += vel;
    requestAnimationFrame(anda);
  };
  box.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;   // 0 = borda esquerda, 1 = borda direita
    vel = x < BORDA ? -VELOCIDADE * (1 - x / BORDA)
        : x > 1 - BORDA ? VELOCIDADE * (1 - (1 - x) / BORDA) : 0;
    if (vel && !rodando) { rodando = true; requestAnimationFrame(anda); }
  });
  box.addEventListener("pointerleave", () => { vel = 0; });
}

/* ---------- Últimos lançamentos na Cinefy (Início) ----------
   Pega na Cinefy as últimas obras postadas no canal (uma capa por obra, a mais recente primeiro).
   Atualiza sozinho: postou na Cinefy, aparece aqui. Se a Cinefy não responder, a fileira some. */
const CINEFY_API = "https://api.cinefy.gg/v2/channels/santoryureact/titles";
async function carregarLancamentos() {
  const box = $("#lancamentos"); if (!box) return;
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(CINEFY_API, { signal: ctrl.signal, headers: { "Accept-Language": "pt-BR" } });
    const lista = ((await r.json()).items || []).filter(i => i.title && i.title.poster);
    if (!lista.length) return;
    const card = ({ title: o, video: v }) => {
      const dias = v ? Math.floor((Date.now() - new Date(v.publishedAt)) / 86400000) : null;
      const quando = dias === null ? "" : dias === 0 ? "Hoje" : dias === 1 ? "Ontem" : `Há ${dias} dias`;
      const link = v ? `https://cinefy.gg/watch/${v.id}` : CONFIG.linkVods;
      // estilo Netflix: imagem deitada (backdrop) com o logo da obra por cima; sem backdrop, usa a capa
      const img = o.backdrop ? `${o.backdrop}?width=640` : `${o.poster}?width=640`;
      return `<a class="card card-lanc" href="${esc(link)}" target="_blank" rel="noopener"${o.kind !== "movie" && v ? ` data-serie="${esc(o.id)}" data-video="${esc(v.id)}"` : ""}>
        <div class="card-capa"><img class="lanc-fundo" src="https://cdn.cinefy.gg/titles/${esc(img)}" alt="" loading="lazy" decoding="async">
          ${o.titleLogo ? `<img class="lanc-logo" src="https://cdn.cinefy.gg/titles/${esc(o.titleLogo)}?width=400" alt="${esc(o.name)}" loading="lazy">` : ""}
          <span class="card-hover" aria-hidden="true"><em>Assistir na Cinefy ↗</em></span></div>
        <div class="card-info"><strong>${esc(o.name)}</strong><small>${o.kind === "movie" ? "Filme" : "Série"}${quando ? " • " + quando : ""}</small></div>
      </a>`;
    };
    box.innerHTML = `<section class="secao">
      <div class="secao-topo"><h2>Últimos lançamentos na Cinefy</h2><a class="ver-tudo" href="${esc(CONFIG.linkVods)}" target="_blank" rel="noopener">Ver tudo ↗</a></div>
      <div class="fileira-box">
        <div class="fileira lanc">${lista.map(card).join("")}</div>
      </div></section>`;
    // sem setinhas: a fileira anda com o mouse na borda (rolarPeloMouse)
    rolarPeloMouse($(".fileira-box", box));
    // capa da temporada DESLIGADA (fica a imagem larga inteira). Para religar, tire as // da linha abaixo:
    // $$("[data-serie]", box).forEach(capaDaTemporada);
  } catch (e) {
    box.remove();   // sem Cinefy, sem fileira (o resto da página continua normal)
  }
}

/* Séries: troca a arte pela capa da TEMPORADA do último episódio postado.
   A temporada sai do nome do vídeo: "2TEP05" = temporada 2; "Season 2" = temporada 2.
   Se não achar (ou a Cinefy não tiver capa da temporada), fica a arte normal da série. */
async function capaDaTemporada(card) {
  const api = u => fetch("https://api.cinefy.gg/v2/" + u, { headers: { "Accept-Language": "pt-BR" } }).then(r => r.json());
  try {
    const video = await api("videos/" + card.dataset.video);
    const m = String(video.title || "").match(/(\d+)\s*T\s*EP|Season\s*(\d+)|Temporada\s*(\d+)/i);
    if (!m) return;
    const num = Number(m[1] || m[2] || m[3]);
    const temporadas = await api("titles/" + card.dataset.serie + "/children");
    const t = (temporadas || []).find(s => s.number === num);
    if (!t) return;
    const temp = await api("titles/" + t.id);
    if (!temp.poster) return;
    const capa = `https://cdn.cinefy.gg/titles/${temp.poster}?width=400`;
    // fundo: a capa da temporada desfocada; na direita: a capa inteira, em pé
    const fundo = $(".lanc-fundo", card);
    fundo.src = capa;
    fundo.insertAdjacentHTML("afterend", `<img class="lanc-poster" src="${esc(capa)}" alt="" loading="lazy">
      <span class="lanc-temp">Temporada ${num}</span>`);
    card.classList.add("com-temporada");
  } catch (e) { /* sem problema: fica a arte da série */ }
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

/* ---------- Notas da Saga Marvel (página marvel.html) ----------
   Vem da aba "Marvel" da planilha (colunas Filme, Júlio, Flávia, Catálogo).
   Se a planilha não estiver ligada, usa o arquivo dados/marvel.json.
   "Catálogo" = nome do filme igual ao do catálogo do site, para puxar a capa e o link da Cinefy.
   A ordem das linhas é a ordem cronológica. Nota acima de 10 ganha destaque (ícone de fogo). */
async function carregarMarvel() {
  const lista = (await lerAba("marvel")) || (await carregarJSON("marvel"));
  return lista.filter(f => f.titulo);
}
function lerNota(v) {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return isNaN(n) ? null : n;
}
function notaTexto(n) {
  return n === null ? "–" : String(Math.round(n * 100) / 100).replace(".", ",");
}
// A cor da nota muda conforme a faixa: acima de 10 dourado, 9+ verde, 8+ azul, 7+ laranja, abaixo de 7 vermelho
function notaHTML(n) {
  if (n === null) return `<span class="nota nota-vazia">–</span>`;
  const faixa = n > 10 ? "alem" : n >= 9 ? "9" : n >= 8 ? "8" : n >= 7 ? "7" : "0";
  return `<span class="nota nota-${faixa}">${notaTexto(n)}${n > 10 ? " " + icone("fogo") : ""}</span>`;
}
function paginaMarvel(lista) {
  lista = (lista || []).map((f, i) => {
    const j = lerNota(f.julio), fl = lerNota(f.flavia);
    const media = j !== null && fl !== null ? (j + fl) / 2 : j ?? fl;
    return { ...f, pos: i + 1, j, fl, media, item: f.catalogo ? itemPorTitulo(f.catalogo) : null };
  });
  const comNota = lista.filter(f => f.media !== null);
  const mediaDe = campo => { const v = comNota.map(f => f[campo]).filter(x => x !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const melhor = campo => comNota.reduce((a, b) => (b[campo] ?? -1) > (a?.[campo] ?? -1) ? b : a, null);
  const fav = [["Favorito do Julio", melhor("j"), "j"], ["Favorito da Flávia", melhor("fl"), "fl"], ["Média geral do Julio", null, mediaDe("j")], ["Média geral da Flávia", null, mediaDe("fl")]];
  let ordem = "crono";
  const linhas = () => {
    const l = [...lista];
    if (ordem === "menor") l.sort((a, b) => (a.media ?? 99) - (b.media ?? 99) || a.pos - b.pos);   // menor média primeiro (sem nota vai pro fim)
    else if (ordem !== "crono") l.sort((a, b) => (b[ordem] ?? -1) - (a[ordem] ?? -1) || a.pos - b.pos);
    return l.map(f => `
      <li class="marvel-linha">
        <span class="marvel-pos">${f.pos}</span>
        <span class="marvel-capa">${f.item?.capa ? `<img src="${esc(f.item.capa)}" alt="" loading="lazy">` : ""}</span>
        <span class="marvel-titulo"><strong>${f.item ? `<a href="${linkDoItem(f.item)}">${esc(f.titulo)}</a>` : esc(f.titulo)}</strong>
          ${f.item && f.item.titulo !== f.titulo ? `<small>${esc(f.item.titulo)}${f.item.ano ? " • " + f.item.ano : ""}</small>` : f.item?.ano ? `<small>${f.item.ano}</small>` : ""}</span>
        <span class="marvel-nota" data-quem="Julio">${notaHTML(f.j)}</span>
        <span class="marvel-nota" data-quem="Flávia">${notaHTML(f.fl)}</span>
        <span class="marvel-nota marvel-media" data-quem="Média">${notaHTML(f.media)}</span>
      </li>`).join("");
  };
  // Top 3 pela média (empate: quem veio primeiro na saga)
  const top = [...comNota].sort((a, b) => b.media - a.media || a.pos - b.pos).slice(0, 3);
  const capaG = f => f?.item?.capa ? `<img src="${esc(f.item.capa)}" alt="" loading="lazy">` : capaFalsa(f?.titulo || "");
  const favCard = (rotulo, f, campo) => f ? `
      <div class="mv-fav"><div class="mv-fav-capa">${capaG(f)}</div>
        <div><small>${rotulo}</small><strong>${esc(f.titulo)}</strong>${notaHTML(f[campo])}</div></div>` : "";
  $("#conteudo").innerHTML = `<div class="container">
    <section class="mv-hero">
      <div class="mv-hero-texto">
        <span class="mv-selo">MCU em ordem cronológica</span>
        <h1>Notas da Saga <em>Marvel</em></h1>
        <p>As notas de Julio &amp; Flávia para cada filme. Acima de 10? O filme quebrou a escala! ${icone("fogo")}</p>
        <div class="mv-numeros">
          <div><strong>${comNota.length}</strong><small>filmes vistos</small></div>
          <div><strong>${notaTexto(mediaDe("j"))}</strong><small>média do Julio</small></div>
          <div><strong>${notaTexto(mediaDe("fl"))}</strong><small>média da Flávia</small></div>
        </div>
      </div>
      <div class="mv-hero-capas" aria-hidden="true">${top.map(capaG).join("")}</div>
    </section>

    ${top.length ? `<h2 class="mv-sub">Top 3 do casal</h2>
    <div class="mv-podio">${top.map((f, i) => `
      <div class="mv-podio-item mv-lugar-${i + 1}">
        <div class="mv-podio-capa">${capaG(f)}<span class="mv-medalha">${MEDALHAS[i]}</span></div>
        <strong>${esc(f.titulo)}</strong>
        <span class="mv-podio-media">${notaHTML(f.media)}</span>
      </div>`).join("")}</div>` : ""}

    <div class="mv-favs">${favCard("Favorito do Julio", melhor("j"), "j")}${favCard("Favorito da Flávia", melhor("fl"), "fl")}</div>

    <h2 class="mv-sub">Todos os filmes</h2>
    <div class="chips marvel-ordem" role="group" aria-label="Ordenar">
      ${[["crono", "Ordem cronológica"], ["media", "Maior média"], ["menor", "Menor média"], ["j", "Notas do Julio"], ["fl", "Notas da Flávia"]].map(([v, t]) =>
        `<button class="chip" data-ordem="${v}" aria-pressed="${v === ordem}">${t}</button>`).join("")}
    </div>
    <div class="marvel-cabeca" aria-hidden="true"><span>#</span><span></span><span>Filme</span><span>Julio</span><span>Flávia</span><span>Média</span></div>
    <ol class="marvel-lista">${linhas()}</ol>
    <p class="marvel-conta">${plural(comNota.length, "filme assistido", "filmes assistidos")} até agora.</p>
  </div>`;
  $$(".marvel-ordem .chip").forEach(b => b.addEventListener("click", () => {
    ordem = b.dataset.ordem;
    $$(".marvel-ordem .chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".marvel-lista").innerHTML = linhas();
  }));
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
  $("#conteudo").innerHTML = `<div class="container pg-cron">
    <section class="mv-hero cr-hero">
      <div class="mv-hero-texto">
        <span class="mv-selo cr-selo">Agenda da semana</span>
        <h1>Cronograma das <em>lives</em></h1>
        <p>A programação da semana na Twitch. Horários de Brasília.</p>
      </div>
      ${proximaLiveHTML()}
    </section>
    <div class="cron-topo">
      <div class="dica"><h2>Quer ver algo na live?</h2>
        <p>No momento, aceitamos apenas <b>patrocínios</b>, feitos pelo Incentive. Os patrocinados entram na <a href="em-breve.html">Nossa Lista</a> e da página de <a href="videos.html">Vídeos</a>.</p>
        ${CONFIG.linkApoie ? `<a class="btn btn-cheio" href="${esc(CONFIG.linkApoie)}" target="_blank" rel="noopener">Patrocinar no Incentive ↗</a>` : ""}</div>
    </div>
    <h2 class="mv-sub">Semana</h2>
    <div class="semana">${dias.map(d => diaHTML(d, hoje)).join("")}</div>
  </div>`;
  iniciarContagem();
}

/* ---------- Páginas de lista (Catálogo, Em breve, Vídeos) ---------- */
const LISTAS = {
  catalogo: {
    titulo: "Catálogo", selo: "Tudo o que já vimos", tituloHTML: "Nosso <em>catálogo</em>", texto: "Tudo o que já assistimos e lemos nas lives.",
    base: () => ITENS.filter(t => t.tipo !== "video" && t.status !== "em-breve"),
    chips: [["todos", "Todos"], ["filme", "Filmes"], ["serie", "Séries"], ["anime", "Animes"], ["leitura", "Leituras"], ["incompleto", "Incompletos"]],
    filtra: (t, f) => f === "todos" || t.tipo === f || t.status === f, nome: ["título", "títulos"],
    vazio: "Assim que terminarmos algo da fila, ele aparece aqui."
  },
  "em-breve": {
    titulo: "Nossa Lista", selo: "A fila das lives", tituloHTML: "Nossa <em>Lista</em>", texto: "A fila do que vamos assistir e ler nas lives, na ordem.",
    base: () => ITENS.filter(t => t.tipo !== "video" && t.status === "em-breve"),
    chips: [["todos", "Todos"], ["adiantado", "✓ Adiantados"], ["anime", "Animes"], ["serie", "Séries"], ["filme", "Filmes"], ["leitura", "Leituras"],
            ["juntos", icone("pessoas") + " Juntos"], ["julio", "Apenas Julio"], ["flavia", "Apenas Flávia"]],   // estes 3 ficam no canto direito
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
    ${t.capa ? `<span class="lv-thumb"><img src="${esc(t.capa)}" alt="" loading="lazy"></span>` : ""}
    <span class="lv-info">
      <strong>${esc(t.titulo)}${t.link ? ' <span class="lv-link" title="Tem link">↗</span>' : ""}</strong>
      <small>${[t.canal && esc(t.canal), quem].filter(Boolean).join(" • ")}</small>
    </span>
    ${t.detalhe ? `<span class="lv-dur">${esc(t.detalhe)}</span>` : ""}
  </a>`;
}
/* Topo da página de Vídeos (mesmo estilo da página Marvel, em vermelho YouTube) */
function duracaoSeg(txt) {   // "05:15" ou "1:02:03" -> segundos
  const p = String(txt || "").match(/\d+(:\d+){1,2}/);
  return p ? p[0].split(":").reduce((s, n) => s * 60 + Number(n), 0) : 0;
}
function duracaoTexto(seg) {
  const h = Math.floor(seg / 3600), m = Math.round(seg % 3600 / 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}min` : `${m} min`;
}
function videosTopoHTML(fila) {
  const vistos = ITENS.filter(t => t.tipo === "video" && t.status !== "em-breve").length;
  const total = fila.reduce((s, t) => s + duracaoSeg(t.detalhe), 0);
  const apoiadores = new Set(fila.flatMap(t => String(t.patrocinadoPor || "").split(/[,&]/).map(n => semAcento(n.trim())).filter(n => n && !IGNORAR.includes(n) && !/^\?+$/.test(n)))).size;
  // miniatura do vídeo; sem miniatura, mostra um bloco vermelho com ▶ e a posição na fila
  const thumb = (t, i = 0) => t?.capa ? `<img src="${esc(t.capa)}" alt="" loading="lazy">`
    : `<span class="vd-falsa"><span class="vd-falsa-play">▶</span><span class="vd-falsa-num">#${i + 1}</span></span>`;
  const prox = fila[0];
  const quem = t => t.patrocinadoPor ? `Patrocinado por <b>${esc(t.patrocinadoPor)}</b>` : t.resgatadoPor ? `Resgatado por <b>${esc(t.resgatadoPor)}</b>` : "";
  return `<section class="mv-hero vd-hero">
      <div class="mv-hero-texto">
        <span class="mv-selo vd-selo">Fila da comunidade</span>
        <h1>Vídeos do <em>YouTube</em></h1>
        <p>Vídeos patrocinados pela comunidade para reagirmos em live, na ordem da fila.</p>
        <div class="mv-numeros">
          <div><strong>${fila.length}</strong><small>na fila</small></div>
          ${total ? `<div><strong>${duracaoTexto(total)}</strong><small>de vídeo na fila</small></div>` : ""}
          <div><strong>${apoiadores}</strong><small>${apoiadores === 1 ? "patrocinador" : "patrocinadores"}</small></div>
          ${vistos ? `<div><strong>${vistos}</strong><small>já assistidos</small></div>` : ""}
        </div>
      </div>
      <div class="vd-hero-thumbs" aria-hidden="true">${fila.slice(0, 3).map((t, i) => thumb(t, i)).join("")}</div>
    </section>
    ${prox ? `<h2 class="mv-sub">Próximo da fila</h2>
    <a class="vd-proximo" href="${linkDoItem(prox)}">
      <span class="vd-proximo-thumb">${thumb(prox)}${prox.capa ? '<span class="vd-play" aria-hidden="true">▶</span>' : ""}</span>
      <span class="vd-proximo-info">
        <span class="vd-tag">#1 da fila</span>
        <strong>${esc(prox.titulo)}</strong>
        <small>${[prox.canal && esc(prox.canal), quem(prox)].filter(Boolean).join(" • ")}</small>
        ${prox.detalhe ? `<span class="lv-dur">${esc(prox.detalhe)}</span>` : ""}
      </span>
    </a>` : ""}
    <h2 class="mv-sub">Todos os vídeos</h2>`;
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
  $("#conteudo").innerHTML = `<div class="container${cfg.videos ? " pg-videos" : ""}">
    ${cfg.videos ? videosTopoHTML(base) : topoHTML(cfg.selo || "", cfg.tituloHTML || esc(cfg.titulo), cfg.texto, base.slice(0, 3).map(t => t.capa))}
    <div class="filtros">
      <label class="busca"><span class="pular">Buscar</span>
        <input type="search" placeholder="Buscar pelo nome${cfg.videos ? ", canal ou quem patrocinou" : ""}..." value="${esc(estado.busca)}"></label>
      <div class="chips" role="group" aria-label="Filtrar">${(() => {
        // Juntos / Apenas Julio / Apenas Flávia ficam num grupo próprio, no canto direito
        const PESSOAS = ["juntos", "julio", "flavia"];
        // cada botão mostra quantos itens tem naquele filtro (o numerozinho ao lado do nome)
        const botao = ([v, n]) => `<button class="chip" data-v="${v}" aria-pressed="${v === estado.filtro}">${n}<span class="chip-n">${base.filter(t => cfg.filtra(t, v)).length}</span></button>`;
        const pessoas = cfg.chips.filter(c => PESSOAS.includes(c[0]));
        return cfg.chips.filter(c => !PESSOAS.includes(c[0])).map(botao).join("") +
          (pessoas.length ? `<span class="chips-pessoas">${pessoas.map(botao).join("")}</span>` : "");
      })()}</div>
      <label${cfg.videos ? " hidden" : ""}><span class="pular">Ordenar</span><select class="ordem">
        <option value="recentes">${cfg.ordemFila ? "Ordem da fila" : "Mais recentes"}</option><option value="az">A–Z</option>
        ${cfg.videos ? "" : '<option value="ano">Ano (novos primeiro)</option>'}</select></label>
    </div>
    ${cfg.avisoLeitura && CONFIG.leituraFechada ? '<p class="aviso">' + icone("livroFechado") + ' <b>Lista de leitura fechada!</b> Novos pedidos de leitura estão pausados por enquanto.</p>' : ""}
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
    ${topoHTML("Julio &amp; Flávia", "Quem <em>somos</em>", `O casal por trás do ${esc(CONFIG.nome)}.`)}
    ${pessoas.length ? `<div class="pessoas">${pessoas.map(p => `
      <div class="pessoa">
        <span class="pessoa-inicial" aria-hidden="true">${p.foto ? `<img src="${esc(p.foto)}" alt="">` : esc(p.nome.charAt(0))}</span>
        <strong>${esc(p.nome)}</strong>
        ${p.instagram ? `<a href="${esc(p.instagram)}" target="_blank" rel="noopener">@${esc(p.instagram.replace(/\/+$/, "").split("/").pop())} ↗</a>` : ""}
      </div>`).join('<span class="pessoas-e" aria-hidden="true">&</span>')}</div>` : ""}
    <article class="texto-quem">${textoSimplesHTML(typeof QUEM_SOMOS !== "undefined" ? QUEM_SOMOS : "")}</article>
    <div class="quem-acoes">
      <a class="btn btn-cheio" href="${linkTwitch()}" target="_blank" rel="noopener">Assistir na Twitch ↗</a>
      ${CONFIG.linkVods ? `<a class="btn btn-cheio" href="${esc(CONFIG.linkVods)}" target="_blank" rel="noopener">VODs na Cinefy ↗</a>` : ""}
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
  // Redes com principal: true viram destaque; as com "Julio" ou "Flávia" no nome vão para o grupo do casal
  const principais = redes.filter(r => r.principal), resto = redes.filter(r => !r.principal);
  const doCasal = r => /julio|flavia/.test(semAcento(r.nome));
  const canal = resto.filter(r => !doCasal(r)), casal = resto.filter(doCasal);
  const cartao = r => `
      <a class="rede" href="${esc(r.url)}" target="_blank" rel="noopener">
        ${iconeRede(r)}
        <span><strong>${esc(r.nome)}</strong><small>${esc(r.texto || "")}</small></span>
        <span class="rede-seta" aria-hidden="true">↗</span></a>`;
  $("#conteudo").innerHTML = `<div class="container pg-redes">
    <section class="mv-hero rd-hero">
      <div class="mv-hero-texto">
        <span class="mv-selo rd-selo">Siga a gente</span>
        <h1>Nossas <em>redes</em></h1>
        <p>Siga o ${esc(CONFIG.nome)} em todo lugar: lives, reacts completos, cortes e a comunidade.</p>
      </div>
      <div class="rd-hero-icones" aria-hidden="true">${redes.filter(r => !doCasal(r)).slice(0, 5).map(iconeRede).join("")}</div>
    </section>
    ${principais.length ? `<div class="rd-destaques">${principais.map(r => `<a class="rd-destaque" href="${esc(r.url)}" target="_blank" rel="noopener">
      ${iconeRede(r)}
      <span class="rd-destaque-info"><span class="rd-tag">Principal</span><strong>${esc(r.nome)}</strong><small>${esc(r.texto || "")}</small></span>
      <span class="btn btn-cheio">Seguir ↗</span></a>`).join("")}</div>` : ""}
    ${canal.length ? `<h2 class="mv-sub">Do canal</h2><div class="redes">${canal.map(cartao).join("")}</div>` : ""}
    ${casal.length ? `<h2 class="mv-sub">Julio &amp; Flávia</h2><div class="redes">${casal.map(cartao).join("")}</div>` : ""}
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

/* ---------- Economia de bateria (só no celular) ----------
   SITE_LEVE.cel     = é aparelho de toque
   SITE_LEVE.parado  = ninguém toca na tela há 20 segundos: os enfeites descansam e voltam no próximo toque
   A Coleção e o CardsBattle também olham estes valores. */
window.SITE_LEVE = { cel: matchMedia("(hover: none) and (pointer: coarse)").matches, parado: false };
function economizarBateria() {
  if (!SITE_LEVE.cel) return;
  document.documentElement.classList.add("celular");
  const ESPERA = 20000;
  let ultimo = Date.now(), pausadas = [];
  const emLuta = () => { const p = document.querySelector("#palco"); return !!(p && p.offsetParent); };
  const acorda = () => {
    ultimo = Date.now();
    if (!SITE_LEVE.parado) return;
    SITE_LEVE.parado = false;
    pausadas.forEach(a => { try { a.play(); } catch (e) {} }); pausadas = [];
  };
  ["touchstart", "pointerdown", "scroll", "keydown"].forEach(ev => addEventListener(ev, acorda, { passive: true, capture: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) acorda(); });
  setInterval(() => {
    if (document.hidden) return;
    if (emLuta()) { acorda(); return; }              // no meio da luta nada é pausado
    if (Date.now() - ultimo < ESPERA) return;
    SITE_LEVE.parado = true;
    // pausa só as animações que ficam rodando para sempre (as de abrir janela, carta etc. continuam)
    (document.getAnimations ? document.getAnimations() : []).forEach(a => {
      if (a.playState === "running" && a.effect && a.effect.getTiming().iterations === Infinity) { a.pause(); pausadas.push(a); }
    });
  }, 5000);
}
economizarBateria();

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
  natalNeve();
  natalEnfeites();
  // luzinhas e faixa entram depois que o topo é montado (ver iniciar)
}

// 1) NEVE: flocos redondos e flocos "estrela" caindo e balançando (desenhados num <canvas>)
function natalNeve() {
  const cv = document.createElement("canvas");
  cv.className = "neve";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W, H, flocos = [], vento = 0;
  const novo = (topo) => ({ x: Math.random() * W, y: topo ? -10 : Math.random() * H, r: 1.2 + Math.random() * 3.2,
    v: .4 + Math.random() * 1.1, fase: Math.random() * 6.28, giro: Math.random() * 6.28, estrela: Math.random() < .28 });
  function medir() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    flocos = Array.from({ length: Math.round(Math.min(140, W * H / (SITE_LEVE.cel ? 16000 : 11000))) }, () => novo(false));
  }
  // o mouse "sopra" a neve de leve para o lado
  addEventListener("mousemove", e => { vento = (e.clientX / W - .5) * 1.2; });
  function estrela(f) {
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.giro);
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.1; ctx.beginPath();
    for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.moveTo(0, 0); ctx.lineTo(0, f.r * 2.4); ctx.moveTo(0, f.r * 1.4); ctx.lineTo(f.r * .7, f.r * 1.9); }
    ctx.stroke(); ctx.restore();
  }
  // no celular: 30 desenhos por segundo (no PC, até 60). A velocidade da neve é a mesma nos dois.
  // Com a tela sem toque, ou na luta do CardsBattle, os flocos terminam de cair e a neve para de gastar bateria.
  const MINIMO = SITE_LEVE.cel ? 31 : 15;
  let antes = 0;
  const descansa = () => { const p = document.querySelector("#palco"); return SITE_LEVE.cel && (SITE_LEVE.parado || !!(p && p.offsetParent)); };
  function quadro(t = 0) {
    if (t && t - antes < MINIMO) { requestAnimationFrame(quadro); return; }
    const k = antes ? Math.min(4, (t - antes) / 16.7) : 1; antes = t;   // quantos passos de 1/60 s andar
    const dorme = descansa(); let caindo = 0;
    ctx.clearRect(0, 0, W, H);
    for (const f of flocos) {
      f.fase += .015 * k; f.giro += .01 * k;
      f.y += f.v * k; f.x += (Math.sin(f.fase) * .6 + vento * f.v) * k;
      if (f.y > H + 10) { if (dorme) continue; Object.assign(f, novo(true), { y: -10 - Math.random() * 60 }); }
      caindo++;
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      if (f.estrela) estrela(f);
      else { ctx.beginPath(); ctx.fillStyle = `rgba(255,250,240,${.45 + f.r / 8})`; ctx.arc(f.x, f.y, f.r, 0, 6.28); ctx.fill(); }
    }
    if (dorme && !caindo) {   // acabou a neve: só confere 2 vezes por segundo se já pode voltar
      const espia = setInterval(() => { if (descansa()) return; clearInterval(espia); antes = 0; flocos.forEach(f => Object.assign(f, novo(true), { y: -10 - Math.random() * H })); requestAnimationFrame(quadro); }, 500);
      return;
    }
    requestAnimationFrame(quadro);
  }
  medir(); quadro();
  // no celular a barra do navegador some e volta ao rolar: só refaz a neve quando a largura muda
  addEventListener("resize", () => { if (SITE_LEVE.cel && innerWidth === W) { H = cv.height = innerHeight; return; } medir(); });
}

// 2) LUZINHAS de pisca-pisca penduradas embaixo da barra do topo
function natalLuzes() {
  const topo = $("#topo");
  if (!topo) return;
  const fio = document.createElement("div");
  fio.className = "luzes";
  fio.setAttribute("aria-hidden", "true");
  const montar = () => { fio.innerHTML = Array.from({ length: Math.ceil(innerWidth / 44) + 1 }, (_, i) => `<i style="--n:${i}"></i>`).join(""); };
  montar(); addEventListener("resize", montar);
  topo.appendChild(fio);
  // no celular as luzes piscam "de verdade" (acende/apaga), bem mais leve que ficar mudando o brilho sem parar
  if (SITE_LEVE.cel) setInterval(() => { if (!SITE_LEVE.parado && !document.hidden) fio.classList.toggle("troca"); }, 900);
}

// 3) FAIXA embaixo do topo: "Faltam X dias para o Natal" (depois do dia 25: Feliz Natal / Feliz Ano Novo)
function natalFaixa() {
  const topo = $("#topo");
  if (!topo) return;
  const hoje = new Date(), ano = hoje.getMonth() === 0 ? hoje.getFullYear() - 1 : hoje.getFullYear();
  const natal = new Date(ano, 11, 25);
  const dias = Math.ceil((natal - new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) / 86400000);
  const txt = hoje.getMonth() === 0 ? "Feliz Ano Novo! Obrigado por assistir com a gente em " + ano
    : dias > 1 ? `Faltam <b>${dias} dias</b> para o Natal` : dias === 1 ? "<b>Amanhã</b> é Natal!" : "<b>Feliz Natal!</b> Obrigado por estar com a gente";
  const faixa = document.createElement("div");
  faixa.className = "natal-faixa";
  faixa.innerHTML = `<span class="natal-estrela">✦</span>${icone("arvore")} ${txt} ${icone("presente")}<span class="natal-estrela">✦</span>`;
  topo.after(faixa);
}

// 4) ENFEITES nos cantos: boneco de neve (esquerda) e presentes (direita).
//    Clique nos presentes = chuva de confete!
function natalEnfeites() {
  const boneco = document.createElement("button");   // clicar = ele joga uma bola de neve na tela
  boneco.type = "button";
  boneco.className = "natal-boneco";
  boneco.title = "Guerra de bola de neve!";
  boneco.setAttribute("aria-label", "Boneco de neve: jogar bola de neve");
  boneco.onclick = () => jogarBolaDeNeve(boneco);
  boneco.innerHTML = `<svg viewBox="0 0 80 110"><ellipse cx="40" cy="104" rx="30" ry="5" fill="rgba(0,0,0,.25)"/>
    <circle cx="40" cy="78" r="26" fill="#f4f7ff"/><circle cx="40" cy="40" r="18" fill="#f4f7ff"/>
    <path d="M24 52q16 9 32 0l2 6q-18 9-36 0z" fill="#C8102E"/><path d="M50 56l6 18 6-3-5-16z" fill="#C8102E"/>
    <rect x="25" y="14" width="30" height="5" rx="2" fill="#1b1b2b"/><rect x="30" y="-2" width="20" height="18" rx="3" fill="#1b1b2b"/><rect x="30" y="10" width="20" height="4" fill="#C8102E"/>
    <circle cx="34" cy="37" r="2.2" fill="#1b1b2b"/><circle cx="46" cy="37" r="2.2" fill="#1b1b2b"/><path d="M40 42l12 3-12 2z" fill="#FD8A2F"/>
    <circle cx="40" cy="70" r="2.4" fill="#1b1b2b"/><circle cx="40" cy="80" r="2.4" fill="#1b1b2b"/><circle cx="40" cy="90" r="2.4" fill="#1b1b2b"/>
    <path class="braco" d="M16 72L2 60M5 63l-4 1" stroke="#7a4a22" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M64 72l14-12M75 63l4 1" stroke="#7a4a22" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
  const presentes = document.createElement("button");
  presentes.type = "button";
  presentes.className = "natal-presentes";
  presentes.title = "Abra o presente!";
  presentes.setAttribute("aria-label", "Presente surpresa");
  presentes.innerHTML = `<svg viewBox="0 0 110 90"><ellipse cx="55" cy="86" rx="48" ry="4" fill="rgba(0,0,0,.25)"/>
    <rect x="8" y="44" width="46" height="40" rx="3" fill="#C8102E"/><rect x="27" y="44" width="8" height="40" fill="#FDAC2F"/><rect x="5" y="36" width="52" height="11" rx="2" fill="#e01e3c"/><rect x="27" y="36" width="8" height="11" fill="#FDAC2F"/>
    <path d="M31 36c-10-12-20-6-12 0zM31 36c10-12 20-6 12 0z" fill="none" stroke="#FDAC2F" stroke-width="4"/>
    <rect x="58" y="56" width="44" height="28" rx="3" fill="#1E7B3C"/><rect x="76" y="56" width="7" height="28" fill="#fff3c4"/><rect x="55" y="49" width="50" height="10" rx="2" fill="#27924a"/><rect x="76" y="49" width="7" height="10" fill="#fff3c4"/>
    <rect x="40" y="18" width="28" height="22" rx="2" fill="#2b5fd9" transform="rotate(-8 54 29)"/><rect x="51" y="17" width="6" height="24" fill="#fff" transform="rotate(-8 54 29)"/></svg>`;
  presentes.onclick = () => { confete(presentes); cartaoNatal(); };
  document.body.append(boneco, presentes);
}

/* Bola de neve: sai da mão do boneco e vem VOANDO NA DIREÇÃO DE QUEM ESTÁ VENDO (vai crescendo),
   bate na "tela" (ploft!), achata como se tivesse batido num vidro e depois some.
   Usa element.animate (JS), então funciona mesmo com "menos movimento". */
function jogarBolaDeNeve(boneco) {
  boneco.animate([{ transform: "rotate(0)" }, { transform: "rotate(-16deg)" }, { transform: "rotate(8deg)" }, { transform: "rotate(0)" }],
    { duration: 450, easing: "ease-out" });   // o boneco "arremessa"
  const r = boneco.getBoundingClientRect();
  const x0 = r.right - 8, y0 = r.top + r.height * 0.5;   // ponto de saída: a mão direita
  // alvo sorteado no meio da tela
  const x1 = innerWidth * (0.45 + Math.random() * 0.1), y1 = innerHeight * (0.42 + Math.random() * 0.1);   // bem no meio da tela
  const bola = document.createElement("div");
  bola.className = "bola-neve";
  document.body.append(bola);
  const passos = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t - 120 * Math.sin(t * Math.PI) * (1 - t);   // arco pequeno
    const esc = 0.6 + (tamanhoSplash() * 0.55 / 22) * t * t * t;   // cresce cada vez mais rápido: está vindo para cima de você!
    passos.push({ transform: `translate(${x - 11}px, ${y - 11}px) rotate(${t * 360}deg) scale(${esc})` });
  }
  bola.animate(passos, { duration: 600, easing: "ease-in", fill: "forwards" }).onfinish = () => {
    bola.remove();
    splashNeve(x1, y1);
  };
}

/* tamanho da mancha: quase a tela toda (88% do lado menor da tela) */
const tamanhoSplash = () => Math.min(innerWidth, innerHeight) * 0.88;

function splashNeve(x, y) {
  const s = document.createElement("div");
  s.className = "splash-neve";
  const T = tamanhoSplash(), R = T * 0.37;   // tamanho da mancha e o raio da bola
  s.style.width = T + "px";
  s.style.left = x + "px"; s.style.top = y + "px";
  // contorno de bola de neve: redonda, mas com a borda meio "embolotada" (cada uma sai diferente)
  const pts = [];
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2, raio = 42 + Math.random() * 5;
    pts.push([Math.cos(a) * raio, Math.sin(a) * raio * 0.94]);   // levemente achatada (bateu no vidro)
  }
  const meio = (p, q) => [((p[0] + q[0]) / 2).toFixed(1), ((p[1] + q[1]) / 2).toFixed(1)];
  let d = "M" + meio(pts[27], pts[0]);
  pts.forEach((p, i) => { d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${meio(p, pts[(i + 1) % 28])}`; });
  // pedacinhos de neve que soltaram na batida
  let pedacos = "";
  for (let i = 0; i < 7; i++) {
    const a = Math.random() * Math.PI * 2, dist = 48 + Math.random() * 9;
    pedacos += `<circle cx="${(Math.cos(a) * dist).toFixed(1)}" cy="${(Math.sin(a) * dist).toFixed(1)}" r="${(2.5 + Math.random() * 3.5).toFixed(1)}" fill="url(#gNeve)"/>`;
  }
  s.innerHTML = `<svg viewBox="-60 -60 120 120"><defs>
      <radialGradient id="gNeve" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eef3ff"/><stop offset="1" stop-color="#b8c8ea"/></radialGradient></defs>
    <path d="${d}Z" fill="url(#gNeve)"/>${pedacos}
    <circle cx="-14" cy="6" r="3" fill="#d4def5"/><circle cx="10" cy="16" r="2.2" fill="#d4def5"/><circle cx="18" cy="-8" r="2.6" fill="#d4def5"/><circle cx="-4" cy="24" r="1.8" fill="#d4def5"/>
    <ellipse cx="-16" cy="-18" rx="11" ry="6" fill="#fff" opacity=".95" transform="rotate(-30 -16 -18)"/></svg>`;   // textura + brilho
  document.body.append(s);
  // pancada: estoura grande e achata no vidro
  s.animate([{ transform: "translate(-50%,-50%) scale(1.6)", opacity: .5 },
             { transform: "translate(-50%,-50%) scale(.9,1.1)", opacity: 1, offset: .5 },
             { transform: "translate(-50%,-50%) scale(1.05,.95)", opacity: 1, offset: .75 },
             { transform: "translate(-50%,-50%) scale(1)", opacity: 1 }],
            { duration: 320, easing: "ease-out", fill: "forwards" });
  // respingos grudando em volta
  for (let i = 0; i < 10; i++) {
    const p = document.createElement("span");
    p.className = "respingo-neve";
    p.style.left = x + "px"; p.style.top = y + "px";
    document.body.append(p);
    const ang = Math.random() * Math.PI * 2, dist = R * (1.1 + Math.random() * 0.35), tam = 1 + Math.random() * 1.5;
    p.animate([{ transform: "translate(-50%,-50%) scale(.2)", opacity: 1 },
               { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(${tam})`, opacity: 1 }],
              { duration: 250, easing: "ease-out", fill: "forwards" });
    // o respingo escorre um pouquinho e some
    setTimeout(() => p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1500, fill: "forwards" }).onfinish = () => p.remove(), 1600 + Math.random() * 800);
  }
  // no fim, tudo vai sumindo
  setTimeout(() => {
    s.animate([{ opacity: 1, filter: "blur(0)" }, { opacity: 0, filter: "blur(2px)" }],
      { duration: 1200, fill: "forwards" }).onfinish = () => s.remove();
  }, 4200);
}

/* Piadas sem graça do cartão de Natal (uma sorteada a cada clique no presente).
   Para adicionar: coloque mais uma linha ["pergunta", "resposta"], no mesmo formato. */
const PIADAS_NATAL = [
  ["Por que o Papai Noel não usa celular?", "Porque ele prefere ficar no ho-ho-hotspot."],
  ["Qual é o doce preferido do Papai Noel?", "Pa-pai-nhá."],
  ["O que a rena falou pro Papai Noel?", "Rena-da, não."],
  ["Por que a árvore de Natal não sabe costurar?", "Porque ela só tem agulha e não tem linha."],
  ["Como o boneco de neve chega no trabalho?", "De bici-gelo."],
  ["Qual é o animal mais natalino?", "O peru… mas ele não acha a mesma coisa."],
  ["O que o Papai Noel faz quando fica triste?", "Ele vai pro Pólo… e se anima."],
  ["Por que o Papai Noel só desce pela chaminé?", "Porque a porta tá sempre com a chave do Grinch."],
  ["O que o panetone falou pro chocotone?", "Você tá se achando só porque tem chocolate."],
  ["Qual é a fruta que o Papai Noel mais odeia?", "A uva-passa. Igual todo mundo."],
  ["Por que o Rudolph não vai bem na escola?", "Porque ele vive com o nariz vermelho de vergonha."],
  ["O que é um pinheiro na academia?", "Um pinheiro bombado de bolinhas."],
  ["Qual é o cúmulo do amigo secreto?", "Tirar você mesmo e ainda ficar decepcionado com o presente."],
  ["Por que o boneco de neve foi ao médico?", "Ele estava se sentindo meio derretido."],
  ["Qual é o nome do primo brasileiro do Papai Noel?", "Papai Noé, o que vem de barco."],
  ["O que o Papai Noel disse quando caiu da chaminé?", "Ho-ho-hospital, por favor."],
  ["Por que o Papai Noel tem jardim?", "Porque ele gosta de plantar ho-ho-hortaliças."],
  ["Qual é o estado do Brasil preferido do Papai Noel?", "Natal. Só não gosta do calor de 35 graus de roupa de lã."],
  ["Como se chama uma rena sem olhos?", "Não faço i-rena."],
  ["E uma rena sem olhos e sem pernas?", "Continuo sem i-rena."],
  ["Por que a bolinha de Natal foi ao psicólogo?", "Porque vivia pendurada nos outros."],
  ["O que o pisca-pisca falou pro outro?", "Para de me deixar ligado nas suas indiretas."],
  ["Qual é o duende mais estudioso?", "O duende-u-dez."],
  ["Por que o peru não foi convidado pra ceia?", "Porque ele já estava no prato."],
  ["O que o Papai Noel come no café da manhã?", "Ho-ho-hovos mexidos."],
  ["Por que o boneco de neve não briga com ninguém?", "Porque ele é muito de boa… e de gelo."],
  ["Qual é o cúmulo do Natal?", "Ganhar meia de presente e ela vir sem o par."],
  ["Como a árvore de Natal pede desculpas?", "Foi mal, eu tava meio pinheira."],
  ["O que é um Papai Noel no deserto?", "Um Papai Sol."],
  ["Por que a mamãe Noel não usa Uber?", "Porque o marido dela trabalha de trenó por aplicativo."],
  ["Qual é a comida que a rena mais gosta na ceia?", "Farofa de rena-scimento."],
  ["Por que o Grinch não gosta de matemática?", "Porque ele odeia quando as coisas se somam no Natal."],
  ["Qual é o presente mais fácil de embrulhar?", "Uma caixa. Inclusive essa piada veio numa."],
  ["O que o uva-passa disse pro arroz?", "Ninguém me quer aqui, né?"],
  ["Por que o Papai Noel é bom de futebol?", "Porque ele vive dando presentes… de bandeja."],
  ["Qual é a música favorita do boneco de neve?", "Let It Go… mas ele morre de medo do sol."]
];
let piadaAnterior = -1;   // para não repetir a mesma piada duas vezes seguidas

// Cartão animado no meio da tela: "Feliz Natal da família Santoryu!" + piada. Fecha no X.
function cartaoNatal() {
  if ($(".natal-cartao-fundo")) return;   // já está aberto
  let i;
  do { i = Math.floor(Math.random() * PIADAS_NATAL.length); } while (i === piadaAnterior && PIADAS_NATAL.length > 1);
  piadaAnterior = i;
  const [pergunta, resposta] = PIADAS_NATAL[i];
  const fundo = document.createElement("div");
  fundo.className = "natal-cartao-fundo";
  fundo.innerHTML = `<div class="natal-cartao" role="dialog" aria-label="Cartão de Natal">
      <button type="button" class="natal-cartao-x" aria-label="Fechar">×</button>
      <div class="natal-cartao-estrela">★</div>
      <h2>Feliz Natal da<br><em>Família Santoryu!</em></h2>
      <p class="natal-piada-p">${esc(pergunta)}</p>
      <p class="natal-piada-r">${esc(resposta)}</p>
      <small>(desculpa pela piada)</small>
    </div>`;
  document.body.append(fundo);
  const fechar = () => { fundo.classList.add("saindo"); setTimeout(() => fundo.remove(), 300); };
  $(".natal-cartao-x", fundo).onclick = fechar;
  $(".natal-cartao-x", fundo).focus();
}
// chuva de confete saindo de um elemento
function confete(origem) {
  const r = origem.getBoundingClientRect(), cores = ["#C8102E", "#FDAC2F", "#1E7B3C", "#ffffff", "#2b5fd9", "#ff5bd6"];
  origem.classList.remove("pulou"); void origem.offsetWidth; origem.classList.add("pulou");
  for (let i = 0; i < 90; i++) {
    const p = document.createElement("i");
    p.className = "confete";
    const ang = -Math.PI / 2 + (Math.random() - .5) * 2.2, forca = 160 + Math.random() * 260;
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 3}px;background:${cores[i % cores.length]};
      --dx:${Math.cos(ang) * forca}px;--dy:${Math.sin(ang) * forca}px;--giro:${(Math.random() - .5) * 1080}deg;animation-duration:${1.1 + Math.random() * .9}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2200);
  }
}

/* ---------- Início ---------- */
(async function iniciar() {
  temaNatal();
  // Tudo é buscado ao mesmo tempo. Obras e leituras: planilha primeiro, arquivos .json se ela falhar.
  const [videos, obras, leituras, aviso, , marvel] = await Promise.all([   // o espaço vazio é o cronograma
    carregarPlanilhaVideos(), carregarObras("obras", ["fila", "catalogo"]), carregarObras("leituras", ["leituras"]),
    carregarAviso(), carregarCronograma(), PAGINA === "marvel" ? carregarMarvel() : null]);
  prepararDados(videos, obras, leituras);
  montarTopo();
  if (natalAtivo()) { natalLuzes(); natalFaixa(); }   // Natal: luzinhas e faixa no topo
  montarConta();
  mostrarAviso(aviso);
  montarRodape();
  if (PAGINA === "inicio") paginaInicio();
  else if (PAGINA === "cronograma") paginaCronograma();
  else if (PAGINA === "redes") paginaRedes();
  else if (PAGINA === "quem-somos") paginaQuemSomos();
  else if (PAGINA === "apoiadores") paginaApoiadores();
  else if (PAGINA === "marvel") paginaMarvel(marvel);
  else if (LISTAS[PAGINA]) paginaLista(LISTAS[PAGINA]);
  if ($("#conteudo")) ativarRevelar();
})();
