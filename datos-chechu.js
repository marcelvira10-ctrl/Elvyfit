/* Alimentos que el motor común no tiene todavía (referencia, ok:false). */
if (typeof ELVYFIT !== "undefined") {
  var AL = ELVYFIT.ALIMENTOS;
  AL.pan_integral   = AL.pan_integral   || { n:"Pan integral",                p:10.0, c:48.0, g:3.5,  crudo:false, ok:false, cat:"carbo" };
  AL.carne_picada   = AL.carne_picada   || { n:"Carne picada de vacuno",      p:21.0, c:0.0,  g:6.0,  crudo:true,  ok:false, cat:"prote" };
  AL.hamburguesa    = AL.hamburguesa    || { n:"Hamburguesa de ternera",      p:18.0, c:1.0,  g:14.0, crudo:true,  ok:false, cat:"prote" };
  AL.tortitas_jamon = AL.tortitas_jamon || { n:"Tortitas de maíz sabor jamón", p:6.9,  c:77.0, g:8.6,  crudo:false, ok:false, cat:"carbo" };
  /* alternativas (2/11): ñoquis Hacendado (etiqueta) y corazones de alcachofa al natural Hacendado */
  AL.noquis         = AL.noquis         || { n:"Ñoquis de patata (pesados tal cual del paquete)", p:4.5, c:37.5, g:0.4, crudo:false, ok:false, cat:"carbo" };
  AL.alcachofa      = AL.alcachofa      || { n:"Alcachofa (al natural escurrida, o fresca: solo lo que se come)", p:1.7, c:3.2, g:0.4, crudo:false, ok:false, cat:"verdura" };
}

