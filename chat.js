/* =====================================================================
   CHAT DO SITE (Coleção e CardsBattle) + contador de jogadores online
   - A conversa é a mesma nas duas páginas.
   - Visual: chat.css. Banco: supabase/37-chat-e-online.sql
   - A página liga o chat com: SantoryuChat({ sb, foto, entrar })
   Se o banco ainda não tiver o chat, nada aparece na página.
   ===================================================================== */
function SantoryuChat({ sb, foto, entrar }) {
  const ABERTO = 3000, FECHADO = 20000;          // de quanto em quanto tempo busca mensagens (aberto / fechado)
  const VISTO = "santoryu-chat-visto";           // última mensagem que a pessoa já viu
  const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">${d}</svg>`;
  const I = {
    chat: SVG('<path d="M4 4h16v12H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'), x: SVG('<path d="M6 6l12 12M18 6L6 18"/>'),
    vai: SVG('<path d="M4 12h15M13 6l6 6-6 6"/>'), mais: SVG('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>'),
  };
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // o mesmo nível do CardsBattle: vitória 30 XP, derrota 10 XP
  const nivel = (v, d) => { const xp = v * 30 + d * 10; let n = 1; while (50 * (n + 1) * n <= xp) n++; return n; };
  const faixa = n => n >= 20 ? "diamante" : n >= 10 ? "ouro" : n >= 5 ? "prata" : "bronze";
  const hora = q => new Date(q).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  let aberto = false, ultima = 0, mod = false, logado = false, relogio = 0, lendo = null, leitura = 0, novas = 0, ligado = false, menu = null;
  const visto = () => { try { return +localStorage.getItem(VISTO) || 0; } catch (e) { return 0; } };
  const ver = () => { novas = 0; try { localStorage.setItem(VISTO, ultima); } catch (e) {} bolinha(); };

  // botão flutuante + janela
  const raiz = document.createElement("div");
  raiz.className = "ch"; raiz.hidden = true;
  raiz.innerHTML = `<button type="button" class="ch-abrir" aria-label="Abrir o chat">${I.chat}<span>Chat</span><b class="ch-novas" hidden></b></button>
    <section class="ch-caixa" hidden role="dialog" aria-label="Chat do site">
      <header><h2>Chat</h2><span class="ch-on"></span><button type="button" class="ch-mods" hidden>Silenciados</button><button type="button" class="ch-fechar" aria-label="Fechar o chat">${I.x}</button></header>
      <div class="ch-lista" tabindex="0" aria-live="polite"></div>
      <button type="button" class="ch-desce" hidden>Mensagens novas</button>
      <p class="ch-erro" role="alert" hidden></p>
      <form class="ch-form"></form>
    </section>`;
  document.body.append(raiz);
  const q = s => raiz.querySelector(s), lista = q(".ch-lista"), caixa = q(".ch-caixa"), form = q(".ch-form");
  // as teclas do jogo (1, 2, 3...) não podem disparar enquanto a pessoa escreve
  raiz.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Escape") { if (menu) fechaMenu(); else abrir(false); } });

  function bolinha() { const b = q(".ch-novas"); b.hidden = !novas; b.textContent = novas > 9 ? "9+" : novas; }
  function erro(t) { const e = q(".ch-erro"); e.textContent = t || ""; e.hidden = !t; clearTimeout(erro.t); if (t) erro.t = setTimeout(() => erro(""), 5000); }
  const noFim = () => lista.scrollHeight - lista.scrollTop - lista.clientHeight < 60;
  const desce = () => { lista.scrollTop = lista.scrollHeight; q(".ch-desce").hidden = true; };

  // "12 online" no chat e do lado do nome da temporada, na barra do jogo
  function online(n) {
    const t = `${n} online`, dica = "Jogadores com o CardsBattle ou a Coleção aberta agora";
    q(".ch-on").textContent = t; q(".ch-on").title = dica;
    let i = document.querySelector(".cb-logo .ch-online");
    if (!i) { const onde = document.querySelector(".cb-logo small"); if (!onde) return; i = document.createElement("i"); i.className = "ch-online"; onde.append(i); }
    i.textContent = t; i.title = dica; i.hidden = !n;
  }

  function linha(m) {
    const d = document.createElement("div"), n = nivel(m.v, m.d);
    d.className = "ch-msg" + (m.minha ? " minha" : "") + (m.papel ? " " + m.papel : ""); d.dataset.id = m.id;
    const outroNome = m.nick && m.nome.toLowerCase() !== m.nick.toLowerCase();   // nome trocado no perfil: mostra também o da Twitch
    d.innerHTML = `<span class="ch-foto">${esc(m.nome.slice(0, 1).toUpperCase())}</span><div class="ch-corpo">
      <div class="ch-quem"><b>${esc(m.nome)}</b>${m.papel ? `<em class="ch-papel">${m.papel === "dono" ? "Dono" : "Mod"}</em>` : ""}<em class="ch-nv ${faixa(n)}" title="Nível no CardsBattle">Nv ${n}</em>${outroNome ? `<small>@${esc(m.nick)}</small>` : ""}<time>${hora(m.quando)}</time></div>
      <p>${esc(m.texto)}</p></div>${m.minha || (mod && !m.papel) || mod ? `<button type="button" class="ch-mais" aria-label="Opções da mensagem">${I.mais}</button>` : ""}`;
    const mais = d.querySelector(".ch-mais"); if (mais) mais.onclick = () => abreMenu(d, m);
    // foto: a do personagem escolhido ou a da Twitch (nenhum outro endereço)
    Promise.resolve(m.avatar ? foto(m.avatar) : "").catch(() => "").then(u => {
      const url = u || (/^https:\/\/static-cdn\.jtvnw\.net\//.test(m.foto || "") ? m.foto : ""); if (!url) return;
      const im = new Image(); im.alt = ""; im.className = u ? "ch-rosto" : ""; im.onload = () => d.querySelector(".ch-foto").replaceChildren(im); im.src = url;
    });
    return d;
  }

  // opções de uma mensagem: apagar (a sua) ou moderar
  const fechaMenu = () => { if (menu) { menu.remove(); menu = null; } };
  function abreMenu(d, m) {
    const era = menu && menu.parentNode === d; fechaMenu(); if (era) return;
    menu = document.createElement("div"); menu.className = "ch-menu";
    const op = (t, f) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = async () => { fechaMenu(); const { error } = await f(); if (error) erro(error.message); buscar(); }; menu.append(b); };
    op("Apagar mensagem", () => sb.rpc("apagar_chat", { p_id: m.id }));
    if (mod && !m.papel) [["Silenciar 10 min", 10], ["Silenciar 1 dia", 1440], ["Silenciar para sempre", 0]].forEach(([t, min]) => op(t, () => sb.rpc("silenciar_chat", { p_id: m.id, p_minutos: min })));
    d.append(menu); menu.scrollIntoView({ block: "nearest" });
  }
  async function verSilenciados(liberar) {
    const { data, error } = await sb.rpc("silenciados_chat", liberar ? { p_liberar: liberar } : {});
    if (error) return erro(error.message);
    raiz.querySelector(".ch-sil")?.remove();
    const d = document.createElement("div"); d.className = "ch-sil";
    d.innerHTML = `<h3>Silenciados</h3>${data.length ? data.map(x => `<p><span><b>${esc(x.nick)}</b><small>${x.ate > "2900" ? "para sempre" : "até " + new Date(x.ate).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</small></span><button type="button" data-n="${esc(x.nick)}">Liberar</button></p>`).join("") : "<p>Ninguém está silenciado.</p>"}<button type="button" class="ch-volta">Voltar ao chat</button>`;
    d.onclick = e => { const n = e.target.dataset.n; if (n) verSilenciados(n); else if (e.target.className === "ch-volta") d.remove(); };
    caixa.append(d);
  }

  // busca as mensagens novas (uma busca por vez)
  function buscar() { return lendo ||= ler().catch(() => {}).finally(() => { lendo = null; agenda(); }); }
  async function ler() {
    if (leitura && Date.now() - leitura > 150000) ultima = 0;       // ficou muito tempo fora: lê tudo de novo
    const tudo = !ultima, { data, error } = await sb.rpc("ler_chat", { p_desde: ultima });
    if (error || !data) { if (error && error.code === "PGRST202") parou = true; return; }   // o banco ainda não tem o chat
    leitura = Date.now();
    if (mod !== data.mod) { mod = data.mod; q(".ch-mods").hidden = !mod; if (!tudo) { ultima = 0; return ler(); } }
    online(data.online);
    const embaixo = noFim() || tudo, v = visto();
    if (tudo) lista.replaceChildren();
    data.apagadas.forEach(id => lista.querySelector(`[data-id="${id}"]`)?.remove());
    data.mensagens.forEach(m => { if (lista.querySelector(`[data-id="${m.id}"]`)) return; lista.append(linha(m)); ultima = Math.max(ultima, m.id); if (!tudo || !aberto) novas += !m.minha && m.id > v && m.id > (buscar.contada || 0) ? 1 : 0; });
    buscar.contada = Math.max(buscar.contada || 0, ultima);
    while (lista.children.length > 150) lista.firstChild.remove();
    lista.classList.toggle("vazia", !lista.children.length);
    if (embaixo) desce(); else if (data.mensagens.length) q(".ch-desce").hidden = false;
    if (!ligado) { ligado = true; raiz.hidden = false; lugar(); if (!v) novas = 0; }
    if (aberto) ver(); else bolinha();
    const campo = form.querySelector("input"); if (campo) { campo.disabled = !!data.silenciado; campo.placeholder = data.silenciado ? "Você está silenciado" : "Escreva uma mensagem"; }
  }
  let parou = false;
  function agenda() { clearTimeout(relogio); if (!parou && !document.hidden) relogio = setTimeout(buscar, aberto || !ligado ? ABERTO : FECHADO); }

  function abrir(s) {
    aberto = s; caixa.hidden = !s; raiz.classList.toggle("aberto", s); fechaMenu(); raiz.querySelector(".ch-sil")?.remove();
    if (s) { desce(); ver(); buscar(); if (matchMedia("(hover: hover)").matches) form.querySelector("input")?.focus(); } else q(".ch-abrir").focus({ preventScroll: true });
  }
  async function enviar(e) {
    e.preventDefault(); const campo = form.querySelector("input"), bt = form.querySelector("button"), t = campo.value.trim(); if (!t || bt.disabled) return;
    bt.disabled = true; const { error } = await sb.rpc("enviar_chat", { p_texto: t }); bt.disabled = false;
    if (error) return erro(error.code === "P0001" ? error.message : "Não deu para enviar. Tente de novo.");
    campo.value = ""; erro(""); if (lendo) await lendo; await buscar(); desce();
  }
  // quem não entrou vê a conversa e um botão para entrar
  function desenhaForm() {
    form.innerHTML = logado ? `<input type="text" maxlength="200" autocomplete="off" aria-label="Sua mensagem" placeholder="Escreva uma mensagem"><button type="submit" aria-label="Enviar">${I.vai}</button>`
      : `<button type="button" class="ch-entrar">Entrar com a Twitch para falar</button>`;
    const b = form.querySelector(".ch-entrar"); if (b) b.onclick = entrar;
  }
  // o botão fica em cima dos enfeites do canto, sem cobrir
  function lugar() {
    const p = document.querySelector(".natal-presentes"), r = p && p.getBoundingClientRect();
    raiz.style.setProperty("--ch-baixo", (r && r.height ? Math.round(innerHeight - r.top + 10) : 18) + "px");
  }

  q(".ch-abrir").onclick = () => abrir(true); q(".ch-fechar").onclick = () => abrir(false); q(".ch-desce").onclick = desce;
  q(".ch-mods").onclick = () => verSilenciados(); form.onsubmit = enviar;
  lista.addEventListener("scroll", () => { if (noFim()) q(".ch-desce").hidden = true; });
  addEventListener("resize", lugar); setTimeout(lugar, 2500);
  document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(relogio); else buscar(); });
  const conta = s => { const l = !!s; if (l !== logado || !form.children.length) { logado = l; desenhaForm(); if (ligado) { ultima = 0; buscar(); } } };
  sb.auth.getSession().then(({ data }) => { conta(data.session); buscar(); });
  sb.auth.onAuthStateChange((ev, s) => { if (ev === "SIGNED_IN" || ev === "SIGNED_OUT") setTimeout(() => conta(s), 0); });
}
