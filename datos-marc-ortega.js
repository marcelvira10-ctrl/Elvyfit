/* ============================================================
   datos-marc-ortega.js — Marc Ortega (Elvyfit)
   Plan de inicio 30/12/2026 · 2.500 kcal · P 1,6 g/kg · G 0,6 g/kg
   ============================================================ */
/* Alimentos que el motor común no tiene todavía (referencia, ok:false). */
if (typeof ELVYFIT !== "undefined") {
  var AL = ELVYFIT.ALIMENTOS;
  AL.noquis = AL.noquis || { n:"Ñoquis de patata", p:4.5, c:37.5, g:0.4, crudo:false, ok:false, cat:"carbo" };
  AL.tortilla_int = AL.tortilla_int || { n:"Tortillas de trigo integrales", p:9.5, c:48.0, g:7.5, crudo:false, ok:false, cat:"carbo" };
  AL.cebolla = AL.cebolla || { n:"Cebolla", p:1.2, c:6.0, g:0.1, crudo:true, ok:false, cat:"verdura" };
  AL.soja = AL.soja || { n:"Salsa de soja", p:8.0, c:5.0, g:0.0, crudo:false, ok:false, cat:"otros" };
  AL.esparrago = AL.esparrago || { n:"Espárragos verdes", p:2.2, c:2.0, g:0.2, crudo:true, ok:false, cat:"verdura" };
  AL.nueces = AL.nueces || { n:"Nueces", p:15.0, c:7.0, g:65.0, crudo:false, ok:false, cat:"grasa" };
  AL.arroz_inflado = AL.arroz_inflado || { n:"Arroz inflado", p:6.0, c:84.0, g:1.5, crudo:false, ok:false, cat:"carbo" };
}

