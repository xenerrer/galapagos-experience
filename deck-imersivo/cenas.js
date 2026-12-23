/* Galapagos Experience · LP 1 · cenas imersivas
   Gerado por ferramentas/cenas.py a partir das fotos e dos mapas de profundidade.
   Cada cena tem a versão "larga" (tela deitada) e a "alta" (celular em pé).
   foco: ponto da foto que fica no centro. fuga: para onde a câmera avança.
   ancora: [linha da foto, altura da tela onde ela deve ficar]. k0/k1: força do avanço. */
window.GE_CENAS = {
  "capa": {
    "img": "img/cenas/capa",
    "k0": 0.3,
    "k1": 1.7,
    "ponteiro": 0.012,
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
      "brilho": 0.796,
      "mini": "data:image/webp;base64,UklGRhwBAABXRUJQVlA4IBABAAAwBgCdASogABUAPrVOoUwnJCMiKAqo4BaJZACdINmxAKAEdlupKXbVJwKLsXe6nLzudwPDCC5Wn60gAP73Q26ffBnQI6BkRi8+1E9jAT2nsowiKcRcgekqb1ZPtq9l3nz67ibiTKvNodB5kK0EuPnVdKMFhxoSRpZMOmAZbk1qPu3kECyzwveKf5Q0BivcY5dTyNWYzy659uGYtxxOrFbmAv485owFzxX406q9X0awgG1/riUSzdw4vuXuWQiyrRqv5vTBD99OKqt2A1Z6M/tpfhYDlb0dHGgFU/YOF5o0w/zvKBsJ2Ygdziw7q1gaxrQzCt82d7MJFkMFcBPZPLAMnAczbRisn3vDKS1qzNAAAA==",
      "recorte": [
        0.380785,
        0.739895
      ]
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
      "brilho": 0.772,
      "mini": "data:image/webp;base64,UklGRkYBAABXRUJQVlA4IDoBAABwBgCdASobACAAPq1Gm0mmI6IhMAwAwBWJagCxHuNkkKtT351Vfx2GteDt/P07iLECLwstIoTw7IzzGZgA/v3FRsvTOZuw1fmg4W+p20ja1X1U3scjdmyrJJMh0E8Ret+yjm6aWjmPl2EdpC9KDFxu3E47m0H5O1bXZr6oBz9KPisUIaXG9rGb/CtllIjsmqahtnSUBDTBh0Ui+gl/wCda3FLsV9uW6X9pnrABipQkO/6g2QH+SnAtwOV5bbRc0Pnv0d3+od0sRa9HgzXGqVH8KutvIXJfCjqciCZCqVSlwbYmjKllRxwCP1XDjWdXbfVAuh0SptH0Vxa3LH5rhCf4hl+3fNIT/bpJKc7f8NhUzglTfookPcJydBSTz3g/f/v13S+JQVZaLuX1KIHRTgTFGVTMUYAwAAAAAA==",
      "recorte": [
        0.380397,
        0.73979
      ]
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
      "w": 3000,
      "h": 1875,
      "foco": [
        0.5,
        0.42
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.36
      ],
      "brilho": 0.8,
      "mini": "data:image/webp;base64,UklGRggBAABXRUJQVlA4IPwAAACQBgCdASogABQAPrVIoEunI6MhsBgIAOAWiUAW320OoBBFgrwD1AAEvF3Q5DmOIaEtjCJ7dtfhuhwkxe1kAP72L5v51ectEDbbZgGogxQZRQ9yoM+JrGENJT3UU6jEFuxRGFF6Fw/yPJ74bSydePlWJSkaqHXeR50E+yrMIMFnajrvSed74dmmTsdb0j4Z8dYZnPiC/WNmIkDtHVJuBLNCe0pK0vOJV1VpX8ibWPcnl2qSoyVgf840Oyl4Fqy26SKwGciOKQB4IpLSmuaWP9X5RV8P5kz7juO4fAvMAJiJxZ4VJfj7JR8UY2+9qd7zIK/FBh8Od/+wDigAAAA="
    },
    "alta": {
      "w": 1300,
      "h": 1950,
      "foco": [
        0.48,
        0.5
      ],
      "fuga": [
        0.48,
        0.55
      ],
      "ceu": [
        0.0,
        0,
        1,
        0.37
      ],
      "brilho": 0.8,
      "mini": "data:image/webp;base64,UklGRgwBAABXRUJQVlA4IAABAAAwBgCdASoVACAAPrVOo0unJCMhqAqo4BaJZgCdLz57Ne2A0qqegJzJ2hiJspdKFopKquWdCadDkfecAP77N+yGTmZO1oppZENy5eftUngrexcc1X0tkbEel9JzqK9s8M7kcq0FfQ9mJ1steuQVseggWZXzJ0CzG+jMucyxcO2gu4Np7O9lZcoNrRTbUM4CL5hVjMJjPyYt132i8Xi5dao2/mdgN6UZKdH/Ty1RWfcssqcmTXFzn60tcR6aYAmy0EMTzIWs1UrUc1SIfehwbYY5zqO8IT9yE5Uq/1o1K27zs4cMrxkdA2o4zrJeAu3TTepekoG9JEpNpm1CfA7UIEAA"
    },
    "z": 0.22,
    "semMascara": true
  },
  "agora": {
    "img": "img/cenas/agora",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "z": 0.3,
    "larga": {
      "w": 2720,
      "h": 1813,
      "foco": [
        0.5,
        0.47
      ],
      "fuga": [
        0.58,
        0.42
      ],
      "ceu": [
        0.03,
        0,
        0.48,
        0.43
      ],
      "brilho": 0.742,
      "mini": "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAABwBgCdASogABUAPrVOn0snJCKhsBgIAOAWiWgAsR7aZb8lA36yUO5+4Xop2t/Uv0q7XxzWr0mVoGT5t8AA/NdXdp+nZILJg+9z1b3Hgil80TOWJvxlPNDcNBmNI1Nf45oj1pWPSKR+Qf13rEaV0T9+Mp/cKopnrEIlKh/ZRicNMw4S1mImW6mZhxW/xGzWrQuP7ZT2XkJLlkzz9pghUZQt/sZhdOIMpmQbJ2CrrhhAeBxfWscsxU62y9ug2nH2HcH6mPy2ehkr+DmYcIrtVM+AzO+pca9vn9msvx2G9M/J/JvLCtTLf/a4TVjX9GUTHPseZOxo2NbK1ZJ7/x9YUzXhEYqvfsW+QAA="
    },
    "alta": {
      "w": 1300,
      "h": 2200,
      "foco": [
        0.5,
        0.4
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0,
        0,
        1,
        0.3
      ],
      "brilho": 0.742,
      "mini": "data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAABQBQCdASoTACAAPrVQoEynJKMiKAqo4BaJQBad040XUiNycztk72ceiTVdI6NQ4A8kr1AA/vfoW/MO7vTNZRsWbdpg1m6Mg/J9j+wHI61hX8Rt2GzsX7JQBMWUxsgpwamxy62VquhijvTUqkh6JmTEfhnklgzdyZDACAEiE8YHzqxzKX4UrX+usDCsHmFi2PriezPkijtSJ0QmFZDSIRtXsUl0HF4cAyWwjuvKrU79uN4rX+gfLVSkD2Kaqoo18BhQpmAjAKs3AAAA"
    },
    "semMascara": true
  },
  "ed1": {
    "img": "img/cenas/ed1",
    "k0": 0.5,
    "k1": 0,
    "ponteiro": 0,
    "frente": false,
    "moldura": false,
    "larga": {
      "w": 2560,
      "h": 1920,
      "foco": [
        0.5,
        0.45
      ],
      "fuga": [
        0.52,
        0.58
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.36
      ],
      "brilho": 0.5,
      "mini": "data:image/webp;base64,UklGRioBAABXRUJQVlA4IB4BAABwBgCdASogABgAPrVOoUwnJCMiKAqo4BaJYgCdMtFGWGGeVcwUWdcQXNMSxt+D3krMkTGEBd23LfYH/oAA/vIiyiHn5E4Z5ruR+inspB4ZYozNh5+gu8pg9CK77kIl1+xTB0B2JvGLv2kLzbL/E4FUoKGvVoYQVhecgmCJQUODLrvVq2Pp4UBUR37VRc+BuN6hSFtlcjvUlIXAbvOi/PKA+On9f2Uq0d3uJ2pZMlz1vCS6t3aH2qQvfv1vJZ9JhDXDmTaIg+KEu2jC2hNXlcFJzBv9xYeeuU5Pqkg96i33kXeGrARJAyy4MEXr907f+y6oAq3Y8iROEPG79OmMlAeDXKY5eBPf2rZaNZIn6AGRKJE7h1VTEJnKXUOAgAAA"
    },
    "alta": {
      "w": 1229,
      "h": 1920,
      "foco": [
        0.5,
        0.5
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0,
        0,
        1,
        0.3
      ],
      "brilho": 0.5,
      "mini": "data:image/webp;base64,UklGRgQBAABXRUJQVlA4IPgAAAAQBgCdASoUACAAPrVQokwnJKMiKAqo4BaJQBOmXEdB1g1QMsAqz8s+SL9zLpTFEQkegxzMh8FERcAA/u/YfQWS/ozdrIsY3rzvnhdrpvuaotN5z7cprCOlJipjTfo38mpC/VlrpgX9AghEHCwnRGSvD/u+sdNBFLE1WaXFcLfkiZ3uygWFspDM2mG9RtkYQrqeKW/ugcr7iwHPTwat3fjbmTKlNAfK3ujMZfDesVLUwQ3gkR7LocdpwLOX5kb48wNHoGLB+RjDW9Nb2+21QkDIcS8JnAeDmVNCPRiHPBxWlYZ21p67cicSt1Xfp0zURcrIuNynFDHAAA=="
    },
    "z": 0.25,
    "semMascara": true,
    "letra": "clara"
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
        0.4
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ceu": [
        0.05,
        0.0,
        0.95,
        0.335
      ],
      "brilho": 0.574,
      "mini": "data:image/webp;base64,UklGRswAAABXRUJQVlA4IMAAAACwBQCdASogABUAPrVMn0mnJCKhMAgA4BaJYwCxHs2v/gNrZCnwgHd7W5jLGSiP82jK722dDQAA3eoJncuVOSR6apNlZUpdtknuPATCdbahhg3g6NRFzL+0IqHRWXs1IPTg4fizODHCEK99OF/3oUMiDt/xGhZx6qk1Edd1hdwJtAilfyvGYFqZ81mUG5KDMCuXkJ8eDtk+jv6FdYhVpda7Y+OYuDAv6KQuyxzdUviv25kEhjw8EWuJN97V0zAgAAA="
    },
    "alta": {
      "w": 1300,
      "h": 2500,
      "foco": [
        0.5,
        0.8
      ],
      "fuga": [
        0.5,
        0.75
      ],
      "ceu": [
        0,
        0,
        1,
        0.52
      ],
      "brilho": 0.572,
      "mini": "data:image/webp;base64,UklGRvIAAABXRUJQVlA4IOYAAAAwBgCdASogAD4APu1op02ppqOiMBv6ATAdiWNg61XtVWb/BHH/lyAZRM4Muubhd1HC++JBTwBz3IAAAP5wn+nfcT6ekbWhAEquPiBq405hleyMcmP6va8aaFc/AF/KH8yQjT5S74XZzEAAISjl88deLF5ia2pi5tef4ZvUInK4hD33g3yYG+XLjw7sBXibPYstKuNZC1eVwaskvBBOJlXtJ4X/sxxmA9v9xv/HU+GZaHU2s8omD6eas9MLobJ4KRq0DbrskAia/4b/jHfk0ZrIykBaiYf0zM/aPmBntyYdfWQvigAAAA=="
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
        0.38
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.03,
        0,
        0.97,
        0.362
      ],
      "brilho": 0.799,
      "mini": "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAACQBgCdASogABUAPrVOokwnJCMiKAqo4BaJZACdMyS6HZAR6IcCMA7Qiwq5hdxlf52hMrr4fW+ze2UvkOWgAP73Q1gy6Bos7o6+gZLjgMYrdqU2xmOix1vSFyYD9P71r+rD32KQV0zP85u2loa77uoIRiuelp3dVtsZBU68TYRZW9iszPC9ohSxne95k9gEFTHoCbkBVAxGtDQ/P0QHQMH+MxNt8zvhHd2pjjDYT9QRnnDXecmNUbWOfaMdij5b/zemCH70ajcWUqeDXsXIdS2GcZ8ySLiKsosI3MQ4iboSiHhSgbMCZb6g7UjbMKkoBE21V8kparjiPERk8DjhP0JSzETEzArVyAA=",
      "recorte": [
        0.38256,
        0.739803
      ]
    },
    "alta": {
      "w": 1400,
      "h": 1945,
      "foco": [
        0.5,
        0.56
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0,
        0,
        1,
        0.36
      ],
      "brilho": 0.799,
      "mini": "data:image/webp;base64,UklGRiIBAABXRUJQVlA4IBYBAACwBgCdASoYACEAPslapUunpaOhsBqqqPAZCWQAv2sQYSQMI7+cVlnV/IPkpI7bpxldwt3etEbcuoFbOZzRYAD+9/FuaEvp+2NL9ImFyHmeN9tEY966fNGfETX4J/FBGy0jDwfgpLMAyy/8/luaLIlwHtyOpJNPuJKupjdjVEkib1EHfccIt5INlsC6M3IInY+m6eAPGR7ZARwSCiYnUPk1wTeIgiD4+9gp9znHMKKi0Q4kguGCBaVF8KmCIr6eFS5bMdxMnUiMyVzBZ7tU0rnwGa5oYPEs68Ndj3yH3RBTgTEd55gc0gOaxhs5NFRtYWopzvqZtK/pnBG17IJO3ECZD7dgTIfccg5sZcBtkUeZEJ4RGQAAAA==",
      "recorte": [
        0.38256,
        0.739803
      ]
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
      "w": 3000,
      "h": 1875,
      "foco": [
        0.5,
        0.5
      ],
      "fuga": [
        0.5,
        0.6
      ],
      "ceu": [
        0.04,
        0,
        0.96,
        0.4
      ],
      "brilho": 0.5,
      "mini": "data:image/webp;base64,UklGRvwAAABXRUJQVlA4IPAAAACwBgCdASogABQAPq1Im0mmJKKhMAwAwBWJaACdMoR+J4K6t10c50yQAei5CE7I15faWabo+6dOWMX3RbY2FAD+dwcO0p8iad5G9Iva9D4b7T+Tb/N/fGAY4a5PQa1X19TnLibb/QtkLJVjUn7nbSw4URRBHoSZ8UfDJuMt8wooX9eiCOcWecIAZ0itObWcW7PBFxEdSnfbLYJwQv0UrE8FUU1hinc+UwU7GHZa1VqKw68EtXwW9mq3PyzGT8pyxutrlfG716BnoVYv5uopbt8GJTCK1r6cWUFXWcupbom+Otu3FlUbebFMT4RkFTRIAAA="
    },
    "alta": {
      "w": 1300,
      "h": 1950,
      "foco": [
        0.54,
        0.5
      ],
      "fuga": [
        0.54,
        0.55
      ],
      "ceu": [
        0,
        0,
        1,
        0.27
      ],
      "brilho": 0.5,
      "mini": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAADwBQCdASoVACAAPrVQoUwnJKMiKAqo4BaJbACdMt6/gN+1kkDSTsgVjhKiKF5vzkZu//zh0hwW0AD+2MVjpJQIDE5oLYCxEP1SPEEvmRvKHk3qKXi/kIHBkwAyrBuNO892U8P8Sv8NvoJPcF/+YVP2tNjcI3P1gt4EF6dp861tjuhVJkNKNKulT5cPxccN+e/TjmNQfFal1BDVVPo3m8eWSx+NJYX0dVRvcB6f7x/2srl6b4HC0BbjVNu2YO/1eQkVffZAS9jN9ON5E1CzbjOeskmVL5FR8n6ge878SIi/TY8bK+ksgdfJn11vBjLYdzqOqkH91Zk249YLqv9QAA=="
    },
    "z": 0.18,
    "semMascara": true,
    "letra": "clara"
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
      ],
      "mini": "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAAAwBgCdASogABUAPrVKoUunJCMhsBgIAOAWiUAXZBVDgEczEg1s62Sabc5xTBjnaswJWkpv55Xb8jimAP7vgeBkvM1LrDm9Ngo3oHzXR8f875/7CmKNwVGVbxg7KVIlak3UHLJyK2NYn80THgj1MqTZE2fvoDDMUwMaLFo6mhd3h+vURzGHTVEKX3PNLXFoIQoRmMEmgGrVMiz71lRCdBZNGiyhULB9QBT+lOh7PMjPjUWwQi08DRS0dWOdZRWhktG3Y/N8hWqyvXm8sdNuJE5HNPXjr/g0g3ymdvNhrHtfLzZoaLFMuUWroIiY/Z/AX52QHxaFLnmp+rAd/GykWzAL32O0g3Y0oAA="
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
      ],
      "mini": "data:image/webp;base64,UklGRo4BAABXRUJQVlA4IIIBAABwCACdASogACAAPrVQoUwnJKMiKAqo4BaJQBWA9QVgLlPACqBHArh1Vi3OXolvM1HEcrh3X8goam8382G8O/biVZAKeoVmrTVOdrGAAPqfsWgNkePKxYLCEzgk+5+e2Tp8i7EoCq5VAlspGyNJaGv8Uogg1zFX/xm8mB2xKxIewVK6ZYaEtXe4WApmvndBtZ34SCgTLlAmiTzoBGd+NT6yZZGr6TC3Psv21u0rXBzEYmzvu23StjT6DsUmEFglg3KxP1HbL2otQQ5oEFMztxDNcZ0mcxNiusojcDLTPocP1owO19Bas1GJR3ceZD/4OFhfnBt9Jzs29i1lIBCB1mtNRR8sigxmX5IdF0ONI+GFsIjohPN1xfo4y4Sid+eC8bQ6TR/j/C32k8UB6h/LRIGVeTxQud2yTHSi11AT7gr6H2d3W95zvTJXbIp/wiTEW61/1sUa9WFBRIDjOVWYtcVxgI/mPvHNNA1HGD7GnHjf7rTdAO7qqhGR2iuRaVU4bCAAAA=="
    }
  }
};
