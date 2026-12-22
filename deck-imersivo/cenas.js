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
      "mini": "data:image/webp;base64,UklGRgQBAABXRUJQVlA4IPgAAADQBQCdASogABUAPrVOoUwnJCMiKAqo4BaJZACdINmxARrnwBq1aoQz8JN6nwojq1R28qN4J/LYAP73Q3dPsGdbh0DLcdZ/N5PgCOqOZMlOxhwQmRvMZ/FTjpF/Py8qaE2ir0KPEyzc8LQzAOuv2fhapUS1ZouBxNS8ZBhplAG9E0T46TTPinpDI2TzQXnoCbWNAqhYQEMrPYSOo/zPKYRwyHnxpfX6d7lAybTox0zgw+BHIW3J2evni2JqNfcr6s+Tv3IcE/nY/gty+zR821XKw3P5Ubiw7q1gaxrQzCt6PiDd4CRGUFme8uYovuWP4wJIhX5/OCAAAA=="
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
      "mini": "data:image/webp;base64,UklGRjgBAABXRUJQVlA4ICwBAAAwBgCdASobACAAPq1Gm0mmI6IhMAwAwBWJagCxHuNkksEO1QwoO3rRiI8D/uCb24DaEmnqE/ggKEtgAP79xUKkvl0TTlbg13LZOuk1QgXV+xLPmons/tgjCgBi9IB4mcOWrmGmCYHyktYqGTJnzEqy6B2HEtTZA8nWJHpcXZxwQuTgV6tLcRVQ8FgYHd1FdjpQEM6BtVpgaX0UIaRi6YfrEOaulV0FrQG365ciR7QiJIWjnxVagtMidueY2xpzMTgDeE6vEW7hK+0b5Wz0whIs/rNEOqRNerxxTgiOf6k5rAlUwkOrHgY7ZvD1H9d29RQcn0oZ/wgHPZo11uYFX4GMj7RGomFr5OV7dsdhufFZW/jKhiZQ7RtD4XmwiYmXq8YdixjSFMf5oOIAAAA="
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
      "w": 3200,
      "h": 1800,
      "foco": [
        0.5,
        0.485
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.07,
        0,
        0.8,
        0.33
      ],
      "brilho": 0.913,
      "mini": "data:image/webp;base64,UklGRuoAAABXRUJQVlA4IN4AAABQBgCdASogABIAPrVKnkmnJCKhMAgA4BaJQBahDkEAwqrdAPUAApPlGxUTjYb162SidqixfDfZYR8XmAD+9NANpc/IK5vLK8fFmq3p2f0y3mZR8KlR/o3P6AfVr528yGu6OEhmoEfDkgyveCpAq+Pmupf5pLx8ZbMkYVFAKo0WmQv5JT48rGeJZtYHwgPSjHeiE+xD+Rs+cRAlcovj074XDZMS8A8oYgf1aOnsnVqMioLZZkqNfyzYGceyM51YnWFcYIokXJ/u6IuCbd/vBvFLld/vBrE8tST6A56nRAA="
    },
    "alta": {
      "w": 1440,
      "h": 2025,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.5,
        0.55
      ],
      "ceu": [
        0.05,
        0,
        0.95,
        0.28
      ],
      "brilho": 0.913,
      "mini": "data:image/webp;base64,UklGRuAAAABXRUJQVlA4INQAAACQBQCdASoXACAAPrVQoUwnJKMiKAqo4BaJaADInbNE/i1wUf2uF8iscYl49Fl94REQyL/eAAD+/Xs44MJM0mfkS6xTs3+qHRp7CqlxeKLybJxUqiFHbr8hWnRug0Re+B3t+nu8yWtML3b7gL9SDvuwkJsbsu6qV2GDex6pWU6z2FOyXOxTt4CO8dOHu+maSc4H2DA5hnQFWsDGcVolkAbKd5puY9h+cHuUYedwVkyDPbwbGGWK/MmY/157YBnrvryuBSY5Wa2A1hOVQVoCgeDW3AAAAA=="
    },
    "z": 0.3,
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
      "h": 1530,
      "foco": [
        0.75,
        0.55
      ],
      "fuga": [
        0.75,
        0.55
      ],
      "ceu": [
        0.03,
        0,
        0.5,
        0.4
      ],
      "brilho": 0.742,
      "mini": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAACQBACdASogABIAPrVOokwnJCMiKAqo4BaJQBYjepBaxdOuqP+QWgjskjJeuAAA/u++crRSfEfcj6ag4Q/pvW1hctd5+qdY2f37/G+PMf2uCUxB1egjM1ABWMu9H19fZAtHDmiczAlu6HsXTQJ7xsTB0rYFFuqAJDw0i0LZ1Py+N+KSWIlOfG1aUepJFB+EaiAEom3voYg1x6PFKElQNzuWLTkSVy7hp+PcHFTQoBIkAAAA"
    },
    "alta": {
      "w": 800,
      "h": 1530,
      "foco": [
        0.5,
        0.55
      ],
      "fuga": [
        0.6,
        0.55
      ],
      "ceu": [
        0.0,
        0,
        1,
        0.27
      ],
      "brilho": 0.742,
      "mini": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAABQBQCdASoRACAAPrVMn0snJCKhsBgIAOAWiWIAnTMhhSH8zDVeHWtTZnMq/HgXR7tNkvAA/sU9gibzeP5iTNF9vU/+4DLctVHXUbATplDEPUsfkLGy3KFg9MpNIT1cvffDaOfom/DAGcwV+3VvUsYj9uaMr7+3YR+tKRL03RLqnXFLzek0WQHbLIphvzkx+fspN5kHVL73f7z2unmsfRleIYKpJMAy0gsHNEAAAAA="
    },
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
      "brilho": 0.886,
      "mini": "data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAADQBQCdASogABUAPrVKnkmnJCKhMAgA4BaJYwCzoHy6AWDcOD8w5mRWPzxghW87Bd7xX0RT1O5AAP7uJQmqmS6+A9rhM3tS2HSI03OBYaTGzqLRn9L/ppQ8dYwKTDZLRrJ3drls4N12PKYZN9X2CsvWH6rj6QT72Dffxh+6unO6lnDVyqOmZHuMxzzkwv6Kn59e8nxXcTrHfz7yQIhkfEekKqXQqqpztIG3xbpcVqTmjz/rlEYo+eBFvO36I1SAHRSQqAT5bQ9OKMKk94utm0BxP4Wh92K9+RVWaIWwUot/rURzQMK8zbuB/RKT1m41dgLuzDuAAAA="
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
      "brilho": 0.898,
      "mini": "data:image/webp;base64,UklGRjIBAABXRUJQVlA4ICYBAAAQBgCdASofACAAPrVInUmnJCKhMAgA4BaJQBb7HM1PJvAzL2gGi9OepgaFMeVBxye1fgmbRGTTxoAA/v5gzzTow2f+xkAlW9ohlXewQAwq8TwCm9m2uu7OHQd+4uvxcWQ8vPcxBplXn+Zf6aj0+PyYY4iQ9vswbL64iPk60C9mubIUGVN4DojcdnsdHm761bNhhhzCu8KRGhGluvyYk3/a7hMeslVj3RttprPAAcUmOiNYfKLhWeGfr77LXzVp8xmpCpLlWWZnKnmLhtuHu0wftWTeBt7WMub6QaYVJQoTwGzPlaqj1oVwNQVBn/bHAooZXvJx21dNgYrl7JN2jHGRKKp2SO/8jyDkAq2gcuqsue+Ae0KMdq9HzJAgJnQkN/C098AXgAA="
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
      "brilho": 0.574,
      "mini": "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAABQBQCdASogABUAPrVMn0mnJCKhMAgA4BaJYwCxHs2v/gPJyOHo9zXHGTFtC+Y0xUbG6gAA3UoDNeHv3AY9qmqQgnmauvuu6xSS+COfSEABZVgWyEzF5nAp/sBXCGFCAXseGYyqudME6CMGjUGJv79e3amacAG4XhxbvCzewmSIlACC7FtnKTLsB1Cs9yOFtlBp6pRflE0V+3LpM+eOZJiWkTij9BAAAAA="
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
      "brilho": 0.572,
      "mini": "data:image/webp;base64,UklGRgYBAABXRUJQVlA4IPoAAABwBgCdASofACAAPq1GmUmmI6IhMAwAwBWJQBYj6zlVG3hqwdH1wDtpfYpAOXFFZBm4y3Ed43n2m8rdHgAA3jTO+9LMHfQJhPv73JCbEdnsrtdLZaPdmf7tb60xNgtt9Gqk08VXh01s9aHt/6D7gFee1Z3oxAVm8xBMttkQDoZVn8UVIkEZYO2HsmeDL5ZWk5UBnC6+924lSj0i0gyzXCtI6ZtbI5xfpuz/P12qDlcEfmek5BV1T7Oo7ugCmU9bCjyIbFjBEX4kYJVWww90G9jJMMNwYx6CQ1UKLFBwph0pkR4VJGpLy4IgpvsDiQPsxRjnVAlcIH2bAAAA"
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
      "brilho": 0.799,
      "mini": "data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAADQBQCdASogABUAPrVOokwnJCMiKAqo4BaJZACdMyS6HZAAfQ1kRKpQGlKjfZk7kbz60tjs+yoAAP73Q2wZfDDW4dAy3HQKtdtSasd8LqfVgK9gQbiG9+n961wCB65SmoHS7MSKKGJLSrn/JVJ22MYEscaI5b/bPmyiVZPC94qq9XJlDzZa5/LF1kNU8eKkaL9E9TrW9dt+PQx+mGct2bnlrFLzs5H6kpGjHTOCozy5Z5bIR188WxNNhymCfQW1E+f6GCuWGSFF48v6rEgKmNyZThCGj3FubUbzd8hEjbS9VkL1TSvIzEZPKFPaJZ+cJ2QuvaYMAAA="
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
      "brilho": 0.799,
      "mini": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAADwBQCdASoYACAAPrVMn0mnJKKhMAgA4BaJZgCdMoSA7f/gv97anR5CiRxdb3TcPGcwctWuQ+IVAAD+/ZkWEcj5LbFalgW+Uhu5z2X2MnX4SrB9zJ4zHIZiRr2NjQDojn6X2nQA5kQ0H6oPvRuUmgqyKmJax4BfdtrsFtgVGxEnefk1pmywqZZWB14+/nq1Z+pExcjt6citmQucoHwXKa+L1kTqc6kjdDapLSlhc5nwjTbxHefOo7PVBYlK63ALk7KGxTNzolC93nEtUKB+GN5xHZghhRfVucSnN6xcvRuDjtc/yRUfnY95PkoZ3s5qFKkDinmJYtM8s+lSyoAAAA=="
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
        0.4
      ],
      "brilho": 0.778,
      "mini": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4IOgAAADQBQCdASogABQAPrVGnEonI6KhsBgMAOAWiWQAsRs+JAAsnrc2E3MuBiMbxLmlqCNeGr+qF2wwAP75qui70cpnYxD6Q9NIpHbzzUf+/HamR8WgYhfY/cH/T6dcVYZ1oSPsYLzmpu89SOAsq0NrqTU6FM0pqi3d1BmQmePgVZ0gaBMc8TibOKVZfLlPT9JnGYPdQuS3K659u3rVTZF/suYmQpK/n7rN17F+s3xSqz7hORYGbuQnrZtGvWkEKNlFM7HD2yikf7uAJQCIk0vyIEvo2MaJ+t1UcnqwOL4YEHHKs7+2Vefdp0AA"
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
        0.25
      ],
      "brilho": 0.778,
      "mini": "data:image/webp;base64,UklGRkABAABXRUJQVlA4IDQBAAAQBwCdASodACAAPrVMo0unJCMhqAqo4BaJZACdM2h88SNTgRiDBfUEK5c442XxaXXUmaTlz8TzjXoYyRfh7+I0YAD+/ZhhSiRF2IaAuhNt6Zz11h4K8maXuHse4J7T4NKgQ9anebXw9xl9Ozv2Az1Af344gPWtRBejgem/pEfTda2iRZB06LJed7tAmzlGOvBQ5aASU48rZbRc5ZmTCPkmlNo7tY5vMlSevkTznuDCgXhLu3pd4jqIWM4N/y4dNZxOPApQmC6WyiqiWCDi+Ln+3d8+rRjPkFmriaWT0g4z3joCqvV7ZaUWSOq33whV7IFHTqg9Wt8hV4L0gZ1cW11GuIx+VEPegn25mRdBOoIXdpxKSY1wDRb9xe75V5V12dvaGL3vB70oaY7i4l5Rm6YqlgAoAA=="
    },
    "z": 0.2,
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
      ],
      "mini": "data:image/webp;base64,UklGRgQBAABXRUJQVlA4IPgAAADwBQCdASogABUAPrVKoUunJCMhsBgIAOAWiUAXZBVLAGCCtYH7CdvWZdCnJzPaZ1+acbjl1iKSgAD+74HgZkSu696hV//ghf/zwa+9f9PvKq1qUcgJKerez33N5g08Rl2S0U+pnpk9O3AfbBys/fQGGaAlwrK+EThb6ZNWuRGBywG24vO2/6S825e6CjwzE7ZL8dfMyW8orQUO/XC8K2ike6L05Je+lxodnoZdzA51lFaGwC2CKPTQ6VniMXtAt3Dn30ynYEmhT/WP/GAoiFByj4KB85dWbnJeUMpvjXKNYDgnxaFLnnprw7HVLDxRKAZuNjZBuxpQAA=="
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
      "mini": "data:image/webp;base64,UklGRnoBAABXRUJQVlA4IG4BAABwBwCdASogACAAPrVQoUwnJKMiKAqo4BaJQBWA9QVgLkHAB8BIEauhvMu8ySokD+PlRhR2LpGkd2kjCR1pB1xT+kREkAD6n7Fop8LdtjS3CoXa5YwX4cuf1KKxjWm+HHS2wBYM/BrOOhgX/8ZxA7BfBKGj9Gn3j8OpWlTZyrhXsUFhmXbiazzOrgtGLsfkY/9+O94BbSNfn3Bqzigxx/1m7kC9GEB0CiyWXiPtkBmYob5S2UK7aocu9Z2L5MnfU2xA10qeg+mDtS37iVeHGEY9iOPtsVvGrrNfM0C6PryBWAvqtWkLbsV5O2EWnw3IX1jNxFjILfUpyPbysNcNldZsDdBPNcu1poiHQ6XfcRJy+6cvtrO33KW5MZPb6t69YOBlvbS1LESwL6ieNOS5ZK6TsxwwtnTYZaMy95j21ds2ihH8SqRZGHcE/nCX60f9onFpcMMReKt8LxRE6BMZqeLN523jZisPf8ZnPxHgAAA="
    }
  }
};