var CLIENTE = {
 "nombre": "MARC",
 "apellido": "Ortega",
 "slug": "marc-ortega",
 "clave": "marc_ortega_plan_v1",
 "kcal": 2500,
 "peso": 88.3,
 "pasos": 10000,
 "ratios": {
  "p": 1.6,
  "g": 0.6
 },
 "soloEstos": [
  "arroz",
  "pasta",
  "patata",
  "boniato"
 ],
 "textos": {
  "pollo": "Pechuga de pollo fileteada (Esclat)",
  "pavo": "Solomillo de pavo (Esclat)",
  "ternera": "Filetes de ternera magra (Esclat)",
  "salmon": "Salmón (Mercadona)",
  "merluza": "Merluza (Mercadona)",
  "queso_batido": "Queso fresco batido 0 % (Hacendado · tipo yogur)",
  "avena": "Copos de avena",
  "platano": "Plátano (pelado)",
  "arandanos": "Arándanos",
  "nueces": "Nueces (peladas)",
  "manzana": "Manzana",
  "tortas_arroz": "Tortitas de arroz (Hacendado · las normales)",
  "crema_arroz": "Crema de arroz (harina de arroz Hacendado · con agua)",
  "isolate": "Proteína aislada Zumub 100% Whey Isolate",
  "creatina": "Creatina monohidrato Zumub",
  "aove": "Aceite de oliva virgen extra (medido con cuchara)",
  "arroz": "Arroz blanco",
  "pasta": "Pasta integral",
  "patata": "Patata",
  "boniato": "Boniato",
  "brocoli": "Brócoli",
  "judia_verde": "Judía verde",
  "calabacin": "Calabacín",
  "champinon": "Champiñones",
  "esparrago": "Espárragos verdes",
  "ensalada": "Lechuga o mezcla de ensalada (sin cebolla)",
  "pan_espelta": "Pan de espelta 100% integral",
  "huevo": "Huevo entero",
  "claras": "Claras de huevo (brick Hacendado)",
  "aguacate": "Aguacate",
  "noquis": "Ñoquis de patata (Hacendado)",
  "tortilla_int": "Tortillas de trigo integrales (Hacendado)",
  "cebolla": "Cebolla (cocinada, bien pochada)",
  "soja": "Salsa de soja",
  "arroz_inflado": "Arroz inflado sin azúcar",
  "tomate": "Tomate",
  "pepino": "Pepino",
  "zanahoria": "Zanahoria",
  "cherry": "Tomate cherry",
  "tom_triturado": "Tomate triturado (Hacendado)",
  "datiles": "Dátiles (sin hueso)"
 },
 "progreso": {
  "pesoCorporal": {}
 },
 "perfil": {
  "edad": 22,
  "altura": 184,
  "sexo": "hombre",
  "trabajo": 120,
  "gymDias": 5,
  "gymMin": 60,
  "deporte": "Fútbol (2 entrenos + partido)",
  "deporteDias": 3,
  "deporteMin": 90
 },
 "semanaGasto": [
  [
   "LUN",
   "Push",
   1,
   0,
   1
  ],
  [
   "MAR",
   "Pull + entreno de fútbol",
   1,
   1,
   1
  ],
  [
   "MIÉ",
   "Pierna",
   1,
   0,
   1
  ],
  [
   "JUE",
   "Descanso de gym + entreno de fútbol",
   0,
   1,
   1
  ],
  [
   "VIE",
   "Torso",
   1,
   0,
   1
  ],
  [
   "SÁB y DOM",
   "Pierna un día y partido el otro (media)",
   0.5,
   0.5,
   2
  ]
 ],
 "entreno": {
  "detalle": "🔥 <b>2 series</b>: la 1ª a <b>6-8 reps</b> y la 2ª a <b>8-10 reps</b> · semanas 1-2 dejando <b>2 reps en la recámara</b>, desde la semana 3 <b>al fallo (RIR 0)</b> · ritmo 2-1-1-1 (2 s bajada, 1 s pausa, 1 s subida, 1 s contracción) · ⏱️ <b>3 min de descanso</b>",
  "tip": "🎬 Toca «Ver vídeo» para ver cómo se hace. Apunta kg y reps de cada serie en Progreso."
 },
 "extraCompra": [
  [
   "Si haces la opción B del desayuno (por día)",
   "110 g pan de espelta · 60 g huevo (1 ud) · 110 ml claras · 40 g aguacate · 150 g plátano"
  ]
 ],
 "historial": [],
 "alternativas": {
  "arroz": [
   {
    "k": "pasta",
    "modo": "kcal"
   }
  ],
  "pasta": [
   {
    "k": "arroz",
    "modo": "kcal"
   }
  ],
  "patata": [
   {
    "k": "boniato",
    "modo": "kcal"
   },
   {
    "k": "arroz",
    "modo": "kcal"
   }
  ],
  "boniato": [
   {
    "k": "patata",
    "modo": "kcal"
   },
   {
    "k": "arroz",
    "modo": "kcal"
   }
  ],
  "tortas_arroz": [
   {
    "k": "crema_arroz",
    "modo": "kcal",
    "en": "C3"
   }
  ]
 },
 "ficha": {
  "objetivo": "Perder grasa y ganar músculo (recomposición en déficit)",
  "fase": "Inicio · déficit de 400 kcal",
  "inicio": "30 dic 2026",
  "meta": "def",
  "resumen": "22 años, 1,84 m, 88,3 kg. Programa y repara maquinaria industrial (más bien sentado, con días de montaje). Fútbol martes y jueves + partido. Empieza de cero en el gym.",
  "pasos": "10.000 al día, fútbol aparte",
  "agua": "2,5-3 L",
  "suplementos": [
   "Proteína aislada Zumub: 1 scoop al día (C3)",
   "Creatina monohidrato: 5 g al día (C3)"
  ],
  "habitos": [
   [
    "Sueño",
    "7 h"
   ],
   [
    "Estrés",
    "5 / 10"
   ],
   [
    "Alcohol",
    "solo cuando sale de fiesta, bastante"
   ],
   [
    "Tabaco",
    "no"
   ]
  ],
  "objetivos": [
   "Bajar ~0,4 kg por semana subiendo cargas",
   "Aprender la técnica en las 2 primeras semanas (2 reps en recámara) y al fallo desde la 3ª",
   "10.000 pasos al día, fútbol aparte"
  ],
  "lesiones": [
   "Esguince del ligamento interno de la rodilla derecha, recién recuperado: sin máquina de aductor, sin dolor y sin que la rodilla se vaya hacia dentro"
  ],
  "notas": [
   "No le gustan las olivas, la cebolla cruda ni el pimiento",
   "Mercadona y la carne en el Esclat",
   "Come en casa a las 13 h; microondas en el trabajo"
  ],
  "hitos": [
   {
    "fecha": "30 dic 2026",
    "texto": "Empieza el plan: 2.500 kcal, Push/Pull/Legs + Torso/Pierna, 10.000 pasos"
   }
  ]
 },
 "dias": [
  {
   "dia": "LUN",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       115
      ],
      [
       "arroz",
       130
      ],
      [
       "brocoli",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "ternera",
       100
      ],
      [
       "patata",
       560
      ],
      [
       "judia_verde",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    }
   ]
  },
  {
   "dia": "MAR",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "pavo",
       100
      ],
      [
       "arroz",
       145
      ],
      [
       "calabacin",
       200
      ],
      [
       "aove",
       14
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "merluza",
       150
      ],
      [
       "patata",
       540
      ],
      [
       "ensalada",
       200
      ],
      [
       "aove",
       14
      ]
     ]
    }
   ]
  },
  {
   "dia": "MIÉ",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "ternera",
       120
      ],
      [
       "arroz",
       125
      ],
      [
       "judia_verde",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "pollo",
       115
      ],
      [
       "boniato",
       490
      ],
      [
       "brocoli",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    }
   ]
  },
  {
   "dia": "JUE",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       100
      ],
      [
       "pasta",
       135
      ],
      [
       "zanahoria",
       200
      ],
      [
       "aove",
       7
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "salmon",
       100
      ],
      [
       "patata",
       615
      ],
      [
       "esparrago",
       200
      ],
      [
       "aove",
       8
      ]
     ]
    }
   ]
  },
  {
   "dia": "VIE",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "pavo",
       120
      ],
      [
       "arroz",
       150
      ],
      [
       "calabacin",
       200
      ],
      [
       "aove",
       14
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "ternera",
       120
      ],
      [
       "boniato",
       410
      ],
      [
       "judia_verde",
       200
      ],
      [
       "aove",
       14
      ]
     ]
    }
   ]
  },
  {
   "dia": "SÁB",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       100
      ],
      [
       "arroz",
       150
      ],
      [
       "champinon",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "merluza",
       140
      ],
      [
       "patata",
       500
      ],
      [
       "brocoli",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    }
   ]
  },
  {
   "dia": "DOM",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO (EN CASA)",
     "clase": "ct-orange",
     "items": [
      [
       "queso_batido",
       250
      ],
      [
       "avena",
       70
      ],
      [
       "platano",
       120
      ],
      [
       "arandanos",
       80
      ],
      [
       "nueces",
       15
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · pan de espelta, huevo, claras y aguacate",
      "items": [
       [
        "pan_espelta",
        110
       ],
       [
        "huevo",
        60
       ],
       [
        "claras",
        110
       ],
       [
        "aguacate",
        40
       ],
       [
        "platano",
        150
       ]
      ],
      "nota": "Mismas kcal y misma proteína que la opción A. Lleva más grasa y menos hidrato; el total del día casi no cambia. Ideal el finde, cuando desayunas con tiempo."
     }
    },
    {
     "titulo": "🍚 C2 — COMIDA (13 H, EN CASA O TUPPER)",
     "clase": "ct-yellow",
     "items": [
      [
       "ternera",
       100
      ],
      [
       "pasta",
       150
      ],
      [
       "calabacin",
       200
      ],
      [
       "aove",
       13
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (ANTES DE ENTRENAR)",
     "clase": "ct-green",
     "items": [
      [
       "isolate",
       30
      ],
      [
       "tortas_arroz",
       56
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ]
    },
    {
     "titulo": "🌙 C4 — CENA (EN CASA)",
     "clase": "ct-purple",
     "items": [
      [
       "pavo",
       100
      ],
      [
       "patata",
       620
      ],
      [
       "ensalada",
       200
      ],
      [
       "aove",
       13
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
   "chip": "LUN · Push",
   "titulo": "LUNES — PUSH · PECHO · HOMBRO · TRÍCEPS",
   "ejercicios": [
    {
     "nombre": "Press máquina pecho plano",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/A7hGOJQTpq0"
    },
    {
     "nombre": "Press máquina pecho inclinado",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/MlLOzsUSZZg"
    },
    {
     "nombre": "Pec Deck (aperturas)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/rfVptEGJOsU"
    },
    {
     "nombre": "Press militar en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/1UzJs7-v4Hk"
    },
    {
     "nombre": "Elevaciones laterales mancuernas",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/QgpNsybiDoE"
    },
    {
     "nombre": "Tríceps katana unilateral en polea",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/HNH6a33SZB0"
    },
    {
     "nombre": "Extensión tríceps polea barra recta",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/jDEmN9FwS1U"
    }
   ]
  },
  {
   "id": "MAR",
   "emoji": "🔵",
   "color": "#6fd0ff",
   "cc": "#6fd0ff",
   "chip": "MAR · Pull",
   "titulo": "MARTES — PULL · ESPALDA · BÍCEPS",
   "ejercicios": [
    {
     "nombre": "Jalón al pecho agarre prono",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/ON-RH5nYzcU"
    },
    {
     "nombre": "Remo en T",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/RsQUTVBL25E"
    },
    {
     "nombre": "Jalón en máquina unilateral",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/X5e1dC0bRIk"
    },
    {
     "nombre": "Pullover en polea",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/0CMRVXlo80c"
    },
    {
     "nombre": "Curl predicador máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/zk8JJELT6dE"
    },
    {
     "nombre": "Curl martillo",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/pYziGLf2EsA"
    }
   ]
  },
  {
   "id": "MIE",
   "emoji": "🦵",
   "color": "#ffd166",
   "cc": "#ffd166",
   "chip": "MIÉ · Pierna",
   "titulo": "MIÉRCOLES — LEGS · PIERNA COMPLETA",
   "ejercicios": [
    {
     "nombre": "Sentadilla Hack en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/Gmq0SBcaZz4",
     "nota": "🦵 Rodilla derecha: baja solo hasta donde no notes nada, rodilla en línea con el pie (que no se vaya hacia dentro). Si molesta, para y avisa a Marc."
    },
    {
     "nombre": "Prensa de piernas (leg press)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/B2T2F2pa-co",
     "nota": "🦵 Rodilla derecha: baja solo hasta donde no notes nada, rodilla en línea con el pie (que no se vaya hacia dentro). Si molesta, para y avisa a Marc."
    },
    {
     "nombre": "Extensión de cuádriceps en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/lUaVtil2FHc"
    },
    {
     "nombre": "Isquiotibiales sentado en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/p1jzT2MUGvk"
    },
    {
     "nombre": "Abductor de glúteo en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/-8GDbWX1MQo"
    },
    {
     "nombre": "Gemelo en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/mwqmUDZINrQ"
    }
   ]
  },
  {
   "id": "VIE",
   "emoji": "🟣",
   "color": "#c792ff",
   "cc": "#c792ff",
   "chip": "VIE · Torso",
   "titulo": "VIERNES — TORSO · PECHO · ESPALDA · HOMBRO · BRAZO + ABS",
   "ejercicios": [
    {
     "nombre": "Press máquina pecho inclinado",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/MlLOzsUSZZg"
    },
    {
     "nombre": "Jalón al pecho agarre neutro",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/mtyPkNukKKE"
    },
    {
     "nombre": "Remo en T",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/RsQUTVBL25E"
    },
    {
     "nombre": "Elevaciones laterales mancuernas",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/QgpNsybiDoE"
    },
    {
     "nombre": "Curl predicador máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/zk8JJELT6dE"
    },
    {
     "nombre": "Extensión tríceps polea barra recta",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/jDEmN9FwS1U",
     "nota": "⚡ Superserie con el crunch en máquina: acabas la serie de tríceps y sin descanso haces la de abdominales. Luego los 3 min."
    },
    {
     "nombre": "Crunch abdominal en máquina (superserie)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/9UA6L8ADUfI",
     "nota": "⚡ Va pegado a la extensión de tríceps con barra, sin descanso entre los dos."
    }
   ]
  },
  {
   "id": "SAB",
   "emoji": "🟡",
   "color": "#ffb84d",
   "cc": "#ffb84d",
   "chip": "SÁB · Pierna",
   "titulo": "SÁBADO — PIERNA COMPLETA (EL DÍA QUE NO TENGAS PARTIDO)",
   "ejercicios": [
    {
     "nombre": "Sentadilla Hack en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/Gmq0SBcaZz4",
     "nota": "🦵 Rodilla derecha: baja solo hasta donde no notes nada, rodilla en línea con el pie (que no se vaya hacia dentro). Si molesta, para y avisa a Marc."
    },
    {
     "nombre": "Prensa de piernas (leg press)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/B2T2F2pa-co",
     "nota": "🦵 Rodilla derecha: baja solo hasta donde no notes nada, rodilla en línea con el pie (que no se vaya hacia dentro). Si molesta, para y avisa a Marc."
    },
    {
     "nombre": "Extensión de cuádriceps en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/lUaVtil2FHc"
    },
    {
     "nombre": "Isquiotibiales sentado en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/p1jzT2MUGvk"
    },
    {
     "nombre": "Abductor de glúteo en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/-8GDbWX1MQo"
    },
    {
     "nombre": "Gemelo en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/mwqmUDZINrQ"
    }
   ]
  }
 ],
 "variaciones": {
  "c2": [
   {
    "titulo": "Macarrones integrales con sofrito y ternera a trozos",
    "items": [
     [
      "cebolla",
      50
     ],
     [
      "tom_triturado",
      150
     ],
     [
      "champinon",
      50
     ],
     [
      "ternera",
      75
     ],
     [
      "pasta",
      160
     ],
     [
      "aove",
      9
     ]
    ],
    "pasos": [
     "Cuece los macarrones (pésalos en crudo).",
     "Sofrito: cebolla muy picada en el aceite a fuego medio 8-10 min, bien hecha, y los champiñones. Añade el tomate triturado, sal y orégano, 10 min más.",
     "La ternera a trozos pequeños, vuelta y vuelta en la sartén y a la salsa. Mezcla con los macarrones."
    ]
   },
   {
    "titulo": "Wok de arroz con pollo y verduras",
    "items": [
     [
      "calabacin",
      100
     ],
     [
      "zanahoria",
      50
     ],
     [
      "champinon",
      50
     ],
     [
      "soja",
      15
     ],
     [
      "pollo",
      115
     ],
     [
      "arroz",
      135
     ],
     [
      "aove",
      12
     ]
    ],
    "pasos": [
     "Cuece el arroz.",
     "Saltea en el aceite el pollo a tiras y luego la verdura en tiras finas, a fuego fuerte.",
     "Junta todo con la salsa de soja 2 minutos."
    ]
   },
   {
    "titulo": "Ñoquis con pavo, tomate y champiñones",
    "items": [
     [
      "champinon",
      100
     ],
     [
      "tom_triturado",
      150
     ],
     [
      "pavo",
      105
     ],
     [
      "noquis",
      260
     ],
     [
      "aove",
      15
     ]
    ],
    "pasos": [
     "Saltea los champiñones en el aceite.",
     "Añade el pavo a dados y después el tomate triturado; 10 min.",
     "Ñoquis 2-3 min en agua hirviendo (cuando flotan, fuera) y a la salsa. Pésalos tal cual salen del paquete."
    ]
   },
   {
    "titulo": "Burritos de pollo y arroz",
    "items": [
     [
      "tortilla_int",
      80
     ],
     [
      "calabacin",
      80
     ],
     [
      "cherry",
      50
     ],
     [
      "queso_batido",
      50
     ],
     [
      "pollo",
      90
     ],
     [
      "arroz",
      85
     ],
     [
      "aove",
      8
     ]
    ],
    "pasos": [
     "Pollo y calabacín a la plancha (el aceite aquí); mezcla con el arroz cocido.",
     "Salsa: el queso batido 0 % con pimentón, comino, ajo en polvo y sal.",
     "Rellena las 2 tortillas con el cherry a trozos y enrolla. Aguantan en tupper y van al micro."
    ]
   }
  ],
  "c4": [
   {
    "titulo": "Bandeja al horno: pollo, patata y calabacín",
    "items": [
     [
      "calabacin",
      150
     ],
     [
      "cherry",
      80
     ],
     [
      "pollo",
      105
     ],
     [
      "patata",
      570
     ],
     [
      "aove",
      14
     ]
    ],
    "pasos": [
     "Patata a gajos con el aceite, sal y especias: 25 min a 200 °C.",
     "Añade el pollo a trozos, el calabacín y los cherry: 15-20 min más."
    ]
   },
   {
    "titulo": "Salmón con arroz y espárragos",
    "items": [
     [
      "esparrago",
      200
     ],
     [
      "salmon",
      105
     ],
     [
      "arroz",
      130
     ],
     [
      "aove",
      3
     ]
    ],
    "pasos": [
     "Cuece el arroz.",
     "Salmón a la plancha 3-4 min por lado y espárragos en la misma sartén."
    ]
   },
   {
    "titulo": "Hamburguesa casera de ternera con boniato y ensalada",
    "items": [
     [
      "ensalada",
      80
     ],
     [
      "cherry",
      100
     ],
     [
      "ternera",
      140
     ],
     [
      "boniato",
      470
     ],
     [
      "aove",
      13
     ]
    ],
    "pasos": [
     "Pide en el Esclat que te piquen el filete de ternera, sal y especias, y forma la hamburguesa. La carne picada ya hecha no vale: lleva mucha más grasa.",
     "Boniato en bastones con el aceite: 30-35 min a 200 °C.",
     "Ensalada de lechuga y cherry (sin cebolla), con vinagre o limón."
    ]
   }
  ],
  "verduras": [
   [
    "Ensalada mixta",
    [
     [
      "ensalada",
      80
     ],
     [
      "tomate",
      80
     ],
     [
      "zanahoria",
      40
     ]
    ]
   ],
   [
    "Tomate y pepino",
    [
     [
      "tomate",
      120
     ],
     [
      "pepino",
      80
     ]
    ]
   ],
   [
    "Lechuga y zanahoria rallada",
    [
     [
      "ensalada",
      120
     ],
     [
      "zanahoria",
      80
     ]
    ]
   ],
   [
    "Champiñones salteados",
    [
     [
      "champinon",
      200
     ]
    ]
   ],
   [
    "Calabacín a la plancha",
    [
     [
      "calabacin",
      200
     ]
    ]
   ],
   [
    "Espárragos verdes a la plancha",
    [
     [
      "esparrago",
      200
     ]
    ]
   ],
   [
    "Verduras salteadas",
    [
     [
      "calabacin",
      80
     ],
     [
      "champinon",
      70
     ],
     [
      "zanahoria",
      50
     ]
    ]
   ],
   [
    "Judía verde",
    [
     [
      "judia_verde",
      200
     ]
    ]
   ],
   [
    "Brócoli",
    [
     [
      "brocoli",
      200
     ]
    ]
   ]
  ],
  "tortitas": [
   "crema_arroz",
   "avena",
   "pan_espelta",
   "arroz_inflado",
   "platano",
   "datiles"
  ]
 }
};
