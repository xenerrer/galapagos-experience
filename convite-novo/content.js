/* =====================================================================
   GALAPAGOS EXPERIENCE · CONVITE ITATIAIA 2027
   Todo o texto, as imagens e os links da página ficam neste arquivo.
   Edite só o que está entre aspas. Regras rápidas:
   - <em>palavra</em>  = destaque em letra serifada itálica
   - <b>palavra</b>    = negrito
   - <br>              = quebra de linha
   - Imagens ficam na pasta img/. Troque o arquivo ou o caminho aqui.
   - Itens entre [colchetes] ainda esperam a informação oficial.
   Convite com nome: abra a página com ?para=Nome+Sobrenome no fim do
   endereço e o nome aparece na capa e no ingresso.
   ===================================================================== */
window.GE_CONVITE = {

  /* Link do botão de confirmação (WhatsApp, formulário, e-mail). Vazio = botão sem link. */
  links: { confirmar: "" },

  pagina: {
    titulo: "Galapagos Experience · Itatiaia 2027 · Convite",
    descricao: "Convite para a edição de 5 anos da Galapagos Experience, no Parque Nacional do Itatiaia."
  },

  /* Altímetro lateral: sobe de 0 até o cume conforme a página rola. */
  altimetro: { cume: 2791, rotulo: "Altitude", unidade: "m", fim: "Cume" },

  topo: {
    selo: "Edição 5 anos",
    convite: "Você foi convidado(a) para",
    conviteComNome: "{nome}, você foi convidado(a) para",
    titulo: "Itatiaia",
    quando: "Última semana de maio · 2027",
    onde: "Parque Nacional do Itatiaia · Serra da Mantiqueira",
    rolar: "Role para subir",
    botao: "Confirmar presença"
  },

  abertura: {
    frase: "O maior desafio não é o trajeto, é se <em>desconectar.</em>",
    texto: "Imagine subir uma montanha onde o tempo desacelera, o vento substitui as notificações e o silêncio ensina o que a pressa esqueceu.",
    faixa: ["5 dias", "3 cumes", "1000 descobertas"]
  },

  nasce: {
    imagem: "img/grupo-sol.webp",
    texto: "No alto da Serra da Mantiqueira, entre campos de altitude e rocha, nasce a 3ª edição da <b>Galapagos Experience.</b> Uma travessia que reconecta natureza, corpo e mente. Um respiro no meio do caos, uma jornada desafiadora pra te tirar da rotina.",
    frase: "Um intervalo entre quem você é e quem você <em>será depois.</em>"
  },

  cenario: {
    imagem: "img/massif.webp",
    rotulo: "O cenário",
    titulo: "Serra da <em>Mantiqueira</em>",
    ano: "1937",
    texto: "Primeiro parque nacional do país, criado em 1937, o <b>Parque Nacional do Itatiaia</b> guarda algumas das montanhas mais altas do Brasil, no coração da Serra da Mantiqueira (RJ/MG)."
  },

  cumes: {
    titulo: "Entre cumes de até <em>2.791 metros</em> de altitude",
    /* A ordem segue o desenho, da esquerda para a direita. */
    picos: [
      { nome: "Pedra do Sino de Itatiaia", alt: 2670 },
      { nome: "Pico das Agulhas Negras", alt: 2791 },
      { nome: "Morro do Couto", alt: 2687 }
    ],
    fonte: "Altitudes segundo o IBGE",
    texto: "Campos de altitude e formações rochosas únicas desenham uma das paisagens mais altas e desafiadoras do país.",
    texto2: "Celebrar os <b>5 anos da Galapagos</b> aqui é voltar à origem da conservação brasileira, na Parte Alta do parque, onde o Brasil chega mais perto do céu."
  },

  sinal: {
    imagem: "img/seaclouds.webp",
    estados: ["4G", "3G", "E", "Sem sinal"],
    titulo: "Lá em cima, o ritmo é o da montanha.",
    texto: "Frio de altitude, vista aberta e quase nenhum sinal.",
    destaque: "O que falta de conexão digital, sobra em <em>grandiosidade natural.</em>",
    notaTitulo: "Sobre conectividade",
    nota: [
      "Durante a travessia, o <b>acesso à internet será extremamente limitado,</b> e essa é justamente uma das partes mais valiosas da experiência.",
      "Ainda assim, estamos preparados para qualquer situação e imprevistos. <b>[Conectividade no local a confirmar]</b> e nossa equipe acompanhará de perto cada necessidade individual, com responsabilidade e segurança.",
      "<b>Recomendamos usar o Wi-Fi apenas quando necessário,</b> para que a imersão e a (re)conexão sejam por completo."
    ]
  },

  convite: {
    imagem: "img/retrato.webp",
    rotulo: "Por que você foi convidado(a)",
    frase: "Você foi escolhido(a) porque o que você transmite vai <em>além da tela.</em>",
    texto: "Acreditamos que depois dessa jornada, o que você vai compartilhar com o mundo não será um conteúdo.",
    virada: "Será uma <em>transformação.</em>",
    texto2: "Quando o corpo se move, a mente desacelera. E quando você volta, o conteúdo mais poderoso é o que você se torna.",
    fecho: "Porque viver é o verdadeiro conteúdo."
  },

  convidados: {
    intro: "Na Galapagos, a gente testa o que cria, sente o que fala e vive o que prega. E queremos caminhar com quem também acredita nisso.",
    titulo: "Essa expedição é exclusiva, <em>só para convidados.</em>",
    total: 15,
    legenda: "pessoas, de diferentes universos",
    voce: "Você",
    universos: [
      { t: "Figuras de grande visibilidade nacional", d: "Artistas, comunicadores e personalidades que inspiram milhões." },
      { t: "Referências da criação de conteúdo", d: "Vozes influentes da cultura digital que moldam comportamento e tendências." },
      { t: "[Nome]", d: "Convidado especial desta edição." }
    ],
    fecho: "Todos desafiados a viver o universo outdoor em sua essência pela primeira vez, e descobrir que <em>a vida real inspira mais do que a digital.</em>"
  },

  viver: {
    titulo: "O que você <em>vai viver</em>",
    dica: "Arraste para o lado",
    /* img é opcional: sem imagem o cartão fica só com texto. */
    itens: [
      { t: "Expedição de <b>5 dias</b> e <b>3 cumes</b>", d: "No Parque Nacional do Itatiaia, na Parte Alta do parque, acima de 2.600 m.", img: "img/trail.webp" },
      { t: "[Hospedagem a confirmar]", d: "Vivendo a simplicidade que a vida moderna esqueceu.", img: "img/boulders.webp" },
      { t: "Alimentação e transfer <b>100% inclusos</b>", d: "Do encontro do grupo até a volta para casa." },
      { t: "Workshops práticos", d: "Durante a jornada, com quem entende do assunto. Temas como biodiversidade, corpo e mente e técnicas de segurança outdoor.", img: "img/workshop.webp" },
      { t: "<b>Seguro aventura</b> incluso", d: "Para você se preocupar só com o próximo passo." },
      { t: "Kit completo da <b>Galapagos Outdoor</b>", d: "Pra viver essa experiência. E mais..." }
    ],
    fecho: "Tudo planejado para você viver <em>100% presente.</em>",
    fechoSub: "Zero preocupações."
  },

  edicoes: {
    titulo: "Quem já viveu, <em>sabe.</em>",
    texto: "Duas edições, duas travessias e a mesma certeza: ninguém volta igual.",
    fileiras: [
      { legenda: "Edição 1 · Vale do Pati", fotos: ["img/pati-1.webp", "img/pati-3.webp", "img/pati-2.webp", "img/pati-4.webp", "img/pati-8.webp", "img/pati-6.webp", "img/pati-9.webp", "img/pati-7.webp", "img/pati-5.webp"] },
      { legenda: "Edição 2 · Chapada dos Veadeiros", fotos: ["img/chap-1.webp", "img/chap-3.webp", "img/chap-2.webp", "img/chap-8.webp", "img/chap-4.webp", "img/chap-6.webp", "img/chap-5.webp", "img/chap-7.webp", "img/chap-9.webp"] }
    ]
  },

  topa: {
    titulo: "Você topa <em>viver isso?</em>",
    perguntas: [
      "Sua influência tem te aproximado ou te afastado <em>do que é essencial?</em>",
      "O que sobra de você <em>quando o sinal cai?</em>",
      "Quando foi a última vez que você viveu algo que <em>realmente te transformou?</em>",
      "Quanto da beleza do nosso país você <em>realmente conhece?</em>"
    ],
    fecho: "Se você precisou pensar demais nas respostas, talvez esteja na <em>hora de viver algo novo.</em>"
  },

  quando: {
    imagem: "img/road.webp",
    titulo: "Quando <em>e como</em>",
    dados: [
      { r: "Data", v: "Última semana de maio de 2027" },
      { r: "Custo", v: "Zero. Tudo por nossa conta." },
      { r: "Confirmação até", v: "00.00.2027" }
    ],
    rota: [
      { r: "Saída", t: "Aéreo de onde você estiver" },
      { r: "Chegada", t: "[Cidade]" },
      { r: "Encontro", t: "Todo o grupo em [Cidade]" },
      { r: "Transfer", t: "Até o início do trajeto" }
    ],
    ingresso: {
      marca: "Galapagos Experience · Edição 5 anos",
      titulo: "Itatiaia",
      rotuloNome: "Convidado(a)",
      nomePadrao: "Você",
      campos: [
        { r: "Quando", v: "Maio 2027" },
        { r: "Onde", v: "Parque Nacional do Itatiaia" },
        { r: "Duração", v: "5 dias · 3 cumes" },
        { r: "Custo", v: "Zero" }
      ],
      canhoto: "Convite pessoal",
      coordenadas: "22°22′S · 44°39′W"
    },
    fecho: "Se você recebeu esse convite, é porque acreditamos no seu <em>poder de inspiração</em> e na sua <em>coragem de se desafiar.</em>",
    botao: "Confirmar minha presença",
    semLink: "Link de confirmação a definir"
  },

  rodape: {
    cume: "Você chegou ao cume.",
    linha: "Galapagos Experience · Edição 5 anos · Itatiaia 2027"
  }
};
