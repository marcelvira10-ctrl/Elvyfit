/* ============================================================
   datos-jan-estevez.js — Jan Estévez Tort (Elvyfit)
   Plan de inicio 30/12/2026 · 2.400 kcal · P 1,6 g/kg · G 0,6 g/kg
   Comidas con "libre:true": comida libre. Sus items son la referencia
   de kcal que reserva el día; no salen en la compra.
   ============================================================ */
/* Alimentos que el motor común no tiene todavía (referencia, ok:false). */
if (typeof ELVYFIT !== "undefined") {
  var AL = ELVYFIT.ALIMENTOS;
  AL.noquis = AL.noquis || { n:"Ñoquis de patata", p:4.5, c:37.5, g:0.4, crudo:false, ok:false, cat:"carbo" };
  AL.tortilla_int = AL.tortilla_int || { n:"Tortillas de trigo integrales", p:9.5, c:48.0, g:7.5, crudo:false, ok:false, cat:"carbo" };
  AL.cebolla = AL.cebolla || { n:"Cebolla", p:1.2, c:6.0, g:0.1, crudo:true, ok:false, cat:"verdura" };
  AL.soja = AL.soja || { n:"Salsa de soja", p:8.0, c:5.0, g:0.0, crudo:false, ok:false, cat:"otros" };
  AL.esparrago = AL.esparrago || { n:"Espárragos verdes", p:2.2, c:2.0, g:0.2, crudo:true, ok:false, cat:"verdura" };
  AL.arroz_inflado = AL.arroz_inflado || { n:"Arroz inflado", p:6.0, c:84.0, g:1.5, crudo:false, ok:false, cat:"carbo" };
  AL.lomo_cerdo = AL.lomo_cerdo || { n:"Cinta de lomo de cerdo", p:21.0, c:0.0, g:5.0, crudo:true, ok:false, cat:"prote" };
  AL.pavo_loncha = AL.pavo_loncha || { n:"Pechuga de pavo en lonchas", p:17.0, c:1.0, g:0.8, crudo:false, ok:false, cat:"prote" };
  AL.atun = AL.atun || { n:"Atún al natural", p:25.0, c:0.0, g:1.0, crudo:false, ok:false, cat:"prote" };
}

