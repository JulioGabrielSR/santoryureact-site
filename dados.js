/* =====================================================================
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR.
   Abra com o Bloco de Notas (botão direito > Abrir com > Bloco de Notas).
   Troque só o que está entre aspas "assim". Não apague vírgulas nem chaves { }.
   Depois de salvar, atualize o site no navegador (tecla F5).
   ===================================================================== */

/* ---------- 1. INFORMAÇÕES DO CANAL ---------- */
const CONFIG = {
  nome: "SantoryuReact",               // nome que aparece no topo do site
  nomeDestaque: "React",               // parte do nome que fica colorida ("" para nenhuma)
  logo: "img/logo-topo.png",           // imagem da logo no topo ("" para mostrar o nome em texto)
  twitch: "santoryureact",             // seu @ da Twitch (sem o @)
  frase: "Tudo o que já assistimos juntos em live, o que vem por aí e quando é a próxima.",

  leituraFechada: true,                // true = mostra "Lista de leitura fechada" | false = aberta

  // TEMA DE NATAL (neve, luzinhas, boneco de neve, presentes e contagem para o Natal).
  // Liga sozinho entre as datas (dia/mês) e volta ao normal depois. natal: false = desligado.
  natal: { inicio: "01/12", fim: "06/01" },   // para desligar: natal: false,

  // Links extras no menu. Deixe "" (vazio) para esconder.
  linkVods: "https://cinefy.gg/santoryureact",
  linkApoie: "https://incentive.gg/SantoryuReact",                       // ex.: "https://livepix.gg/seucanal"

  // Redes sociais (página "Redes"). Deixe url "" para esconder uma rede.
  // principal: true = aparece em destaque, no topo da página Redes.
  redes: [
    { nome: "Twitch",    url: "https://twitch.tv/santoryureact",     texto: "Nossas Lives", principal: true },
    { nome: "Cinefy",    url: "https://cinefy.gg/santoryureact",     texto: "VODs Completas" },
    { nome: "YouTube",   url: "https://www.youtube.com/@SantoryuReact", texto: "Nosso Canal Principal", principal: true },
    { nome: "Instagram do canal", icone: "instagram", url: "https://instagram.com/santoryureactofc", texto: "@santoryureactofc" },
    { nome: "Instagram do Julio", icone: "instagram", url: "https://instagram.com/julio.gos",        texto: "@julio.gos" },
    { nome: "Instagram da Flávia", icone: "instagram", url: "https://instagram.com/flavia_hochs",    texto: "@flavia_hochs" },
    { nome: "TikTok",    url: "https://www.tiktok.com/@santoryureact",                                  texto: "Melhores momentos das lives" },
    { nome: "X",         url: "",                                    texto: "Avisos de live" },
    { nome: "Discord",   url: "https://discord.gg/ANm99fsufh",       texto: "Comunidade e chat do canal" }
  ]
};

/* ---------- PLANILHA GOOGLE: DESLIGADA (03/12/2026) ----------
   Agora o site usa só os dados daqui e dos arquivos dados/*.json.
   (Para religar um dia, cole de novo os links de "Publicar na Web" em CSV.) */
const PLANILHA = {
  cronograma: "",
  obras: "",
  leituras: "",
  aviso: "",
  marvel: ""
};

/* ---------- 2. CRONOGRAMA DA SEMANA ----------
   Repete toda semana. Para cada dia, liste o que vai rolar. Exemplo:
     terca: [
       { inicio: "19:00", fim: "22:00", titulo: "Bugonia", tipo: "filme", detalhe: "Filme da semana", indicadoPor: "Harley" }
     ],
   tipo: "filme", "serie", "anime", "leitura", "video", "jogo" ou "evento"
   Dia sem live: deixe []  */
const CRONOGRAMA = {
  segunda: [
    { inicio: "11:30", fim: "16:30", titulo: "Invencível", tipo: "Animação", detalhe: "2 Temporada Episódio 06 até Episódio 08 + Especial Eve", patrocinadoPor: "Meta", capa: "capas/invencivel.jpg" }
  ],
  terca: [
    { inicio: "11:30", fim: "16:30", titulo: "Gameplay Wuthering Waves", tipo: "jogo" },
    { inicio: "11:30", fim: "16:30", titulo: "Gameplay GTA 6", tipo: "jogo" }
  ],
  quarta: [
    { inicio: "11:30", fim: "16:30", titulo: "Gameplay GTA 6", tipo: "jogo" }
  ],
  quinta: [
    { inicio: "11:30", fim: "16:30", titulo: "Gameplay GTA 6", tipo: "jogo" }
  ],
  sexta: [
    { inicio: "11:30", fim: "16:30", titulo: "Reacts Patrocinados", tipo: "video", detalhe: "Vídeos da fila de patrocínios" }
  ],
  sabado: [],
  domingo: []
};

