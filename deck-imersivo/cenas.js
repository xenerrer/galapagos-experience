/* Galapagos Experience · LP 1 · cenas imersivas
   Gerado por ferramentas/cenas.py a partir das fotos e dos mapas de profundidade.
   Cada cena tem a versão "larga" (tela deitada) e a "alta" (celular em pé).
   foco: ponto da foto que fica no centro. fuga: para onde a câmera avança.
   ancora: [linha da foto, altura da tela onde ela deve ficar]. k0/k1: força do avanço. */
window.GE_CENAS = {
  "capa": {
    "img": "img/cenas/capa",
    "k0": 0.3,
    "k1": 2.21,
    "ponteiro": 0.0216,
    "frente": false,
    "moldura": false,
    "larga": {
      "w": 2560,
      "h": 1707,
      "foco": [
        0.57,
        0.46
      ],
      "fuga": [
        0.58,
        0.6
      ],
      "ancora": [
        0.387,
        0.47
      ],
      "ceu": [
        0.06,
        0.0,
        0.98,
        0.387
      ],
      "brilho": 0.796
    },
    "alta": {
      "w": 1440,
      "h": 1714,
      "foco": [
        0.4821,
        0.46
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ancora": [
        0.387,
        0.47
      ],
      "ceu": [
        -0.4286,
        0.0,
        1.2143,
        0.387
      ],
      "brilho": 0.772
    }
  },
  "trilha": {
    "img": "img/cenas/trilha",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "moldura": false,
    "larga": {
      "w": 2560,
      "h": 2304,
      "foco": [
        0.46,
        0.44
      ],
      "fuga": [
        0.455,
        0.47
      ],
      "ancora": [
        0.2583,
        0.36
      ],
      "ceu": [
        0.095,
        -0.2833,
        0.74,
        0.2167
      ],
      "brilho": 0.884
    },
    "alta": {
      "w": 1440,
      "h": 2160,
      "foco": [
        0.46,
        0.434
      ],
      "fuga": [
        0.455,
        0.452
      ],
      "ancora": [
        0.325,
        0.34
      ],
      "ceu": [
        0.095,
        0.0,
        0.74,
        0.3
      ],
      "brilho": 0.899
    },
    "z": 0.6
  },
  "agora": {
    "img": "img/cenas/agora",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "z": 0.3,
    "larga": {
      "w": 3200,
      "h": 2138,
      "foco": [
        0.5,
        0.5
      ],
      "fuga": [
        0.5,
        0.5
      ],
      "ceu": [
        0.04,
        0,
        0.55,
        0.4
      ],
      "brilho": 0.756
    },
    "alta": {
      "w": 1440,
      "h": 1604,
      "foco": [
        0.5,
        0.5
      ],
      "fuga": [
        0.5,
        0.5
      ],
      "ceu": [
        0.05,
        0,
        0.95,
        0.36
      ],
      "brilho": 0.671
    },
    "letra": "clara",
    "semMascara": true
  },
  "ed1": {
    "img": "img/cenas/ed1",
    "k0": 0.6,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "moldura": false,
    "larga": {
      "w": 2560,
      "h": 1711,
      "foco": [
        0.52,
        0.5
      ],
      "fuga": [
        0.5,
        0.42
      ],
      "ancora": [
        0.3,
        0.4
      ],
      "ceu": [
        0.04,
        0.0,
        0.96,
        0.275
      ],
      "brilho": 0.886
    },
    "alta": {
      "w": 1440,
      "h": 1504,
      "foco": [
        0.375,
        0.5
      ],
      "fuga": [
        0.3437,
        0.42
      ],
      "ancora": [
        0.3,
        0.36
      ],
      "ceu": [
        -0.375,
        0.0,
        1.0625,
        0.275
      ],
      "brilho": 0.898
    },
    "z": 0.45
  },
  "ed2": {
    "img": "img/cenas/ed2",
    "k0": 0.6,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "letra": "clara",
    "larga": {
      "w": 2560,
      "h": 1707,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ancora": [
        0.62,
        0.66
      ],
      "ceu": [
        0.05,
        0.0,
        0.95,
        0.335
      ],
      "brilho": 0.574
    },
    "alta": {
      "w": 1440,
      "h": 1500,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ancora": [
        0.62,
        0.6
      ],
      "ceu": [
        -0.2031,
        0.0,
        1.2031,
        0.335
      ],
      "brilho": 0.572
    },
    "z": 0.45
  },
  "itatiaia": {
    "img": "img/cenas/itatiaia",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "larga": {
      "w": 3200,
      "h": 2133,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.03,
        0,
        0.7,
        0.32
      ],
      "brilho": 0.799
    },
    "alta": {
      "w": 1440,
      "h": 1920,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.3
      ],
      "brilho": 0.799
    },
    "semMascara": true,
    "z": 0.3
  },
  "contato": {
    "img": "img/cenas/contato",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "moldura": false,
    "larga": {
      "w": 3200,
      "h": 2000,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.3
      ],
      "brilho": 0.778
    },
    "alta": {
      "w": 1440,
      "h": 1613,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.28
      ],
      "brilho": 0.778
    },
    "z": 0.3,
    "semMascara": true
  },
  "mata": {
    "img": "img/cenas/mata",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "moldura": false,
    "z": 0.9,
    "larga": {
      "w": 2560,
      "h": 1707,
      "foco": [
        0.5,
        0.5
      ],
      "fuga": [
        0.5,
        0.34
      ]
    },
    "alta": {
      "w": 1440,
      "h": 1455,
      "foco": [
        0.3939,
        0.5
      ],
      "fuga": [
        0.3939,
        0.34
      ]
    }
  }
};
