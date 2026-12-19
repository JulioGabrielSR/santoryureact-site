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
  segunda: [],
  terca: [
    { inicio: "11:30", fim: "16:30", titulo: "Homem-Formiga e a Vespa: Quantumania", tipo: "filme" },
    { inicio: "11:30", fim: "16:30", titulo: "Guardiões da Galáxia Vol. 3", tipo: "filme" },
    { inicio: "19:00", titulo: "Gameplay GTA VI", tipo: "jogo" }
  ],
  quarta: [
    { inicio: "10:00", fim: "17:00", titulo: "As Marvels", tipo: "filme" },
    { inicio: "10:00", fim: "17:00", titulo: "Capitão América: Admirável Mundo Novo", tipo: "filme" },
    { inicio: "10:00", fim: "17:00", titulo: "X-Men: O Filme", tipo: "filme" }
  ],
  quinta: [
    { inicio: "11:30", fim: "16:30", titulo: "X-Men 2", tipo: "filme" },
    { inicio: "11:30", fim: "16:30", titulo: "X-Men: O Confronto Final", tipo: "filme" },
    { inicio: "19:00", titulo: "Gameplay GTA VI", tipo: "jogo" }
  ],
  sexta: [
    { inicio: "11:30", fim: "16:30", titulo: "Reagindo a um Vídeo Especial", tipo: "video" },
    { inicio: "11:30", fim: "16:30", titulo: "Reacts Patrocinados", tipo: "video", detalhe: "Vídeos da fila de patrocínios" },
    { inicio: "19:00", titulo: "Gameplay GTA VI", tipo: "jogo" }
  ],
  sabado: [],
  domingo: []
};