var CLIENTE = {
 "nombre": "JAN",
 "apellido": "Estévez Tort",
 "slug": "jan-estevez",
 "clave": "jan_estevez_plan_v1",
 "kcal": 2400,
 "peso": 86.6,
 "pasos": 11500,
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
  "pollo": "Pechuga de pollo fileteada (Mercadona)",
  "pavo": "Solomillo de pavo (Mercadona)",
  "ternera": "Filetes de ternera blanca (Mercadona)",
  "lomo_cerdo": "Cinta de lomo de cerdo en filetes (Mercadona · sin la grasa del borde)",
  "tortas_arroz": "Tortitas de arroz (Hacendado · las normales)",
  "crema_arroz": "Crema de arroz (harina de arroz Hacendado · con agua)",
  "manzana": "Manzana",
  "aove": "Aceite de oliva virgen extra (medido con cuchara)",
  "creatina": "Creatina monohidrato (la que ya tomas)",
  "arroz": "Arroz blanco",
  "patata": "Patata",
  "boniato": "Boniato",
  "pasta": "Pasta integral",
  "brocoli": "Brócoli",
  "judia_verde": "Judía verde",
  "calabacin": "Calabacín",
  "pimiento": "Pimiento rojo y verde",
  "pan_espelta": "Pan de espelta 100% integral",
  "huevo": "Huevo entero",
  "claras": "Claras de huevo (brick Hacendado)",
  "aguacate": "Aguacate (medio)",
  "noquis": "Ñoquis de patata (Hacendado)",
  "tortilla_int": "Tortillas de trigo integrales (Hacendado)",
  "cebolla": "Cebolla",
  "soja": "Salsa de soja",
  "esparrago": "Espárragos verdes",
  "arroz_inflado": "Arroz inflado sin azúcar",
  "ensalada": "Lechuga o mezcla de ensalada",
  "tomate": "Tomate",
  "pepino": "Pepino",
  "zanahoria": "Zanahoria",
  "cherry": "Tomate cherry",
  "tom_triturado": "Tomate triturado (Hacendado)",
  "champinon": "Champiñones",
  "queso_batido": "Queso fresco batido 0 % (Hacendado)",
  "avena": "Copos de avena",
  "datiles": "Dátiles (sin hueso)",
  "platano": "Plátano (pelado)",
  "pavo_loncha": "Pechuga de pavo en lonchas (90 % de carne o más)",
  "atun": "Atún al natural (lata, escurrido)",
  "leche": "Leche entera",
  "merluza": "Merluza (lomos o filetes · fresca o congelada)",
  "salmon": "Salmón fresco"
 },
 "progreso": {},
 "perfil": {
  "edad": 21,
  "altura": 177,
  "sexo": "hombre",
  "trabajo": 60,
  "gymDias": 5,
  "gymMin": 60,
  "deporte": "escaleras 30 min L-V + grappling 2 h VIE",
  "deporteDias": 5,
  "deporteMin": 54
 },
 "entreno": {
  "detalle": "🔥 1ª serie a <b>6-8 reps</b> y las siguientes a <b>8-10 reps</b>, bajando un 10 % el peso · <b>RIR 0</b> · ritmo 2-1-1-1 (2 s bajada, 1 s pausa, 1 s subida, 1 s contracción) · ⏱️ <b>3 min de descanso</b> (a los 2:45 ya estás colocado en la máquina)",
  "tip": "🎬 Toca «Ver vídeo» para ver cómo se hace. Apunta kg y reps de cada serie en Progreso."
 },
 "extraCompra": [
  [
   "Si haces la opción B del desayuno (por día)",
   "75 g avena · 300 ml leche entera · 1 plátano · 150 g queso fresco batido 0 %"
  ],
  [
   "Si haces la opción B de la merienda (por día)",
   "2 latas pequeñas de atún al natural (112 g escurrido) · 70 g tortitas · 1 manzana"
  ],
  [
   "Si haces la opción C de la merienda (por día)",
   "250 g queso fresco batido 0 % · 75 g avena · 1 manzana"
  ]
 ],
 "historial": [],
 "ajuste": {},
 "renombres": {},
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
  ]
 },
 "rutina": [
  {
   "id": "LUN",
   "emoji": "🔴",
   "color": "#ff6b6b",
   "cc": "#ff6b6b",
   "chip": "LUN · Espalda",
   "titulo": "LUNES — ESPALDA · BÍCEPS + ABS",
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
     "nombre": "Jalón al pecho agarre cerrado",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/mtyPkNukKKE"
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
     "nombre": "Curl predicador en máquina",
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
     "video": "https://youtube.com/shorts/pYziGLf2EsA",
     "nota": "⚡ Superserie con el crunch en máquina: acabas la serie de martillo y sin descanso haces la de abdominales. Luego los 3 min."
    },
    {
     "nombre": "Crunch abdominal en máquina (superserie)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/9UA6L8ADUfI",
     "nota": "⚡ Va pegado al curl martillo, sin descanso entre los dos."
    }
   ]
  },
  {
   "id": "MAR",
   "emoji": "🔵",
   "color": "#6fd0ff",
   "cc": "#6fd0ff",
   "chip": "MAR · Pecho",
   "titulo": "MARTES — PECHO · HOMBRO · TRÍCEPS",
   "ejercicios": [
    {
     "nombre": "Press inclinado en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/MlLOzsUSZZg"
    },
    {
     "nombre": "Press máquina pecho plano",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/A7hGOJQTpq0"
    },
    {
     "nombre": "Peck deck (aperturas pecho)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/rfVptEGJOsU"
    },
    {
     "nombre": "Elevaciones laterales con mancuernas",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/QgpNsybiDoE",
     "descanso": "2:30"
    },
    {
     "nombre": "Extensión de tríceps en polea con barra recta",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/jDEmN9FwS1U"
    },
    {
     "nombre": "Tríceps katana unilateral en polea",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/HNH6a33SZB0"
    }
   ]
  },
  {
   "id": "MIE",
   "emoji": "🦵",
   "color": "#ffd166",
   "cc": "#ffd166",
   "chip": "MIÉ · Pierna",
   "titulo": "MIÉRCOLES — PIERNA COMPLETA",
   "ejercicios": [
    {
     "nombre": "Sentadilla hack en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/Gmq0SBcaZz4"
    },
    {
     "nombre": "Prensa de piernas",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/B2T2F2pa-co"
    },
    {
     "nombre": "Extensión de cuádriceps en máquina",
     "reps": [
      "6-8",
      "8-10",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/lUaVtil2FHc",
     "nota": "🦵 Aquí son 3 series: la pierna solo la entrenas una vez por semana."
    },
    {
     "nombre": "Curl femoral sentado en máquina",
     "reps": [
      "6-8",
      "8-10",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/p1jzT2MUGvk",
     "nota": "🦵 Aquí también son 3 series."
    },
    {
     "nombre": "Abductor en máquina (triserie 1/3)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/-8GDbWX1MQo",
     "nota": "⚡ TRISERIE: abductor → aductor → gemelo sentado, seguidos y sin descanso entre ellos. Al acabar el gemelo, los 3 min y vuelves a empezar."
    },
    {
     "nombre": "Aductor en máquina (triserie 2/3)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/_9aRtyNy4Ik",
     "nota": "⚡ TRISERIE: va justo después del abductor, sin descanso. Luego el gemelo."
    },
    {
     "nombre": "Gemelo sentado en máquina (triserie 3/3)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/mwqmUDZINrQ",
     "nota": "⚡ TRISERIE: cierra la triserie. Ahora sí, 3 min de descanso."
    }
   ]
  },
  {
   "id": "JUE",
   "emoji": "🟣",
   "color": "#b39ddb",
   "cc": "#b39ddb",
   "chip": "JUE · Espalda",
   "titulo": "JUEVES — ESPALDA · HOMBRO POSTERIOR · BÍCEPS + ABS",
   "ejercicios": [
    {
     "nombre": "Remo en máquina convergente (Hammer Strength)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/gGsRlXt2E00"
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
     "nombre": "Remo alto en máquina (codos abiertos)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/zuxubd8oEmA"
    },
    {
     "nombre": "Pájaros en máquina (Pec Deck invertido)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/Sws1EXvDTYU",
     "descanso": "2:30"
    },
    {
     "nombre": "Curl mancuernas (banco inclinado atrás)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/P_GrfYPwPPA"
    },
    {
     "nombre": "Curl de bíceps en polea arriba unilateral",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/7kLT9OxHyw0",
     "nota": "⚡ Superserie con el crunch en máquina: acabas el curl (los dos brazos) y sin descanso haces la de abdominales. Luego los 3 min."
    },
    {
     "nombre": "Crunch abdominal en máquina (superserie)",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/9UA6L8ADUfI",
     "nota": "⚡ Va pegado al curl en polea, sin descanso entre los dos."
    }
   ]
  },
  {
   "id": "VIE",
   "emoji": "🟠",
   "color": "#ffb84d",
   "cc": "#ffb84d",
   "chip": "VIE · Pecho",
   "titulo": "VIERNES — PECHO · HOMBRO · TRÍCEPS",
   "ejercicios": [
    {
     "nombre": "Press inclinado con mancuernas",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/CQNf8D024uI"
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
     "nombre": "Cruces en polea baja",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/JZ6oKKEY2NY"
    },
    {
     "nombre": "Elevación lateral unilateral en polea",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/YnKUoDiszTY",
     "descanso": "2:30"
    },
    {
     "nombre": "Press francés en máquina",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/g636hZa106A"
    },
    {
     "nombre": "Extensión de tríceps en polea unilateral",
     "reps": [
      "6-8",
      "8-10"
     ],
     "video": "https://youtube.com/shorts/hip11n3QXzU"
    }
   ]
  }
 ],
 "dias": [
  {
   "dia": "LUN",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO",
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🥗 C2 — COMIDA (DESPUÉS DEL GYM)",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       125
      ],
      [
       "arroz",
       115
      ],
      [
       "brocoli",
       200
      ],
      [
       "aove",
       8
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (TUPPER, 18:00)",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "merluza",
       125
      ],
      [
       "patata",
       520
      ],
      [
       "judia_verde",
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
   "dia": "MAR",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO",
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🥗 C2 — COMIDA (DESPUÉS DEL GYM)",
     "clase": "ct-yellow",
     "items": [
      [
       "ternera",
       110
      ],
      [
       "pasta",
       125
      ],
      [
       "calabacin",
       200
      ],
      [
       "aove",
       8
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (TUPPER, 18:00)",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "pavo",
       110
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
       8
      ]
     ]
    }
   ]
  },
  {
   "dia": "MIÉ",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO",
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🥗 C2 — COMIDA (DESPUÉS DEL GYM)",
     "clase": "ct-yellow",
     "items": [
      [
       "pavo",
       125
      ],
      [
       "arroz",
       125
      ],
      [
       "pimiento",
       200
      ],
      [
       "aove",
       4
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (TUPPER, 18:00)",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "salmon",
       125
      ],
      [
       "patata",
       450
      ],
      [
       "judia_verde",
       200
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
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🥗 C2 — COMIDA (DESPUÉS DEL GYM)",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       110
      ],
      [
       "pasta",
       135
      ],
      [
       "champinon",
       200
      ],
      [
       "aove",
       7
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (TUPPER, 18:00)",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "ternera",
       110
      ],
      [
       "boniato",
       490
      ],
      [
       "ensalada",
       200
      ],
      [
       "aove",
       7
      ]
     ]
    }
   ]
  },
  {
   "dia": "VIE",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO",
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🥗 C2 — COMIDA (DESPUÉS DEL GYM)",
     "clase": "ct-yellow",
     "items": [
      [
       "ternera",
       125
      ],
      [
       "arroz",
       115
      ],
      [
       "brocoli",
       200
      ],
      [
       "aove",
       7
      ]
     ]
    },
    {
     "titulo": "🍎 C3 — MERIENDA (TUPPER, 18:00)",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "pollo",
       125
      ],
      [
       "patata",
       505
      ],
      [
       "pimiento",
       200
      ],
      [
       "aove",
       7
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
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🍔 C2 — COMIDA LIBRE",
     "clase": "ct-yellow",
     "items": [
      [
       "pollo",
       130
      ],
      [
       "arroz",
       120
      ],
      [
       "ensalada",
       200
      ],
      [
       "aove",
       7
      ]
     ],
     "libre": true
    },
    {
     "titulo": "🍎 C3 — MERIENDA",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🍔 C4 — CENA LIBRE",
     "clase": "ct-purple",
     "items": [
      [
       "ternera",
       130
      ],
      [
       "patata",
       505
      ],
      [
       "pimiento",
       200
      ],
      [
       "aove",
       7
      ]
     ],
     "libre": true
    }
   ]
  },
  {
   "dia": "DOM",
   "comidas": [
    {
     "titulo": "🍳 C1 — DESAYUNO",
     "clase": "ct-orange",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "huevo",
       120
      ],
      [
       "tomate",
       100
      ],
      [
       "aove",
       5
      ],
      [
       "platano",
       120
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · batido rápido (si vas con prisa)",
      "items": [
       [
        "avena",
        75
       ],
       [
        "leche",
        300
       ],
       [
        "platano",
        120
       ],
       [
        "queso_batido",
        150
       ]
      ],
      "nota": "Todo a la batidora: 2 minutos. Mismas kcal que la opción A y casi la misma proteína; el total del día no cambia."
     }
    },
    {
     "titulo": "🍔 C2 — COMIDA LIBRE",
     "clase": "ct-yellow",
     "items": [
      [
       "pavo",
       110
      ],
      [
       "pasta",
       135
      ],
      [
       "calabacin",
       200
      ],
      [
       "aove",
       8
      ]
     ],
     "libre": true
    },
    {
     "titulo": "🍎 C3 — MERIENDA",
     "clase": "ct-green",
     "items": [
      [
       "pan_espelta",
       110
      ],
      [
       "pavo_loncha",
       120
      ],
      [
       "manzana",
       200
      ],
      [
       "creatina",
       5
      ]
     ],
     "opcionB": {
      "titulo": "Opción B · atún con tortitas de arroz",
      "items": [
       [
        "atun",
        112
       ],
       [
        "tortas_arroz",
        70
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "2 latas pequeñas de atún al natural, escurridas. No necesita nevera: la mejor para los días que pasas muchas horas fuera."
     },
     "opcionC": {
      "titulo": "Opción C · bol de queso batido y avena",
      "items": [
       [
        "queso_batido",
        250
       ],
       [
        "avena",
        75
       ],
       [
        "manzana",
        200
       ]
      ],
      "nota": "Déjalo hecho la noche antes en un tarro. Necesita nevera o una bolsa con frío: ideal si meriendas en casa o el finde."
     }
    },
    {
     "titulo": "🌙 C4 — CENA",
     "clase": "ct-purple",
     "items": [
      [
       "merluza",
       110
      ],
      [
       "patata",
       575
      ],
      [
       "ensalada",
       200
      ],
      [
       "aove",
       8
      ]
     ]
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
      "pimiento",
      50
     ],
     [
      "tom_triturado",
      150
     ],
     [
      "ternera",
      120
     ],
     [
      "pasta",
      125
     ],
     [
      "aove",
      5
     ]
    ],
    "pasos": [
     "Cuece los macarrones (pésalos en crudo).",
     "Sofrito: cebolla y pimiento picados en el aceite a fuego medio 8-10 min, añade el tomate triturado, sal y orégano, 10 min más.",
     "La ternera a trozos pequeños, vuelta y vuelta en la sartén y a la salsa. Mezcla con los macarrones."
    ]
   },
   {
    "titulo": "Wok de arroz con pollo y verduras",
    "items": [
     [
      "pimiento",
      100
     ],
     [
      "calabacin",
      100
     ],
     [
      "zanahoria",
      50
     ],
     [
      "soja",
      15
     ],
     [
      "pollo",
      140
     ],
     [
      "arroz",
      105
     ],
     [
      "aove",
      8
     ]
    ],
    "pasos": [
     "Cuece el arroz.",
     "Saltea en el aceite el pollo a tiras y luego la verdura en tiras finas, fuego fuerte.",
     "Junta todo con la salsa de soja 2 minutos."
    ]
   },
   {
    "titulo": "Ñoquis con pavo, tomate y champiñones",
    "items": [
     [
      "cebolla",
      50
     ],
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
      125
     ],
     [
      "noquis",
      210
     ],
     [
      "aove",
      10
     ]
    ],
    "pasos": [
     "Sofríe la cebolla y los champiñones en el aceite.",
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
      "pimiento",
      80
     ],
     [
      "cebolla",
      50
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
      115
     ],
     [
      "arroz",
      55
     ],
     [
      "aove",
      3
     ]
    ],
    "pasos": [
     "Pollo y verdura a la plancha (el aceite aquí); mezcla con el arroz cocido.",
     "Salsa: el queso batido 0 % con pimentón, comino, ajo en polvo y sal.",
     "Rellena las 2 tortillas y enrolla. Aguantan en tupper y van al micro."
    ]
   }
  ],
  "c4": [
   {
    "titulo": "Bandeja al horno: pollo, patata y pimientos",
    "items": [
     [
      "pimiento",
      150
     ],
     [
      "cebolla",
      80
     ],
     [
      "pollo",
      110
     ],
     [
      "patata",
      500
     ],
     [
      "aove",
      9
     ]
    ],
    "pasos": [
     "Patata a gajos con el aceite, sal y especias: 25 min a 200 °C.",
     "Añade el pollo a trozos, el pimiento y la cebolla: 15-20 min más."
    ]
   },
   {
    "titulo": "Lomo con arroz y verduras salteadas",
    "items": [
     [
      "calabacin",
      100
     ],
     [
      "champinon",
      100
     ],
     [
      "pimiento",
      50
     ],
     [
      "lomo_cerdo",
      100
     ],
     [
      "arroz",
      125
     ],
     [
      "aove",
      5
     ]
    ],
    "pasos": [
     "Cuece el arroz.",
     "Lomo a la plancha y verduras salteadas con el aceite. Todo junto."
    ]
   },
   {
    "titulo": "Hamburguesa casera de ternera con boniato al horno y ensalada",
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
      "cebolla",
      30
     ],
     [
      "ternera",
      135
     ],
     [
      "boniato",
      450
     ],
     [
      "aove",
      7
     ]
    ],
    "pasos": [
     "Pica en casa el filete de ternera (o pide que te lo piquen), sal y especias, y forma la hamburguesa. La carne picada ya hecha del súper no vale: lleva mucha más grasa.",
     "Boniato en bastones con el aceite: 30-35 min a 200 °C.",
     "Ensalada con lechuga, cherry y cebolla, con vinagre o limón."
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
      "pepino",
      40
     ],
     [
      "zanahoria",
      40
     ]
    ]
   ],
   [
    "Ensalada de tomate y cebolla",
    [
     [
      "tomate",
      170
     ],
     [
      "cebolla",
      30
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
    "Pimientos asados",
    [
     [
      "pimiento",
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
      70
     ],
     [
      "pimiento",
      70
     ],
     [
      "champinon",
      60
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
  ]
 },
 "ficha": {
  "objetivo": "Recomposición corporal (perder grasa y ganar músculo)",
  "fase": "Inicio · déficit de 400 kcal",
  "inicio": "30 dic 2026",
  "meta": "def",
  "resumen": "21 años, 1,77 m, 86,6 kg. Estudiante en prácticas (3 h al día), sentado casi todo el día y clase por la tarde. Lleva bastante tiempo entrenando y ya ha tenido coach. Grappling 2 h los viernes.",
  "pasos": "10-12 k (L, X, J, V) · 7 k mar · 15 k finde",
  "agua": "2,5 L",
  "gastoNota": "El deporte junta las escaleras (30 min × 5 días) y el grappling (2 h el viernes): 270 min a la semana, o sea 5 × 54.",
  "suplementos": [
   "Creatina monohidrato: 5 g al día (C3; ya la tomaba)"
  ],
  "habitos": [
   [
    "Sueño",
    "8 h"
   ],
   [
    "Estrés",
    "bien"
   ],
   [
    "Alcohol",
    "no"
   ],
   [
    "Tabaco",
    "no"
   ],
   [
    "Se levanta",
    "7:00"
   ]
  ],
  "objetivos": [
   "Bajar unos 0,3 kg por semana sin perder fuerza",
   "Subir cargas cada semana (sobrecarga progresiva)",
   "Subir de 7.000 a 10.000-12.000 pasos entre semana y 15.000 el finde"
  ],
  "notas": [
   "Sin proteína en polvo: toda la proteína sale de la comida",
   "Sin lesiones, enfermedades ni alergias; come de todo",
   "3 comidas libres, todas en fin de semana: sábado comida y cena, domingo comida",
   "Espalda lunes y jueves para llegar al grappling del viernes sin el agarre fundido"
  ],
  "hitos": [
   {
    "fecha": "30 dic 2026",
    "texto": "Plan de inicio: 2.400 kcal, 5 días de gym (pierna el miércoles), escaleras y grappling"
   }
  ]
 }
};
