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

  // TEMA DE NATAL (neve, gorrinho na logo e cores de Natal).
  // Liga sozinho entre as datas (dia/mês) e volta ao normal depois. natal: false = desligado.
  natal: false,                        // desligado (para ligar: natal: { inicio: "01/12", fim: "06/01" },)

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
    { nome: "TikTok",    url: "",                                    texto: "Melhores momentos das lives" },
    { nome: "X",         url: "",                                    texto: "Avisos de live" },
    { nome: "Discord",   url: "https://discord.gg/ANm99fsufh",       texto: "Comunidade e chat do canal" }
  ]
};

/* ---------- PLANILHA GOOGLE (cronograma, obras, leituras e aviso) ----------
   Cole entre as aspas o link de "Publicar na Web" (formato CSV) de cada aba.
   Com o link preenchido, o site usa a PLANILHA no lugar dos dados daqui e dos arquivos dados/*.json.
   Mudar a planilha NÃO gasta créditos do Netlify. Leva alguns minutos para aparecer no site.
   Link vazio "" = o site continua usando os dados de sempre.
   Passo a passo: pasta "Planilha do site", arquivo COMO-FAZER.txt */
const PLANILHA = {
  cronograma: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?single=true&output=csv&gid=1383854422",   // aba Cronograma
  obras: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?single=true&output=csv&gid=726529522",        // aba Obras (fila + catálogo juntos)
  leituras: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?single=true&output=csv&gid=1902605512",     // aba Leituras
  aviso: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?single=true&output=csv&gid=1965521444",        // aba Aviso (faixa no topo do site)
  marvel: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?single=true&output=csv&gid=999268401"        // aba Marvel (notas da saga Marvel)
};

/* ---------- 2. CRONOGRAMA DA SEMANA ----------
   (se a aba Cronograma da planilha estiver ligada lá em cima, ela manda e isto aqui é só reserva)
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
   Agora ficam no PAINEL:  santoryureact.com.br/painel
   (os arquivos são dados/fila.json, dados/catalogo.json e dados/leituras.json).
   Não precisa mais mexer aqui para isso. */


/* ---------- 5. VÍDEOS DO YOUTUBE (patrocinados) ----------
   Exemplo (copie, cole abaixo de "const VIDEOS = [" e troque):
     { titulo: "Nome do vídeo", canal: "Canal", link: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
       status: "em-breve", patrocinadoPor: "nome" },
   status: "assistido" ou "em-breve" (na fila). A miniatura aparece sozinha pelo link.
   detalhe: a duração do vídeo (aparece embaixo do título).
   A ORDEM da lista é a ORDEM DA FILA.

   PLANILHA GOOGLE: se o link abaixo estiver preenchido, o site usa a planilha
   no lugar da lista VIDEOS (a lista só é usada se a planilha não carregar).
   Cole aqui o link de "Publicar na Web" em formato CSV. */
const PLANILHA_VIDEOS = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxNIhMUJey2H6fgO4NyhI7xnKvxNX-7I4cPhiOdYjm1UD4tGpymeALBM74SvCNxpD6cZ6B-Jobu9bQ/pub?gid=1473570491&single=true&output=csv";

const VIDEOS = [
  { titulo: "Hamilton - Musical Completo Animação/Animatic (Legendado PT-BR)", status: "em-breve",
    detalhe: "2h 27min", patrocinadoPor: "Wallyandeve" },
  { titulo: "Maki (Jujutsu Kaisen) - Não sou Zenin | Ky", status: "em-breve",
    detalhe: "4 min", patrocinadoPor: "Leandro Observador" },
  { titulo: "BRAT DISRESPECTS Crownless Hologram", status: "em-breve",
    detalhe: "5 min", patrocinadoPor: "Daniel" },
  { titulo: "Every CGI Animation in 2024 | Naruto Mobile", status: "em-breve",
    detalhe: "16 min", patrocinadoPor: "Lil_Raffs" },
  { titulo: "Casca Vazia - Akira Mukawa (Caminho para o Nada) | Aquiles RAP", status: "em-breve",
    detalhe: "3 min", patrocinadoPor: "Rubens" },
  { titulo: "Harry Potter e a Pedra Filosofal | Clipe do banquete de início do ano letivo | HBO Max", status: "em-breve",
    detalhe: "2 min", resgatadoPor: "SantoryuGustavo" },
  { titulo: "Wuthering Waves | Demonstração de Combate de Ressonante | Lily", canal: "Wuthering Waves BR (X)",
    link: "https://x.com/WW_BR_Official_/status/2119263652511613002", status: "em-breve",
    detalhe: "2 min", patrocinadoPor: "David" },
  { titulo: "Wuthering Waves EP3.8 — Lily - \"Lily Grace\"", canal: "Wuthering Waves",
    link: "https://www.youtube.com/watch?v=hSSIe5SbksE", status: "em-breve",
    detalhe: "3 min", patrocinadoPor: "David" },
  { titulo: "Wuthering Waves | Programa especial do Canal Interno | Longe de Casa", canal: "Wuthering Waves BR (X)",
    link: "https://x.com/WW_BR_Official_/status/2120343252742410396", status: "em-breve",
    detalhe: "3 min", patrocinadoPor: "David" },
  { titulo: "DENJI (Chainsaw Man) - O QUE VOCÊ FEZ COMIGO | R3", status: "em-breve",
    detalhe: "3 min", patrocinadoPor: "R3" },
  { titulo: "Bachira & Charles - OS MLK É LISO", status: "em-breve",
    detalhe: "2 min", patrocinadoPor: "Mimiii" },
  { titulo: "Akemy adestrou o chat com ASMR e fomos a loucura - Cortes do Jumentossauro", status: "em-breve",
    detalhe: "17 min", patrocinadoPor: "Zard" },
  { titulo: "The Vampair Series – 1ª Temporada Completa (Legendas em Português)", status: "em-breve",
    detalhe: "24 min", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Ghost - MysteryBen27", status: "em-breve",
    detalhe: "4 min", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Freaking Out - MysteryBen27", status: "em-breve",
    detalhe: "4 min", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - Hellbent - MysteryBen27", status: "em-breve",
    detalhe: "4 min", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - The Future - MysteryBen27", status: "em-breve",
    detalhe: "6 min", patrocinadoPor: "Wally" },
  { titulo: "Mystery Skulls Animated - When I'm With You - MysteryBen27", status: "em-breve",
    detalhe: "12 min", patrocinadoPor: "Wally" },
  { titulo: "MEOVV (미야오) - ‘띠로리 (DDI RO RI)’ PERFORMANCE VIDEO", status: "em-breve",
    detalhe: "3 min", patrocinadoPor: "Psyche", observacao: "Pediu um salve!" },
  { titulo: "AS MITAGENS MAIS MARCANTES DA HISTÓRIA DOS ANIMES - Konoha Br", status: "em-breve",
    detalhe: "20 min", patrocinadoPor: "Forger" }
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