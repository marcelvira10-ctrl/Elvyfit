/* Alimentos que el motor común no tiene todavía (referencia, ok:false). */
if (typeof ELVYFIT !== "undefined") {
  var AL = ELVYFIT.ALIMENTOS;
  AL.queso_fresco   = AL.queso_fresco   || { n:"Queso fresco batido 0%",  p:9.0,  c:4.0,  g:0.5,  crudo:false, ok:false, cat:"prote" };
  AL.espinaca       = AL.espinaca       || { n:"Espinacas",               p:2.9,  c:1.4,  g:0.4,  crudo:true,  ok:false, cat:"verdura" };
  AL.arroz_integral = AL.arroz_integral || { n:"Arroz integral",          p:7.5,  c:76.0, g:2.9,  crudo:true,  ok:false, cat:"carbo" };
}

var CLIENTE = {
  "nombre": "ÀLEX",
  "apellido": "Infante",
  "slug": "alex-infante",
  "clave": "alex_infante_plan_v1",
  "claveAntigua": "alex_infante_tracking_v0",
  "kcal": 2550,
  "peso": 122,
  "pasos": 17000,
  "ratios": {
    "p": 1.6,
    "g": 0.45
  },
  "soloEstos": [
    "arroz",
    "arroz_integral",
    "pasta",
    "patata",
    "boniato"
  ],
  "perfil": {
    "edad": 23,
    "altura": 182,
    "sexo": "hombre",
    "trabajo": 480,
    "gymDias": 5,
    "gymMin": 60,
    "deporte": "Fútbol sala",
    "deporteDias": 2,
    "deporteMin": 120
  },
  "entreno": {
    "detalle": "🔥 <b>RIR 1 en la primera serie, fallo en la segunda</b> · tempo 2-1-1-1 · ⏱️ 3 min en básicos, 2:30 en aislamientos · Viernes: 2 series por ejercicio (media sesión)",
    "tip": "🎬 Toca el ejercicio para ver el vídeo. Apunta peso, reps y RIR cada semana."
  },
  "extraCompra": [
    ["Omega 3", "2 cápsulas/día (14 cápsulas)"],
    ["Melatonina", "según necesites"]
  ],
  "historial": [
    {
      "fecha": "19 oct",
      "texto": "Fase 2.1: 2.050 kcal de lunes a sábado y 2.350 el domingo (refeed). Proteína 1,5 g/kg. 18.000 pasos."
    },
    {
      "fecha": "6 dic",
      "texto": "Fase 2.2 (v4): 2.550 kcal todos los días. Proteína 1,6 g/kg (195 g). Grasa 0,45 g/kg (55 g). Carbohidratos 319 g. Déficit de 700 kcal sobre gasto real. Nueva rutina Push/Pull/Pierna 5 días."
    }
  ],
  "dias": [
    {
      "dia": "LUN",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz", 90],
            ["pollo", 200],
            ["brocoli", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA PRE-GYM",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            ["salmon", 200],
            ["espinaca", 200],
            ["patata", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "MAR",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz_integral", 90],
            ["ternera", 200],
            ["calabacin", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA PRE-GYM",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA (FÚTBOL SALA)",
          "clase": "ct-purple",
          "items": [
            ["merluza", 200],
            ["espinaca", 200],
            ["patata", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "MIÉ",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz", 90],
            ["pavo", 200],
            ["brocoli", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA PRE-GYM",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            ["pollo", 200],
            ["espinaca", 200],
            ["boniato", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "JUE",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz_integral", 90],
            ["pollo", 200],
            ["calabacin", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA PRE-GYM",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA (FÚTBOL SALA)",
          "clase": "ct-purple",
          "items": [
            ["merluza", 200],
            ["espinaca", 200],
            ["patata", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "VIE",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz", 90],
            ["ternera", 200],
            ["brocoli", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA PRE-GYM",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            ["salmon", 200],
            ["espinaca", 200],
            ["boniato", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "SÁB",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz", 90],
            ["pavo", 200],
            ["calabacin", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            ["pavo", 200],
            ["espinaca", 200],
            ["patata", 100],
            ["aove", 5]
          ]
        }
      ]
    },
    {
      "dia": "DOM",
      "comidas": [
        {
          "titulo": "🌅 C1 — DESAYUNO",
          "clase": "ct-orange",
          "items": [
            ["huevo", 120],
            ["claras", 150],
            ["pan_espelta", 55],
            ["aguacate", 70],
            ["arandanos", 50]
          ]
        },
        {
          "titulo": "🍽️ C2 — COMIDA",
          "clase": "ct-green",
          "items": [
            ["arroz_integral", 90],
            ["pollo", 200],
            ["brocoli", 150],
            ["aove", 7]
          ]
        },
        {
          "titulo": "💪 C3 — MERIENDA",
          "clase": "ct-blue",
          "items": [
            ["isolate", 40],
            ["platano", 130],
            ["crema_arroz", 30],
            ["creatina", 5]
          ]
        },
        {
          "titulo": "🌙 C4 — CENA",
          "clase": "ct-purple",
          "items": [
            ["merluza", 200],
            ["espinaca", 200],
            ["boniato", 100],
            ["aove", 5]
          ]
        }
      ]
    }
  ],
  "rutina": [
    {
      "id": "D1",
      "emoji": "🔵",
      "color": "#6fd0ff",
      "cc": "#6fd0ff",
      "chip": "D1 · Push",
      "titulo": "LUNES — PUSH · PECHO · HOMBRO · TRÍCEPS + ABS",
      "ejercicios": [
        {
          "nombre": "Press superior inclinado mancuernas",
          "series": 3,
          "reps": ["8","10","12"],
          "video": "https://youtube.com/shorts/CQNf8D024uI"
        },
        {
          "nombre": "Press máquina pecho plano",
          "series": 3,
          "reps": ["6","8","10"],
          "video": "https://youtube.com/shorts/A7hGOJQTpq0"
        },
        {
          "nombre": "Pec Deck",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/rfVptEGJOsU"
        },
        {
          "nombre": "Press militar máquina",
          "series": 3,
          "reps": ["6","8","8"],
          "video": "https://youtube.com/shorts/1UzJs7-v4Hk"
        },
        {
          "nombre": "Elevaciones laterales mancuernas",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/QgpNsybiDoE"
        },
        {
          "nombre": "Extensión tríceps polea barra recta",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/ZRmZSdrir5I"
        },
        {
          "nombre": "Tríceps katana unilateral",
          "series": 3,
          "reps": ["12","10","10"],
          "video": "https://www.youtube.com/results?search_query=triceps+katana+polea+unilateral+tutorial"
        },
        {
          "nombre": "Crunch abdominales en máquina",
          "series": 3,
          "reps": ["12","10","10"],
          "video": "https://youtube.com/shorts/9UA6L8ADUfI"
        },
        {
          "nombre": "Oblicuo de lado colgado en barra",
          "series": 2,
          "reps": ["10","10"],
          "video": "https://youtube.com/shorts/XDk_-I6OrcI"
        }
      ]
    },
    {
      "id": "D2",
      "emoji": "🔴",
      "color": "#ff6b6b",
      "cc": "#ff6b6b",
      "chip": "D2 · Pull",
      "titulo": "MARTES — PULL · ESPALDA · BÍCEPS",
      "ejercicios": [
        {
          "nombre": "Jalón al pecho agarre prono",
          "series": 3,
          "reps": ["6","8","10"],
          "video": "https://youtube.com/shorts/ON-RH5nYzcU"
        },
        {
          "nombre": "Remo unilateral en polea con banco",
          "series": 3,
          "reps": ["6","8","10"],
          "video": "https://www.youtube.com/results?search_query=remo+unilateral+polea+banco+espalda+tutorial"
        },
        {
          "nombre": "Jalón al pecho agarre cerrado",
          "series": 3,
          "reps": ["8","10","10"],
          "video": "https://youtube.com/shorts/mtyPkNukKKE"
        },
        {
          "nombre": "Pullover en polea",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/0CMRVXlo80c"
        },
        {
          "nombre": "Curl predicador máquina",
          "series": 3,
          "reps": ["8","10","10"],
          "video": "https://youtube.com/shorts/zk8JJELT6dE"
        },
        {
          "nombre": "Curl martillo mancuernas",
          "series": 3,
          "reps": ["8","10","10"],
          "video": "https://youtube.com/shorts/pYziGLf2EsA"
        }
      ]
    },
    {
      "id": "D3",
      "emoji": "🟢",
      "color": "#4caf50",
      "cc": "#4caf50",
      "chip": "D3 · Pierna",
      "titulo": "MIÉRCOLES — PIERNA COMPLETA + ABS",
      "ejercicios": [
        {
          "nombre": "Sentadilla Hack en máquina",
          "series": 3,
          "reps": ["6","8","10"],
          "video": "https://youtube.com/shorts/Gmq0SBcaZz4"
        },
        {
          "nombre": "Prensa inclinada",
          "series": 3,
          "reps": ["8","10","12"],
          "video": "https://youtube.com/shorts/B2T2F2pa-co"
        },
        {
          "nombre": "Sentadilla búlgara",
          "series": 3,
          "reps": ["10","12","12"],
          "video": "https://youtube.com/shorts/I8Qlppfsf6A"
        },
        {
          "nombre": "Extensión de cuádriceps en máquina",
          "series": 3,
          "reps": ["10","12","15"],
          "video": "https://youtube.com/shorts/lUaVtil2FHc"
        },
        {
          "nombre": "Curl femoral sentado",
          "series": 3,
          "reps": ["8","10","12"],
          "video": "https://youtube.com/shorts/p1jzT2MUGvk"
        },
        {
          "nombre": "Abductor en máquina",
          "series": 3,
          "reps": ["12","12","15"],
          "video": "https://www.youtube.com/results?search_query=abductor+maquina+tutorial"
        },
        {
          "nombre": "Aductor en máquina",
          "series": 3,
          "reps": ["12","12","15"],
          "video": "https://www.youtube.com/results?search_query=aductor+maquina+tutorial"
        },
        {
          "nombre": "Gemelo en máquina sentado",
          "series": 3,
          "reps": ["15","12","10"],
          "video": "https://youtube.com/shorts/mwqmUDZINrQ"
        },
        {
          "nombre": "Crunch abdominales en máquina",
          "series": 3,
          "reps": ["12","10","10"],
          "video": "https://youtube.com/shorts/9UA6L8ADUfI"
        },
        {
          "nombre": "Oblicuo de lado colgado en barra",
          "series": 2,
          "reps": ["10","10"],
          "video": "https://youtube.com/shorts/XDk_-I6OrcI"
        }
      ]
    },
    {
      "id": "D4",
      "emoji": "🟣",
      "color": "#b39ddb",
      "cc": "#b39ddb",
      "chip": "D4 · Push",
      "titulo": "JUEVES — PUSH · PECHO · HOMBRO · TRÍCEPS + ABS",
      "ejercicios": [
        {
          "nombre": "Press inclinado en multipower",
          "series": 3,
          "reps": ["6","8","8"],
          "video": "https://youtube.com/shorts/EXTwFezH_tQ"
        },
        {
          "nombre": "Cruces en polea baja pecho inferior",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/JZ6oKKEY2NY"
        },
        {
          "nombre": "Press militar con mancuernas",
          "series": 3,
          "reps": ["6","8","10"],
          "video": "https://youtube.com/shorts/cNBXWUd9e_8"
        },
        {
          "nombre": "Elevación lateral unilateral en polea",
          "series": 3,
          "reps": ["8","10","10"],
          "video": "https://youtube.com/shorts/YnKUoDiszTY"
        },
        {
          "nombre": "Pájaros en polea unilateral hombro posterior",
          "series": 3,
          "reps": ["8","10","12"],
          "video": "https://www.youtube.com/results?search_query=pajaros+polea+unilateral+hombro+posterior+tutorial"
        },
        {
          "nombre": "Extensión tríceps por encima cabeza unilateral polea",
          "series": 3,
          "reps": ["10","10","12"],
          "video": "https://youtube.com/shorts/HNH6a33SZB0"
        },
        {
          "nombre": "Crunch abdominales en máquina",
          "series": 3,
          "reps": ["12","10","10"],
          "video": "https://youtube.com/shorts/9UA6L8ADUfI"
        },
        {
          "nombre": "Oblicuo de lado colgado en barra",
          "series": 2,
          "reps": ["10","10"],
          "video": "https://youtube.com/shorts/XDk_-I6OrcI"
        }
      ]
    },
    {
      "id": "D5",
      "emoji": "🟠",
      "color": "#ffb74d",
      "cc": "#ffb74d",
      "chip": "D5 · Pull ½",
      "titulo": "VIERNES — PULL MEDIA SESIÓN · ESPALDA · BÍCEPS + ABS",
      "esMedia": true,
      "ejercicios": [
        {
          "nombre": "Jalón en máquina unilateral",
          "series": 2,
          "reps": ["8","10"],
          "video": "https://youtube.com/shorts/X5e1dC0bRIk"
        },
        {
          "nombre": "Remo bajo máquina",
          "series": 2,
          "reps": ["8","10"],
          "video": "https://www.youtube.com/results?search_query=remo+bajo+maquina+espalda+tutorial"
        },
        {
          "nombre": "Curl predicador máquina codos apoyados",
          "series": 2,
          "reps": ["8","10"],
          "video": "https://youtube.com/shorts/zk8JJELT6dE"
        },
        {
          "nombre": "Curl de bíceps en polea arriba unilateral",
          "series": 2,
          "reps": ["8","10"],
          "video": "https://www.youtube.com/results?search_query=curl+biceps+polea+alta+unilateral+tutorial"
        },
        {
          "nombre": "Crunch abdominales en máquina",
          "series": 2,
          "reps": ["12","10"],
          "video": "https://youtube.com/shorts/9UA6L8ADUfI"
        },
        {
          "nombre": "Oblicuo de lado colgado en barra",
          "series": 2,
          "reps": ["10","10"],
          "video": "https://youtube.com/shorts/XDk_-I6OrcI"
        }
      ]
    }
  ],
  "progreso": {},
  "ajuste": {},
  "ficha": {
    "objetivo": "Pérdida de grasa + ganancia muscular (recomposición)",
    "fase": "Déficit calórico 700 kcal · Proteína alta 1,6 g/kg",
    "resumen": "Alex, 23 años, 182 cm, 122 kg. Trabaja físicamente 8 horas al día. Futsal martes y jueves, entreno funcional lunes. 17.000 pasos diarios. Push/Pull/Pierna 5 días de gym.",
    "pasos": "17.000 pasos/día",
    "agua": "3,5 L/día",
    "suplementos": "Isolate 40 g/día · Creatina 5 g/día · Omega 3 2 cáp./día · Melatonina según necesidad",
    "habitos": "4 comidas al día · Meal prep tuppers · Mercadona + Bonpreu · Microondas en el trabajo",
    "objetivos": "−0,5 a −0,8 kg/semana durante las primeras 12 semanas",
    "notas": "Lesión de pulgar recuperada. No fuma. Cerveza los fines de semana (1). Estrés 7/10. Duerme 6-7h. Instagram: Alexinfante13"
  }
};