// Mensagem para dias sem live (opcional). Ex.: segunda: "Segunda é dia de descanso."
const FOLGAS = { segunda: "Sem Live" };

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
  { titulo: "All RWBY Openings (Volumes 1-9, Chibi, Ice Queendom)", link: "https://www.youtube.com/watch?v=c79oJA7M9ZI", status: "em-breve", detalhe: "14:31", patrocinadoPor: "Wally" },
  { titulo: "Fechadão com o PREGUIÇOSO | Itachi é Beta", link: "https://www.youtube.com/watch?v=6zG_vBQsxWs", status: "em-breve", detalhe: "09:47", patrocinadoPor: "Rataazana" },
  { titulo: "A Queda dos Deuses: O Evento Mais Caótico de D&D", link: "https://www.youtube.com/watch?v=HaLLR_bRfZw", status: "em-breve", detalhe: "19:53", patrocinadoPor: "ViniJk" },
  { titulo: "Palácio de Prata | Trailer Promocional da Casa da Ganância - Um Pacto Selado pela Ganância", link: "https://www.youtube.com/watch?v=R9ujlQyw9hg", status: "em-breve", detalhe: "02:30", patrocinadoPor: "Saske" },
  { titulo: "Zenless Zone Zero - Ver 3.4: Void Hunter & Enchainer Agent Sunbringer - Preview Showcase | PS5 Games", link: "https://www.youtube.com/watch?v=AWLoPghMI6o", status: "em-breve", detalhe: "01:23", patrocinadoPor: "Saske" },
  { titulo: "GROK INTERROGA SHEREK (DUBS FORA DO ROTEIRO#1) - dollydubs", link: "https://www.youtube.com/watch?v=i6Ms9iS2M7o", status: "em-breve", detalhe: "05:39", resgatadoPor: "SantoryuGustavoPeixe" },
  { titulo: "O Criador Original, a entidade que CRIOU e ACABARÁ com o universo de LORD OF MYSTERIES! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=ra_7ASUq8Ow", status: "em-breve", detalhe: "04:54", patrocinadoPor: "Wally" },
  { titulo: "Os TRÊS MUNDOS fundamentais do misticismo de LORD OF MYSTERIES! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=NcfQ_CHTKZo", status: "em-breve", detalhe: "04:46", patrocinadoPor: "Wally" },
  { titulo: "Os Três Pilares, as entidades FUNDAMENTAIS de Lord of Mysteries! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=wXXeA2zdPCg", status: "em-breve", detalhe: "04:56", patrocinadoPor: "Wally" },
  { titulo: "A Segunda Época, a ERA DAS TREVAS de Lord of Mysteries! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=QAmj5FtlnOg", status: "em-breve", detalhe: "05:55", patrocinadoPor: "Wally" },
  { titulo: "O Antigo Deus Sol, o TODO-PODEROSO que SALVOU a humanidade em Lord of Mysteries! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=fp7ZMjRsnC8", status: "em-breve", detalhe: "05:00", patrocinadoPor: "Wally" },
  { titulo: "Adam, o FILHO do Antigo Deus Sol que carregou SUA VONTADE em Lord of Mysteries - Overlord dos Animes", link: "https://www.youtube.com/watch?v=UQKjrjBQq1Q", status: "em-breve", detalhe: "05:58", patrocinadoPor: "Wally" },
  { titulo: "A MUDANÇA de caminhos e suas VANTAGENS E DESVANTAGENS em Lord of Mysteries! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=E8ty02kMzy0", status: "em-breve", detalhe: "06:10", patrocinadoPor: "Wally" },
  { titulo: "As formas de CRIATURAS MÍTICAS, a VERDADEIRA forma das divindades em Lord of Mysteries! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=2psAilNd570", status: "em-breve", detalhe: "06:00", patrocinadoPor: "Wally" },
  { titulo: "Os RITUAIS de avanço do caminho do VIDENTE em Lord of Mysteres! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=eh5DkCctZGc", status: "em-breve", detalhe: "04:52", patrocinadoPor: "Wally" },
  { titulo: "Os RITUAIS de avanço do caminho do SAQUEADOR em Lord of Mysteres! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=cgvDGReQNBg", status: "em-breve", detalhe: "05:09", patrocinadoPor: "Wally" },
  { titulo: "Os RITUAIS de avanço do caminho do APRENDIZ em Lord of Mysteres! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=tfZQO4HNaUs", status: "em-breve", detalhe: "05:02", patrocinadoPor: "Wally" },
  { titulo: "Os RITUAIS de avanço do caminho do MONSTRO em Lord of Mysteres! - Overlord dos Animes", link: "https://www.youtube.com/watch?v=ICxMhoEVo58", status: "em-breve", detalhe: "05:21", patrocinadoPor: "Wally" },
  { titulo: "A COALIZÃO CONTRA QIN | Kingdom arco da Coalizão | PARTE 1 - LoxMago", link: "https://www.youtube.com/watch?v=hLhDmxQnK-g", status: "em-breve", detalhe: "21:09", patrocinadoPor: "Mystogan" },
  { titulo: "O MELHOR PERSONAGEM DA ATUALIDADE - Hb", link: "https://www.youtube.com/watch?v=LjQFk7e6iJc", status: "em-breve", detalhe: "26:20", patrocinadoPor: "Ninicio245" },
  { titulo: "ORIGEM: KANG, O CONQUISTADOR | Biografia - Nerd All Stars", link: "https://www.youtube.com/watch?v=g5BiD1KziTU", status: "em-breve", detalhe: "19:49", patrocinadoPor: "HiagoNeves" },
  { titulo: "Yu (The Boxer) - Aberração | Duelista", link: "https://www.youtube.com/watch?v=N9xDisqbViY", status: "em-breve", detalhe: "06:10", patrocinadoPor: "Jefferson" },
  { titulo: "Ruge Zabimaru (Renji Abarai) | Ranori", link: "https://www.youtube.com/watch?v=H4CSTTefcl4", status: "em-breve", detalhe: "04:15", patrocinadoPor: "Antônio" },
  { titulo: "O MAIOR ENCONTRO DO ANO AO VIVO - RESENHA 062 | Funk e Sertanejo Juntos - GR6 EXPLODE", link: "https://www.youtube.com/watch?v=JBl3zhHpnzo", status: "em-breve", detalhe: "13:12", patrocinadoPor: "DINDOCAPTALISTA" },
  { titulo: "Como foi estudar no COLÉGIO MILITAR - Ribas", link: "https://www.youtube.com/watch?v=sbpADvXA7rM", status: "em-breve", detalhe: "46:28", patrocinadoPor: "Wally" },
  { titulo: "FanDUBLADO - A Million Gruesome Ways To Die (Completo) - Fera do Acre", link: "https://www.youtube.com/watch?v=1bGfruUHZTA", status: "em-breve", detalhe: "03:28", patrocinadoPor: "Wally" },
  { titulo: "Libero Sim (Bet On It) - High's Cu Musical (HSM - Paródia - Parte 1 de 3) - brunohvisqui", link: "https://www.youtube.com/watch?v=ClvSqVaiKcU", status: "em-breve", detalhe: "04:06", patrocinadoPor: "Wally" },
  { titulo: "O Poder Da Periquita (HD) High's Cu Musical (HSM - Paródia - Parte 2 de 3) - brunohvisqui", link: "https://www.youtube.com/watch?v=bqt0I-JDraU", status: "em-breve", detalhe: "04:17", patrocinadoPor: "Wally" },
  { titulo: "Agora Eu Sei Que Tu É Gay (HD) High's Cu Musical (HSM - Paródia - Parte 3 de 3) - brunohvisqui", link: "https://www.youtube.com/watch?v=HggrWIkpkIY", status: "em-breve", detalhe: "04:18", patrocinadoPor: "Wally" },
  { titulo: "Character Trailer - \"Flins: Nocturne Sentinel\" | Genshin Impact #GenshinImpact #Flins", link: "https://www.youtube.com/watch?v=bxya0iOjQMk", status: "em-breve", detalhe: "02:25", patrocinadoPor: "Andaime" },
  { titulo: "Character Demo - \"Arlecchino: Lullaby\" | Genshin Impact #CharacterDemo #Arlecchino #Lullaby", link: "https://www.youtube.com/watch?v=TnYFVP3c_bs", status: "em-breve", detalhe: "02:50", patrocinadoPor: "Andaime" },
  { titulo: "Sparxie Character Trailer — \"Ravings\" | Honkai: Star Rail", link: "https://www.youtube.com/watch?v=NU6J88t4luM", status: "em-breve", detalhe: "02:07", patrocinadoPor: "Andaime" },
  { titulo: "Darkus - Aonde Estou (Subaru)", link: "https://www.youtube.com/watch?v=sUQ7Lyk6-cA", status: "em-breve", detalhe: "04:36", patrocinadoPor: "Gomes" },
  { titulo: "Púrpura de Arrependimento | Subaru e Rem (Re-Zero) Feat. @EveeTW - Chard", link: "https://www.youtube.com/watch?v=Ms1j02hv1fk", status: "em-breve", detalhe: "04:05", patrocinadoPor: "Gomes" }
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