// Mensagem para dias sem live (opcional). Ex.: segunda: "Segunda é dia de descanso."
const FOLGAS = {};

/* ---------- 3. FILMES, SÉRIES E ANIMES  +  4. LISTA DE LEITURA ----------
   Ficam nos arquivos dados/fila.json (Nossa Lista), dados/catalogo.json e dados/leituras.json.
   A ordem dentro do fila.json é a ordem da fila. */


/* ---------- 5. VÍDEOS DO YOUTUBE (patrocinados) ----------
   Exemplo (copie, cole abaixo de "const VIDEOS = [" e troque):
     { titulo: "Nome do vídeo", canal: "Canal", link: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
       status: "em-breve", patrocinadoPor: "nome" },
   status: "assistido" ou "em-breve" (na fila). A miniatura aparece sozinha pelo link.
   detalhe: a duração do vídeo (aparece embaixo do título).
   A ORDEM da lista é a ORDEM DA FILA.

   (A planilha de vídeos foi desligada em 03/12/2026.) */
const PLANILHA_VIDEOS = "";   // desligada: o site usa a lista VIDEOS abaixo

const VIDEOS = [
  { titulo: "Maki (Jujutsu Kaisen) - Não sou Zenin | Ky", link: "https://www.youtube.com/watch?v=cdBiU-Weons", status: "em-breve", detalhe: "03:45", patrocinadoPor: "Leandro Observador" },
  { titulo: "BRAT DISRESPECTS Crownless Hologram", link: "https://www.youtube.com/watch?v=j0yS_x764Uk", status: "em-breve", detalhe: "05:15", patrocinadoPor: "Daniel" },
  { titulo: "Every CGI Animation in 2024 | Naruto Mobile", link: "https://www.youtube.com/watch?v=onMGtiOlBEk", status: "em-breve", detalhe: "16:56", patrocinadoPor: "Lil_Raffs" },
  { titulo: "Casca Vazia - Akira Mukawa (Caminho para o Nada) | Aquiles RAP", link: "https://www.youtube.com/watch?v=6JiAdtBFjGo", status: "em-breve", detalhe: "02:53", patrocinadoPor: "Rubens" },
  { titulo: "Harry Potter e a Pedra Filosofal | Clipe do banquete de início do ano letivo | HBO Max", link: "https://www.youtube.com/watch?v=NFMLFo6HXOo", status: "em-breve", detalhe: "01:29", resgatadoPor: "SantoryuGustavo" },
  { titulo: "https://x.com/WW_BR_Official_/status/2119263652511613002", status: "em-breve", detalhe: "01:49", patrocinadoPor: "David" },
  { titulo: "Wuthering Waves EP3.8 — Lily - \"Lily Grace\"", link: "https://www.youtube.com/watch?v=hSSIe5SbksE", status: "em-breve", detalhe: "03:16", patrocinadoPor: "David" },
  { titulo: "https://x.com/WW_BR_Official_/status/2120343252742410396", status: "em-breve", detalhe: "02:47", patrocinadoPor: "David" },
  { titulo: "x.com/WW_BR_Official_/status/2122886762720813257", status: "em-breve", detalhe: "01:43", patrocinadoPor: "David" },
  { titulo: "Wuthering Waves: Embers of the Everbright - Official Gameplay Reveal", link: "https://www.youtube.com/watch?v=k8X8Gt5KhKI", status: "em-breve", detalhe: "03:38", patrocinadoPor: "David" },
  { titulo: "DENJI (Chainsaw Man) - O QUE VOCÊ FEZ COMIGO | R3", link: "https://www.youtube.com/watch?v=gqpy7SxAAh8", status: "em-breve", detalhe: "02:56", patrocinadoPor: "R3" },
  { titulo: "Bachira & Charles -- OS MLK É LISO", link: "https://www.youtube.com/watch?v=EERl8rO4x1Y", status: "em-breve", detalhe: "02:17", patrocinadoPor: "Mimiii" },
  { titulo: "Akemy adestrou o chat com ASMR e fomos a loucura - Cortes do Jumentossauro", link: "https://www.youtube.com/watch?v=gZRUPM93OzY", status: "em-breve", detalhe: "17:00", patrocinadoPor: "Zard" },
  { titulo: "The Vampair Series – 1ª Temporada Completa (Legendas em Português)", link: "https://www.youtube.com/watch?v=TvlFOcTQbYA", status: "em-breve", detalhe: "23:21", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Ghost - MysteryBen27", link: "https://www.youtube.com/watch?v=YlEb3L1PIco", status: "em-breve", detalhe: "04:36", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Freaking Out - MysteryBen27", link: "https://www.youtube.com/watch?v=tUYM5WNdNGc", status: "em-breve", detalhe: "04:06", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Hellbent - MysteryBen27", link: "https://www.youtube.com/watch?v=NN_Kbltsqx4", status: "em-breve", detalhe: "05:15", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - The Future - MysteryBen27", link: "https://www.youtube.com/watch?v=wy1bXhEczGM", status: "em-breve", detalhe: "05:47", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - When I'm With You - MysteryBen27", link: "https://www.youtube.com/watch?v=z2LxYvA49sk", status: "em-breve", detalhe: "11:30", patrocinadoPor: "Wally" },
  { titulo: "MEOVV(미야오) - ‘띠로리 (DDI RO RI)’ M/V", link: "https://www.youtube.com/watch?v=aHM2RKeMaeM", status: "em-breve", detalhe: "03:19", patrocinadoPor: "Psyche" },
  { titulo: "AS MITAGENS MAIS MARCANTES DA HISTÓRIA DOS ANIMES - Konoha Br", link: "https://www.youtube.com/watch?v=uADFdAWQ6JI", status: "em-breve", detalhe: "19:48", patrocinadoPor: "Forger" },
  { titulo: "THIRD - เตือนแล้วนะ (Love Warning) [2026] | OFFICIAL MV", link: "https://www.youtube.com/watch?v=vYJL_SOWhMg", status: "em-breve", detalhe: "03:27", patrocinadoPor: "Ninguem pode saber que escuto isso" },
  { titulo: "ANOMALIA - Animal Hospital (Roblox)  Zenin Musics", link: "https://www.youtube.com/watch?v=dn6jCwNxXbY", status: "em-breve", detalhe: "03:13", patrocinadoPor: "Zenin" },
  { titulo: "♪ Pequeno Pesadelo (Little Nightmares) | FellTY", link: "https://www.youtube.com/watch?v=KV2zVGef9N4", status: "em-breve", detalhe: "03:14", patrocinadoPor: "Wz" },
  { titulo: "Trailer de Aeon ★ Aha: \"Que os Dados Voem\" | Honkai: Star Rail", link: "https://www.youtube.com/watch?v=rMcFUTECbMQ", status: "em-breve", detalhe: "03:09", patrocinadoPor: "Famousbbb01" },
  { titulo: "Curta Animado: \"Um Funeral Alegre Sob a Lua\" | Honkai: Star Rail", link: "https://www.youtube.com/watch?v=i2NcADoqM5U", status: "em-breve", detalhe: "06:14", patrocinadoPor: "Famousbbb01" },
  { titulo: "WLO - Boxeador Perfeito [ The Boxer / YU ]", link: "https://www.youtube.com/watch?v=DxZNS-jkndg", status: "em-breve", detalhe: "04:44", patrocinadoPor: "Carlos Roberto" },
  { titulo: "(REMIX) PmxJulia, FlashBeats e MayaRaps - Atleta", link: "https://www.youtube.com/watch?v=UB817pHT5vw", status: "em-breve", detalhe: "03:16", patrocinadoPor: "PmxJulia" },
  { titulo: "A CANÇÃO DO PECADØ 🐉💜 | Meliodas x Elizabeth - Hz", link: "https://www.youtube.com/watch?v=S6UPERkSf5Q", status: "em-breve", detalhe: "03:27", patrocinadoPor: "Of_Silva" },
  { titulo: "Vibe Meliodas 🐉 (Nanatsu no Taizai) | Style Trap | Prod. Sidney Scaccio | MHRAP", link: "https://www.youtube.com/watch?v=zt_rO_o9oD8", status: "em-breve", detalhe: "03:17", patrocinadoPor: "Of_Silva" },
  { titulo: "Joguei com o deck do Kaiba até vencer 1 partida no Master Duel - Esnoob TV", link: "https://www.youtube.com/watch?v=KZC3y_d4uHQ", status: "em-breve", detalhe: "35:20", patrocinadoPor: "Iurin_xp" },
  { titulo: "Trevas e Devaneios - JowSanth MV", link: "https://www.youtube.com/watch?v=kZiMj1lxc8Y", status: "em-breve", detalhe: "03:09", patrocinadoPor: "Leandro Observador" },
  { titulo: "Wander Song (Shadow of The Colossus) | COMO UM COLOSSO | Ishida", link: "https://www.youtube.com/watch?v=eq7nrjaGK4U", status: "em-breve", detalhe: "04:39", patrocinadoPor: "Leandro Observador" },
  { titulo: "RWBY \"Red\" Trailer | Rooster Teeth", link: "https://www.youtube.com/watch?v=pYW2GmHB5xs", status: "em-breve", detalhe: "03:29", patrocinadoPor: "Wally" },
  { titulo: "RWBY \"White\" Trailer | Rooster Teeth", link: "https://www.youtube.com/watch?v=Vt9vl8iAN5Q", status: "em-breve", detalhe: "03:47", patrocinadoPor: "Wally" },
  { titulo: "RWBY \"Black\" Trailer | Rooster Teeth", link: "https://www.youtube.com/watch?v=ImKCt7BD4U4", status: "em-breve", detalhe: "05:18", patrocinadoPor: "Wally" },
  { titulo: "RWBY \"Yellow\" Trailer | Rooster Teeth", link: "https://www.youtube.com/watch?v=QCw_aAS7vWI", status: "em-breve", detalhe: "05:44", patrocinadoPor: "Wally" },
  { titulo: "Por que GOSTAM desse desenho RUIM? (e você provavelmente vai também)", link: "https://www.youtube.com/watch?v=vmWQb_Fz4Po", status: "em-breve", detalhe: "22:56", patrocinadoPor: "Wally" },
  { titulo: "Klein Moretti (Lord of the Mysteries) O Louco | Oshadow", link: "https://www.youtube.com/watch?v=r4fN6SFkTDs", status: "em-breve", detalhe: "03:31", patrocinadoPor: "Wally" },
  { titulo: "永遠甚だしい / Self Cover  MV", link: "https://www.youtube.com/watch?v=oykg2y1KHGg", status: "em-breve", detalhe: "03:45", patrocinadoPor: "Wally" },
  { titulo: "痛いの痛いの飛んでいけ / TOOBOE", link: "https://www.youtube.com/watch?v=6NsBztSGbOw", status: "em-breve", detalhe: "03:39", patrocinadoPor: "Wally" },
  { titulo: "錠剤 / TOOBOE", link: "https://www.youtube.com/watch?v=cRFSbeHXFwk", status: "em-breve", detalhe: "03:29", patrocinadoPor: "Wally" },
  { titulo: "心臓 / TOOBOE", link: "https://www.youtube.com/watch?v=pjkOB8rXs6E", status: "em-breve", detalhe: "03:58", patrocinadoPor: "Wally" },
  { titulo: "All RWBY Openings (Volumes 1-9, Chibi, Ice Queendom)", link: "https://www.youtube.com/watch?v=c79oJA7M9ZI", status: "em-breve", detalhe: "14:31", patrocinadoPor: "Wally" }
];


/* ---------- 6. QUEM SOMOS ----------
   Texto da página "Quem somos". Pode editar à vontade.
   - Linha começando com "## " vira um título.
   - Linha em branco separa os parágrafos.
   - Palavras entre **asteriscos** ficam em destaque (dourado).
   Só não apague a crase ` do começo e do fim. */
const QUEM_SOMOS_PESSOAS = [
  { nome: "Julio",  instagram: "https://instagram.com/julio.gos",    foto: "img/foto-julio.png" },
  { nome: "Flávia", instagram: "https://instagram.com/flavia_hochs", foto: "img/foto-flavia.png" }
];

const QUEM_SOMOS = `
## Prazer, Julio e Flávia!

Um casal que passa tempo demais vendo anime, ouvindo música geek e discutindo final de série. Uma hora a gente pensou: por que não fazer isso ao vivo? Foi assim que nasceu o **Santoryu React**.

A ideia é simples: assistir junto com vocês e reagir de verdade. Tem dia que a gente se emociona, tem dia que a gente xinga o roteiro, e quase sempre a gente ri. Nada ensaiado.

## O que rola por aqui

Nas lives da Twitch a gente reage a animes, séries, filmes, leituras e vídeos que vocês mandam. Os reacts completos ficam na Cinefy, e os cortes vão para o YouTube.

O que entra na fila é escolha de vocês, por patrocínio. Então, se tem alguma coisa que você quer muito ver a gente reagindo, já sabe o caminho.

## Valeu por estar aqui

O canal só existe porque tem gente que aparece na live, comenta, patrocina e volta no dia seguinte. Se você é uma dessas pessoas: obrigado, de verdade.

Chega mais, pega a pipoca e bora assistir junto! 🍿
`;