var CLIENTE = {
  "nombre": "SERGI",
  "apellido": "Yáñez Sampedro",
  "slug": "chechu",
  "clave": "chechu_plan_v1",
  "claveAntigua": "sergi_tracking_v1",
  "kcal": 2019,
  "peso": 91,
  "pasos": 9500,
  "ratios": {
    "p": 1.6,
    "g": 0.33
  },
  "soloEstos": [
    "arroz",
    "pasta",
    "patata",
    "boniato"
  ],
  "progreso": {
    "LUN": {
      "Jalón al pecho barra recta": {
        "1": [
          "65x7",
          "65x7"
        ],
        "2": [
          "69x6",
          "69x6"
        ],
        "3": [
          "70x6",
          "70x6"
        ],
        "4": [
          "70x8",
          "70x7"
        ],
        "5": [
          "74x6",
          "70x8"
        ],
        "6": [
          "70x10",
          "74x7"
        ],
        "7": [
          "74x8",
          "74x7"
        ],
        "8": [
          "74x9",
          "74x7"
        ],
        "9": [
          "74x9",
          "74x8"
        ],
        "10": [
          "74x9",
          "74x9"
        ],
        "11": [
          "74x9",
          "74x9"
        ],
        "12": [
          "74x9",
          "76x7"
        ],
        "13": [
          "76x8",
          "76x7"
        ]
      },
      "Remo en máquina agarre neutro (2 manos)": {
        "1": [
          "65x10",
          "85x5"
        ],
        "2": [
          "85x7",
          "85x6"
        ],
        "3": [
          "85x8",
          "85x7"
        ],
        "4": [
          "90x7",
          "90x7"
        ],
        "5": [
          "95x7",
          "95x7"
        ],
        "6": [
          "95x9",
          "95x7"
        ],
        "7": [
          "95x9",
          "95x8"
        ],
        "8": [
          "95x10",
          "95x8"
        ],
        "9": [
          "95x10",
          "95x9"
        ],
        "10": [
          "95x11",
          "95x9"
        ],
        "11": [
          "95x10",
          "95x9"
        ],
        "12": [
          "100x7",
          "100x5"
        ],
        "13": [
          "100x7",
          "100x6"
        ]
      },
      "Press inclinado en máquina": {
        "1": [
          "30x13",
          "65x6"
        ],
        "2": [
          "70x5",
          "65x7"
        ],
        "3": [
          "66x6",
          "66x4"
        ],
        "4": [
          "65x7",
          "65x7"
        ],
        "5": [
          "65x9",
          "68x7"
        ],
        "6": [
          "70x8",
          "70x6"
        ],
        "7": [
          "70x9",
          "70x9"
        ],
        "8": [
          "70x12",
          "70x9"
        ],
        "9": [
          "72x11",
          "72x9"
        ],
        "10": [
          "76x11",
          "76x11"
        ],
        "11": [
          "80x10",
          "80x10"
        ],
        "12": [
          "80x12",
          "80x9"
        ],
        "13": [
          "85x10",
          "85x9"
        ]
      },
      "Laterales mancuerna (banco inclinado atrás)": {
        "1": [
          "7x9",
          "7x10",
          "7x8"
        ],
        "2": [
          "9x9",
          "9x8",
          "9x8"
        ],
        "3": [
          "10x8",
          "10x8",
          "10x8"
        ],
        "4": [
          "10x9",
          "10x9",
          "10x10"
        ],
        "5": [
          "10x8",
          "10x8",
          "10x8"
        ],
        "6": [
          "10x5",
          "8x10",
          "8x10"
        ],
        "7": [
          "8x11",
          "8x10",
          "8x10"
        ],
        "8": [
          "8x11",
          "8x11",
          "8x10"
        ],
        "9": [
          "10x7"
        ],
        "10": [
          "9x10",
          "9x9"
        ],
        "11": [
          "10x7",
          "10x7",
          "10x7"
        ],
        "12": [
          "10x8",
          "10x7",
          "10x6"
        ],
        "13": [
          "10x9",
          "10x9",
          "10x6"
        ]
      },
      "Fondos con peso corporal (tríceps)": {
        "1": [
          "x4",
          "x4"
        ],
        "2": [
          "x5",
          "x5"
        ],
        "3": [
          "x6",
          "x5"
        ],
        "4": [
          "x7",
          "x7"
        ],
        "5": [
          "x9",
          "x7"
        ],
        "6": [
          "x8",
          "x8"
        ],
        "7": [
          "x9",
          "x7"
        ],
        "8": [
          "x10",
          "x10"
        ],
        "9": [
          "x10",
          "x9"
        ],
        "10": [
          "x10",
          "x9"
        ],
        "11": [
          "x13",
          "x10"
        ],
        "12": [
          "x14",
          "x10"
        ],
        "13": [
          "5x8",
          "5x7"
        ]
      },
      "Tríceps katana unilateral": {
        "1": [
          "3x13",
          "4x7"
        ],
        "2": [
          "4x10",
          "4x8"
        ],
        "3": [
          "4x10",
          "4x9"
        ],
        "4": [
          "4x10",
          "4x9"
        ],
        "5": [
          "4x10",
          "4x10"
        ],
        "6": [
          "4x9",
          "4x6"
        ],
        "7": [
          "4x7",
          "4x8"
        ],
        "8": [
          "4x7",
          "4x7"
        ],
        "9": [
          "4x9",
          "4x9"
        ],
        "10": [
          "4x9",
          "4x9"
        ],
        "11": [
          "4x10",
          "4x11"
        ],
        "12": [
          "4x11",
          "4x8"
        ],
        "13": [
          "4x12",
          "4x11"
        ]
      },
      "Curl mancuernas (banco inclinado atrás)": {
        "1": [
          "7x18",
          "14x5"
        ],
        "2": [
          "11x9",
          "11x8"
        ],
        "3": [
          "11x10",
          "11x10"
        ],
        "4": [
          "14x8",
          "14x5"
        ],
        "5": [
          "14x8",
          "14x6"
        ],
        "6": [
          "14x8",
          "14x7"
        ],
        "7": [
          "14x9",
          "14x8"
        ],
        "8": [
          "14x9"
        ],
        "9": [
          "14x10",
          "14x8"
        ],
        "10": [
          "14x10",
          "14x9"
        ],
        "11": [
          "14x12",
          "14x9"
        ],
        "12": [
          "14x11",
          "14x8"
        ],
        "13": [
          "14x12",
          "14x10"
        ]
      },
      "Dragon flag (abdominales)": {
        "1": [
          "x9",
          "x10",
          "x8"
        ],
        "3": [
          "x10",
          "x9",
          "x7"
        ],
        "6": [
          "x10",
          "x9"
        ],
        "7": [
          "x10",
          "x10",
          "x8"
        ],
        "9": [
          "x10",
          "x10",
          "x9"
        ],
        "10": [
          "9x",
          "9x",
          "8x"
        ],
        "11": [
          "x10",
          "x10",
          "x9"
        ]
      }
    },
    "MIE": {
      "Sentadilla multipower c/ almohadilla espalda": {
        "1": [
          "55x7",
          "45x8",
          "42,5x10"
        ],
        "2": [
          "60x7",
          "54x9",
          "50x10"
        ],
        "4": [
          "60x7",
          "58x9",
          "54x10"
        ],
        "6": [
          "62x7",
          "60x7",
          "58x9"
        ],
        "8": [
          "62x8",
          "62x7",
          "60x7"
        ]
      },
      "Búlgara unilateral (pierna en banco)": {
        "1": [
          "14x8",
          "14x10",
          "14x10"
        ],
        "2": [
          "8x10",
          "14x10",
          "18x8"
        ]
      },
      "Extensión de cuádriceps en máquina": {
        "1": [
          "40x7",
          "40x9",
          "40x10"
        ],
        "2": [
          "45x8",
          "40x9",
          "40x9"
        ],
        "4": [
          "45x9",
          "45x10",
          "45x10"
        ],
        "6": [
          "45x10",
          "45x10",
          "45x10"
        ],
        "8": [
          "45x12",
          "45x11",
          "45x9"
        ]
      },
      "Curl femoral tumbado": {
        "1": [
          "40x8",
          "35x12",
          "37x10"
        ],
        "2": [
          "40x10",
          "40x8",
          "40x7"
        ],
        "4": [
          "45x6",
          "40x9",
          "40x10"
        ],
        "6": [
          "45x7",
          "40x8",
          "40x9"
        ],
        "8": [
          "45x8",
          "42x7",
          "42x7"
        ]
      },
      "Gemelo de pie en escalera (peso en mano)": {
        "1": [
          "14x25",
          "14x31",
          "14x28"
        ],
        "2": [
          "16x24",
          "16x28",
          "16x27"
        ],
        "3": [
          "23x26",
          "x24",
          "x22"
        ],
        "4": [
          "23x26",
          "23x24",
          "23x21"
        ],
        "6": [
          "24x28",
          "24x27",
          "24x24"
        ],
        "8": [
          "24x28",
          "x28",
          "x26"
        ]
      }
    },
    "JUE": {
      "Press inclinado con mancuernas": {
        "1": [
          "45x12",
          "55x8"
        ],
        "2": [
          "45x12",
          "55x8"
        ],
        "3": [
          "60x8",
          "60x5"
        ],
        "4": [
          "60x7",
          "60x6"
        ],
        "5": [
          "60x8",
          "60x6"
        ],
        "6": [
          "64x8",
          "60x7"
        ],
        "7": [
          "64x7",
          "64x7"
        ],
        "8": [
          "64x7",
          "64x6"
        ],
        "9": [
          "64x8",
          "64x7"
        ],
        "10": [
          "64x8",
          "64x7"
        ],
        "11": [
          "27x10",
          "32x6"
        ],
        "12": [
          "30x9",
          "30x8"
        ]
      },
      "Peck deck (aperturas pecho)": {
        "1": [
          "55x10",
          "55x10"
        ],
        "2": [
          "55x10",
          "55x10"
        ],
        "3": [
          "60x8",
          "60x9"
        ],
        "4": [
          "64x9",
          "64x10"
        ],
        "5": [
          "69x10",
          "69x7"
        ],
        "6": [
          "70x10",
          "70x7"
        ],
        "7": [
          "74x10",
          "74x8"
        ],
        "8": [
          "74x10",
          "74x10"
        ],
        "9": [
          "76x9",
          "76x7"
        ],
        "10": [
          "76x9",
          "76x9"
        ],
        "11": [
          "76x10",
          "76x8"
        ],
        "12": [
          "77x10",
          "77x8"
        ]
      },
      "Press militar con mancuernas": {
        "1": [
          "20x8",
          "20x9"
        ],
        "2": [
          "20x8",
          "20x9"
        ],
        "3": [
          "20x9",
          "20x9"
        ],
        "4": [
          "23x7",
          "23x7"
        ],
        "5": [
          "23x8",
          "23x8"
        ],
        "6": [
          "24x8",
          "24x7"
        ],
        "7": [
          "24x6",
          "23x9"
        ],
        "8": [
          "24x7",
          "24x6"
        ],
        "9": [
          "24x8",
          "24x7"
        ],
        "10": [
          "24x8",
          "24x7"
        ],
        "11": [
          "24x8",
          "24x7"
        ],
        "12": [
          "24x8",
          "24x8"
        ]
      },
      "Elevaciones laterales en polea": {
        "1": [
          "3x11",
          "3x10",
          "3x11"
        ],
        "2": [
          "3x11",
          "3x10",
          "3x11"
        ],
        "3": [
          "4x8",
          "4x8",
          "4x8"
        ],
        "4": [
          "4x8",
          "4x9",
          "4x8"
        ],
        "5": [
          "4x9",
          "4x9",
          "4x9"
        ],
        "6": [
          "4x10",
          "4x9",
          "4x8"
        ],
        "7": [
          "4x11",
          "4x8",
          "4x10"
        ],
        "8": [
          "4x11",
          "4x10",
          "4x9"
        ],
        "9": [
          "4x12",
          "4x10",
          "4x9"
        ],
        "10": [
          "4x12",
          "4x11",
          "4x9"
        ],
        "11": [
          "4x11",
          "4x11",
          "4x9"
        ],
        "12": [
          "4x11",
          "4x10",
          "4x9"
        ]
      },
      "Tríceps polea unilateral (muñequera)": {
        "1": [
          "4x10",
          "4x10"
        ],
        "2": [
          "4x10",
          "4x10"
        ],
        "3": [
          "4x12",
          "5x8"
        ],
        "4": [
          "5x9",
          "5x8"
        ],
        "5": [
          "5x9",
          "5x9"
        ],
        "6": [
          "5x11",
          "5x10"
        ],
        "7": [
          "5x11",
          "5x10"
        ],
        "8": [
          "5x12",
          "5x11"
        ],
        "9": [
          "6x8",
          "6x8"
        ],
        "10": [
          "6x8",
          "6x8"
        ],
        "11": [
          "6x9",
          "6x8"
        ],
        "12": [
          "6x8",
          "5x9"
        ]
      },
      "Press francés en máquina": {
        "1": [
          "20x7",
          "20x8",
          "20x8"
        ],
        "2": [
          "20x7",
          "20x8",
          "20x8"
        ],
        "3": [
          "20x10",
          "20x10",
          "24x7"
        ],
        "4": [
          "24x9",
          "24x8",
          "24x6"
        ],
        "5": [
          "20x10",
          "20x12",
          "20x12"
        ],
        "6": [
          "20x14",
          "24x9",
          "24x7"
        ],
        "7": [
          "24x12",
          "24x11",
          "24x9"
        ],
        "8": [
          "24x12",
          "24x12",
          "24x10"
        ],
        "9": [
          "26x10"
        ],
        "10": [
          "26x10",
          "26x9",
          "26x7"
        ],
        "11": [
          "26x10",
          "26x8",
          "26x8"
        ],
        "12": [
          "30x9",
          "30x8",
          "30x7"
        ]
      }
    },
    "VIE": {
      "Jalón al pecho agarre cerrado": {
        "1": [
          "60x8",
          "60x8"
        ],
        "2": [
          "65,5x9",
          "65,5x9"
        ],
        "3": [
          "69x8",
          "69x8"
        ],
        "4": [
          "74x7",
          "74x7"
        ],
        "5": [
          "80x8",
          "80x7"
        ],
        "6": [
          "82x7",
          "82x7"
        ],
        "7": [
          "82x8",
          "82x6"
        ],
        "8": [
          "82x8",
          "82x7"
        ],
        "9": [
          "85x7",
          "82x7"
        ],
        "10": [
          "85x7",
          "82x7"
        ],
        "12": [
          "85x8",
          "85x6"
        ]
      },
      "Remo alto en máquina (codos abiertos)": {
        "1": [
          "50x12",
          "60x8"
        ],
        "2": [
          "60x11",
          "65,5x9"
        ],
        "3": [
          "65x12",
          "69x10"
        ],
        "4": [
          "74x10",
          "80x8"
        ],
        "5": [
          "80x9",
          "80x7"
        ],
        "6": [
          "82x10",
          "82x9"
        ],
        "7": [
          "82x10",
          "82x10"
        ],
        "8": [
          "82x10",
          "82x9"
        ],
        "9": [
          "84x10",
          "84x10"
        ],
        "10": [
          "84x11",
          "84x10"
        ],
        "12": [
          "89x8",
          "89x6"
        ]
      },
      "Jalón al pecho agarre supino unilateral en máquina": {
        "1": [
          "20x12",
          "24x10"
        ],
        "2": [
          "25x9",
          "25x8"
        ],
        "5": [
          "50x12",
          "56x10"
        ],
        "6": [
          "54x12",
          "58x11"
        ],
        "7": [
          "58x12",
          "58x11"
        ],
        "8": [
          "60x11",
          "60x10"
        ],
        "9": [
          "65x9",
          "65x8"
        ],
        "10": [
          "65x9",
          "65x8"
        ],
        "12": [
          "70x5",
          "60x7"
        ]
      },
      "Pullover unilateral en polea": {
        "1": [
          "14x12",
          "14x11"
        ],
        "2": [
          "15x10",
          "15x10"
        ],
        "3": [
          "6x12",
          "7x10"
        ],
        "5": [
          "7x10",
          "7x9"
        ],
        "6": [
          "3x10",
          "3x10"
        ],
        "7": [
          "3x11",
          "3x10"
        ],
        "8": [
          "3x11",
          "3x11"
        ],
        "9": [
          "3x12",
          "3x10"
        ],
        "10": [
          "4x9",
          "4x8"
        ],
        "12": [
          "4x8",
          "4x9"
        ]
      },
      "Curl predicador": {
        "1": [
          "37x9",
          "40x6"
        ],
        "2": [
          "40x6",
          "40x6"
        ],
        "3": [
          "40x8",
          "40x7"
        ],
        "4": [
          "40x8"
        ],
        "5": [
          "20x10",
          "20x8"
        ],
        "6": [
          "20x12",
          "20x11"
        ],
        "7": [
          "20x12",
          "20x12"
        ],
        "8": [
          "20x12",
          "20x12"
        ],
        "9": [
          "22x12",
          "22x10"
        ],
        "10": [
          "22x12",
          "22x10"
        ],
        "12": [
          "22x15",
          "26x7"
        ]
      },
      "Curl bíceps barra (agarre ancho hombros)": {
        "1": [
          "20x12",
          "30x6"
        ],
        "2": [
          "30x7",
          "30x6"
        ],
        "3": [
          "30x7",
          "30x6"
        ],
        "5": [
          "30x7",
          "32x5"
        ],
        "6": [
          "30x7",
          "30x6"
        ],
        "7": [
          "30x7",
          "30x7"
        ],
        "8": [
          "30x8",
          "30x7"
        ],
        "9": [
          "32x8"
        ],
        "10": [
          "32x8",
          "32x7"
        ],
        "12": [
          "34x6"
        ]
      },
      "Dragon flag (abdominales)": {
        "1": [
          "x10",
          "x8",
          "x7"
        ],
        "2": [
          "x9",
          "x9",
          "x8"
        ],
        "3": [
          "x9",
          "x8",
          "x8"
        ],
        "5": [
          "x10",
          "x10",
          "x9"
        ],
        "7": [
          "x11",
          "x10",
          "x10"
        ],
        "9": [
          "x12",
          "x11",
          "x9"
        ]
      }
    },
    "pesoCorporal": {
      "1": "92",
      "2": "91.2",
      "3": "89.9",
      "4": "91",
      "5": "90",
      "6": "89.5",
      "7": "89.4",
      "8": "89.1",
      "9": "89",
      "10": "88.8",
      "11": "88.5",
      "13": "89.15"
    },
    "pasosSemana": {
      "4": 9200,
      "5": 10000
    }
  },
  "perfil": {
    "edad": 22,
    "altura": 185,
    "sexo": "hombre",
    "trabajo": 60,
    "gymDias": 4,
    "gymMin": 75,
    "deporte": "Fútbol sala",
    "deporteDias": 2,
    "deporteMin": 90
  },
  "entreno": {
    "detalle": "🔥 <b>RIR 0</b> · ritmo 2-1-1-1 (2 s bajada, 1 s pausa, 1 s subida, 1 s contracción) · ⏱️ <b>3 min de descanso</b>",
    "tip": "🎬 Toca «Ver vídeo» para ver cómo se hace. Apunta kg y reps de cada serie en Seguimiento."
  },
  "extraCompra": [
    [
      "Creatina monohidratada",
      "8 g/día (56 g)"
    ]
  ],
  "historial": [
    {
      "fecha": "30 nov",
      "texto": "Semana 9: +3,7 % de fuerza, tu mejor semana desde la 5, y en las fotos se nota. La báscula va lenta porque tres comidas fuera en una semana se comen la mitad del déficit. Cambiamos el enfoque: subimos 200 kcal al día, todas de hidratos y todas en el almuerzo (C2: 60 g más de arroz o de pasta), para que entre semana vayas con más energía, entrenes mejor y llegues al finde sin hambre. Sigues en déficit. A cambio, 2 comidas libres a la semana: en ellas, primero proteína, y en la siguiente comida vuelves al plan sin compensar. Los 9.500 pasos, todos los días y sí o sí: es lo más importante ahora, porque es lo que mantiene el déficit comiendo más. Pierna: esta semana descansas para que se recupere el isquio, y nada de jugar con dolor; si en 7-10 días te sigue molestando al andar o al acelerar, avísame y que lo vea un fisio. El resto del entreno, igual."
    }
  ],
  "dias": [
    {
      "dia": "LUN",
      "kcal": 1910,
      "comidas": [
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "salmon",
              90
            ],
            [
              "arroz",
              160
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              60
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "pollo",
              240
            ],
            [
              "boniato",
              425
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "MAR",
      "kcal": 1810,
      "comidas": [
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "rodaballo",
              152
            ],
            [
              "pasta",
              155
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              60
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "carne_picada",
              180
            ],
            [
              "patata",
              495
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "MIÉ",
      "kcal": 1890,
      "comidas": [
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "hamburguesa",
              110
            ],
            [
              "arroz",
              160
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              60
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "rodaballo",
              306
            ],
            [
              "boniato",
              395
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "JUE",
      "kcal": 2222,
      "comidas": [
        {
          "titulo": "🍳 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            [
              "pavo",
              145
            ],
            [
              "pan_integral",
              150
            ],
            [
              "aguacate",
              20
            ],
            [
              "arandanos",
              80
            ]
          ]
        },
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "salmon",
              90
            ],
            [
              "arroz",
              160
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              30
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "pollo",
              150
            ],
            [
              "patata",
              490
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "VIE",
      "kcal": 1814,
      "comidas": [
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "ternera",
              130
            ],
            [
              "pasta",
              150
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              60
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "rodaballo",
              241
            ],
            [
              "boniato",
              435
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "SÁB",
      "kcal": 2230,
      "comidas": [
        {
          "titulo": "🍳 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            [
              "pavo",
              145
            ],
            [
              "pan_integral",
              150
            ],
            [
              "aguacate",
              20
            ],
            [
              "arandanos",
              80
            ]
          ]
        },
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "pollo",
              150
            ],
            [
              "arroz",
              160
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              30
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "salmon",
              90
            ],
            [
              "boniato",
              425
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    },
    {
      "dia": "DOM",
      "kcal": 2234,
      "comidas": [
        {
          "titulo": "🍳 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            [
              "pavo",
              145
            ],
            [
              "pan_integral",
              150
            ],
            [
              "aguacate",
              20
            ],
            [
              "arandanos",
              80
            ]
          ]
        },
        {
          "titulo": "🥗 C2 — ALMUERZO",
          "clase": "ct-yellow",
          "items": [
            [
              "carne_picada",
              120
            ],
            [
              "arroz",
              160
            ],
            [
              "judia_verde",
              150
            ],
            [
              "manzana",
              130
            ]
          ]
        },
        {
          "titulo": "💪 C3 — POST ENTRENO",
          "clase": "ct-green",
          "items": [
            [
              "tortitas_jamon",
              35
            ],
            [
              "isolate",
              30
            ],
            [
              "creatina",
              8
            ]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            [
              "rodaballo",
              161
            ],
            [
              "boniato",
              430
            ],
            [
              "judia_verde",
              150
            ]
          ]
        }
      ]
    }
  ],
  "rutina": [
    {
      "id": "LUN",
      "emoji": "🟥",
      "color": "#ff6b6b",
      "cc": "#ff6b6b",
      "chip": "LUN · Full Body",
      "titulo": "LUNES — FULL BODY",
      "ejercicios": [
        {
          "nombre": "Jalón al pecho barra recta",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/ON-RH5nYzcU"
        },
        {
          "nombre": "Remo en máquina agarre neutro (2 manos)",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/eZ5H5j5iBk4"
        },
        {
          "nombre": "Press inclinado en máquina",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/MlLOzsUSZZg",
          "nuevo": true
        },
        {
          "nombre": "Laterales mancuerna (banco inclinado atrás)",
          "reps": [
            "8",
            "8",
            "10"
          ],
          "video": "https://www.youtube.com/watch?v=j2tjiP-YoDU"
        },
        {
          "nombre": "Fondos con peso corporal (tríceps)",
          "reps": [
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/N1Yd3QvShQE"
        },
        {
          "nombre": "Tríceps katana unilateral",
          "reps": [
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/HNH6a33SZB0"
        },
        {
          "nombre": "Curl mancuernas (banco inclinado atrás)",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/P_GrfYPwPPA"
        },
        {
          "nombre": "Dragon flag (abdominales)",
          "reps": [
            "fallo",
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/O6Jocf8FC4I"
        }
      ]
    },
    {
      "id": "MIE",
      "emoji": "🦵",
      "color": "#ffd166",
      "cc": "#ffd166",
      "chip": "MIÉ · Pierna",
      "titulo": "MIÉRCOLES — PIERNA",
      "ejercicios": [
        {
          "nombre": "Sentadilla hack en máquina",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/Gmq0SBcaZz4",
          "nuevo": true
        },
        {
          "nombre": "Prensa de piernas",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/B2T2F2pa-co",
          "nuevo": true
        },
        {
          "nombre": "Extensión de cuádriceps en máquina",
          "reps": [
            "6",
            "8",
            "9"
          ],
          "video": "https://youtube.com/shorts/lUaVtil2FHc",
          "nuevo": true
        },
        {
          "nombre": "Curl femoral sentado en máquina",
          "reps": [
            "8",
            "10"
          ],
          "video": "https://youtube.com/shorts/p1jzT2MUGvk",
          "nuevo": true
        },
        {
          "nombre": "Búlgara unilateral (pierna en banco)",
          "reps": [
            "8",
            "10"
          ],
          "video": "https://youtube.com/shorts/I8Qlppfsf6A"
        },
        {
          "nombre": "Gemelo de pie en escalera (peso en mano)",
          "reps": [
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/wKvZvv58Cyg"
        }
      ]
    },
    {
      "id": "JUE",
      "emoji": "🔵",
      "color": "#6fd0ff",
      "cc": "#6fd0ff",
      "chip": "JUE · Pecho",
      "titulo": "JUEVES — PECHO · HOMBRO · TRÍCEPS",
      "ejercicios": [
        {
          "nombre": "Press inclinado con mancuernas",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/CQNf8D024uI",
          "nuevo": true
        },
        {
          "nombre": "Peck deck (aperturas pecho)",
          "reps": [
            "8",
            "10"
          ],
          "video": "https://youtube.com/shorts/rfVptEGJOsU"
        },
        {
          "nombre": "Press militar con mancuernas",
          "reps": [
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/cNBXWUd9e_8"
        },
        {
          "nombre": "Elevaciones laterales en polea",
          "reps": [
            "8",
            "10",
            "12"
          ],
          "video": "https://youtube.com/shorts/YnKUoDiszTY"
        },
        {
          "nombre": "Tríceps polea unilateral (muñequera)",
          "reps": [
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/hip11n3QXzU"
        },
        {
          "nombre": "Press francés en máquina",
          "reps": [
            "6",
            "8",
            "9"
          ],
          "video": "https://youtube.com/shorts/g636hZa106A",
          "nuevo": true
        }
      ]
    },
    {
      "id": "VIE",
      "emoji": "🔴",
      "color": "#ff8fb1",
      "cc": "#ff8fb1",
      "chip": "VIE · Espalda",
      "titulo": "VIERNES — ESPALDA · BÍCEPS",
      "ejercicios": [
        {
          "nombre": "Jalón al pecho agarre cerrado",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/mtyPkNukKKE"
        },
        {
          "nombre": "Remo alto en máquina (codos abiertos)",
          "reps": [
            "8",
            "10"
          ],
          "video": "https://youtube.com/shorts/zuxubd8oEmA"
        },
        {
          "nombre": "Jalón al pecho agarre supino unilateral en máquina",
          "reps": [
            "8",
            "10"
          ],
          "video": "https://youtube.com/shorts/aUar_SLtXm4",
          "nuevo": true
        },
        {
          "nombre": "Pullover unilateral en polea",
          "reps": [
            "10",
            "12"
          ],
          "video": "https://youtube.com/shorts/mIIznjsVqU0",
          "nuevo": true
        },
        {
          "nombre": "Curl predicador",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/zk8JJELT6dE"
        },
        {
          "nombre": "Curl bíceps barra (agarre ancho hombros)",
          "reps": [
            "6",
            "8"
          ],
          "video": "https://youtube.com/shorts/hXgZaao9rX8"
        },
        {
          "nombre": "Dragon flag (abdominales)",
          "reps": [
            "fallo",
            "fallo",
            "fallo"
          ],
          "video": "https://youtube.com/shorts/O6Jocf8FC4I"
        }
      ]
    }
  ],
  "ajuste": {
    "desdeKcal": 1817,
    "diasAntes": [
      {
        "dia": "LUN",
        "comidas": [
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "salmon",
                90
              ],
              [
                "arroz",
                100
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                60
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "pollo",
                240
              ],
              [
                "boniato",
                425
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "MAR",
        "comidas": [
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "rodaballo",
                152
              ],
              [
                "pasta",
                95
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                60
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "carne_picada",
                180
              ],
              [
                "patata",
                495
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "MIÉ",
        "comidas": [
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "hamburguesa",
                110
              ],
              [
                "arroz",
                100
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                60
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "rodaballo",
                306
              ],
              [
                "boniato",
                395
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "JUE",
        "comidas": [
          {
            "titulo": "🍳 C1 — DESAYUNO",
            "items": [
              [
                "pavo",
                145
              ],
              [
                "pan_integral",
                150
              ],
              [
                "aguacate",
                20
              ],
              [
                "arandanos",
                80
              ]
            ]
          },
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "salmon",
                90
              ],
              [
                "arroz",
                100
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                30
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "pollo",
                150
              ],
              [
                "patata",
                490
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "VIE",
        "comidas": [
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "ternera",
                130
              ],
              [
                "pasta",
                90
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                60
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "rodaballo",
                241
              ],
              [
                "boniato",
                435
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "SÁB",
        "comidas": [
          {
            "titulo": "🍳 C1 — DESAYUNO",
            "items": [
              [
                "pavo",
                145
              ],
              [
                "pan_integral",
                150
              ],
              [
                "aguacate",
                20
              ],
              [
                "arandanos",
                80
              ]
            ]
          },
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "pollo",
                150
              ],
              [
                "arroz",
                100
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                30
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "salmon",
                90
              ],
              [
                "boniato",
                425
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      },
      {
        "dia": "DOM",
        "comidas": [
          {
            "titulo": "🍳 C1 — DESAYUNO",
            "items": [
              [
                "pavo",
                145
              ],
              [
                "pan_integral",
                150
              ],
              [
                "aguacate",
                20
              ],
              [
                "arandanos",
                80
              ]
            ]
          },
          {
            "titulo": "🥗 C2 — ALMUERZO",
            "items": [
              [
                "carne_picada",
                120
              ],
              [
                "arroz",
                100
              ],
              [
                "judia_verde",
                150
              ],
              [
                "manzana",
                130
              ]
            ]
          },
          {
            "titulo": "💪 C3 — POST ENTRENO",
            "items": [
              [
                "tortitas_jamon",
                35
              ],
              [
                "isolate",
                30
              ],
              [
                "creatina",
                8
              ]
            ]
          },
          {
            "titulo": "🌙 C4 — CENA",
            "items": [
              [
                "rodaballo",
                161
              ],
              [
                "boniato",
                430
              ],
              [
                "judia_verde",
                150
              ]
            ]
          }
        ]
      }
    ],
    "filas": [
      [
        "🍚 Arroz del almuerzo (LUN, MIÉ, JUE, SÁB y DOM)",
        "up",
        "+60 g · 100 → 160 g"
      ],
      [
        "🍝 Pasta del almuerzo (MAR y VIE)",
        "up",
        "+60 g · 95 → 155 g y 90 → 150 g"
      ]
    ],
    "nuevos": [
      [
        "🍔 Comidas libres",
        "2 a la semana"
      ],
      [
        "🚶 Pasos",
        "9.500 al día, sí o sí"
      ],
      [
        "🏋️ Jueves",
        "press inclinado con mancuernas en lugar del multipower"
      ],
      [
        "🦵 Miércoles, pierna",
        "sentadilla hack, prensa, extensión y femoral sentado; 2 series en todo menos la extensión (3)"
      ]
    ]
  },
  "renombres": {
    "LUN|Press banca inclinado": "Press inclinado en máquina",
    "JUE|Press francés": "Press francés en máquina",
    "VIE|Jalón al pecho agarre supino unilateral": "Jalón al pecho agarre supino unilateral en máquina",
    "VIE|Pullover con cuerda": "Pullover unilateral en polea",
    "JUE|Press inclinado en multipower": "Press inclinado con mancuernas"
  },
  "alternativas": {
    "arroz": [
      {
        "k": "noquis",
        "modo": "kcal",
        "nuevo": true
      }
    ],
    "pasta": [
      {
        "k": "noquis",
        "modo": "kcal",
        "nuevo": true
      }
    ],
    "patata": [
      {
        "k": "noquis",
        "modo": "kcal",
        "nuevo": true
      }
    ],
    "boniato": [
      {
        "k": "noquis",
        "modo": "kcal",
        "nuevo": true
      }
    ],
    "judia_verde": [
      {
        "k": "alcachofa",
        "modo": "peso",
        "nuevo": true
      }
    ]
  }
};
