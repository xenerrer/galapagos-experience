/* ============================================================
   GALAPAGOS EXPERIENCE · LP 1 (deck comercial, edição 5 anos)
   ARQUIVO DE CONTEÚDO: é aqui que se edita textos, números,
   participantes, parceiros, cotas e imagens. Não precisa mexer
   em mais nenhum arquivo para trocar o conteúdo.

   Regras rápidas
   - Texto aceita <b>negrito</b> e <br> (quebra de linha).
   - Imagem: caminho dentro da pasta img/ (ex.: "img/pati-1.webp").
     As fotos de tela cheia (capa, conceito, por que agora, edições, Itatiaia, contato) são
     cenas imersivas e ficam em img/cenas/ (ver LEIA-ME.md).
     Para trocar uma foto, salve a nova em img/ e troque o caminho aqui.
   - Para esconder um item opcional, apague a linha ou deixe "".
   ============================================================ */
window.GE_CONTEUDO = {

  meta: {
    titulo: "Galapagos Experience · Edição 5 anos · Itatiaia 2027",
    descricao: "Cotas de participação na 3ª edição da Galapagos Experience: 5 dias no Parque Nacional do Itatiaia, em maio de 2027."
  },

  /* Marca principal e espaço da marca parceira (capa) */
  marca: {
    logo: "img/logo-ge-br.png",                 // versão clara (menu e fundos escuros)
    logoEscuro: "img/logo-ge-esc.png",          // versão escura (capa, sobre o céu da foto)
    logoGalapagos: "img/logo-galapagos-br.png",
    parceira: { nome: "Goldko", logo: "img/logo-goldko.svg", logoEscuro: "img/logo-goldko-esc.svg" }   // deixe logo "" para esconder
  },

  /* Menu do topo: botão e atalhos para os capítulos (aparecem em telas largas) */
  menu: {
    rotulo: "Ver cotas", alvo: "#cotas",
    capitulos: [
      { rotulo: "O projeto", alvo: "#o-que-e" },
      { rotulo: "Edições", alvo: "#edicao-1" },
      { rotulo: "Edição 2027", alvo: "#edicao-2027" },
      { rotulo: "Plano", alvo: "#plano" }
    ]
  },

  /* 01 · Capa */
  capa: {
    kicker: "Edição 5 anos",
    titulo: "Parque Nacional do Itatiaia",
    data: "Mai/Jun 2027",
    rolagem: "Role para conhecer"
  },

  /* 02 · O que é */
  oQueE: {
    imagem: "img/o-que-e-2.webp",
    /* três ideias do texto, que flutuam em volta da foto na segunda dobra */
    pilulas: ["Viver offline primeiro", "Registrar o que fizer sentido", "Compartilhar (pra inspirar) depois"],
    titulo: "A nova conexão é <em>estar desconectado.</em>",
    paragrafos: [
      "A Galapagos Experience é um projeto proprietário da Galapagos Outdoor e uma das formas mais genuínas de colocar nosso propósito em prática: <b>inspirar as pessoas a se (re)conectarem com a natureza.</b>"
    ],
    /* texto sobre a cachoeira: "forte" é a frase grande, "leve" continua a frase em peso fino, "textos" são os parágrafos menores */
    cachoeira: [
      { forte: "Levamos criadores, artistas e comunicadores para viver dias longe da rotina e das telas,", leve: "em alguns dos cenários mais impressionantes do Brasil." },
      { forte: "Sem roteiro engessado,", leve: "sem obrigação de postar em tempo real.",
        textos: [
          "<b>A proposta é outra:</b> viver offline primeiro, registrar o que fizer sentido e compartilhar (pra inspirar) depois.",
          "Assim, cada experiência ganha vida em histórias que vão além da viagem, aproximam pessoas da natureza e fortalecem uma comunidade que compartilha do mesmo espírito."
        ] }
    ]
  },

  /* Aftermovie em destaque, logo depois de "O que é". "previa" é o clipe curto, sem som, que roda na página; "video" abre em tela cheia, com som.
     "link" é a publicação original: usada no PDF e se o vídeo não carregar. Para esconder a seção, apague o bloco. */
  aftermovie: {
    titulo: "Aftermovie <em>oficial</em>",
    texto: "A Galapagos Experience é um movimento criado pra tirar pessoas do automático, desacelerar o ritmo e mostrar, na prática, o que acontece quando a gente se reconecta com a natureza.",
    botao: "Assistir com som",
    video: "https://deck-experience.galapagosoutdoor.com.br/img/video/aftermovie.mp4", previa: "img/video/aftermovie-previa.mp4", capa: "img/video/aftermovie.webp",
    link: "https://www.instagram.com/reel/DWOrp9CDhDf/", tempo: "3:16"
  },

  /* 03 · Conceito central */
  conceito: {
    titulo: "O maior desafio nem sempre é <em>a trilha.</em>",
    paragrafos: [
      "Pessoas que vivem online são desafiadas a desligar, encarar desconfortos físicos, superar limites e reencontrar o próprio ritmo na natureza.",
      "Cada participante funciona como espelho pra quem assiste: se eles conseguiram sair do automático, eu também consigo."
    ],
    destaque: "A natureza é a protagonista. O conteúdo é consequência."
  },

  /* 04 · Por que agora */
  porQueAgora: {
    titulo: "O offline virou <em>o novo luxo.</em>",
    paragrafos: [
      "Cresce o cansaço da hiperconexão e a busca por experiências analógicas, intensas e autênticas. As pessoas querem menos tela e mais vivência.",
      "A Experience ocupa esse território com uma narrativa difícil de copiar. Ela não fala sobre desconexão, <b>ela mostra pessoas desconectando e se reconectando</b> com outras formas de ver e viver o mundo."
    ]
  },

  /* 05 · Quem somos */
  quemSomos: {
    imagem: "img/quem-somos.webp",
    titulo: "5 anos fazendo o lado de fora <em>caber na vida das pessoas.</em>",
    texto: "A Galapagos nasceu em 2022 como marca digital-first de lifestyle outdoor premium. Unimos tecnologia, durabilidade e design pra quem quer viver mais ao ar livre, da trilha ao dia a dia.",
    perfil: { handle: "@galapagos.outdoor", valor: 282, sufixo: " mil", rotulo: "seguidores no perfil" },
    canais: { rotulo: "Canais", itens: ["E-commerce próprio", "Multimarcas", "Lojas especializadas"] },
    audiencia: {
      titulo: "Perfil da audiência",
      mulheres: 53.8,
      homens: 46.2
    },
    interesses: {
      titulo: "Interesses",
      itens: [
        "Trilha, trekking e montanhismo",
        "Viagem e turismo de natureza",
        "Bem-estar, saúde e vida equilibrada",
        "Esporte e performance",
        "Lifestyle urbano com estética outdoor",
        "Sustentabilidade e conservação",
        "Fotografia e criação de conteúdo"
      ]
    }
  },

  /* 06 · Oportunidade de negócio */
  oportunidade: {
    titulo: "Sua marca dentro <em>de uma história.</em>",
    itens: [
      { t: "Novos públicos, novas oportunidades.", d: "Alcance comunidades além do nicho outdoor e aproxime sua marca de potenciais novos consumidores." },
      { t: "Produto que gera interesse.", d: "Presença em situações reais de uso, criando identificação, experiência e intenção de compra." },
      { t: "Conteúdo que continua gerando valor.", d: "O impacto das duas edições anteriores se estendeu por semanas após a experiência, impulsionando o crescimento do perfil." },
      { t: "Um território de diferenciação.", d: "Conexão entre aventura, natureza, desafios e desconexão digital em uma plataforma ainda pouco explorada no Brasil." },
      { t: "Audiência que pode virar lead.", d: "Oportunidades de captação e relacionamento com potenciais clientes antes, durante e depois da experiência." }
    ]
  },

  /* 07 · Edição 1 */
  edicao1: {
    kicker: "Edição 1 · Março de 2026 · A estreia",
    titulo: "Vale do Pati",
    local: "Chapada Diamantina (BA)",
    destaque: "40 km, 3 dias de travessia e 0 sinal.",
    texto: "Três dias de travessia, cerca de 40 km de trekking e hospedagem em casas de nativos num dos vales mais preservados do país. 15 convidados entre artistas, comunicadores e criadores, muitos deles vivendo uma travessia pela primeira vez.",
    numeros: [
      { prefixo: "+", valor: 7.85, casas: 2, sufixo: " Mi", rotulo: "de views entre publicações de convidados" },
      { prefixo: "+", valor: 120, casas: 0, sufixo: "", rotulo: "publicações espontâneas e orgânicas" },
      { prefixo: "", valor: 5.93, casas: 2, sufixo: "%", rotulo: "de engajamento, mais que o dobro do teto de referência para contas de marca (1% a 3%)" },
      { prefixo: "+", valor: 500, casas: 0, sufixo: " mil", rotulo: "views orgânicos em 9 conteúdos no perfil @galapagos.outdoor" },
      { prefixo: "", valor: 4, casas: 0, sufixo: "x", rotulo: "ganho de seguidores mais rápido, comparando o mês da Experience ao início do ano" }
    ],
    caudaLonga: "<b>Cauda longa ativa:</b> a Experience elevou o patamar de crescimento do perfil, e mesmo após o término de publicações o perfil seguiu crescendo <b>1,4x mais rápido</b> que o período anterior à ação.",
    participantesTitulo: "Quem esteve lá",
    participantes: [
      { nome: "Lucas Lima", handle: "@lucas.lima", seg: "2,2 Mi", foto: "img/p/lucas.lima.webp" },
      { nome: "Victor Benecke", handle: "@victorbenecke", seg: "1,1 Mi", foto: "img/p/victorbenecke.webp" },
      { nome: "Giovana Camile", handle: "@giovanacamilee", seg: "1 Mi", foto: "img/p/giovanacamilee.webp" },
      { nome: "Letícia Fonseca", handle: "@_leticiafonseca_", seg: "878 mil", foto: "img/p/_leticiafonseca_.webp" },
      { nome: "Ellora Haonne", handle: "@ellorahaonne", seg: "595 mil", foto: "img/p/ellorahaonne.webp" },
      { nome: "Pedro Tozzi", handle: "@pedro_tozzi", seg: "547 mil", foto: "img/p/pedro_tozzi.webp" },
      { nome: "Luma Santos", handle: "@lumapsantos", seg: "336 mil", foto: "img/p/lumapsantos.webp" },
      { nome: "Vincent Lacerda", handle: "@vincentlacerda", seg: "308 mil", foto: "img/p/vincentlacerda.webp" },
      { nome: "Livia Koeler", handle: "@liviakoeler", seg: "308 mil", foto: "img/p/liviakoeler.webp" },
      { nome: "Maicon Adventure", handle: "@maicon.adventure", seg: "306 mil", foto: "img/p/maicon.adventure.webp" },
      { nome: "Sofia e Edu (Ponto Azul)", handle: "@pontoazulbr", seg: "264 mil", foto: "img/p/pontoazulbr.webp" },
      { nome: "Edu (Médico Abmar)", handle: "@dudu.teles", seg: "3,3 mil", foto: "img/p/dudu.teles.webp" }
    ],
    /* vídeos da edição, na ordem em que aparecem. "letreiro" é o texto sobre a capa (as capas dos episódios já trazem o texto na imagem) e "altura" é a posição dele, em % */
    videosTitulo: "Vídeos oficiais",
    videos: [
      { nome: "Teaser", letreiro: "teaser", altura: 63, video: "https://deck-experience.galapagosoutdoor.com.br/img/video/pati-teaser.mp4", capa: "img/video/pati-teaser.webp", link: "https://www.instagram.com/reel/DV6Ag0pjpfh/", tempo: "1:02" },
      { nome: "Episódio 1", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/pati-ep1.mp4", capa: "img/video/pati-ep1.webp", link: "https://www.instagram.com/reel/DV_ORzQDeKC/", tempo: "3:15" },
      { nome: "Episódio 2", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/pati-ep2.mp4", capa: "img/video/pati-ep2.webp", link: "https://www.instagram.com/reel/DWEnZqwkWLs/", tempo: "7:24" },
      { nome: "Episódio 3", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/pati-ep3.mp4", capa: "img/video/pati-ep3.webp", link: "https://www.instagram.com/reel/DWJdYJMjm4C/", tempo: "8:03" },
      { nome: "Highlights", letreiro: "highlights", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/pati-highlights.mp4", capa: "img/video/pati-highlights.webp", link: "https://www.instagram.com/reel/DWR6Q4mCXcW/", tempo: "1:17" }
    ],
    fotos: ["img/pati-1.webp", "img/pati-6.webp", "img/pati-7.webp", "img/pati-4b.webp", "img/pati-5.webp", "img/pati-2.webp"]
  },

  /* 08 · Edição 2 */
  edicao2: {
    kicker: "Edição 2 · Setembro/outubro de 2026 · A primeira coprodução",
    titulo: "Chapada dos Veadeiros",
    local: "Goiás · em parceria com a Chevrolet",
    logoParceira: "",
    logoCena: "img/logo-chevrolet-v-br.png",   // logo vertical, em branco, no centro da foto de abertura
    destaque: "4 dias · 10 influenciadores · 7 vídeos oficiais",
    texto: "Em parceria com a Chevrolet, a Experience chegou ao Cerrado a bordo da nova S10 Trail Boss: primeiro pelas estradas off-road, depois a pé, pelas trilhas da Chapada.",
    numeros: [
      { prefixo: "+", valor: 32, casas: 0, sufixo: " Mi", rotulo: "de views nas publicações oficiais da Experience" },
      { prefixo: "~", valor: 145, casas: 0, sufixo: " mil", rotulo: "interações entre curtidas, comentários, compartilhamentos e salvamentos" },
      { prefixo: "+", valor: 142, casas: 0, sufixo: "%", rotulo: "de views por dia no perfil durante a ação" },
      { prefixo: "", valor: 3, casas: 0, sufixo: "x", rotulo: "ganho de seguidores mais rápido, comparando o mês da Experience ao início do ano" }
    ],
    caudaLonga: "<b>Cauda longa ativa:</b> a Experience elevou o patamar de crescimento do perfil, e mesmo após o término de publicações o perfil seguiu crescendo <b>2,3x mais rápido</b> que o período anterior à ação.",
    participantesTitulo: "Quem esteve lá",
    participantes: [
      { nome: "Lucas Lima", handle: "@lucas.lima", seg: "2,2 Mi", foto: "img/p/lucas.lima.webp" },
      { nome: "Giovanna Lima", handle: "@giovannallima", seg: "1,7 Mi", foto: "img/p/giovannallima.webp" },
      { nome: "Matuê, o Frentista (Giovanni Fernandes)", handle: "@matueofrentista", seg: "1,1 Mi", foto: "img/p/matueofrentista.webp" },
      { nome: "Letícia Fonseca", handle: "@_leticiafonseca_", seg: "879 mil", foto: "img/p/_leticiafonseca_.webp" },
      { nome: "Tiago Apresenta (Tiago Alves)", handle: "@tiagoapresenta", seg: "477 mil", foto: "img/p/tiagoapresenta.webp" },
      { nome: "Luma Santos", handle: "@lumapsantos", seg: "343 mil", foto: "img/p/lumapsantos.webp" },
      { nome: "Lilian Schiffer", handle: "@lilianschiffer", seg: "225 mil", foto: "img/p/lilianschiffer.webp" },
      { nome: "Tati (Trip To Follow)", handle: "@triptofollow", seg: "171 mil", foto: "img/p/triptofollow.webp" },
      { nome: "Lucas Xaparral", handle: "@lucasxaparral", seg: "160 mil", foto: "img/p/lucasxaparral.webp" },
      { nome: "Amanda Foster", handle: "@fostertheamanda", seg: "82,2 mil", foto: "img/p/fostertheamanda.webp" }
    ],
    /* vídeos da edição, na ordem em que aparecem. "letreiro" é o texto sobre a capa (as capas dos episódios já trazem o texto na imagem) e "altura" é a posição dele, em % */
    videosTitulo: "Vídeos oficiais",
    videos: [
      { nome: "Chamada", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-chamada.mp4", capa: "img/video/chapada-chamada.webp", link: "https://www.instagram.com/reel/DeAfdnZq-kS/", tempo: "0:44" },
      { nome: "Teaser", letreiro: "teaser", altura: 20, video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-teaser.mp4", capa: "img/video/chapada-teaser.webp", link: "https://www.instagram.com/reel/DeHcVYGujZi/", tempo: "1:41" },
      { nome: "A turma", letreiro: "a turma", altura: 74, video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-turma.mp4", capa: "img/video/chapada-turma.webp", link: "https://www.instagram.com/reel/DeKlEIcul6a/", tempo: "0:58" },
      { nome: "Episódio 1", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-ep1.mp4", capa: "img/video/chapada-ep1.webp", link: "https://www.instagram.com/reel/DeMhzgYO3Jt/", tempo: "4:10" },
      { nome: "Episódio 2", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-ep2.mp4", capa: "img/video/chapada-ep2.webp", link: "https://www.instagram.com/reel/DeR4Lc6xUy0/", tempo: "6:11" },
      { nome: "Episódio 3", video: "https://deck-experience.galapagosoutdoor.com.br/img/video/chapada-ep3.mp4", capa: "img/video/chapada-ep3.webp", link: "https://www.instagram.com/reel/DeXDIG_u_0Q/", tempo: "8:54" }
    ],
    fotos: ["img/chapada-7.webp", "img/chapada-1.webp", "img/chapada-8.webp", "img/chapada-9.webp", "img/chapada-10.webp"]
  },

  /* 09 · Vozes da Experience (textos redigitados dos prints enviados, na grafia original e sem os emojis) */
  vozes: {
    titulo: "Vozes <em>da Experience.</em>",
    participantes: [
      { nome: "Victor Benecke", handle: "@victorbenecke", texto: "Preciso expressar aqui que eu não esperava que uma expedição de 3 dias poderia ser tão marcante como essa. [...] Sou muito grato por ter tido a oportunidade de dividir esse pedaço da vida com vocês, que por mais curto que tenha sido, foi intenso e transformador. [...] Sou grato por levar um pedaço de cada um de vocês na minha história a partir de hoje!!" },
      { nome: "Vincent Lacerda", handle: "@vincentlacerda", texto: "Vocês são foda. Um privilégio essa troca que tivemos. A vida é sobre conexões e essa que construímos na viagem foi uma das mais marcantes e bonitas que já tive a honra de vivenciar. Parece que ficamos juntos por dias e dias." },
      { nome: "Livia Koeler", handle: "@liviakoeler", texto: "O que eu tô sentindo voltando pra casa agora é surreal... um misto de gratidão e um aperto no peito do que a gente viveu. [...] Eu nunca vou ter palavras suficientes pra agradecer a Galapagos por ter me apresentado esse mundo e ter me convidado pra uma trip dessa que de início não tinha nadaaaa a ver comigo." },
      { nome: "Edu (Ponto Azul)", handle: "@pontoazulbr", texto: "Foi dahora demais trocar ideia com cada um de vocês, aprendi muito! Muitas visões de mundo de muita gente foda! Um agradecimento especial à Galapagos que fez tudo isso acontecer com maestria. Obrigado por tanto, um prazer enorme, e espero reencontrar com cada um docês dnv!" },
      { nome: "Maicon Adventure", handle: "@maicon.adventure", texto: "Passando pra agradecer a vocês por esses dias, foi muito legal compartilhar esses momentos com vocês, os desafios, superações, risadas, vivências... tudo isso em um local lindo e com pessoas muito bem capacitadas nos guiando e com a energia fora da curva." }
    ],
    /* Depoimento da Chevrolet: aguardando envio. Preencha "texto" e "autor" para exibir. */
    chevrolet: { texto: "", autor: "" },
    comentariosTitulo: "E quem assistiu, sentiu também",
    verTodos: "Ver todos os comentários",   // botão que aparece só no celular
    comentarios: [
      { u: "liviakoeler", t: "a experiência mais transformadora da minha vida, obrigada por isso" },
      { u: "felippegoncalves", t: "Nunca comprei da marca, esse conteúdo me convenceu! Parabéns por vender com verdade!" },
      { u: "_leticiafonseca_", t: "vocês conseguiram transformar uma simples viagem em uma experiência transformadora pra todos que estavam lá! obrigada por tudo!" },
      { u: "gabrielacortez__", t: "Pelo amor de deus eu tô com FOMO dessa experiência!!!!" },
      { u: "_adrianacotrim", t: "Que vídeo gostoso" },
      { u: "pedro_tozzi", t: "Essa com certeza foi uma das melhores viagens da minha vida! obrigado demais" },
      { u: "_eduardofortes", t: "Galapagos, vcs são foda. Conseguem transformar um vídeo em um sentimento, vontade de desbravar novos horizontes. Surreal. Bora viver" },
      { u: "lecopenna", t: "Silêncio! minha novela preferida começou ..." },
      { u: "eduardadelboccio", t: "Acompanhei tudo por aqui no instagram. Que energia incrível! Estou apaixonada pela marca e por toda essa aventura!" },
      { u: "victorbenecke", t: "Realmente essa expedição não chegou ao fim, ela ainda vive e reverbera muita coisa aqui dentro! Obrigado por isso família" },
      { u: "estellafirmino", t: "Amei essa trip. Abre aí p os clientes, Galápagos" },
      { u: "transitinerante", t: "Arrepiadooooo q isssoooo" },
      { u: "carolsmvm", t: "Um sonho: ser patrocinada por uma marca como a @galapagos.outdoor pra fazer um trekking. E sim, a Chapada é simplesmente incrível!!! O vídeo conseguiu trazer um pouco do sentimento." },
      { u: "dcrocomo", t: "Totalmente influenciada! Quero muito viver isso!" },
      { u: "livia_loregian", t: "Eu preciso viver issoooo que trabalho lindo. Deus abençoe vocês sempre" },
      { u: "marinaviabone", t: "aaaaaaa quero assistir tudo" },
      { u: "milena_moraes_", t: "Sedenta para viver uma experiência dessa hein. Vale do Pati entrou no meu radar" },
      { u: "thaycarrilio", t: "Que incrível esse vídeo. E nem tô falando de edição. Quem vive a natureza, sente a essência dessa expedição." },
      { u: "___raw", t: "aff queria taí" },
      { u: "annaceciliasanches", t: "Juntaram toooodos q eu sigo e tacaram na trilha, se postaram é pq ta td bem ufa meu entretenimento ta a salvo" },
      { u: "nataliacastro_fotografa", t: "Meu deus que delícia de role" },
      { u: "alexejuliaventuras", t: "Que vibe incrivel" },
      { u: "mauriciothomsen", t: "Que experiência épica!! o vídeo ficou sensacional kkkk" },
      { u: "eubiancasenra", t: "ahhhh que demais! Quero na próxima rs" },
      { u: "thaisfingerm", t: "quando sai mais??" },
      { u: "_naara.s", t: "amei. Nossa até me bateu vontade agora" },
      { u: "mayarasenisefotografia", t: "Que vontade de viver tudo isso!" },
      { u: "jpeg.mundo", t: "Que vídeo gostoso de assistir" },
      { u: "daniellecota_", t: "Quero tanto viver esse momento, deve ser mágico" },
      { u: "thaytasaraiva", t: "Lindos amei vê essa experiência" },
      { u: "virberredo", t: "Já tem destino e data pra próxima?" }
    ]
  },

  /* 10 · Parceiros anteriores. Para exibir o logo, preencha "logo" com o caminho da imagem. */
  parceiros: {
    titulo: "Parceiros que viraram <em>parte da história.</em>",
    itens: [
      { nome: "Chevrolet", papel: "Mobilidade off-road e coprodução da 2ª edição", logo: "img/logo-chevrolet-br.png" },
      { nome: "Zerezes", papel: "Proteção solar na travessia do Pati", logo: "img/logo-zerezes.svg" },
      { nome: "Nutrata", papel: "Energia e proteína pra trilha", logo: "img/logo-nutrata.png" },
      { nome: "Boutique de Aromas", papel: "A memória olfativa da caixa pós-expedição", logo: "img/logo-boutique.png" }
    ]
  },

  /* 11 · 3ª edição. "abertura" é a virada que vem antes dela: o ano da frase aparece gigante,
     com a foto do parque dentro dos números (img/cenas/virada.webp e virada-m.webp), e vira a partir do ano anterior */
  terceiraEdicao: {
    abertura: "A edição 2027 <em>da qual sua marca vai participar.</em>",
    kicker: "3ª edição · Especial de 5 anos",
    titulo: "5 anos de Galapagos. <em>5 dias de expedição.</em>",
    texto: "A 3ª edição acontece na <b>última semana de maio de 2027</b>, na Parte Alta do Parque Nacional do Itatiaia, onde estão algumas das montanhas mais altas do Brasil. É a edição mais desafiadora até aqui: mais técnica, mais tempo de exposição.",
    numeros: [
      { valor: 15, icone: "pessoas", rotulo: "participantes entre influenciadores, comunicadores e artistas" },
      { valor: 5, icone: "dias", rotulo: "dias de expedição" },
      { valor: 3, icone: "cume", rotulo: "cumes" }
    ],
    nota: ""
  },

  /* 12 · Por que Itatiaia */
  itatiaia: {
    titulo: "Onde o Brasil chega <em>mais perto do céu.</em>",
    /* Picos desenhados no gráfico (altitudes, fonte: IBGE). */
    picos: [
      { nome: "Pico das Agulhas Negras", alt: 2791, lat: -22.3802381, lng: -44.6615454, brg: 25, foto: "img/itatiaia-a.webp" },
      { nome: "Morro do Couto", alt: 2687, lat: -22.3852722, lng: -44.6930914, brg: 300, foto: "img/itatiaia-b.webp" },
      { nome: "Pedra do Sino de Itatiaia", alt: 2670, lat: -22.3712984, lng: -44.6625065, brg: 200, foto: "img/itatiaia-c.webp" }
    ],
    /* mapa (Google Maps): visão geral do parque e o zoom de cada cume. Coordenadas do OpenStreetMap. */
    mapa: { titulo: "Os três <em>cumes.</em>", geral: { lat: -22.3790, lng: -44.6700, z: 11.6, pitch: 55 }, zoom: 14.3, pitch: 72, exagero: 1.5 },   /* celular: o voo de cada cume é vídeo, em img/mapa/cume-1.mp4 a cume-3.mp4 (do mais alto ao mais baixo) */
    itens: [
      { t: "O primeiro parque nacional do país.", d: "Criado em 1937, tornou-se o mais antigo parque nacional do Brasil. Celebrar 5 anos aqui é voltar à origem da conservação brasileira." },
      { t: "Três cumes do top 10 nacional.", d: "Pelos dados do IBGE: Pico das Agulhas Negras com 2.791 m, Morro do Couto com 2.687 m e Pedra do Sino de Itatiaia com 2.670 m." },
      { t: "Desafio físico e trechos de travessia técnica.", d: "" },
      { t: "Paisagem que muda a escala.", d: "Campos de altitude, formações rochosas únicas e vista aberta da Serra da Mantiqueira." },
      { t: "Frio de montanha.", d: "No Agulhas Negras, as temperaturas podem ficar negativas no inverno. Isso põe produto e pessoas à prova." }
    ],
    /* Fotos reais do parque (Wikimedia Commons; os autores estão em "creditos", no fim do arquivo). */
    fotos: ["img/itatiaia-a.webp", "img/itatiaia-b.webp", "img/itatiaia-c.webp"],
    altimetro: "altitude"
  },

  /* 13 · Quem vai */
  quemVai: {
    titulo: "Quem vai",
    texto: "<b>15 participantes</b> de diferentes segmentos e disposição física. Por ser uma travessia mais técnica, o casting desta edição reúne criadores e comunicadores de grande alcance que tenham afinidade mínima com atividades ao ar livre, disposição física e curiosidade.",
    destaque: "Um grupo que não vai só registrar a experiência, vai encarar ela.",
    nota: "Casting em curadoria."
  },

  /* 14 · Plano de conteúdo */
  plano: {
    titulo: "Plano <em>de conteúdo.</em>",
    itens: [
      { n: "3", t: "episódios oficiais no canal da Galapagos no YouTube" },
      { n: "3", t: "teasers oficiais no Instagram, levando pro YouTube" },
      { n: "5 a 10", t: "publicações de pré e pós Experience no @galapagos.outdoor" },
      { n: "15", t: "convidados com conteúdo espontâneo nos próprios perfis" }
    ],
    linhaDoTempo: [
      { quando: "Última semana de maio", o: "Expedição" },
      { quando: "A partir da 1ª semana de junho", o: "Publicações" }
    ]
  },

  /* 15 · Cotas */
  cotas: {
    imagem: "img/chapada-4.webp",
    titulo: "Cotas de <em>participação.</em>",
    itens: [
      {
        id: "expedition", nome: "Expedition Partner", valor: "R$ 150 mil", destaque: true,
        frase: "A marca coprotagonista da edição de 5 anos.",
        grupos: [
          { titulo: "Conteúdo e assinatura", itens: [
            "Assinatura conjunta em todos os materiais: “Galapagos Experience 3ª Edição com [Marca]”",
            "Os 3 episódios oficiais no YouTube publicados em collab com o canal da marca",
            "Os 3 teasers oficiais no Instagram publicados em collab com o perfil da marca",
            "Cupom perene da marca na descrição dos 3 episódios do YouTube, ativo enquanto os vídeos estiverem no ar, por no mínimo 12 meses",
            "Presença na comunicação de pré e pós Experience no @galapagos.outdoor"
          ]},
          { titulo: "Na experiência", itens: [
            "1 vaga no casting pra um influenciador da marca, com toda a logística coberta pela Galapagos (sujeita à aprovação)",
            "1 momento assinado: a marca dá nome a um momento-chave da expedição",
            "Participação na Galapagos Lab: a marca apresenta uma novidade em primeira mão e recebe o feedback dos participantes",
            "Produto no press kit de onboarding, com menção na carta e cupom exclusivo pros participantes",
            "Produto na caixa de memória pós-expedição enviada aos participantes"
          ]},
          { titulo: "Comunidade e mídia", itens: [
            "Benefício ou cupom pra comunidade Galapagos nas automações durante a janela de publicações",
            "Presença nos mailings da Experience pra base Galapagos (envio feito pela Galapagos, sem compartilhamento de base)",
            "Menção como parceira oficial em PR e mídia espontânea",
            "Exclusividade de categoria"
          ]},
          { titulo: "Direitos e entrega", itens: [
            "Uso de imagem e de todos os conteúdos oficiais por 6 meses em canais digitais e orgânico, incluindo pack de fotos",
            "Report de resultados"
          ]}
        ]
      },
      {
        id: "trail", nome: "Trail Partner", valor: "R$ 100 mil", destaque: false,
        frase: "A marca que caminha junto na série inteira.",
        grupos: [
          { titulo: "Conteúdo e assinatura", itens: [
            "Assinatura de “Apoiador” em todos os materiais oficiais",
            "Marcação nos 2 primeiros teasers oficiais no Instagram",
            "Último episódio em collab: teaser no Instagram em collab e episódio collab no YouTube"
          ]},
          { titulo: "Na experiência", itens: [
            "1 ativação prática durante a expedição",
            "Produto no press kit de onboarding, com menção na carta e cupom exclusivo pros participantes",
            "Produto na caixa de memória pós-expedição enviada aos participantes"
          ]},
          { titulo: "Mídia e direitos", itens: [
            "Menção como Apoiador em PR",
            "Exclusividade de categoria",
            "Uso de imagem e de conteúdos oficiais por 6 meses em canais digitais, incluindo pack de fotos",
            "Report de resultados"
          ]}
        ]
      },
      {
        id: "camp", nome: "Camp Partner", valor: "Contrapartida em produto", destaque: false,
        frase: "A marca que vai na mochila.",
        grupos: [
          { titulo: "O que a marca recebe", itens: [
            "Produto no press kit de onboarding, com menção na carta e cupom exclusivo pros participantes",
            "Uso livre dos produtos pelos participantes durante a expedição. Se a marca aparecer nos bastidores e nos conteúdos, é de forma espontânea e natural, sem inserção roteirizada"
          ]},
          { titulo: "Condições", itens: [
            "Categoria não pode concorrer com as das cotas Expedition e Trail",
            "Quantidade mínima de produto: 20 unidades"
          ]}
        ],
        nota: "<b>Observação:</b> as cotas Expedition e Trail têm prioridade na definição de categorias. Por isso, a participação de uma marca na cota Camp será confirmada até <b>15 de março de 2027</b>, após o fechamento das cotas pagas, desde que sua categoria não concorra com as das marcas parceiras já confirmadas. Após a confirmação, os produtos deverão ser entregues até <b>15 de abril de 2027</b>, para inclusão no kit de onboarding."
      }
    ]
  },

  /* Encerramento. Preencha "link" (WhatsApp, e-mail ou formulário) para exibir o botão. */
  contato: {
    titulo: "Vamos caminhar <em>juntos?</em>",
    texto: "Escolha a cota que faz sentido para a sua marca e venha viver a edição de 5 anos.",
    botao: "Falar com a Galapagos",
    link: ""
  },

  rodape: "Galapagos Experience · Edição 5 anos",

  /* Crédito obrigatório das fotos do Itatiaia (licença Creative Commons) e do mapa. Fica na página /creditos/, com um link pequeno no rodapé.
     Se trocar essas fotos, atualize aqui. */
  creditos: "Fotos do Parque Nacional do Itatiaia via Wikimedia Commons: Marcio Metello, Henriquelb e Gilcimar Soares Liberato (CC BY-SA 4.0); KarlaFPaiva e Henrique Boney (CC BY-SA 3.0). Mapa 3D: imagens de satélite Esri, Maxar, Earthstar Geographics; relevo Mapzen / AWS Terrain Tiles; MapLibre GL JS."
};
