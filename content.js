// Actividades didácticas adaptadas a los 9 PDF compartidos en Drive y los 2 PDF de Navidad.
// Conserva identificadores anteriores para no perder el progreso del alumnado.
const CONTENT = {
  "status": "course",
  "title": "Português a tu ritmo · Temário A1 de clase",
  "subtitle": "Adaptación didáctica basada en 9 documentos del curso",
  "sources": [
    "PRIMEIROS PASSOS EM PORTUGUE-S.pdf",
    "artigos- ge-nero- nu-mero A1.pdf",
    "CONTRAC-O-ES DE PREPOSIC-O-ES COM ARTIGOS DEFINIDOS A1.pdf",
    "PRESENTE VERBOS IRREGULARES.pdf",
    "AS HORAS.pdf",
    "PAI-SES (COM E SEM ARTIGOS).pdf",
    "falsos amigos A1.pdf",
    "Vocabula-rio DIA DAS BRUXAS-PA-O POR DEUS A1.pdf",
    "A RECICLAGEM.pdf",
    "O NATAL EM PORTUGAL.pdf",
    "DEFINIC-O-ES VOCABULA-RIO NATAL A1.pdf"
  ],
  "topics": [
    {
      "id": "primeiros",
      "title": "Primeiros passos",
      "subtitle": "Presentarse, saludar y conversar en clase",
      "icon": "👋",
      "source": "PRIMEIROS PASSOS EM PORTUGUE-S.pdf",
      "guide": [
        "Saluda según el momento: bom dia, boa tarde o boa noite.",
        "Para pedir que repitan: Pode repetir, por favor? (formal) o Podes repetir? (informal).",
        "Cuando das las gracias: normalmente obrigado si habla un hombre, obrigada si habla una mujer.",
        "En Portugal es común usar tu con familiares y personas de confianza; el tratamiento formal requiere atención al contexto."
      ]
    },
    {
      "id": "artigos",
      "title": "Artigos definidos e indefinidos",
      "subtitle": "O, a, os, as · um, uma, uns, umas",
      "icon": "📘",
      "source": "artigos- ge-nero- nu-mero A1.pdf",
      "guide": [
        "Los artículos definidos son o / a / os / as: masculino y femenino, singular y plural.",
        "Los artículos indefinidos son um / uma / uns / umas.",
        "El artículo concuerda con el sustantivo en género y número.",
        "Atención: el artículo de una palabra portuguesa no siempre coincide con el español."
      ]
    },
    {
      "id": "genero",
      "title": "Masculino e feminino",
      "subtitle": "Género de los nombres y los adjetivos",
      "icon": "🧩",
      "source": "artigos- ge-nero- nu-mero A1.pdf",
      "guide": [
        "A menudo -o cambia a -a: aluno → aluna.",
        "Algunas palabras terminadas en -e no cambian: o estudante / a estudante.",
        "Algunos pares son distintos: homem / mulher, pai / mãe, irmão / irmã.",
        "Aprende el nombre con su artículo para fijar su género."
      ]
    },
    {
      "id": "plural",
      "title": "Singular e plural",
      "subtitle": "Transformar nombres y artículos",
      "icon": "🔤",
      "source": "artigos- ge-nero- nu-mero A1.pdf",
      "guide": [
        "La forma más habitual añade -s: casa → casas.",
        "Las palabras acabadas en -r suelen añadir -es: mulher → mulheres.",
        "Las terminaciones en -ão tienen plurales distintos: -ãos, -ães, -ões.",
        "Las palabras acabadas en -m pasan a -ns: nuvem → nuvens."
      ]
    },
    {
      "id": "contracoes",
      "title": "Contrações",
      "subtitle": "De, em, a y por con los artículos",
      "icon": "🔗",
      "source": "CONTRAC-O-ES DE PREPOSIC-O-ES COM ARTIGOS DEFINIDOS A1.pdf",
      "guide": [
        "DE + o/a/os/as → do/da/dos/das (origen, relación o posesión).",
        "EM + o/a/os/as → no/na/nos/nas (lugar o tiempo).",
        "A + o/a/os/as → ao/à/aos/às (dirección o destino).",
        "POR + o/a/os/as → pelo/pela/pelos/pelas (recorrido, causa, medio).",
        "No confundas a con à: la contracción a + a lleva acento grave."
      ]
    },
    {
      "id": "irregulares",
      "title": "Verbos irregulares · presente",
      "subtitle": "19 verbos del primer cuadro de conjugaciones",
      "icon": "✍️",
      "source": "PRESENTE VERBOS IRREGULARES.pdf",
      "guide": [
        "Aprende las cinco personas que figuran en la hoja: eu, tu, ele/ela/você, nós, eles/elas/vocês.",
        "El pronombre «você» utiliza la tercera persona del singular.",
        "Haver aparece en esta tabla como há, forma impersonal habitual con sentido de «hay».",
        "Fíjate en las diferencias entre tem / têm, vem / vêm y está / estão."
      ]
    },
    {
      "id": "mudancas",
      "title": "Verbos com irregularidades",
      "subtitle": "14 verbos más y sus cambios en presente",
      "icon": "🌿",
      "source": "PRESENTE VERBOS IRREGULARES.pdf",
      "guide": [
        "Algunos verbos cambian en la primera persona: pedir → peço; medir → meço; ouvir → ouço.",
        "Hay cambios de raíz: dormir → durmo, sentir → sinto, preferir → prefiro.",
        "Lee todas las personas en voz alta y compara patrones.",
        "Puedes practicar una sola unidad cada día para evitar saturarte."
      ]
    },
    {
      "id": "horas",
      "title": "As horas",
      "subtitle": "Decir la hora en portugués europeo",
      "icon": "🕰️",
      "source": "AS HORAS.pdf",
      "guide": [
        "Para la una se usa «É uma hora»; para las demás, «São duas/três… horas».",
        "e cinco, e dez, e um quarto, e vinte, e vinte e cinco y e meia indican minutos después de la hora.",
        "Para la hora siguiente se emplea «menos cinco/um quarto/vinte»: São três menos um quarto = 02:45.",
        "La hoja visual presenta precisamente estas expresiones mediante relojes analógicos."
      ]
    },
    {
      "id": "paises",
      "title": "Países, gentilícios e capitais",
      "subtitle": "Países con y sin artículo, nacionalidades e idiomas",
      "icon": "🌍",
      "source": "PAI-SES (COM E SEM ARTIGOS).pdf",
      "guide": [
        "Hay países que normalmente llevan artículo: a Alemanha, o Brasil, a França.",
        "Otros aparecen sin artículo: Portugal, Angola, Cuba.",
        "La tabla del curso incluye también gentilicios, capitales y lenguas.",
        "Las reglas no se aplican mecánicamente: aprende juntos país y artículo."
      ]
    },
    {
      "id": "falsos",
      "title": "Falsos amigos e alimentação",
      "subtitle": "Palabras parecidas que pueden engañar",
      "icon": "🍽️",
      "source": "falsos amigos A1.pdf",
      "guide": [
        "Batata en portugués significa «patata»; la batata española suele ser batata-doce.",
        "Legumes en portugués suele significar verduras u hortalizas, no las legumbres españolas.",
        "Salsa en portugués significa perejil; salsa de cocina es molho.",
        "Sobremesa significa postre; jantar significa cena y almoço, comida del mediodía.",
        "También se incluyen términos de alimentación que no son falsos amigos estrictos."
      ]
    },
    {
      "id": "bruxas",
      "title": "Dia das Bruxas e Pão-por-Deus",
      "subtitle": "Tradiciones y vocabulario cultural",
      "icon": "🎃",
      "source": "Vocabula-rio DIA DAS BRUXAS-PA-O POR DEUS A1.pdf",
      "guide": [
        "O Dia das Bruxas se celebra el 31 de octubre; aprende palabras de disfraces y expresiones.",
        "Pão-por-Deus es una tradición portuguesa asociada al 1 de noviembre.",
        "Recuerda el vocabulario de frutos secos, dulces, cestos y reparto de alimentos.",
        "El día de los Fieles Difuntos se conmemora el 2 de noviembre, según el material."
      ]
    },
    {
      "id": "reciclagem",
      "title": "A reciclagem",
      "subtitle": "Medio ambiente, materiales y contenedores",
      "icon": "♻️",
      "source": "A RECICLAGEM.pdf",
      "guide": [
        "La hoja distingue vidrio, papel y cartón, plásticos, metales, pilas y otros residuos.",
        "En el vocabulario de la hoja: papelão azul, embalão amarillo, vidrão verde, pilhão rojo.",
        "Los verbos más útiles son reciclar, separar, reduzir, reutilizar, poupar y proteger.",
        "Practica también frases completas para describir acciones ecológicas."
      ]
    },
    {
      "id": "natal_calendario",
      "title": "O Natal em Portugal · Datas",
      "subtitle": "De dezembro ao Dia de Reis: oito fechas clave",
      "icon": "📅",
      "source": "O NATAL EM PORTUGAL.pdf",
      "guide": [
        "El texto del curso comienza con el 1 de diciembre y termina con el Dia de Reis, el 6 de enero.",
        "El 1 de diciembre se celebra la Restauração da Independência, que no es en sí una fiesta de Navidad.",
        "El 8 de diciembre es el Dia da Imaculada Conceição; en algunas familias se monta ese día el árbol.",
        "El 24 de diciembre se celebra la Consoada; el 25 es Dia de Natal.",
        "El 26 de diciembre no es festivo nacional en Portugal, aunque existen tradiciones locales.",
        "La Passagem de Ano se celebra el 31 de diciembre; el Dia de Reis es el 6 de enero."
      ]
    },
    {
      "id": "natal_tradicoes",
      "title": "O Natal · Tradições e doces",
      "subtitle": "Consoada, bacalhau, bolo-rei, Janeiras y más",
      "icon": "🎄",
      "source": "O NATAL EM PORTUGAL.pdf",
      "guide": [
        "En muchas familias, la Consoada es la cena especial del 24 de diciembre.",
        "El texto menciona bacalhau com todos y, según la región o la familia, otros platos como polvo o peru.",
        "Los dulces tradicionales citados incluyen bolo-rei, rabanadas, sonhos, filhós, aletria y azevias.",
        "La Missa do Galo es una ceremonia religiosa de la noche del 24 al 25 de diciembre.",
        "En la Passagem de Ano, una costumbre conocida es comer doze passas y pedir doze desejos.",
        "Las Janeiras son canciones que grupos cantan de puerta en puerta al principio de enero."
      ]
    },
    {
      "id": "natal_definicoes",
      "title": "Vocabulário de Natal · 50 definições",
      "subtitle": "Reconocer cada palabra a partir de su definición en portugués A1",
      "icon": "🎁",
      "source": "DEFINIC-O-ES VOCABULA-RIO NATAL A1.pdf",
      "guide": [
        "Esta unidad sigue las 50 entradas numeradas del documento «Definições Vocabulário Natal».",
        "En las tarjetas y ejercicios se muestra una definición en portugués; intenta identificar la palabra sin mirar.",
        "Los términos incluyen decoración, invierno, familia, regalos, fiestas y gastronomía.",
        "Si confundes «grinalda» y «coroa de Natal», observa las pistas que ofrece la definición del documento.",
        "Después de responder, escucha la palabra para reforzar pronunciación y acentuación."
      ]
    }
  ],
  "cards": [
    {
      "id": "c1",
      "topic": "primeiros",
      "pt": "Como se diz esta palavra em português?",
      "es": "¿Cómo se dice esta palabra en portugués?",
      "note": "Expresión útil para pedir vocabulario en clase.",
      "alternates": []
    },
    {
      "id": "c2",
      "topic": "primeiros",
      "pt": "O que significa esta palavra?",
      "es": "¿Qué significa esta palabra?",
      "note": "Para preguntar el significado.",
      "alternates": []
    },
    {
      "id": "c3",
      "topic": "primeiros",
      "pt": "Pode repetir, por favor?",
      "es": "¿Puede repetirlo, por favor?",
      "note": "Tratamiento formal.",
      "alternates": []
    },
    {
      "id": "c4",
      "topic": "primeiros",
      "pt": "Podes repetir, por favor?",
      "es": "¿Puedes repetirlo, por favor?",
      "note": "Tratamiento informal.",
      "alternates": []
    },
    {
      "id": "c5",
      "topic": "primeiros",
      "pt": "Mais devagar, por favor.",
      "es": "Más despacio, por favor.",
      "note": "Para pedir que hablen más lentamente.",
      "alternates": []
    },
    {
      "id": "c6",
      "topic": "primeiros",
      "pt": "Não percebo.",
      "es": "No entiendo.",
      "note": "Expresión importante en clase.",
      "alternates": []
    },
    {
      "id": "c7",
      "topic": "primeiros",
      "pt": "Como se escreve?",
      "es": "¿Cómo se escribe?",
      "note": "Pregunta de ortografía.",
      "alternates": []
    },
    {
      "id": "c8",
      "topic": "primeiros",
      "pt": "Pode soletrar?",
      "es": "¿Puede deletrearlo?",
      "note": "Para pedir que deletreen.",
      "alternates": []
    },
    {
      "id": "c9",
      "topic": "primeiros",
      "pt": "Olá!",
      "es": "¡Hola!",
      "note": "Saludo.",
      "alternates": []
    },
    {
      "id": "c10",
      "topic": "primeiros",
      "pt": "Bom dia!",
      "es": "¡Buenos días!",
      "note": "Habitual por la mañana.",
      "alternates": []
    },
    {
      "id": "c11",
      "topic": "primeiros",
      "pt": "Boa tarde!",
      "es": "¡Buenas tardes!",
      "note": "Saludo de tarde.",
      "alternates": []
    },
    {
      "id": "c12",
      "topic": "primeiros",
      "pt": "Boa noite!",
      "es": "¡Buenas noches!",
      "note": "Saludo nocturno o despedida.",
      "alternates": []
    },
    {
      "id": "c13",
      "topic": "primeiros",
      "pt": "Tudo bem?",
      "es": "¿Todo bien?",
      "note": "Pregunta de contacto.",
      "alternates": []
    },
    {
      "id": "c14",
      "topic": "primeiros",
      "pt": "Muito prazer!",
      "es": "¡Mucho gusto!",
      "note": "Al conocer a alguien.",
      "alternates": []
    },
    {
      "id": "c15",
      "topic": "primeiros",
      "pt": "Obrigado!",
      "es": "¡Gracias! (hablante masculino)",
      "note": "Si habla una mujer, suele decir «Obrigada».",
      "alternates": []
    },
    {
      "id": "c16",
      "topic": "primeiros",
      "pt": "Obrigada!",
      "es": "¡Gracias! (hablante femenino)",
      "note": "La forma concuerda con la persona que agradece.",
      "alternates": []
    },
    {
      "id": "c17",
      "topic": "primeiros",
      "pt": "De nada!",
      "es": "¡De nada!",
      "note": "Respuesta a un agradecimiento.",
      "alternates": []
    },
    {
      "id": "c18",
      "topic": "primeiros",
      "pt": "Não tem de quê!",
      "es": "¡No hay de qué!",
      "note": "Otra respuesta a un agradecimiento.",
      "alternates": []
    },
    {
      "id": "c19",
      "topic": "primeiros",
      "pt": "Com licença!",
      "es": "¡Con permiso!",
      "note": "Para solicitar paso.",
      "alternates": []
    },
    {
      "id": "c20",
      "topic": "primeiros",
      "pt": "Desculpa!",
      "es": "¡Perdona!",
      "note": "Disculpa informal.",
      "alternates": []
    },
    {
      "id": "c21",
      "topic": "primeiros",
      "pt": "Adeus!",
      "es": "¡Adiós!",
      "note": "Despedida.",
      "alternates": []
    },
    {
      "id": "c22",
      "topic": "primeiros",
      "pt": "Até à próxima!",
      "es": "¡Hasta la próxima!",
      "note": "Despedida.",
      "alternates": []
    },
    {
      "id": "c23",
      "topic": "primeiros",
      "pt": "Até breve!",
      "es": "¡Hasta pronto!",
      "note": "Despedida.",
      "alternates": []
    },
    {
      "id": "c24",
      "topic": "primeiros",
      "pt": "Até logo!",
      "es": "¡Hasta luego!",
      "note": "Despedida.",
      "alternates": []
    },
    {
      "id": "c25",
      "topic": "primeiros",
      "pt": "Como te chamas?",
      "es": "¿Cómo te llamas?",
      "note": "Interrogación informal.",
      "alternates": []
    },
    {
      "id": "c26",
      "topic": "primeiros",
      "pt": "Qual é o teu nome?",
      "es": "¿Cuál es tu nombre?",
      "note": "Interrogación informal.",
      "alternates": []
    },
    {
      "id": "c27",
      "topic": "primeiros",
      "pt": "De onde és?",
      "es": "¿De dónde eres?",
      "note": "Pregunta sobre origen.",
      "alternates": []
    },
    {
      "id": "c28",
      "topic": "primeiros",
      "pt": "Onde moras?",
      "es": "¿Dónde vives?",
      "note": "Pregunta sobre lugar de residencia.",
      "alternates": []
    },
    {
      "id": "c29",
      "topic": "primeiros",
      "pt": "Qual é a tua idade?",
      "es": "¿Qué edad tienes?",
      "note": "Pregunta sobre la edad.",
      "alternates": []
    },
    {
      "id": "c30",
      "topic": "primeiros",
      "pt": "Quando é o teu aniversário?",
      "es": "¿Cuándo es tu cumpleaños?",
      "note": "Pregunta personal.",
      "alternates": []
    },
    {
      "id": "c31",
      "topic": "primeiros",
      "pt": "Qual é a tua profissão?",
      "es": "¿Cuál es tu profesión?",
      "note": "Conversación.",
      "alternates": []
    },
    {
      "id": "c32",
      "topic": "primeiros",
      "pt": "Gosto de aprender línguas.",
      "es": "Me gusta aprender idiomas.",
      "note": "Ejemplo original adaptado al tema.",
      "alternates": []
    },
    {
      "id": "c33",
      "topic": "primeiros",
      "pt": "Sou de Sevilha.",
      "es": "Soy de Sevilla.",
      "note": "Ejemplo de procedencia.",
      "alternates": []
    },
    {
      "id": "c34",
      "topic": "primeiros",
      "pt": "Moro em Lisboa.",
      "es": "Vivo en Lisboa.",
      "note": "Ejemplo de residencia.",
      "alternates": []
    },
    {
      "id": "c35",
      "topic": "primeiros",
      "pt": "Chamo-me Maria.",
      "es": "Me llamo María.",
      "note": "Construcción con chamar-se.",
      "alternates": []
    },
    {
      "id": "c36",
      "topic": "primeiros",
      "pt": "Tenho um cão.",
      "es": "Tengo un perro.",
      "note": "Construcción con ter.",
      "alternates": []
    },
    {
      "id": "c37",
      "topic": "primeiros",
      "pt": "É tudo sobre mim.",
      "es": "Eso es todo sobre mí.",
      "note": "Cierre de una presentación.",
      "alternates": []
    },
    {
      "id": "c38",
      "topic": "artigos",
      "pt": "o",
      "es": "Artículo definido masculino singular",
      "note": "En los artículos definidos, esta forma expresa masculino singular.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo definido masculino singular."
    },
    {
      "id": "c39",
      "topic": "artigos",
      "pt": "a",
      "es": "Artículo definido femenino singular",
      "note": "En los artículos definidos, esta forma expresa femenino singular.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo definido femenino singular."
    },
    {
      "id": "c40",
      "topic": "artigos",
      "pt": "os",
      "es": "Artículo definido masculino plural",
      "note": "En los artículos definidos, esta forma expresa masculino plural.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo definido masculino plural."
    },
    {
      "id": "c41",
      "topic": "artigos",
      "pt": "as",
      "es": "Artículo definido femenino plural",
      "note": "En los artículos definidos, esta forma expresa femenino plural.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo definido femenino plural."
    },
    {
      "id": "c42",
      "topic": "artigos",
      "pt": "um",
      "es": "Artículo indefinido masculino singular",
      "note": "En los artículos indefinidos, esta forma expresa masculino singular.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo indefinido masculino singular."
    },
    {
      "id": "c43",
      "topic": "artigos",
      "pt": "uma",
      "es": "Artículo indefinido femenino singular",
      "note": "En los artículos indefinidos, esta forma expresa femenino singular.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo indefinido femenino singular."
    },
    {
      "id": "c44",
      "topic": "artigos",
      "pt": "uns",
      "es": "Artículo indefinido masculino plural",
      "note": "En los artículos indefinidos, esta forma expresa masculino plural.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo indefinido masculino plural."
    },
    {
      "id": "c45",
      "topic": "artigos",
      "pt": "umas",
      "es": "Artículo indefinido femenino plural",
      "note": "En los artículos indefinidos, esta forma expresa femenino plural.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe el artículo indefinido femenino plural."
    },
    {
      "id": "c46",
      "topic": "artigos",
      "pt": "o pão",
      "es": "el pan",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «el pan»."
    },
    {
      "id": "c47",
      "topic": "artigos",
      "pt": "a janela",
      "es": "la ventana",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la ventana»."
    },
    {
      "id": "c48",
      "topic": "artigos",
      "pt": "os sapatos",
      "es": "los zapatos",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «los zapatos»."
    },
    {
      "id": "c49",
      "topic": "artigos",
      "pt": "a flor",
      "es": "la flor",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la flor»."
    },
    {
      "id": "c50",
      "topic": "artigos",
      "pt": "o relógio",
      "es": "el reloj",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «el reloj»."
    },
    {
      "id": "c51",
      "topic": "artigos",
      "pt": "as praias",
      "es": "las playas",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «las playas»."
    },
    {
      "id": "c52",
      "topic": "artigos",
      "pt": "o telefone",
      "es": "el teléfono",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «el teléfono»."
    },
    {
      "id": "c53",
      "topic": "artigos",
      "pt": "a garrafa",
      "es": "la botella",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la botella»."
    },
    {
      "id": "c54",
      "topic": "artigos",
      "pt": "os comboios",
      "es": "los trenes",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «los trenes»."
    },
    {
      "id": "c55",
      "topic": "artigos",
      "pt": "a noite",
      "es": "la noche",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la noche»."
    },
    {
      "id": "c56",
      "topic": "artigos",
      "pt": "o mar",
      "es": "el mar",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «el mar»."
    },
    {
      "id": "c57",
      "topic": "artigos",
      "pt": "a árvore",
      "es": "el árbol",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «el árbol»."
    },
    {
      "id": "c58",
      "topic": "artigos",
      "pt": "as estrelas",
      "es": "las estrellas",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «las estrellas»."
    },
    {
      "id": "c59",
      "topic": "artigos",
      "pt": "o leite",
      "es": "la leche",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la leche»."
    },
    {
      "id": "c60",
      "topic": "artigos",
      "pt": "a manteiga",
      "es": "la mantequilla",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «la mantequilla»."
    },
    {
      "id": "c61",
      "topic": "artigos",
      "pt": "um jornal",
      "es": "un periódico",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «un periódico»."
    },
    {
      "id": "c62",
      "topic": "artigos",
      "pt": "uma fotografia",
      "es": "una fotografía",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «una fotografía»."
    },
    {
      "id": "c63",
      "topic": "artigos",
      "pt": "uns bilhetes",
      "es": "unos billetes",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «unos billetes»."
    },
    {
      "id": "c64",
      "topic": "artigos",
      "pt": "uma camisola",
      "es": "un jersey",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «un jersey»."
    },
    {
      "id": "c65",
      "topic": "artigos",
      "pt": "uma chave",
      "es": "una llave",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «una llave»."
    },
    {
      "id": "c66",
      "topic": "artigos",
      "pt": "umas meias",
      "es": "unos calcetines",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «unos calcetines»."
    },
    {
      "id": "c67",
      "topic": "artigos",
      "pt": "um restaurante",
      "es": "un restaurante",
      "note": "Presta atención al artículo y su concordancia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Traduce al portugués respetando el artículo: «un restaurante»."
    },
    {
      "id": "c68",
      "topic": "genero",
      "pt": "a aluna",
      "es": "la alumna",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o aluno», con artículo."
    },
    {
      "id": "c69",
      "topic": "genero",
      "pt": "a amiga",
      "es": "la amiga",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o amigo», con artículo."
    },
    {
      "id": "c70",
      "topic": "genero",
      "pt": "a portuguesa",
      "es": "la portuguesa",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o português», con artículo."
    },
    {
      "id": "c71",
      "topic": "genero",
      "pt": "a bonita",
      "es": "la bonita",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o bonito», con artículo."
    },
    {
      "id": "c72",
      "topic": "genero",
      "pt": "a estudante",
      "es": "la estudiante",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o estudante», con artículo."
    },
    {
      "id": "c73",
      "topic": "genero",
      "pt": "a cliente",
      "es": "la cliente",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o cliente», con artículo."
    },
    {
      "id": "c74",
      "topic": "genero",
      "pt": "a jovem",
      "es": "la joven",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o jovem», con artículo."
    },
    {
      "id": "c75",
      "topic": "genero",
      "pt": "a mulher",
      "es": "la mujer",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o homem», con artículo."
    },
    {
      "id": "c76",
      "topic": "genero",
      "pt": "a mãe",
      "es": "la madre",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o pai», con artículo."
    },
    {
      "id": "c77",
      "topic": "genero",
      "pt": "a rapariga",
      "es": "la chica",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o rapaz», con artículo."
    },
    {
      "id": "c78",
      "topic": "genero",
      "pt": "a irmã",
      "es": "la hermana",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o irmão», con artículo."
    },
    {
      "id": "c79",
      "topic": "genero",
      "pt": "a vaca",
      "es": "la vaca",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o touro», con artículo."
    },
    {
      "id": "c80",
      "topic": "genero",
      "pt": "a égua",
      "es": "la yegua",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o cavalo», con artículo."
    },
    {
      "id": "c81",
      "topic": "genero",
      "pt": "a cadela",
      "es": "la perra",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o cão», con artículo."
    },
    {
      "id": "c82",
      "topic": "genero",
      "pt": "a senhora",
      "es": "la señora",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o senhor», con artículo."
    },
    {
      "id": "c83",
      "topic": "genero",
      "pt": "a gata",
      "es": "la gata",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o gato», con artículo."
    },
    {
      "id": "c84",
      "topic": "genero",
      "pt": "a enfermeira",
      "es": "la enfermera",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o enfermeiro», con artículo."
    },
    {
      "id": "c85",
      "topic": "genero",
      "pt": "a cozinheira",
      "es": "la cocinera",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o cozinheiro», con artículo."
    },
    {
      "id": "c86",
      "topic": "genero",
      "pt": "a espanhola",
      "es": "la española",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o espanhol», con artículo."
    },
    {
      "id": "c87",
      "topic": "genero",
      "pt": "a tia",
      "es": "la tía",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o tio», con artículo."
    },
    {
      "id": "c88",
      "topic": "genero",
      "pt": "a filha",
      "es": "la hija",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o filho», con artículo."
    },
    {
      "id": "c89",
      "topic": "genero",
      "pt": "a namorada",
      "es": "la novia",
      "note": "Recuerda cambiar también el artículo.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la forma femenina de «o namorado», con artículo."
    },
    {
      "id": "c90",
      "topic": "plural",
      "pt": "os livros",
      "es": "los libros",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o livro»."
    },
    {
      "id": "c91",
      "topic": "plural",
      "pt": "as casas",
      "es": "las casas",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a casa»."
    },
    {
      "id": "c92",
      "topic": "plural",
      "pt": "os amigos",
      "es": "los amigos",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o amigo»."
    },
    {
      "id": "c93",
      "topic": "plural",
      "pt": "as escolas",
      "es": "las escuelas",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a escola»."
    },
    {
      "id": "c94",
      "topic": "plural",
      "pt": "as mulheres",
      "es": "las mujeres",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a mulher»."
    },
    {
      "id": "c95",
      "topic": "plural",
      "pt": "os professores",
      "es": "los profesores",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o professor»."
    },
    {
      "id": "c96",
      "topic": "plural",
      "pt": "os computadores",
      "es": "los ordenadores",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o computador»."
    },
    {
      "id": "c97",
      "topic": "plural",
      "pt": "as mãos",
      "es": "las manos",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a mão»."
    },
    {
      "id": "c98",
      "topic": "plural",
      "pt": "os cães",
      "es": "los perros",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o cão»."
    },
    {
      "id": "c99",
      "topic": "plural",
      "pt": "as televisões",
      "es": "los televisores",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a televisão»."
    },
    {
      "id": "c100",
      "topic": "plural",
      "pt": "as canções",
      "es": "las canciones",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a canção»."
    },
    {
      "id": "c101",
      "topic": "plural",
      "pt": "as nuvens",
      "es": "las nubes",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a nuvem»."
    },
    {
      "id": "c102",
      "topic": "plural",
      "pt": "as reportagens",
      "es": "los reportajes",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a reportagem»."
    },
    {
      "id": "c103",
      "topic": "plural",
      "pt": "os pães",
      "es": "los panes",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o pão»."
    },
    {
      "id": "c104",
      "topic": "plural",
      "pt": "as flores",
      "es": "las flores",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a flor»."
    },
    {
      "id": "c105",
      "topic": "plural",
      "pt": "os jornais",
      "es": "los periódicos",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o jornal»."
    },
    {
      "id": "c106",
      "topic": "plural",
      "pt": "os animais",
      "es": "los animales",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o animal»."
    },
    {
      "id": "c107",
      "topic": "plural",
      "pt": "as viagens",
      "es": "los viajes",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a viagem»."
    },
    {
      "id": "c108",
      "topic": "plural",
      "pt": "os hotéis",
      "es": "los hoteles",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o hotel»."
    },
    {
      "id": "c109",
      "topic": "plural",
      "pt": "as paredes",
      "es": "las paredes",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «a parede»."
    },
    {
      "id": "c110",
      "topic": "plural",
      "pt": "os meses",
      "es": "los meses",
      "note": "Presta atención al artículo y a la terminación.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe en plural: «o mês»."
    },
    {
      "id": "c111",
      "topic": "contracoes",
      "pt": "do",
      "es": "de + o",
      "note": "O livro do João.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «de + o»."
    },
    {
      "id": "c112",
      "topic": "contracoes",
      "pt": "da",
      "es": "de + a",
      "note": "A casa da Maria.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «de + a»."
    },
    {
      "id": "c113",
      "topic": "contracoes",
      "pt": "dos",
      "es": "de + os",
      "note": "A cor dos livros.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «de + os»."
    },
    {
      "id": "c114",
      "topic": "contracoes",
      "pt": "das",
      "es": "de + as",
      "note": "A história das alunas.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «de + as»."
    },
    {
      "id": "c115",
      "topic": "contracoes",
      "pt": "no",
      "es": "em + o",
      "note": "Estou no quarto.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «em + o»."
    },
    {
      "id": "c116",
      "topic": "contracoes",
      "pt": "na",
      "es": "em + a",
      "note": "Estou na escola.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «em + a»."
    },
    {
      "id": "c117",
      "topic": "contracoes",
      "pt": "nos",
      "es": "em + os",
      "note": "Passeamos nos jardins.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «em + os»."
    },
    {
      "id": "c118",
      "topic": "contracoes",
      "pt": "nas",
      "es": "em + as",
      "note": "Os livros estão nas mochilas.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «em + as»."
    },
    {
      "id": "c119",
      "topic": "contracoes",
      "pt": "ao",
      "es": "a + o",
      "note": "Vou ao cinema.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «a + o»."
    },
    {
      "id": "c120",
      "topic": "contracoes",
      "pt": "à",
      "es": "a + a",
      "note": "Vou à escola.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «a + a»."
    },
    {
      "id": "c121",
      "topic": "contracoes",
      "pt": "aos",
      "es": "a + os",
      "note": "O João vai aos correios.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «a + os»."
    },
    {
      "id": "c122",
      "topic": "contracoes",
      "pt": "às",
      "es": "a + as",
      "note": "Vamos às compras.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «a + as»."
    },
    {
      "id": "c123",
      "topic": "contracoes",
      "pt": "pelo",
      "es": "por + o",
      "note": "Passamos pelo parque.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «por + o»."
    },
    {
      "id": "c124",
      "topic": "contracoes",
      "pt": "pela",
      "es": "por + a",
      "note": "Caminhamos pela ponte.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «por + a»."
    },
    {
      "id": "c125",
      "topic": "contracoes",
      "pt": "pelos",
      "es": "por + os",
      "note": "Passeio pelos jardins.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «por + os»."
    },
    {
      "id": "c126",
      "topic": "contracoes",
      "pt": "pelas",
      "es": "por + as",
      "note": "Caminhamos pelas ruas.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "Escribe la contracción «por + as»."
    },
    {
      "id": "c127",
      "topic": "contracoes",
      "pt": "O livro do professor.",
      "es": "El libro del profesor.",
      "note": "de + o = do",
      "alternates": []
    },
    {
      "id": "c128",
      "topic": "contracoes",
      "pt": "Moro na cidade.",
      "es": "Vivo en la ciudad.",
      "note": "em + a = na",
      "alternates": []
    },
    {
      "id": "c129",
      "topic": "contracoes",
      "pt": "Amanhã vamos ao cinema.",
      "es": "Mañana vamos al cine.",
      "note": "a + o = ao",
      "alternates": []
    },
    {
      "id": "c130",
      "topic": "contracoes",
      "pt": "Passeámos pelas ruas.",
      "es": "Paseamos por las calles.",
      "note": "por + as = pelas",
      "alternates": []
    },
    {
      "id": "c131",
      "topic": "contracoes",
      "pt": "O cão está no jardim.",
      "es": "El perro está en el jardín.",
      "note": "em + o = no",
      "alternates": []
    },
    {
      "id": "c132",
      "topic": "contracoes",
      "pt": "Gosto das flores.",
      "es": "Me gustan las flores.",
      "note": "de + as = das",
      "alternates": []
    },
    {
      "id": "c133",
      "topic": "contracoes",
      "pt": "Vou à escola.",
      "es": "Voy a la escuela.",
      "note": "a + a = à; lleva acento grave.",
      "alternates": []
    },
    {
      "id": "c134",
      "topic": "contracoes",
      "pt": "Chegamos às oito.",
      "es": "Llegamos a las ocho.",
      "note": "a + as = às.",
      "alternates": []
    },
    {
      "id": "c135",
      "topic": "contracoes",
      "pt": "A Ana está na cozinha.",
      "es": "Ana está en la cocina.",
      "note": "em + a = na",
      "alternates": []
    },
    {
      "id": "c136",
      "topic": "contracoes",
      "pt": "Vou aos correios.",
      "es": "Voy a correos.",
      "note": "a + os = aos",
      "alternates": []
    },
    {
      "id": "c137",
      "topic": "contracoes",
      "pt": "A chave da casa.",
      "es": "La llave de la casa.",
      "note": "de + a = da",
      "alternates": []
    },
    {
      "id": "c138",
      "topic": "contracoes",
      "pt": "Caminhámos pelos campos.",
      "es": "Caminamos por los campos.",
      "note": "por + os = pelos",
      "alternates": []
    },
    {
      "id": "c139",
      "topic": "contracoes",
      "pt": "Os alunos estão nas salas.",
      "es": "Los alumnos están en las aulas.",
      "note": "em + as = nas",
      "alternates": []
    },
    {
      "id": "c140",
      "topic": "contracoes",
      "pt": "A cor das paredes.",
      "es": "El color de las paredes.",
      "note": "de + as = das",
      "alternates": []
    },
    {
      "id": "c141",
      "topic": "contracoes",
      "pt": "O autocarro passa pelo túnel.",
      "es": "El autobús pasa por el túnel.",
      "note": "por + o = pelo",
      "alternates": []
    },
    {
      "id": "c142",
      "topic": "contracoes",
      "pt": "Os livros estão nos armários.",
      "es": "Los libros están en los armarios.",
      "note": "em + os = nos",
      "alternates": []
    },
    {
      "id": "c143",
      "topic": "irregulares",
      "pt": "eu dou",
      "es": "DAR · yo",
      "note": "Presente do indicativo: dar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dou"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DAR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c144",
      "topic": "irregulares",
      "pt": "tu dás",
      "es": "DAR · tú",
      "note": "Presente do indicativo: dar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dás"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DAR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c145",
      "topic": "irregulares",
      "pt": "ele dá",
      "es": "DAR · él/ella",
      "note": "Presente do indicativo: dar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dá"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DAR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c146",
      "topic": "irregulares",
      "pt": "nós damos",
      "es": "DAR · nosotros",
      "note": "Presente do indicativo: dar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "damos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DAR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c147",
      "topic": "irregulares",
      "pt": "eles dão",
      "es": "DAR · ellos/ellas",
      "note": "Presente do indicativo: dar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dão"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DAR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c148",
      "topic": "irregulares",
      "pt": "eu digo",
      "es": "DECIR · yo",
      "note": "Presente do indicativo: dizer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "digo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DIZER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c149",
      "topic": "irregulares",
      "pt": "tu dizes",
      "es": "DECIR · tú",
      "note": "Presente do indicativo: dizer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dizes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DIZER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c150",
      "topic": "irregulares",
      "pt": "ele diz",
      "es": "DECIR · él/ella",
      "note": "Presente do indicativo: dizer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "diz"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DIZER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c151",
      "topic": "irregulares",
      "pt": "nós dizemos",
      "es": "DECIR · nosotros",
      "note": "Presente do indicativo: dizer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dizemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DIZER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c152",
      "topic": "irregulares",
      "pt": "eles dizem",
      "es": "DECIR · ellos/ellas",
      "note": "Presente do indicativo: dizer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dizem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DIZER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c153",
      "topic": "irregulares",
      "pt": "eu estou",
      "es": "ESTAR · yo",
      "note": "Presente do indicativo: estar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "estou"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «ESTAR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c154",
      "topic": "irregulares",
      "pt": "tu estás",
      "es": "ESTAR · tú",
      "note": "Presente do indicativo: estar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "estás"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «ESTAR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c155",
      "topic": "irregulares",
      "pt": "ele está",
      "es": "ESTAR · él/ella",
      "note": "Presente do indicativo: estar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "está"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «ESTAR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c156",
      "topic": "irregulares",
      "pt": "nós estamos",
      "es": "ESTAR · nosotros",
      "note": "Presente do indicativo: estar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "estamos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «ESTAR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c157",
      "topic": "irregulares",
      "pt": "eles estão",
      "es": "ESTAR · ellos/ellas",
      "note": "Presente do indicativo: estar. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "estão"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «ESTAR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c158",
      "topic": "irregulares",
      "pt": "eu faço",
      "es": "HACER · yo",
      "note": "Presente do indicativo: fazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "faço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FAZER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c159",
      "topic": "irregulares",
      "pt": "tu fazes",
      "es": "HACER · tú",
      "note": "Presente do indicativo: fazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fazes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FAZER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c160",
      "topic": "irregulares",
      "pt": "ele faz",
      "es": "HACER · él/ella",
      "note": "Presente do indicativo: fazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "faz"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FAZER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c161",
      "topic": "irregulares",
      "pt": "nós fazemos",
      "es": "HACER · nosotros",
      "note": "Presente do indicativo: fazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fazemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FAZER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c162",
      "topic": "irregulares",
      "pt": "eles fazem",
      "es": "HACER · ellos/ellas",
      "note": "Presente do indicativo: fazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fazem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FAZER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c163",
      "topic": "irregulares",
      "pt": "eu vou",
      "es": "IR · yo",
      "note": "Presente do indicativo: ir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vou"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «IR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c164",
      "topic": "irregulares",
      "pt": "tu vais",
      "es": "IR · tú",
      "note": "Presente do indicativo: ir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vais"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «IR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c165",
      "topic": "irregulares",
      "pt": "ele vai",
      "es": "IR · él/ella",
      "note": "Presente do indicativo: ir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vai"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «IR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c166",
      "topic": "irregulares",
      "pt": "nós vamos",
      "es": "IR · nosotros",
      "note": "Presente do indicativo: ir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vamos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «IR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c167",
      "topic": "irregulares",
      "pt": "eles vão",
      "es": "IR · ellos/ellas",
      "note": "Presente do indicativo: ir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vão"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «IR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c168",
      "topic": "irregulares",
      "pt": "eu leio",
      "es": "LEER · yo",
      "note": "Presente do indicativo: ler. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "leio"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «LER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c169",
      "topic": "irregulares",
      "pt": "tu lês",
      "es": "LEER · tú",
      "note": "Presente do indicativo: ler. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "lês"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «LER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c170",
      "topic": "irregulares",
      "pt": "ele lê",
      "es": "LEER · él/ella",
      "note": "Presente do indicativo: ler. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "lê"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «LER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c171",
      "topic": "irregulares",
      "pt": "nós lemos",
      "es": "LEER · nosotros",
      "note": "Presente do indicativo: ler. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "lemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «LER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c172",
      "topic": "irregulares",
      "pt": "eles leem",
      "es": "LEER · ellos/ellas",
      "note": "Presente do indicativo: ler. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "leem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «LER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c173",
      "topic": "irregulares",
      "pt": "eu posso",
      "es": "PODER · yo",
      "note": "Presente do indicativo: poder. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "posso"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PODER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c174",
      "topic": "irregulares",
      "pt": "tu podes",
      "es": "PODER · tú",
      "note": "Presente do indicativo: poder. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "podes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PODER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c175",
      "topic": "irregulares",
      "pt": "ele pode",
      "es": "PODER · él/ella",
      "note": "Presente do indicativo: poder. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pode"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PODER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c176",
      "topic": "irregulares",
      "pt": "nós podemos",
      "es": "PODER · nosotros",
      "note": "Presente do indicativo: poder. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "podemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PODER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c177",
      "topic": "irregulares",
      "pt": "eles podem",
      "es": "PODER · ellos/ellas",
      "note": "Presente do indicativo: poder. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "podem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PODER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c178",
      "topic": "irregulares",
      "pt": "eu ponho",
      "es": "PONER · yo",
      "note": "Presente do indicativo: pôr. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ponho"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PÔR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c179",
      "topic": "irregulares",
      "pt": "tu pões",
      "es": "PONER · tú",
      "note": "Presente do indicativo: pôr. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pões"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PÔR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c180",
      "topic": "irregulares",
      "pt": "ele põe",
      "es": "PONER · él/ella",
      "note": "Presente do indicativo: pôr. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "põe"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PÔR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c181",
      "topic": "irregulares",
      "pt": "nós pomos",
      "es": "PONER · nosotros",
      "note": "Presente do indicativo: pôr. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pomos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PÔR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c182",
      "topic": "irregulares",
      "pt": "eles põem",
      "es": "PONER · ellos/ellas",
      "note": "Presente do indicativo: pôr. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "põem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PÔR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c183",
      "topic": "irregulares",
      "pt": "eu quero",
      "es": "QUERER · yo",
      "note": "Presente do indicativo: querer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "quero"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «QUERER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c184",
      "topic": "irregulares",
      "pt": "tu queres",
      "es": "QUERER · tú",
      "note": "Presente do indicativo: querer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "queres"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «QUERER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c185",
      "topic": "irregulares",
      "pt": "ele quer",
      "es": "QUERER · él/ella",
      "note": "Presente do indicativo: querer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "quer"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «QUERER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c186",
      "topic": "irregulares",
      "pt": "nós queremos",
      "es": "QUERER · nosotros",
      "note": "Presente do indicativo: querer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "queremos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «QUERER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c187",
      "topic": "irregulares",
      "pt": "eles querem",
      "es": "QUERER · ellos/ellas",
      "note": "Presente do indicativo: querer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "querem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «QUERER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c188",
      "topic": "irregulares",
      "pt": "eu rio",
      "es": "REÍR · yo",
      "note": "Presente do indicativo: rir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "rio"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «RIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c189",
      "topic": "irregulares",
      "pt": "tu ris",
      "es": "REÍR · tú",
      "note": "Presente do indicativo: rir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ris"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «RIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c190",
      "topic": "irregulares",
      "pt": "ele ri",
      "es": "REÍR · él/ella",
      "note": "Presente do indicativo: rir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ri"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «RIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c191",
      "topic": "irregulares",
      "pt": "nós rimos",
      "es": "REÍR · nosotros",
      "note": "Presente do indicativo: rir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "rimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «RIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c192",
      "topic": "irregulares",
      "pt": "eles riem",
      "es": "REÍR · ellos/ellas",
      "note": "Presente do indicativo: rir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "riem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «RIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c193",
      "topic": "irregulares",
      "pt": "eu sei",
      "es": "SABER · yo",
      "note": "Presente do indicativo: saber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sei"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SABER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c194",
      "topic": "irregulares",
      "pt": "tu sabes",
      "es": "SABER · tú",
      "note": "Presente do indicativo: saber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sabes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SABER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c195",
      "topic": "irregulares",
      "pt": "ele sabe",
      "es": "SABER · él/ella",
      "note": "Presente do indicativo: saber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sabe"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SABER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c196",
      "topic": "irregulares",
      "pt": "nós sabemos",
      "es": "SABER · nosotros",
      "note": "Presente do indicativo: saber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sabemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SABER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c197",
      "topic": "irregulares",
      "pt": "eles sabem",
      "es": "SABER · ellos/ellas",
      "note": "Presente do indicativo: saber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sabem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SABER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c198",
      "topic": "irregulares",
      "pt": "eu saio",
      "es": "SALIR · yo",
      "note": "Presente do indicativo: sair. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "saio"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SAIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c199",
      "topic": "irregulares",
      "pt": "tu sais",
      "es": "SALIR · tú",
      "note": "Presente do indicativo: sair. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sais"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SAIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c200",
      "topic": "irregulares",
      "pt": "ele sai",
      "es": "SALIR · él/ella",
      "note": "Presente do indicativo: sair. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sai"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SAIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c201",
      "topic": "irregulares",
      "pt": "nós saímos",
      "es": "SALIR · nosotros",
      "note": "Presente do indicativo: sair. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "saímos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SAIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c202",
      "topic": "irregulares",
      "pt": "eles saem",
      "es": "SALIR · ellos/ellas",
      "note": "Presente do indicativo: sair. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "saem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SAIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c203",
      "topic": "irregulares",
      "pt": "eu sou",
      "es": "SER · yo",
      "note": "Presente do indicativo: ser. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sou"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c204",
      "topic": "irregulares",
      "pt": "tu és",
      "es": "SER · tú",
      "note": "Presente do indicativo: ser. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "és"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c205",
      "topic": "irregulares",
      "pt": "ele é",
      "es": "SER · él/ella",
      "note": "Presente do indicativo: ser. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "é"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c206",
      "topic": "irregulares",
      "pt": "nós somos",
      "es": "SER · nosotros",
      "note": "Presente do indicativo: ser. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "somos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c207",
      "topic": "irregulares",
      "pt": "eles são",
      "es": "SER · ellos/ellas",
      "note": "Presente do indicativo: ser. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "são"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c208",
      "topic": "irregulares",
      "pt": "eu tenho",
      "es": "TENER · yo",
      "note": "Presente do indicativo: ter. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "tenho"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c209",
      "topic": "irregulares",
      "pt": "tu tens",
      "es": "TENER · tú",
      "note": "Presente do indicativo: ter. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "tens"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c210",
      "topic": "irregulares",
      "pt": "ele tem",
      "es": "TENER · él/ella",
      "note": "Presente do indicativo: ter. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "tem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c211",
      "topic": "irregulares",
      "pt": "nós temos",
      "es": "TENER · nosotros",
      "note": "Presente do indicativo: ter. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "temos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c212",
      "topic": "irregulares",
      "pt": "eles têm",
      "es": "TENER · ellos/ellas",
      "note": "Presente do indicativo: ter. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "têm"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c213",
      "topic": "irregulares",
      "pt": "eu trago",
      "es": "TRAER · yo",
      "note": "Presente do indicativo: trazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "trago"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TRAZER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c214",
      "topic": "irregulares",
      "pt": "tu trazes",
      "es": "TRAER · tú",
      "note": "Presente do indicativo: trazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "trazes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TRAZER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c215",
      "topic": "irregulares",
      "pt": "ele traz",
      "es": "TRAER · él/ella",
      "note": "Presente do indicativo: trazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "traz"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TRAZER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c216",
      "topic": "irregulares",
      "pt": "nós trazemos",
      "es": "TRAER · nosotros",
      "note": "Presente do indicativo: trazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "trazemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TRAZER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c217",
      "topic": "irregulares",
      "pt": "eles trazem",
      "es": "TRAER · ellos/ellas",
      "note": "Presente do indicativo: trazer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "trazem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «TRAZER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c218",
      "topic": "irregulares",
      "pt": "eu valho",
      "es": "VALER · yo",
      "note": "Presente do indicativo: valer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "valho"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VALER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c219",
      "topic": "irregulares",
      "pt": "tu vales",
      "es": "VALER · tú",
      "note": "Presente do indicativo: valer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vales"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VALER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c220",
      "topic": "irregulares",
      "pt": "ele vale",
      "es": "VALER · él/ella",
      "note": "Presente do indicativo: valer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vale"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VALER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c221",
      "topic": "irregulares",
      "pt": "nós valemos",
      "es": "VALER · nosotros",
      "note": "Presente do indicativo: valer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "valemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VALER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c222",
      "topic": "irregulares",
      "pt": "eles valem",
      "es": "VALER · ellos/ellas",
      "note": "Presente do indicativo: valer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "valem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VALER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c223",
      "topic": "irregulares",
      "pt": "eu vejo",
      "es": "VER · yo",
      "note": "Presente do indicativo: ver. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vejo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c224",
      "topic": "irregulares",
      "pt": "tu vês",
      "es": "VER · tú",
      "note": "Presente do indicativo: ver. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vês"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c225",
      "topic": "irregulares",
      "pt": "ele vê",
      "es": "VER · él/ella",
      "note": "Presente do indicativo: ver. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vê"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c226",
      "topic": "irregulares",
      "pt": "nós vemos",
      "es": "VER · nosotros",
      "note": "Presente do indicativo: ver. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c227",
      "topic": "irregulares",
      "pt": "eles veem",
      "es": "VER · ellos/ellas",
      "note": "Presente do indicativo: ver. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "veem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c228",
      "topic": "irregulares",
      "pt": "eu venho",
      "es": "VENIR · yo",
      "note": "Presente do indicativo: vir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "venho"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c229",
      "topic": "irregulares",
      "pt": "tu vens",
      "es": "VENIR · tú",
      "note": "Presente do indicativo: vir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vens"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c230",
      "topic": "irregulares",
      "pt": "ele vem",
      "es": "VENIR · él/ella",
      "note": "Presente do indicativo: vir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c231",
      "topic": "irregulares",
      "pt": "nós vimos",
      "es": "VENIR · nosotros",
      "note": "Presente do indicativo: vir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c232",
      "topic": "irregulares",
      "pt": "eles vêm",
      "es": "VENIR · ellos/ellas",
      "note": "Presente do indicativo: vir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vêm"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c233",
      "topic": "irregulares",
      "pt": "há",
      "es": "hay",
      "note": "En la hoja, haver figura como forma impersonal «há».",
      "alternates": [],
      "kind": "conjugation",
      "prompt": "¿Cómo se dice «hay» en portugués?"
    },
    {
      "id": "c234",
      "topic": "mudancas",
      "pt": "eu apareço",
      "es": "APARECER · yo",
      "note": "Presente do indicativo: aparecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "apareço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «APARECER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c235",
      "topic": "mudancas",
      "pt": "tu apareces",
      "es": "APARECER · tú",
      "note": "Presente do indicativo: aparecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "apareces"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «APARECER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c236",
      "topic": "mudancas",
      "pt": "ele aparece",
      "es": "APARECER · él/ella",
      "note": "Presente do indicativo: aparecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "aparece"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «APARECER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c237",
      "topic": "mudancas",
      "pt": "nós aparecemos",
      "es": "APARECER · nosotros",
      "note": "Presente do indicativo: aparecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "aparecemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «APARECER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c238",
      "topic": "mudancas",
      "pt": "eles aparecem",
      "es": "APARECER · ellos/ellas",
      "note": "Presente do indicativo: aparecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "aparecem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «APARECER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c239",
      "topic": "mudancas",
      "pt": "eu caibo",
      "es": "CABER · yo",
      "note": "Presente do indicativo: caber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "caibo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «CABER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c240",
      "topic": "mudancas",
      "pt": "tu cabes",
      "es": "CABER · tú",
      "note": "Presente do indicativo: caber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "cabes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «CABER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c241",
      "topic": "mudancas",
      "pt": "ele cabe",
      "es": "CABER · él/ella",
      "note": "Presente do indicativo: caber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "cabe"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «CABER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c242",
      "topic": "mudancas",
      "pt": "nós cabemos",
      "es": "CABER · nosotros",
      "note": "Presente do indicativo: caber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "cabemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «CABER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c243",
      "topic": "mudancas",
      "pt": "eles cabem",
      "es": "CABER · ellos/ellas",
      "note": "Presente do indicativo: caber. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "cabem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «CABER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c244",
      "topic": "mudancas",
      "pt": "eu dispo",
      "es": "DESVESTIR · yo",
      "note": "Presente do indicativo: despir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dispo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DESPIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c245",
      "topic": "mudancas",
      "pt": "tu despes",
      "es": "DESVESTIR · tú",
      "note": "Presente do indicativo: despir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "despes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DESPIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c246",
      "topic": "mudancas",
      "pt": "ele despe",
      "es": "DESVESTIR · él/ella",
      "note": "Presente do indicativo: despir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "despe"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DESPIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c247",
      "topic": "mudancas",
      "pt": "nós despimos",
      "es": "DESVESTIR · nosotros",
      "note": "Presente do indicativo: despir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "despimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DESPIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c248",
      "topic": "mudancas",
      "pt": "eles despem",
      "es": "DESVESTIR · ellos/ellas",
      "note": "Presente do indicativo: despir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "despem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DESPIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c249",
      "topic": "mudancas",
      "pt": "eu durmo",
      "es": "DORMIR · yo",
      "note": "Presente do indicativo: dormir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "durmo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DORMIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c250",
      "topic": "mudancas",
      "pt": "tu dormes",
      "es": "DORMIR · tú",
      "note": "Presente do indicativo: dormir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dormes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DORMIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c251",
      "topic": "mudancas",
      "pt": "ele dorme",
      "es": "DORMIR · él/ella",
      "note": "Presente do indicativo: dormir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dorme"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DORMIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c252",
      "topic": "mudancas",
      "pt": "nós dormimos",
      "es": "DORMIR · nosotros",
      "note": "Presente do indicativo: dormir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dormimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DORMIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c253",
      "topic": "mudancas",
      "pt": "eles dormem",
      "es": "DORMIR · ellos/ellas",
      "note": "Presente do indicativo: dormir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "dormem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «DORMIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c254",
      "topic": "mudancas",
      "pt": "eu fujo",
      "es": "HUIR · yo",
      "note": "Presente do indicativo: fugir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fujo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FUGIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c255",
      "topic": "mudancas",
      "pt": "tu foges",
      "es": "HUIR · tú",
      "note": "Presente do indicativo: fugir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "foges"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FUGIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c256",
      "topic": "mudancas",
      "pt": "ele foge",
      "es": "HUIR · él/ella",
      "note": "Presente do indicativo: fugir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "foge"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FUGIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c257",
      "topic": "mudancas",
      "pt": "nós fugimos",
      "es": "HUIR · nosotros",
      "note": "Presente do indicativo: fugir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fugimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FUGIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c258",
      "topic": "mudancas",
      "pt": "eles fogem",
      "es": "HUIR · ellos/ellas",
      "note": "Presente do indicativo: fugir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "fogem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «FUGIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c259",
      "topic": "mudancas",
      "pt": "eu meço",
      "es": "MEDIR · yo",
      "note": "Presente do indicativo: medir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "meço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «MEDIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c260",
      "topic": "mudancas",
      "pt": "tu medes",
      "es": "MEDIR · tú",
      "note": "Presente do indicativo: medir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "medes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «MEDIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c261",
      "topic": "mudancas",
      "pt": "ele mede",
      "es": "MEDIR · él/ella",
      "note": "Presente do indicativo: medir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "mede"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «MEDIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c262",
      "topic": "mudancas",
      "pt": "nós medimos",
      "es": "MEDIR · nosotros",
      "note": "Presente do indicativo: medir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "medimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «MEDIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c263",
      "topic": "mudancas",
      "pt": "eles medem",
      "es": "MEDIR · ellos/ellas",
      "note": "Presente do indicativo: medir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "medem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «MEDIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c264",
      "topic": "mudancas",
      "pt": "eu ouço",
      "es": "OÍR · yo",
      "note": "Presente do indicativo: ouvir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ouço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «OUVIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c265",
      "topic": "mudancas",
      "pt": "tu ouves",
      "es": "OÍR · tú",
      "note": "Presente do indicativo: ouvir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ouves"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «OUVIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c266",
      "topic": "mudancas",
      "pt": "ele ouve",
      "es": "OÍR · él/ella",
      "note": "Presente do indicativo: ouvir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ouve"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «OUVIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c267",
      "topic": "mudancas",
      "pt": "nós ouvimos",
      "es": "OÍR · nosotros",
      "note": "Presente do indicativo: ouvir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ouvimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «OUVIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c268",
      "topic": "mudancas",
      "pt": "eles ouvem",
      "es": "OÍR · ellos/ellas",
      "note": "Presente do indicativo: ouvir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "ouvem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «OUVIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c269",
      "topic": "mudancas",
      "pt": "eu passeio",
      "es": "PASEAR · yo",
      "note": "Presente do indicativo: passear. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "passeio"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PASSEAR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c270",
      "topic": "mudancas",
      "pt": "tu passeias",
      "es": "PASEAR · tú",
      "note": "Presente do indicativo: passear. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "passeias"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PASSEAR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c271",
      "topic": "mudancas",
      "pt": "ele passeia",
      "es": "PASEAR · él/ella",
      "note": "Presente do indicativo: passear. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "passeia"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PASSEAR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c272",
      "topic": "mudancas",
      "pt": "nós passeamos",
      "es": "PASEAR · nosotros",
      "note": "Presente do indicativo: passear. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "passeamos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PASSEAR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c273",
      "topic": "mudancas",
      "pt": "eles passeiam",
      "es": "PASEAR · ellos/ellas",
      "note": "Presente do indicativo: passear. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "passeiam"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PASSEAR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c274",
      "topic": "mudancas",
      "pt": "eu pareço",
      "es": "PARECER · yo",
      "note": "Presente do indicativo: parecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pareço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PARECER» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c275",
      "topic": "mudancas",
      "pt": "tu pareces",
      "es": "PARECER · tú",
      "note": "Presente do indicativo: parecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pareces"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PARECER» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c276",
      "topic": "mudancas",
      "pt": "ele parece",
      "es": "PARECER · él/ella",
      "note": "Presente do indicativo: parecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "parece"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PARECER» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c277",
      "topic": "mudancas",
      "pt": "nós parecemos",
      "es": "PARECER · nosotros",
      "note": "Presente do indicativo: parecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "parecemos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PARECER» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c278",
      "topic": "mudancas",
      "pt": "eles parecem",
      "es": "PARECER · ellos/ellas",
      "note": "Presente do indicativo: parecer. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "parecem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PARECER» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c279",
      "topic": "mudancas",
      "pt": "eu peço",
      "es": "PEDIR · yo",
      "note": "Presente do indicativo: pedir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "peço"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PEDIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c280",
      "topic": "mudancas",
      "pt": "tu pedes",
      "es": "PEDIR · tú",
      "note": "Presente do indicativo: pedir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pedes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PEDIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c281",
      "topic": "mudancas",
      "pt": "ele pede",
      "es": "PEDIR · él/ella",
      "note": "Presente do indicativo: pedir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pede"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PEDIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c282",
      "topic": "mudancas",
      "pt": "nós pedimos",
      "es": "PEDIR · nosotros",
      "note": "Presente do indicativo: pedir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pedimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PEDIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c283",
      "topic": "mudancas",
      "pt": "eles pedem",
      "es": "PEDIR · ellos/ellas",
      "note": "Presente do indicativo: pedir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "pedem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PEDIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c284",
      "topic": "mudancas",
      "pt": "eu prefiro",
      "es": "PREFERIR · yo",
      "note": "Presente do indicativo: preferir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "prefiro"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PREFERIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c285",
      "topic": "mudancas",
      "pt": "tu preferes",
      "es": "PREFERIR · tú",
      "note": "Presente do indicativo: preferir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "preferes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PREFERIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c286",
      "topic": "mudancas",
      "pt": "ele prefere",
      "es": "PREFERIR · él/ella",
      "note": "Presente do indicativo: preferir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "prefere"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PREFERIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c287",
      "topic": "mudancas",
      "pt": "nós preferimos",
      "es": "PREFERIR · nosotros",
      "note": "Presente do indicativo: preferir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "preferimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PREFERIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c288",
      "topic": "mudancas",
      "pt": "eles preferem",
      "es": "PREFERIR · ellos/ellas",
      "note": "Presente do indicativo: preferir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "preferem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «PREFERIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c289",
      "topic": "mudancas",
      "pt": "eu sigo",
      "es": "SEGUIR · yo",
      "note": "Presente do indicativo: seguir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sigo"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SEGUIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c290",
      "topic": "mudancas",
      "pt": "tu segues",
      "es": "SEGUIR · tú",
      "note": "Presente do indicativo: seguir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "segues"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SEGUIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c291",
      "topic": "mudancas",
      "pt": "ele segue",
      "es": "SEGUIR · él/ella",
      "note": "Presente do indicativo: seguir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "segue"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SEGUIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c292",
      "topic": "mudancas",
      "pt": "nós seguimos",
      "es": "SEGUIR · nosotros",
      "note": "Presente do indicativo: seguir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "seguimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SEGUIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c293",
      "topic": "mudancas",
      "pt": "eles seguem",
      "es": "SEGUIR · ellos/ellas",
      "note": "Presente do indicativo: seguir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "seguem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SEGUIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c294",
      "topic": "mudancas",
      "pt": "eu sinto",
      "es": "SENTIR · yo",
      "note": "Presente do indicativo: sentir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sinto"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SENTIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c295",
      "topic": "mudancas",
      "pt": "tu sentes",
      "es": "SENTIR · tú",
      "note": "Presente do indicativo: sentir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sentes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SENTIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c296",
      "topic": "mudancas",
      "pt": "ele sente",
      "es": "SENTIR · él/ella",
      "note": "Presente do indicativo: sentir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sente"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SENTIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c297",
      "topic": "mudancas",
      "pt": "nós sentimos",
      "es": "SENTIR · nosotros",
      "note": "Presente do indicativo: sentir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sentimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SENTIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c298",
      "topic": "mudancas",
      "pt": "eles sentem",
      "es": "SENTIR · ellos/ellas",
      "note": "Presente do indicativo: sentir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "sentem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «SENTIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c299",
      "topic": "mudancas",
      "pt": "eu visto",
      "es": "VESTIR · yo",
      "note": "Presente do indicativo: vestir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "visto"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VESTIR» en presente para «eu». Escribe el pronombre y la forma."
    },
    {
      "id": "c300",
      "topic": "mudancas",
      "pt": "tu vestes",
      "es": "VESTIR · tú",
      "note": "Presente do indicativo: vestir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vestes"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VESTIR» en presente para «tu». Escribe el pronombre y la forma."
    },
    {
      "id": "c301",
      "topic": "mudancas",
      "pt": "ele veste",
      "es": "VESTIR · él/ella",
      "note": "Presente do indicativo: vestir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "veste"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VESTIR» en presente para «ele/ela». Escribe el pronombre y la forma."
    },
    {
      "id": "c302",
      "topic": "mudancas",
      "pt": "nós vestimos",
      "es": "VESTIR · nosotros",
      "note": "Presente do indicativo: vestir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vestimos"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VESTIR» en presente para «nós». Escribe el pronombre y la forma."
    },
    {
      "id": "c303",
      "topic": "mudancas",
      "pt": "eles vestem",
      "es": "VESTIR · ellos/ellas",
      "note": "Presente do indicativo: vestir. En «você» se emplea la forma de «ele/ela».",
      "alternates": [
        "vestem"
      ],
      "kind": "conjugation",
      "prompt": "Conjuga «VESTIR» en presente para «eles/elas». Escribe el pronombre y la forma."
    },
    {
      "id": "c304",
      "topic": "horas",
      "pt": "É uma hora.",
      "es": "Es la una en punto.",
      "note": "Hora en formato digital: 01:00.",
      "alternates": [],
      "kind": "clock",
      "time": "01:00",
      "prompt": "Escribe en portugués la hora 01:00 con el sistema de «e» o «menos»."
    },
    {
      "id": "c305",
      "topic": "horas",
      "pt": "São duas horas.",
      "es": "Son las dos en punto.",
      "note": "Hora en formato digital: 02:00.",
      "alternates": [],
      "kind": "clock",
      "time": "02:00",
      "prompt": "Escribe en portugués la hora 02:00 con el sistema de «e» o «menos»."
    },
    {
      "id": "c306",
      "topic": "horas",
      "pt": "São três e cinco.",
      "es": "Son las tres y cinco.",
      "note": "Hora en formato digital: 03:05.",
      "alternates": [],
      "kind": "clock",
      "time": "03:05",
      "prompt": "Escribe en portugués la hora 03:05 con el sistema de «e» o «menos»."
    },
    {
      "id": "c307",
      "topic": "horas",
      "pt": "São quatro e dez.",
      "es": "Son las cuatro y diez.",
      "note": "Hora en formato digital: 04:10.",
      "alternates": [],
      "kind": "clock",
      "time": "04:10",
      "prompt": "Escribe en portugués la hora 04:10 con el sistema de «e» o «menos»."
    },
    {
      "id": "c308",
      "topic": "horas",
      "pt": "São cinco e um quarto.",
      "es": "Son las cinco y cuarto.",
      "note": "Hora en formato digital: 05:15.",
      "alternates": [],
      "kind": "clock",
      "time": "05:15",
      "prompt": "Escribe en portugués la hora 05:15 con el sistema de «e» o «menos»."
    },
    {
      "id": "c309",
      "topic": "horas",
      "pt": "São seis e vinte.",
      "es": "Son las seis y veinte.",
      "note": "Hora en formato digital: 06:20.",
      "alternates": [],
      "kind": "clock",
      "time": "06:20",
      "prompt": "Escribe en portugués la hora 06:20 con el sistema de «e» o «menos»."
    },
    {
      "id": "c310",
      "topic": "horas",
      "pt": "São sete e vinte e cinco.",
      "es": "Son las siete y veinticinco.",
      "note": "Hora en formato digital: 07:25.",
      "alternates": [],
      "kind": "clock",
      "time": "07:25",
      "prompt": "Escribe en portugués la hora 07:25 con el sistema de «e» o «menos»."
    },
    {
      "id": "c311",
      "topic": "horas",
      "pt": "São oito e meia.",
      "es": "Son las ocho y media.",
      "note": "Hora en formato digital: 08:30.",
      "alternates": [],
      "kind": "clock",
      "time": "08:30",
      "prompt": "Escribe en portugués la hora 08:30 con el sistema de «e» o «menos»."
    },
    {
      "id": "c312",
      "topic": "horas",
      "pt": "São dez menos vinte e cinco.",
      "es": "Son las diez menos veinticinco.",
      "note": "Hora en formato digital: 09:35.",
      "alternates": [],
      "kind": "clock",
      "time": "09:35",
      "prompt": "Escribe en portugués la hora 09:35 con el sistema de «e» o «menos»."
    },
    {
      "id": "c313",
      "topic": "horas",
      "pt": "São onze menos vinte.",
      "es": "Son las once menos veinte.",
      "note": "Hora en formato digital: 10:40.",
      "alternates": [],
      "kind": "clock",
      "time": "10:40",
      "prompt": "Escribe en portugués la hora 10:40 con el sistema de «e» o «menos»."
    },
    {
      "id": "c314",
      "topic": "horas",
      "pt": "São doze menos um quarto.",
      "es": "Son las doce menos cuarto.",
      "note": "Hora en formato digital: 11:45.",
      "alternates": [],
      "kind": "clock",
      "time": "11:45",
      "prompt": "Escribe en portugués la hora 11:45 con el sistema de «e» o «menos»."
    },
    {
      "id": "c315",
      "topic": "horas",
      "pt": "É uma menos dez.",
      "es": "Es la una menos diez.",
      "note": "Hora en formato digital: 12:50.",
      "alternates": [],
      "kind": "clock",
      "time": "12:50",
      "prompt": "Escribe en portugués la hora 12:50 con el sistema de «e» o «menos»."
    },
    {
      "id": "c316",
      "topic": "horas",
      "pt": "São duas menos cinco.",
      "es": "Son las dos menos cinco.",
      "note": "Hora en formato digital: 13:55.",
      "alternates": [],
      "kind": "clock",
      "time": "13:55",
      "prompt": "Escribe en portugués la hora 13:55 con el sistema de «e» o «menos»."
    },
    {
      "id": "c317",
      "topic": "horas",
      "pt": "São duas horas.",
      "es": "Son las dos.",
      "note": "Hora en formato digital: 14:00.",
      "alternates": [],
      "kind": "clock",
      "time": "14:00",
      "prompt": "Escribe en portugués la hora 14:00 con el sistema de «e» o «menos»."
    },
    {
      "id": "c318",
      "topic": "horas",
      "pt": "São três e dez.",
      "es": "Son las tres y diez.",
      "note": "Hora en formato digital: 15:10.",
      "alternates": [],
      "kind": "clock",
      "time": "15:10",
      "prompt": "Escribe en portugués la hora 15:10 con el sistema de «e» o «menos»."
    },
    {
      "id": "c319",
      "topic": "horas",
      "pt": "São quatro e um quarto.",
      "es": "Son las cuatro y cuarto.",
      "note": "Hora en formato digital: 16:15.",
      "alternates": [],
      "kind": "clock",
      "time": "16:15",
      "prompt": "Escribe en portugués la hora 16:15 con el sistema de «e» o «menos»."
    },
    {
      "id": "c320",
      "topic": "horas",
      "pt": "São cinco e vinte.",
      "es": "Son las cinco y veinte.",
      "note": "Hora en formato digital: 17:20.",
      "alternates": [],
      "kind": "clock",
      "time": "17:20",
      "prompt": "Escribe en portugués la hora 17:20 con el sistema de «e» o «menos»."
    },
    {
      "id": "c321",
      "topic": "horas",
      "pt": "São seis e vinte e cinco.",
      "es": "Son las seis y veinticinco.",
      "note": "Hora en formato digital: 18:25.",
      "alternates": [],
      "kind": "clock",
      "time": "18:25",
      "prompt": "Escribe en portugués la hora 18:25 con el sistema de «e» o «menos»."
    },
    {
      "id": "c322",
      "topic": "horas",
      "pt": "São sete e meia.",
      "es": "Son las siete y media.",
      "note": "Hora en formato digital: 19:30.",
      "alternates": [],
      "kind": "clock",
      "time": "19:30",
      "prompt": "Escribe en portugués la hora 19:30 con el sistema de «e» o «menos»."
    },
    {
      "id": "c323",
      "topic": "horas",
      "pt": "São nove menos vinte e cinco.",
      "es": "Son las nueve menos veinticinco.",
      "note": "Hora en formato digital: 20:35.",
      "alternates": [],
      "kind": "clock",
      "time": "20:35",
      "prompt": "Escribe en portugués la hora 20:35 con el sistema de «e» o «menos»."
    },
    {
      "id": "c324",
      "topic": "horas",
      "pt": "São dez menos vinte.",
      "es": "Son las diez menos veinte.",
      "note": "Hora en formato digital: 21:40.",
      "alternates": [],
      "kind": "clock",
      "time": "21:40",
      "prompt": "Escribe en portugués la hora 21:40 con el sistema de «e» o «menos»."
    },
    {
      "id": "c325",
      "topic": "horas",
      "pt": "São onze menos um quarto.",
      "es": "Son las once menos cuarto.",
      "note": "Hora en formato digital: 22:45.",
      "alternates": [],
      "kind": "clock",
      "time": "22:45",
      "prompt": "Escribe en portugués la hora 22:45 con el sistema de «e» o «menos»."
    },
    {
      "id": "c326",
      "topic": "horas",
      "pt": "São doze menos dez.",
      "es": "Son las doce menos diez.",
      "note": "Hora en formato digital: 23:50.",
      "alternates": [],
      "kind": "clock",
      "time": "23:50",
      "prompt": "Escribe en portugués la hora 23:50 con el sistema de «e» o «menos»."
    },
    {
      "id": "c327",
      "topic": "horas",
      "pt": "É meia-noite.",
      "es": "Es medianoche.",
      "note": "Hora en formato digital: 00:00.",
      "alternates": [],
      "kind": "clock",
      "time": "00:00",
      "prompt": "Escribe en portugués la hora 00:00 con el sistema de «e» o «menos»."
    },
    {
      "id": "c328",
      "topic": "horas",
      "pt": "É meio-dia.",
      "es": "Es mediodía.",
      "note": "Hora en formato digital: 12:00.",
      "alternates": [],
      "kind": "clock",
      "time": "12:00",
      "prompt": "Escribe en portugués la hora 12:00 con el sistema de «e» o «menos»."
    },
    {
      "id": "c329",
      "topic": "paises",
      "pt": "o Afeganistão",
      "es": "Afganistán",
      "note": "Gentilicio: afegão. Capital: Cabul. Idioma(s) de la hoja: pastó, dari.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Afganistán»."
    },
    {
      "id": "c330",
      "topic": "paises",
      "pt": "a Alemanha",
      "es": "Alemania",
      "note": "Gentilicio: alemão. Capital: Berlim. Idioma(s) de la hoja: alemão.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Alemania»."
    },
    {
      "id": "c331",
      "topic": "paises",
      "pt": "Angola",
      "es": "Angola",
      "note": "Gentilicio: angolano. Capital: Luanda. Idioma(s) de la hoja: português.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Angola»."
    },
    {
      "id": "c332",
      "topic": "paises",
      "pt": "a Argentina",
      "es": "Argentina",
      "note": "Gentilicio: argentino. Capital: Buenos Aires. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Argentina»."
    },
    {
      "id": "c333",
      "topic": "paises",
      "pt": "a Austrália",
      "es": "Australia",
      "note": "Gentilicio: australiano. Capital: Camberra. Idioma(s) de la hoja: inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Australia»."
    },
    {
      "id": "c334",
      "topic": "paises",
      "pt": "a Áustria",
      "es": "Austria",
      "note": "Gentilicio: austríaco. Capital: Viena. Idioma(s) de la hoja: alemão.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Austria»."
    },
    {
      "id": "c335",
      "topic": "paises",
      "pt": "o Bangladesh",
      "es": "Bangladés",
      "note": "Gentilicio: bengalês. Capital: Daca. Idioma(s) de la hoja: bengali.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Bangladés»."
    },
    {
      "id": "c336",
      "topic": "paises",
      "pt": "a Bélgica",
      "es": "Bélgica",
      "note": "Gentilicio: belga. Capital: Bruxelas. Idioma(s) de la hoja: neerlandês, francês, alemão.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Bélgica»."
    },
    {
      "id": "c337",
      "topic": "paises",
      "pt": "Belize",
      "es": "Belice",
      "note": "Gentilicio: belizenho. Capital: Belmopan. Idioma(s) de la hoja: inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Belice»."
    },
    {
      "id": "c338",
      "topic": "paises",
      "pt": "a Bolívia",
      "es": "Bolivia",
      "note": "Gentilicio: boliviano. Capital: La Paz / Sucre. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Bolivia»."
    },
    {
      "id": "c339",
      "topic": "paises",
      "pt": "o Brasil",
      "es": "Brasil",
      "note": "Gentilicio: brasileiro. Capital: Brasília. Idioma(s) de la hoja: português.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Brasil»."
    },
    {
      "id": "c340",
      "topic": "paises",
      "pt": "Cabo Verde",
      "es": "Cabo Verde",
      "note": "Gentilicio: cabo-verdiano. Capital: Praia. Idioma(s) de la hoja: português.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Cabo Verde»."
    },
    {
      "id": "c341",
      "topic": "paises",
      "pt": "o Canadá",
      "es": "Canadá",
      "note": "Gentilicio: canadense. Capital: Ottawa. Idioma(s) de la hoja: inglês, francês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Canadá»."
    },
    {
      "id": "c342",
      "topic": "paises",
      "pt": "o Chile",
      "es": "Chile",
      "note": "Gentilicio: chileno. Capital: Santiago. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Chile»."
    },
    {
      "id": "c343",
      "topic": "paises",
      "pt": "a China",
      "es": "China",
      "note": "Gentilicio: chinês. Capital: Pequim. Idioma(s) de la hoja: mandarim.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «China»."
    },
    {
      "id": "c344",
      "topic": "paises",
      "pt": "a Colômbia",
      "es": "Colombia",
      "note": "Gentilicio: colombiano. Capital: Bogotá. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Colombia»."
    },
    {
      "id": "c345",
      "topic": "paises",
      "pt": "a Coreia do Sul",
      "es": "Corea del Sur",
      "note": "Gentilicio: sul-coreano. Capital: Seul. Idioma(s) de la hoja: coreano.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Corea del Sur»."
    },
    {
      "id": "c346",
      "topic": "paises",
      "pt": "a Coreia do Norte",
      "es": "Corea del Norte",
      "note": "Gentilicio: norte-coreano. Capital: Pyongyang. Idioma(s) de la hoja: coreano.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Corea del Norte»."
    },
    {
      "id": "c347",
      "topic": "paises",
      "pt": "a Costa Rica",
      "es": "Costa Rica",
      "note": "Gentilicio: costa-ricense. Capital: São José. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Costa Rica»."
    },
    {
      "id": "c348",
      "topic": "paises",
      "pt": "a Croácia",
      "es": "Croacia",
      "note": "Gentilicio: croata. Capital: Zagreb. Idioma(s) de la hoja: croata.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Croacia»."
    },
    {
      "id": "c349",
      "topic": "paises",
      "pt": "Cuba",
      "es": "Cuba",
      "note": "Gentilicio: cubano. Capital: Havana. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Cuba»."
    },
    {
      "id": "c350",
      "topic": "paises",
      "pt": "a Dinamarca",
      "es": "Dinamarca",
      "note": "Gentilicio: dinamarquês. Capital: Copenhague. Idioma(s) de la hoja: dinamarquês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Dinamarca»."
    },
    {
      "id": "c351",
      "topic": "paises",
      "pt": "o Egito",
      "es": "Egipto",
      "note": "Gentilicio: egípcio. Capital: Cairo. Idioma(s) de la hoja: árabe.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Egipto»."
    },
    {
      "id": "c352",
      "topic": "paises",
      "pt": "El Salvador",
      "es": "El Salvador",
      "note": "Gentilicio: salvadorenho. Capital: São Salvador. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «El Salvador»."
    },
    {
      "id": "c353",
      "topic": "paises",
      "pt": "os Emirados Árabes",
      "es": "Emiratos Árabes Unidos",
      "note": "Gentilicio: emiradense. Capital: Abu Dhabi. Idioma(s) de la hoja: árabe.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Emiratos Árabes Unidos»."
    },
    {
      "id": "c354",
      "topic": "paises",
      "pt": "o Equador",
      "es": "Ecuador",
      "note": "Gentilicio: equatoriano. Capital: Quito. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Ecuador»."
    },
    {
      "id": "c355",
      "topic": "paises",
      "pt": "a Espanha",
      "es": "España",
      "note": "Gentilicio: espanhol. Capital: Madrid. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «España»."
    },
    {
      "id": "c356",
      "topic": "paises",
      "pt": "os Estados Unidos",
      "es": "Estados Unidos",
      "note": "Gentilicio: estadunidense. Capital: Washington. Idioma(s) de la hoja: inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Estados Unidos»."
    },
    {
      "id": "c357",
      "topic": "paises",
      "pt": "a França",
      "es": "Francia",
      "note": "Gentilicio: francês. Capital: Paris. Idioma(s) de la hoja: francês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Francia»."
    },
    {
      "id": "c358",
      "topic": "paises",
      "pt": "a Grécia",
      "es": "Grecia",
      "note": "Gentilicio: grego. Capital: Atenas. Idioma(s) de la hoja: grego.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Grecia»."
    },
    {
      "id": "c359",
      "topic": "paises",
      "pt": "a Guatemala",
      "es": "Guatemala",
      "note": "Gentilicio: guatemalteco. Capital: Cidade da Guatemala. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Guatemala»."
    },
    {
      "id": "c360",
      "topic": "paises",
      "pt": "a Guiana",
      "es": "Guyana",
      "note": "Gentilicio: guianês. Capital: Georgetown. Idioma(s) de la hoja: inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Guyana»."
    },
    {
      "id": "c361",
      "topic": "paises",
      "pt": "o Haiti",
      "es": "Haití",
      "note": "Gentilicio: haitiano. Capital: Porto Príncipe. Idioma(s) de la hoja: francês, crioulo haitiano.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Haití»."
    },
    {
      "id": "c362",
      "topic": "paises",
      "pt": "Honduras",
      "es": "Honduras",
      "note": "Gentilicio: hondurenho. Capital: Tegucigalpa. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Honduras»."
    },
    {
      "id": "c363",
      "topic": "paises",
      "pt": "a Índia",
      "es": "India",
      "note": "Gentilicio: indiano. Capital: Nova Deli. Idioma(s) de la hoja: hindi, inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «India»."
    },
    {
      "id": "c364",
      "topic": "paises",
      "pt": "a Indonésia",
      "es": "Indonesia",
      "note": "Gentilicio: indonésio. Capital: Jacarta. Idioma(s) de la hoja: indonésio.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Indonesia»."
    },
    {
      "id": "c365",
      "topic": "paises",
      "pt": "o Irã",
      "es": "Irán",
      "note": "Gentilicio: iraniano. Capital: Teerã. Idioma(s) de la hoja: persa.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Irán»."
    },
    {
      "id": "c366",
      "topic": "paises",
      "pt": "o Iraque",
      "es": "Irak",
      "note": "Gentilicio: iraquiano. Capital: Bagdá. Idioma(s) de la hoja: árabe, curdo.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Irak»."
    },
    {
      "id": "c367",
      "topic": "paises",
      "pt": "a Irlanda",
      "es": "Irlanda",
      "note": "Gentilicio: irlandês. Capital: Dublin. Idioma(s) de la hoja: irlandês, inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Irlanda»."
    },
    {
      "id": "c368",
      "topic": "paises",
      "pt": "Israel",
      "es": "Israel",
      "note": "Gentilicio: israelense. Capital: no indicada en la hoja. Idioma(s) de la hoja: hebraico.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Israel»."
    },
    {
      "id": "c369",
      "topic": "paises",
      "pt": "o Japão",
      "es": "Japón",
      "note": "Gentilicio: japonês. Capital: Tóquio. Idioma(s) de la hoja: japonês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Japón»."
    },
    {
      "id": "c370",
      "topic": "paises",
      "pt": "o Marrocos",
      "es": "Marruecos",
      "note": "Gentilicio: marroquino. Capital: Rabat. Idioma(s) de la hoja: árabe, amazigue.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Marruecos»."
    },
    {
      "id": "c371",
      "topic": "paises",
      "pt": "o México",
      "es": "México",
      "note": "Gentilicio: mexicano. Capital: Cidade do México. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «México»."
    },
    {
      "id": "c372",
      "topic": "paises",
      "pt": "a Nicarágua",
      "es": "Nicaragua",
      "note": "Gentilicio: nicaraguense. Capital: Manágua. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Nicaragua»."
    },
    {
      "id": "c373",
      "topic": "paises",
      "pt": "Noruega",
      "es": "Noruega",
      "note": "Gentilicio: norueguês. Capital: Oslo. Idioma(s) de la hoja: norueguês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Noruega»."
    },
    {
      "id": "c374",
      "topic": "paises",
      "pt": "a Nova Zelândia",
      "es": "Nueva Zelanda",
      "note": "Gentilicio: neozelandês. Capital: Wellington. Idioma(s) de la hoja: inglês, maori.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Nueva Zelanda»."
    },
    {
      "id": "c375",
      "topic": "paises",
      "pt": "a Holanda",
      "es": "Holanda",
      "note": "Gentilicio: neerlandês. Capital: Amsterdã. Idioma(s) de la hoja: neerlandês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Holanda»."
    },
    {
      "id": "c376",
      "topic": "paises",
      "pt": "o Panamá",
      "es": "Panamá",
      "note": "Gentilicio: panamenho. Capital: Cidade do Panamá. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Panamá»."
    },
    {
      "id": "c377",
      "topic": "paises",
      "pt": "o Paquistão",
      "es": "Pakistán",
      "note": "Gentilicio: paquistanês. Capital: Islamabade. Idioma(s) de la hoja: urdu, inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Pakistán»."
    },
    {
      "id": "c378",
      "topic": "paises",
      "pt": "o Paraguai",
      "es": "Paraguay",
      "note": "Gentilicio: paraguaio. Capital: Assunção. Idioma(s) de la hoja: espanhol, guarani.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Paraguay»."
    },
    {
      "id": "c379",
      "topic": "paises",
      "pt": "o Peru",
      "es": "Perú",
      "note": "Gentilicio: peruano. Capital: Lima. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Perú»."
    },
    {
      "id": "c380",
      "topic": "paises",
      "pt": "Portugal",
      "es": "Portugal",
      "note": "Gentilicio: português. Capital: Lisboa. Idioma(s) de la hoja: português.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Portugal»."
    },
    {
      "id": "c381",
      "topic": "paises",
      "pt": "o Reino Unido",
      "es": "Reino Unido",
      "note": "Gentilicio: britânico. Capital: Londres. Idioma(s) de la hoja: inglês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Reino Unido»."
    },
    {
      "id": "c382",
      "topic": "paises",
      "pt": "a Rússia",
      "es": "Rusia",
      "note": "Gentilicio: russo. Capital: Moscou. Idioma(s) de la hoja: russo.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Rusia»."
    },
    {
      "id": "c383",
      "topic": "paises",
      "pt": "a Suécia",
      "es": "Suecia",
      "note": "Gentilicio: sueco. Capital: Estocolmo. Idioma(s) de la hoja: sueco.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Suecia»."
    },
    {
      "id": "c384",
      "topic": "paises",
      "pt": "a Suíça",
      "es": "Suiza",
      "note": "Gentilicio: suíço. Capital: Berna. Idioma(s) de la hoja: alemão, francês, italiano, romanche.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Suiza»."
    },
    {
      "id": "c385",
      "topic": "paises",
      "pt": "o Suriname",
      "es": "Surinam",
      "note": "Gentilicio: surinamês. Capital: Paramaribo. Idioma(s) de la hoja: neerlandês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Surinam»."
    },
    {
      "id": "c386",
      "topic": "paises",
      "pt": "a Tailândia",
      "es": "Tailandia",
      "note": "Gentilicio: tailandês. Capital: Bangkok. Idioma(s) de la hoja: tailandês.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Tailandia»."
    },
    {
      "id": "c387",
      "topic": "paises",
      "pt": "a Venezuela",
      "es": "Venezuela",
      "note": "Gentilicio: venezuelano. Capital: Caracas. Idioma(s) de la hoja: espanhol.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Venezuela»."
    },
    {
      "id": "c388",
      "topic": "paises",
      "pt": "o Vietnã",
      "es": "Vietnam",
      "note": "Gentilicio: vietnamita. Capital: Hanói. Idioma(s) de la hoja: vietnamita.",
      "alternates": [],
      "kind": "country",
      "prompt": "Escribe el nombre en portugués, con artículo cuando lo lleve: «Vietnam»."
    },
    {
      "id": "c389",
      "topic": "paises",
      "pt": "alemão",
      "es": "Gentilicio de Alemania",
      "note": "País: a Alemanha.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Alemania?"
    },
    {
      "id": "c390",
      "topic": "paises",
      "pt": "Berlim",
      "es": "Capital de Alemania",
      "note": "En el documento de clase: a Alemanha.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Alemania en portugués?"
    },
    {
      "id": "c391",
      "topic": "paises",
      "pt": "angolano",
      "es": "Gentilicio de Angola",
      "note": "País: Angola.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Angola?"
    },
    {
      "id": "c392",
      "topic": "paises",
      "pt": "Luanda",
      "es": "Capital de Angola",
      "note": "En el documento de clase: Angola.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Angola en portugués?"
    },
    {
      "id": "c393",
      "topic": "paises",
      "pt": "brasileiro",
      "es": "Gentilicio de Brasil",
      "note": "País: o Brasil.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Brasil?"
    },
    {
      "id": "c394",
      "topic": "paises",
      "pt": "Brasília",
      "es": "Capital de Brasil",
      "note": "En el documento de clase: o Brasil.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Brasil en portugués?"
    },
    {
      "id": "c395",
      "topic": "paises",
      "pt": "cabo-verdiano",
      "es": "Gentilicio de Cabo Verde",
      "note": "País: Cabo Verde.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Cabo Verde?"
    },
    {
      "id": "c396",
      "topic": "paises",
      "pt": "Praia",
      "es": "Capital de Cabo Verde",
      "note": "En el documento de clase: Cabo Verde.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Cabo Verde en portugués?"
    },
    {
      "id": "c397",
      "topic": "paises",
      "pt": "canadense",
      "es": "Gentilicio de Canadá",
      "note": "País: o Canadá.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Canadá?"
    },
    {
      "id": "c398",
      "topic": "paises",
      "pt": "Ottawa",
      "es": "Capital de Canadá",
      "note": "En el documento de clase: o Canadá.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Canadá en portugués?"
    },
    {
      "id": "c399",
      "topic": "paises",
      "pt": "chinês",
      "es": "Gentilicio de China",
      "note": "País: a China.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de China?"
    },
    {
      "id": "c400",
      "topic": "paises",
      "pt": "Pequim",
      "es": "Capital de China",
      "note": "En el documento de clase: a China.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de China en portugués?"
    },
    {
      "id": "c401",
      "topic": "paises",
      "pt": "espanhol",
      "es": "Gentilicio de España",
      "note": "País: a Espanha.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de España?"
    },
    {
      "id": "c402",
      "topic": "paises",
      "pt": "Madrid",
      "es": "Capital de España",
      "note": "En el documento de clase: a Espanha.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de España en portugués?"
    },
    {
      "id": "c403",
      "topic": "paises",
      "pt": "estadunidense",
      "es": "Gentilicio de Estados Unidos",
      "note": "País: os Estados Unidos.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Estados Unidos?"
    },
    {
      "id": "c404",
      "topic": "paises",
      "pt": "Washington",
      "es": "Capital de Estados Unidos",
      "note": "En el documento de clase: os Estados Unidos.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Estados Unidos en portugués?"
    },
    {
      "id": "c405",
      "topic": "paises",
      "pt": "francês",
      "es": "Gentilicio de Francia",
      "note": "País: a França.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Francia?"
    },
    {
      "id": "c406",
      "topic": "paises",
      "pt": "Paris",
      "es": "Capital de Francia",
      "note": "En el documento de clase: a França.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Francia en portugués?"
    },
    {
      "id": "c407",
      "topic": "paises",
      "pt": "grego",
      "es": "Gentilicio de Grecia",
      "note": "País: a Grécia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Grecia?"
    },
    {
      "id": "c408",
      "topic": "paises",
      "pt": "Atenas",
      "es": "Capital de Grecia",
      "note": "En el documento de clase: a Grécia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Grecia en portugués?"
    },
    {
      "id": "c409",
      "topic": "paises",
      "pt": "indiano",
      "es": "Gentilicio de India",
      "note": "País: a Índia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de India?"
    },
    {
      "id": "c410",
      "topic": "paises",
      "pt": "Nova Deli",
      "es": "Capital de India",
      "note": "En el documento de clase: a Índia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de India en portugués?"
    },
    {
      "id": "c411",
      "topic": "paises",
      "pt": "irlandês",
      "es": "Gentilicio de Irlanda",
      "note": "País: a Irlanda.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Irlanda?"
    },
    {
      "id": "c412",
      "topic": "paises",
      "pt": "Dublin",
      "es": "Capital de Irlanda",
      "note": "En el documento de clase: a Irlanda.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Irlanda en portugués?"
    },
    {
      "id": "c413",
      "topic": "paises",
      "pt": "japonês",
      "es": "Gentilicio de Japón",
      "note": "País: o Japão.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Japón?"
    },
    {
      "id": "c414",
      "topic": "paises",
      "pt": "Tóquio",
      "es": "Capital de Japón",
      "note": "En el documento de clase: o Japão.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Japón en portugués?"
    },
    {
      "id": "c415",
      "topic": "paises",
      "pt": "mexicano",
      "es": "Gentilicio de México",
      "note": "País: o México.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de México?"
    },
    {
      "id": "c416",
      "topic": "paises",
      "pt": "Cidade do México",
      "es": "Capital de México",
      "note": "En el documento de clase: o México.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de México en portugués?"
    },
    {
      "id": "c417",
      "topic": "paises",
      "pt": "português",
      "es": "Gentilicio de Portugal",
      "note": "País: Portugal.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Portugal?"
    },
    {
      "id": "c418",
      "topic": "paises",
      "pt": "Lisboa",
      "es": "Capital de Portugal",
      "note": "En el documento de clase: Portugal.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Portugal en portugués?"
    },
    {
      "id": "c419",
      "topic": "paises",
      "pt": "britânico",
      "es": "Gentilicio de Reino Unido",
      "note": "País: o Reino Unido.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Reino Unido?"
    },
    {
      "id": "c420",
      "topic": "paises",
      "pt": "Londres",
      "es": "Capital de Reino Unido",
      "note": "En el documento de clase: o Reino Unido.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Reino Unido en portugués?"
    },
    {
      "id": "c421",
      "topic": "paises",
      "pt": "russo",
      "es": "Gentilicio de Rusia",
      "note": "País: a Rússia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Rusia?"
    },
    {
      "id": "c422",
      "topic": "paises",
      "pt": "Moscou",
      "es": "Capital de Rusia",
      "note": "En el documento de clase: a Rússia.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Rusia en portugués?"
    },
    {
      "id": "c423",
      "topic": "paises",
      "pt": "suíço",
      "es": "Gentilicio de Suiza",
      "note": "País: a Suíça.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es el gentilicio en portugués de Suiza?"
    },
    {
      "id": "c424",
      "topic": "paises",
      "pt": "Berna",
      "es": "Capital de Suiza",
      "note": "En el documento de clase: a Suíça.",
      "alternates": [],
      "kind": "grammar",
      "prompt": "¿Cuál es la capital de Suiza en portugués?"
    },
    {
      "id": "c425",
      "topic": "falsos",
      "pt": "almoço",
      "es": "comida del mediodía",
      "note": "No confundir con el desayuno español.",
      "alternates": []
    },
    {
      "id": "c426",
      "topic": "falsos",
      "pt": "azeite",
      "es": "aceite de oliva",
      "note": "Aceite en portugués europeo se emplea especialmente para el de oliva.",
      "alternates": []
    },
    {
      "id": "c427",
      "topic": "falsos",
      "pt": "batata",
      "es": "patata",
      "note": "Falso amigo: la batata española suele ser batata-doce.",
      "alternates": []
    },
    {
      "id": "c428",
      "topic": "falsos",
      "pt": "batata-doce",
      "es": "boniato",
      "note": "Distinta de batata.",
      "alternates": []
    },
    {
      "id": "c429",
      "topic": "falsos",
      "pt": "bolacha",
      "es": "galleta",
      "note": "Alimentación.",
      "alternates": []
    },
    {
      "id": "c430",
      "topic": "falsos",
      "pt": "bolo",
      "es": "pastel, tarta",
      "note": "Alimentación.",
      "alternates": []
    },
    {
      "id": "c431",
      "topic": "falsos",
      "pt": "colorau",
      "es": "pimentón",
      "note": "Especia.",
      "alternates": []
    },
    {
      "id": "c432",
      "topic": "falsos",
      "pt": "doce",
      "es": "dulce",
      "note": "Alimentación.",
      "alternates": []
    },
    {
      "id": "c433",
      "topic": "falsos",
      "pt": "fiambre",
      "es": "fiambre, jamón cocido",
      "note": "Puede aparecer como fiambre de porco.",
      "alternates": []
    },
    {
      "id": "c434",
      "topic": "falsos",
      "pt": "gelado",
      "es": "helado",
      "note": "En portugués brasileño también se usa sorvete.",
      "alternates": []
    },
    {
      "id": "c435",
      "topic": "falsos",
      "pt": "jantar",
      "es": "cena",
      "note": "No es «almuerzo».",
      "alternates": []
    },
    {
      "id": "c436",
      "topic": "falsos",
      "pt": "lanche",
      "es": "merienda",
      "note": "Una comida entre las principales.",
      "alternates": []
    },
    {
      "id": "c437",
      "topic": "falsos",
      "pt": "legumes",
      "es": "verduras, hortalizas",
      "note": "Falso amigo: no equivale a legumbres.",
      "alternates": []
    },
    {
      "id": "c438",
      "topic": "falsos",
      "pt": "leguminosas",
      "es": "legumbres",
      "note": "Legumbres, como las lentejas.",
      "alternates": []
    },
    {
      "id": "c439",
      "topic": "falsos",
      "pt": "merenda",
      "es": "merienda",
      "note": "Término también usado en Portugal.",
      "alternates": []
    },
    {
      "id": "c440",
      "topic": "falsos",
      "pt": "molho",
      "es": "salsa de cocina",
      "note": "La salsa portuguesa es perejil.",
      "alternates": []
    },
    {
      "id": "c441",
      "topic": "falsos",
      "pt": "óleo",
      "es": "aceite vegetal",
      "note": "Ejemplo: óleo de girassol.",
      "alternates": []
    },
    {
      "id": "c442",
      "topic": "falsos",
      "pt": "pequeno-almoço",
      "es": "desayuno",
      "note": "En Portugal. En Brasil, café da manhã.",
      "alternates": []
    },
    {
      "id": "c443",
      "topic": "falsos",
      "pt": "pimento",
      "es": "pimiento",
      "note": "En Brasil se emplea pimentão.",
      "alternates": []
    },
    {
      "id": "c444",
      "topic": "falsos",
      "pt": "polvo",
      "es": "pulpo",
      "note": "No confundir con «polvo» en español.",
      "alternates": []
    },
    {
      "id": "c445",
      "topic": "falsos",
      "pt": "presunto",
      "es": "jamón",
      "note": "Puede referirse al jamón curado.",
      "alternates": []
    },
    {
      "id": "c446",
      "topic": "falsos",
      "pt": "queijo",
      "es": "queso",
      "note": "Alimentación.",
      "alternates": []
    },
    {
      "id": "c447",
      "topic": "falsos",
      "pt": "refeição",
      "es": "comida (cada una de las del día)",
      "note": "Alimentación.",
      "alternates": []
    },
    {
      "id": "c448",
      "topic": "falsos",
      "pt": "refrigerante",
      "es": "refresco",
      "note": "Bebida.",
      "alternates": []
    },
    {
      "id": "c449",
      "topic": "falsos",
      "pt": "salada",
      "es": "ensalada",
      "note": "Falso amigo: «salada» como adjetivo español significa «con sal».",
      "alternates": []
    },
    {
      "id": "c450",
      "topic": "falsos",
      "pt": "salgada",
      "es": "salada (que tiene mucha sal)",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c451",
      "topic": "falsos",
      "pt": "salsa",
      "es": "perejil",
      "note": "Falso amigo: no es salsa de cocina.",
      "alternates": []
    },
    {
      "id": "c452",
      "topic": "falsos",
      "pt": "sandes",
      "es": "bocadillo",
      "note": "Forma habitual en portugués europeo.",
      "alternates": []
    },
    {
      "id": "c453",
      "topic": "falsos",
      "pt": "sanduíche",
      "es": "sándwich",
      "note": "Otra forma registrada en el material.",
      "alternates": []
    },
    {
      "id": "c454",
      "topic": "falsos",
      "pt": "sobremesa",
      "es": "postre",
      "note": "Falso amigo: no es la tertulia después de comer.",
      "alternates": []
    },
    {
      "id": "c455",
      "topic": "falsos",
      "pt": "sorvete",
      "es": "helado",
      "note": "Forma habitual en portugués brasileño.",
      "alternates": []
    },
    {
      "id": "c456",
      "topic": "falsos",
      "pt": "temperar",
      "es": "aliñar",
      "note": "Ejemplo: aliñar una ensalada.",
      "alternates": []
    },
    {
      "id": "c457",
      "topic": "bruxas",
      "pt": "a abóbora",
      "es": "la calabaza",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c458",
      "topic": "bruxas",
      "pt": "a lanterna de abóbora",
      "es": "la linterna de calabaza",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c459",
      "topic": "bruxas",
      "pt": "a bruxa",
      "es": "la bruja",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c460",
      "topic": "bruxas",
      "pt": "o bruxo",
      "es": "el brujo",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c461",
      "topic": "bruxas",
      "pt": "a vassoura",
      "es": "la escoba",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c462",
      "topic": "bruxas",
      "pt": "o caldeirão",
      "es": "el caldero",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c463",
      "topic": "bruxas",
      "pt": "o fantasma",
      "es": "el fantasma",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c464",
      "topic": "bruxas",
      "pt": "o vampiro",
      "es": "el vampiro",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c465",
      "topic": "bruxas",
      "pt": "a múmia",
      "es": "la momia",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c466",
      "topic": "bruxas",
      "pt": "a teia de aranha",
      "es": "la tela de araña",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c467",
      "topic": "bruxas",
      "pt": "a caveira",
      "es": "la calavera",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c468",
      "topic": "bruxas",
      "pt": "o caixão",
      "es": "el ataúd",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c469",
      "topic": "bruxas",
      "pt": "o disfarce",
      "es": "el disfraz",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c470",
      "topic": "bruxas",
      "pt": "as guloseimas",
      "es": "las golosinas",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c471",
      "topic": "bruxas",
      "pt": "os rebuçados",
      "es": "los caramelos",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c472",
      "topic": "bruxas",
      "pt": "o susto",
      "es": "el susto",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c473",
      "topic": "bruxas",
      "pt": "o medo",
      "es": "el miedo",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c474",
      "topic": "bruxas",
      "pt": "a floresta encantada",
      "es": "el bosque encantado",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c475",
      "topic": "bruxas",
      "pt": "a casa assombrada",
      "es": "la casa encantada / embrujada",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c476",
      "topic": "bruxas",
      "pt": "o gato preto",
      "es": "el gato negro",
      "note": "Dia das Bruxas.",
      "alternates": []
    },
    {
      "id": "c477",
      "topic": "bruxas",
      "pt": "disfarçar-se",
      "es": "disfrazarse",
      "note": "Acciones de Halloween.",
      "alternates": []
    },
    {
      "id": "c478",
      "topic": "bruxas",
      "pt": "decorar a casa",
      "es": "decorar la casa",
      "note": "Acciones de Halloween.",
      "alternates": []
    },
    {
      "id": "c479",
      "topic": "bruxas",
      "pt": "esculpir uma abóbora",
      "es": "tallar una calabaza",
      "note": "Acciones de Halloween.",
      "alternates": []
    },
    {
      "id": "c480",
      "topic": "bruxas",
      "pt": "pregar um susto",
      "es": "dar un susto",
      "note": "Acciones de Halloween.",
      "alternates": []
    },
    {
      "id": "c481",
      "topic": "bruxas",
      "pt": "morrer de medo",
      "es": "morirse de miedo",
      "note": "Expresión informal.",
      "alternates": []
    },
    {
      "id": "c482",
      "topic": "bruxas",
      "pt": "assustador",
      "es": "aterrador",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c483",
      "topic": "bruxas",
      "pt": "arrepiante",
      "es": "espeluznante",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c484",
      "topic": "bruxas",
      "pt": "escuro",
      "es": "oscuro",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c485",
      "topic": "bruxas",
      "pt": "assombrado",
      "es": "embrujado",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c486",
      "topic": "bruxas",
      "pt": "o Dia de Todos os Santos",
      "es": "el Día de Todos los Santos",
      "note": "1 de noviembre.",
      "alternates": []
    },
    {
      "id": "c487",
      "topic": "bruxas",
      "pt": "os Fiéis Defuntos",
      "es": "los Fieles Difuntos",
      "note": "2 de noviembre.",
      "alternates": []
    },
    {
      "id": "c488",
      "topic": "bruxas",
      "pt": "as castanhas",
      "es": "las castañas",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c489",
      "topic": "bruxas",
      "pt": "as nozes",
      "es": "las nueces",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c490",
      "topic": "bruxas",
      "pt": "as avelãs",
      "es": "las avellanas",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c491",
      "topic": "bruxas",
      "pt": "as amêndoas",
      "es": "las almendras",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c492",
      "topic": "bruxas",
      "pt": "as passas",
      "es": "las pasas",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c493",
      "topic": "bruxas",
      "pt": "as romãs",
      "es": "las granadas",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c494",
      "topic": "bruxas",
      "pt": "os figos",
      "es": "los higos",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c495",
      "topic": "bruxas",
      "pt": "as tâmaras",
      "es": "los dátiles",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c496",
      "topic": "bruxas",
      "pt": "a broa",
      "es": "el pan de maíz",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c497",
      "topic": "bruxas",
      "pt": "a dádiva",
      "es": "el donativo",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c498",
      "topic": "bruxas",
      "pt": "a esmola",
      "es": "la limosna",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c499",
      "topic": "bruxas",
      "pt": "o cesto",
      "es": "la cesta",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c500",
      "topic": "bruxas",
      "pt": "o saco de pano",
      "es": "la bolsa de tela",
      "note": "Pão-por-Deus.",
      "alternates": []
    },
    {
      "id": "c501",
      "topic": "bruxas",
      "pt": "pedir o Pão-por-Deus",
      "es": "pedir el Pão-por-Deus",
      "note": "Tradición de visitas de puerta en puerta.",
      "alternates": []
    },
    {
      "id": "c502",
      "topic": "bruxas",
      "pt": "andar de porta em porta",
      "es": "ir de puerta en puerta",
      "note": "Tradición.",
      "alternates": []
    },
    {
      "id": "c503",
      "topic": "bruxas",
      "pt": "partilhar alimentos",
      "es": "compartir alimentos",
      "note": "Tradición.",
      "alternates": []
    },
    {
      "id": "c504",
      "topic": "bruxas",
      "pt": "manter uma tradição",
      "es": "mantener una tradición",
      "note": "Tradición.",
      "alternates": []
    },
    {
      "id": "c505",
      "topic": "bruxas",
      "pt": "Bolinhos e bolinhós, para mim e para vós!",
      "es": "¡Pastelitos para mí y para vosotros!",
      "note": "Verso tradicional recogido en la hoja.",
      "alternates": []
    },
    {
      "id": "c506",
      "topic": "reciclagem",
      "pt": "a reciclagem",
      "es": "el reciclaje",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c507",
      "topic": "reciclagem",
      "pt": "o lixo",
      "es": "la basura",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c508",
      "topic": "reciclagem",
      "pt": "o ambiente",
      "es": "el medio ambiente",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c509",
      "topic": "reciclagem",
      "pt": "a natureza",
      "es": "la naturaleza",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c510",
      "topic": "reciclagem",
      "pt": "o planeta",
      "es": "el planeta",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c511",
      "topic": "reciclagem",
      "pt": "a poluição",
      "es": "la contaminación",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c512",
      "topic": "reciclagem",
      "pt": "o desperdício",
      "es": "el desperdicio",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c513",
      "topic": "reciclagem",
      "pt": "o ecoponto",
      "es": "el punto de reciclaje",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c514",
      "topic": "reciclagem",
      "pt": "o caixote do lixo",
      "es": "el cubo de basura",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c515",
      "topic": "reciclagem",
      "pt": "a separação do lixo",
      "es": "la separación de la basura",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c516",
      "topic": "reciclagem",
      "pt": "a limpeza",
      "es": "la limpieza",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c517",
      "topic": "reciclagem",
      "pt": "a proteção",
      "es": "la protección",
      "note": "Vocabulario general.",
      "alternates": []
    },
    {
      "id": "c518",
      "topic": "reciclagem",
      "pt": "o vidro",
      "es": "el vidrio",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c519",
      "topic": "reciclagem",
      "pt": "a garrafa",
      "es": "la botella",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c520",
      "topic": "reciclagem",
      "pt": "o frasco",
      "es": "el frasco",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c521",
      "topic": "reciclagem",
      "pt": "o papel",
      "es": "el papel",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c522",
      "topic": "reciclagem",
      "pt": "o cartão",
      "es": "el cartón",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c523",
      "topic": "reciclagem",
      "pt": "o jornal",
      "es": "el periódico",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c524",
      "topic": "reciclagem",
      "pt": "a revista",
      "es": "la revista",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c525",
      "topic": "reciclagem",
      "pt": "a caixa",
      "es": "la caja",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c526",
      "topic": "reciclagem",
      "pt": "o plástico",
      "es": "el plástico",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c527",
      "topic": "reciclagem",
      "pt": "o saco",
      "es": "la bolsa",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c528",
      "topic": "reciclagem",
      "pt": "a embalagem",
      "es": "el envase",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c529",
      "topic": "reciclagem",
      "pt": "o metal",
      "es": "el metal",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c530",
      "topic": "reciclagem",
      "pt": "a lata",
      "es": "la lata",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c531",
      "topic": "reciclagem",
      "pt": "o alumínio",
      "es": "el aluminio",
      "note": "Material reciclable.",
      "alternates": []
    },
    {
      "id": "c532",
      "topic": "reciclagem",
      "pt": "o papelão",
      "es": "el contenedor de papel azul",
      "note": "En la tabla de la hoja: papel y cartón.",
      "alternates": []
    },
    {
      "id": "c533",
      "topic": "reciclagem",
      "pt": "o embalão",
      "es": "el contenedor de envases amarillo",
      "note": "En la tabla de la hoja: plástico y metal.",
      "alternates": []
    },
    {
      "id": "c534",
      "topic": "reciclagem",
      "pt": "o vidrão",
      "es": "el contenedor de vidrio verde",
      "note": "En la tabla de la hoja: botellas y frascos.",
      "alternates": []
    },
    {
      "id": "c535",
      "topic": "reciclagem",
      "pt": "o pilhão",
      "es": "el contenedor de pilas rojo",
      "note": "En la tabla de la hoja: pilas usadas.",
      "alternates": []
    },
    {
      "id": "c536",
      "topic": "reciclagem",
      "pt": "reciclar",
      "es": "reciclar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c537",
      "topic": "reciclagem",
      "pt": "separar",
      "es": "separar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c538",
      "topic": "reciclagem",
      "pt": "deitar fora",
      "es": "tirar a la basura",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c539",
      "topic": "reciclagem",
      "pt": "colocar",
      "es": "colocar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c540",
      "topic": "reciclagem",
      "pt": "reutilizar",
      "es": "reutilizar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c541",
      "topic": "reciclagem",
      "pt": "reduzir",
      "es": "reducir",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c542",
      "topic": "reciclagem",
      "pt": "limpar",
      "es": "limpiar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c543",
      "topic": "reciclagem",
      "pt": "proteger",
      "es": "proteger",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c544",
      "topic": "reciclagem",
      "pt": "poupar",
      "es": "ahorrar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c545",
      "topic": "reciclagem",
      "pt": "consumir",
      "es": "consumir",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c546",
      "topic": "reciclagem",
      "pt": "evitar",
      "es": "evitar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c547",
      "topic": "reciclagem",
      "pt": "ajudar",
      "es": "ayudar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c548",
      "topic": "reciclagem",
      "pt": "cuidar",
      "es": "cuidar",
      "note": "Verbo.",
      "alternates": []
    },
    {
      "id": "c549",
      "topic": "reciclagem",
      "pt": "a pilha",
      "es": "la pila",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c550",
      "topic": "reciclagem",
      "pt": "a bateria",
      "es": "la batería",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c551",
      "topic": "reciclagem",
      "pt": "a roupa usada",
      "es": "la ropa usada",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c552",
      "topic": "reciclagem",
      "pt": "os brinquedos",
      "es": "los juguetes",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c553",
      "topic": "reciclagem",
      "pt": "os restos de comida",
      "es": "los restos de comida",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c554",
      "topic": "reciclagem",
      "pt": "o lixo orgânico",
      "es": "la basura orgánica",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c555",
      "topic": "reciclagem",
      "pt": "o óleo alimentar",
      "es": "el aceite de cocina",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c556",
      "topic": "reciclagem",
      "pt": "os medicamentos",
      "es": "los medicamentos",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c557",
      "topic": "reciclagem",
      "pt": "os aparelhos eletrónicos",
      "es": "los aparatos electrónicos",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c558",
      "topic": "reciclagem",
      "pt": "o telemóvel",
      "es": "el móvil",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c559",
      "topic": "reciclagem",
      "pt": "o computador",
      "es": "el ordenador",
      "note": "Otros residuos.",
      "alternates": []
    },
    {
      "id": "c560",
      "topic": "reciclagem",
      "pt": "limpo",
      "es": "limpio",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c561",
      "topic": "reciclagem",
      "pt": "sujo",
      "es": "sucio",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c562",
      "topic": "reciclagem",
      "pt": "reciclável",
      "es": "reciclable",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c563",
      "topic": "reciclagem",
      "pt": "reutilizável",
      "es": "reutilizable",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c564",
      "topic": "reciclagem",
      "pt": "biodegradável",
      "es": "biodegradable",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c565",
      "topic": "reciclagem",
      "pt": "ecológico",
      "es": "ecológico",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c566",
      "topic": "reciclagem",
      "pt": "poluído",
      "es": "contaminado",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c567",
      "topic": "reciclagem",
      "pt": "sustentável",
      "es": "sostenible",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c568",
      "topic": "reciclagem",
      "pt": "necessário",
      "es": "necesario",
      "note": "Adjetivo.",
      "alternates": []
    },
    {
      "id": "c569",
      "topic": "reciclagem",
      "pt": "separar o lixo",
      "es": "separar la basura",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c570",
      "topic": "reciclagem",
      "pt": "fazer a reciclagem",
      "es": "reciclar",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c571",
      "topic": "reciclagem",
      "pt": "proteger o ambiente",
      "es": "proteger el medio ambiente",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c572",
      "topic": "reciclagem",
      "pt": "não deitar lixo para o chão",
      "es": "no tirar basura al suelo",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c573",
      "topic": "reciclagem",
      "pt": "poupar água",
      "es": "ahorrar agua",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c574",
      "topic": "reciclagem",
      "pt": "poupar energia",
      "es": "ahorrar energía",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c575",
      "topic": "reciclagem",
      "pt": "reutilizar os sacos",
      "es": "reutilizar las bolsas",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "c576",
      "topic": "reciclagem",
      "pt": "reduzir o consumo de plástico",
      "es": "reducir el consumo de plástico",
      "note": "Expresión.",
      "alternates": []
    },
    {
      "id": "nat-001",
      "topic": "natal_calendario",
      "pt": "1 de dezembro",
      "es": "1 de diciembre",
      "note": "En Portugal es festivo por la Restauración de la Independencia, no por la Navidad.",
      "prompt": "¿En qué fecha empieza el recorrido festivo del texto? (En portugués)",
      "alternates": []
    },
    {
      "id": "nat-002",
      "topic": "natal_calendario",
      "pt": "Restauração da Independência",
      "es": "Restauración de la Independencia",
      "note": "Según el material, la restauración se produjo en 1640.",
      "prompt": "¿Qué se conmemora en Portugal el 1 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-003",
      "topic": "natal_calendario",
      "pt": "1640",
      "es": "1640",
      "note": "El 1 de diciembre recuerda ese acontecimiento histórico.",
      "prompt": "¿En qué año tuvo lugar la Restauração da Independência?",
      "alternates": []
    },
    {
      "id": "nat-004",
      "topic": "natal_calendario",
      "pt": "Dia da Imaculada Conceição",
      "es": "Día de la Inmaculada Concepción",
      "note": "Es festivo nacional y se dedica a la Virgen María.",
      "prompt": "¿Qué festividad se celebra el 8 de diciembre en Portugal?",
      "alternates": []
    },
    {
      "id": "nat-005",
      "topic": "natal_calendario",
      "pt": "8 de dezembro",
      "es": "8 de diciembre",
      "note": "En algunas familias era habitual montar el árbol de Navidad ese día.",
      "prompt": "¿En qué fecha se celebra el Dia da Imaculada Conceição?",
      "alternates": []
    },
    {
      "id": "nat-006",
      "topic": "natal_calendario",
      "pt": "árvore de Natal",
      "es": "árbol de Navidad",
      "note": "Actualmente muchas familias empiezan a decorar antes, según el texto.",
      "prompt": "¿Qué decoración se monta tradicionalmente en algunas casas el 8 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-007",
      "topic": "natal_calendario",
      "pt": "presépio",
      "es": "belén / nacimiento",
      "note": "Incluye a menudo María, José, el Niño Jesús, pastores, Reyes Magos y animales.",
      "prompt": "¿Cómo se llama la representación del nacimiento de Jesús que se coloca en algunas casas?",
      "alternates": []
    },
    {
      "id": "nat-008",
      "topic": "natal_calendario",
      "pt": "véspera de Natal",
      "es": "Nochebuena / víspera de Navidad",
      "note": "Es la fecha previa al Dia de Natal.",
      "prompt": "¿Cómo se denomina en portugués el 24 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-009",
      "topic": "natal_calendario",
      "pt": "24 de dezembro",
      "es": "24 de diciembre",
      "note": "Es la cena especial de Nochebuena.",
      "prompt": "¿En qué fecha se celebra la Consoada? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-010",
      "topic": "natal_calendario",
      "pt": "Consoada",
      "es": "cena especial de Nochebuena",
      "note": "El texto menciona platos regionales y muchos dulces.",
      "prompt": "¿Cómo se llama la cena especial de la noche del 24 de diciembre en Portugal?",
      "alternates": []
    },
    {
      "id": "nat-011",
      "topic": "natal_calendario",
      "pt": "25 de dezembro",
      "es": "25 de diciembre",
      "note": "Es un festivo nacional que muchas familias pasan juntas.",
      "prompt": "¿En qué fecha se celebra el Dia de Natal? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-012",
      "topic": "natal_calendario",
      "pt": "Dia de Natal",
      "es": "Día de Navidad",
      "note": "En muchas familias se abren los presentes durante la mañana.",
      "prompt": "¿Qué festividad se celebra el 25 de diciembre? (Nombre en portugués)",
      "alternates": []
    },
    {
      "id": "nat-013",
      "topic": "natal_calendario",
      "pt": "26 de dezembro",
      "es": "26 de diciembre",
      "note": "Hay tradiciones locales como el Dia de Santo Estêvão en algunas regiones.",
      "prompt": "¿Qué día sigue al Dia de Natal y no es festivo nacional en Portugal? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-014",
      "topic": "natal_calendario",
      "pt": "não",
      "es": "no",
      "note": "El material indica expresamente que no es festivo nacional.",
      "prompt": "¿Es el 26 de diciembre un festivo nacional en Portugal? Responde en portugués: sí/no.",
      "alternates": []
    },
    {
      "id": "nat-015",
      "topic": "natal_calendario",
      "pt": "Dia de Santo Estêvão",
      "es": "Día de San Esteban",
      "note": "El texto menciona tradiciones locales, especialmente en el norte.",
      "prompt": "¿Qué santo se recuerda en algunas zonas portuguesas el 26 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-016",
      "topic": "natal_calendario",
      "pt": "31 de dezembro",
      "es": "31 de diciembre",
      "note": "Es el último día del año.",
      "prompt": "¿En qué fecha se celebra la Passagem de Ano? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-017",
      "topic": "natal_calendario",
      "pt": "Passagem de Ano",
      "es": "Nochevieja / paso al Año Nuevo",
      "note": "Se celebra con familiares, amigos, fuegos artificiales y música.",
      "prompt": "¿Cómo se llama en portugués la noche del 31 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-018",
      "topic": "natal_calendario",
      "pt": "doze passas",
      "es": "doce pasas",
      "note": "Cada pasa representa un mes del año.",
      "prompt": "¿Qué se come tradicionalmente a medianoche en la Passagem de Ano?",
      "alternates": []
    },
    {
      "id": "nat-019",
      "topic": "natal_calendario",
      "pt": "um mês do ano",
      "es": "un mes del año",
      "note": "La costumbre se describe en el texto de Navidad.",
      "prompt": "¿Qué representa cada una de las doce pasas de la tradición portuguesa?",
      "alternates": []
    },
    {
      "id": "nat-020",
      "topic": "natal_calendario",
      "pt": "doze desejos",
      "es": "doce deseos",
      "note": "Uno por cada mes del nuevo año.",
      "prompt": "¿Cuántos deseos suelen pedirse con las pasas en la Passagem de Ano? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-021",
      "topic": "natal_calendario",
      "pt": "1 de janeiro",
      "es": "1 de enero",
      "note": "Es un festivo nacional.",
      "prompt": "¿En qué fecha se celebra el Ano Novo? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-022",
      "topic": "natal_calendario",
      "pt": "resoluções de Ano Novo",
      "es": "propósitos de Año Nuevo",
      "note": "El texto propone hacer ejercicio, aprender idiomas o viajar, entre otros.",
      "prompt": "¿Cómo se llaman los objetivos que muchas personas se proponen para el nuevo año?",
      "alternates": []
    },
    {
      "id": "nat-023",
      "topic": "natal_calendario",
      "pt": "6 de janeiro",
      "es": "6 de enero",
      "note": "Es el final del período navideño descrito en el texto.",
      "prompt": "¿En qué fecha se celebra el Dia de Reis? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-024",
      "topic": "natal_calendario",
      "pt": "Dia de Reis",
      "es": "Día de Reyes",
      "note": "Recuerda la visita de los tres Reyes Magos al Niño Jesús.",
      "prompt": "¿Cómo se llama en portugués la festividad del 6 de enero?",
      "alternates": []
    },
    {
      "id": "nat-025",
      "topic": "natal_calendario",
      "pt": "Belchior, Gaspar e Baltasar",
      "es": "Melchor, Gaspar y Baltasar",
      "note": "Observa la grafía portuguesa de Belchior.",
      "prompt": "¿Cómo se llaman los tres Reyes Magos según el texto portugués?",
      "alternates": []
    },
    {
      "id": "nat-026",
      "topic": "natal_calendario",
      "pt": "ouro, incenso e mirra",
      "es": "oro, incienso y mirra",
      "note": "Son los regalos nombrados en el documento.",
      "prompt": "¿Qué tres regalos llevaron los Reyes Magos según la lectura?",
      "alternates": []
    },
    {
      "id": "nat-027",
      "topic": "natal_calendario",
      "pt": "Janeiras",
      "es": "canciones tradicionales de Año Nuevo",
      "note": "Sus letras desean salud, felicidad y un buen año.",
      "prompt": "¿Cómo se llaman las canciones que se cantan de puerta en puerta en los primeros días de enero?",
      "alternates": []
    },
    {
      "id": "nat-028",
      "topic": "natal_calendario",
      "pt": "saúde, felicidade e um bom ano",
      "es": "salud, felicidad y un buen año",
      "note": "Los grupos pueden recibir comida, dulces o bebidas.",
      "prompt": "¿Qué suelen desear las Janeiras a las familias?",
      "alternates": []
    },
    {
      "id": "nat-029",
      "topic": "natal_tradicoes",
      "pt": "bacalhau com todos",
      "es": "bacalao cocido con guarnición",
      "note": "Según el PDF, se prepara con bacalao cocido, patatas, coles, zanahorias y huevos.",
      "prompt": "¿Cuál es uno de los platos tradicionales de la Consoada portuguesa?",
      "alternates": []
    },
    {
      "id": "nat-030",
      "topic": "natal_tradicoes",
      "pt": "bacalhau cozido",
      "es": "bacalao cocido",
      "note": "Es la cocción indicada en el texto.",
      "prompt": "¿Cómo se prepara el bacalhau en la descripción del bacalhau com todos?",
      "alternates": []
    },
    {
      "id": "nat-031",
      "topic": "natal_tradicoes",
      "pt": "batatas",
      "es": "patatas",
      "note": "Se citan entre los acompañamientos del bacalao.",
      "prompt": "¿Cómo se dice «patatas» en el plato de la Consoada?",
      "alternates": []
    },
    {
      "id": "nat-032",
      "topic": "natal_tradicoes",
      "pt": "couves",
      "es": "coles",
      "note": "Verdura citada en el texto.",
      "prompt": "¿Cómo se llaman en portugués las coles que acompañan al bacalhau com todos?",
      "alternates": []
    },
    {
      "id": "nat-033",
      "topic": "natal_tradicoes",
      "pt": "cenouras",
      "es": "zanahorias",
      "note": "Verdura citada en la lectura.",
      "prompt": "¿Cómo se llaman las zanahorias del bacalhau com todos?",
      "alternates": []
    },
    {
      "id": "nat-034",
      "topic": "natal_tradicoes",
      "pt": "ovos",
      "es": "huevos",
      "note": "Otro ingrediente de ese plato.",
      "prompt": "¿Cómo se llaman en portugués los huevos del bacalhau com todos?",
      "alternates": []
    },
    {
      "id": "nat-035",
      "topic": "natal_tradicoes",
      "pt": "polvo",
      "es": "pulpo",
      "note": "Se presenta como alternativa regional al bacalao.",
      "prompt": "¿Qué marisco o cefalópodo se come en algunas familias en la Consoada? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-036",
      "topic": "natal_tradicoes",
      "pt": "peru",
      "es": "pavo",
      "note": "No es el único plato; depende de la familia y región.",
      "prompt": "¿Qué ave se menciona como otra comida navideña posible? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-037",
      "topic": "natal_tradicoes",
      "pt": "bolo-rei",
      "es": "roscón / pastel navideño portugués",
      "note": "El texto lo relaciona también con el Dia de Reis.",
      "prompt": "¿Qué dulce redondo tiene frutas cristalizadas y frutos secos?",
      "alternates": []
    },
    {
      "id": "nat-038",
      "topic": "natal_tradicoes",
      "pt": "rabanadas",
      "es": "torrijas",
      "note": "Dulce navideño, similar a las torrijas.",
      "prompt": "¿Qué dulce portugués se prepara con rebanadas de pan, leche, huevos, azúcar y canela?",
      "alternates": []
    },
    {
      "id": "nat-039",
      "topic": "natal_tradicoes",
      "pt": "sonhos",
      "es": "buñuelos fritos suaves",
      "note": "El documento los describe entre los postres de la Consoada.",
      "prompt": "¿Qué dulces fritos, blandos y espolvoreados con azúcar aparecen en la lectura?",
      "alternates": []
    },
    {
      "id": "nat-040",
      "topic": "natal_tradicoes",
      "pt": "filhós",
      "es": "dulces tradicionales fritos",
      "note": "La receta varía según la región.",
      "prompt": "¿Cómo se llaman los dulces fritos tradicionales que presentan diferentes formas y recetas?",
      "alternates": []
    },
    {
      "id": "nat-041",
      "topic": "natal_tradicoes",
      "pt": "aletria",
      "es": "postre de fideos finos con leche",
      "note": "Es uno de los dulces navideños citados.",
      "prompt": "¿Qué postre se elabora con pasta fina, leche, azúcar y canela?",
      "alternates": []
    },
    {
      "id": "nat-042",
      "topic": "natal_tradicoes",
      "pt": "azevias",
      "es": "empanadillas dulces fritas",
      "note": "Según el PDF, pueden rellenarse con grão o batata-doce.",
      "prompt": "¿Qué dulces fritos pueden llevar relleno de garbanzos o boniato?",
      "alternates": []
    },
    {
      "id": "nat-043",
      "topic": "natal_tradicoes",
      "pt": "Missa do Galo",
      "es": "Misa del Gallo",
      "note": "Conmemora el nacimiento de Jesús.",
      "prompt": "¿Cómo se llama la celebración religiosa de la noche del 24 al 25 de diciembre?",
      "alternates": []
    },
    {
      "id": "nat-044",
      "topic": "natal_tradicoes",
      "pt": "Pai Natal",
      "es": "Papá Noel",
      "note": "Aparece descrito en el contexto de la mañana del día 25.",
      "prompt": "¿Cómo se llama en Portugal el personaje que trae regalos a los niños?",
      "alternates": []
    },
    {
      "id": "nat-045",
      "topic": "natal_tradicoes",
      "pt": "Reis Magos",
      "es": "Reyes Magos",
      "note": "También están presentes pastores y animales.",
      "prompt": "¿Qué personajes se representan en el presépio junto con María, José y el Niño Jesús?",
      "alternates": []
    },
    {
      "id": "nat-046",
      "topic": "natal_tradicoes",
      "pt": "frutas cristalizadas",
      "es": "frutas confitadas",
      "note": "El bolo-rei también lleva frutos secos.",
      "prompt": "¿Qué tipo de fruta decora el bolo-rei? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-047",
      "topic": "natal_tradicoes",
      "pt": "frutos secos",
      "es": "frutos secos",
      "note": "Se citan en la descripción del dulce.",
      "prompt": "¿Qué ingredientes acompañan a las frutas cristalizadas del bolo-rei?",
      "alternates": []
    },
    {
      "id": "nat-048",
      "topic": "natal_tradicoes",
      "pt": "fava",
      "es": "haba",
      "note": "Quien la encontraba debía comprar el bolo el año siguiente.",
      "prompt": "¿Qué legumbre se escondía tradicionalmente dentro de algunas recetas de bolo-rei?",
      "alternates": []
    },
    {
      "id": "nat-049",
      "topic": "natal_tradicoes",
      "pt": "madeiro de Natal",
      "es": "hoguera navideña",
      "note": "Se prepara en Nochebuena o después de la Missa do Galo.",
      "prompt": "¿Cómo se llama la gran hoguera navideña tradicional de algunas regiones del interior portugués?",
      "alternates": []
    },
    {
      "id": "nat-050",
      "topic": "natal_tradicoes",
      "pt": "fogo de artifício",
      "es": "fuegos artificiales",
      "note": "Se celebra a medianoche junto con música y conciertos.",
      "prompt": "¿Qué espectáculo de luces es habitual en algunas ciudades durante la Passagem de Ano?",
      "alternates": []
    },
    {
      "id": "nat-051",
      "topic": "natal_tradicoes",
      "pt": "champanhe ou espumante",
      "es": "champán o vino espumoso",
      "note": "Una de las costumbres citadas para el cambio de año.",
      "prompt": "¿Con qué bebida se brinda según la lectura durante la Passagem de Ano?",
      "alternates": []
    },
    {
      "id": "nat-052",
      "topic": "natal_tradicoes",
      "pt": "roupa interior azul",
      "es": "ropa interior azul",
      "note": "El texto lo presenta como tradición popular, no como hecho demostrado.",
      "prompt": "¿Qué prenda y color se asocian popularmente con la buena suerte en Año Nuevo?",
      "alternates": []
    },
    {
      "id": "nat-053",
      "topic": "natal_tradicoes",
      "pt": "abraços e beijinhos",
      "es": "abrazos y besos",
      "note": "Son las muestras citadas en la lectura.",
      "prompt": "¿Qué muestras de afecto se dan a familiares y amigos al llegar el Año Nuevo?",
      "alternates": []
    },
    {
      "id": "nat-054",
      "topic": "natal_tradicoes",
      "pt": "à meia-noite",
      "es": "a medianoche",
      "note": "Se trata del comienzo del nuevo año.",
      "prompt": "¿A qué hora se comen tradicionalmente las doce pasas? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-055",
      "topic": "natal_tradicoes",
      "pt": "de porta em porta",
      "es": "de puerta en puerta",
      "note": "Visitan casas para cantar y desear un buen año.",
      "prompt": "¿Cómo van los cantores de las Janeiras por las calles? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-056",
      "topic": "natal_tradicoes",
      "pt": "um lugar vazio à mesa",
      "es": "un sitio vacío en la mesa",
      "note": "Se describe como costumbre de algunas familias, no como regla universal.",
      "prompt": "¿Qué se deja en algunas familias para recordar a los familiares fallecidos durante la Consoada?",
      "alternates": []
    },
    {
      "id": "nat-057",
      "topic": "natal_tradicoes",
      "pt": "de geração em geração",
      "es": "de generación en generación",
      "note": "El texto menciona la transmisión familiar.",
      "prompt": "¿Cómo se transmiten algunas recetas tradicionales navideñas? (Portugués)",
      "alternates": []
    },
    {
      "id": "nat-058",
      "topic": "natal_tradicoes",
      "pt": "um presépio",
      "es": "un belén / nacimiento",
      "note": "Algunos presépios pueden tener cientos de figuras.",
      "prompt": "¿Qué se puede montar en casa, en una plaza o en una iglesia para representar el nacimiento de Jesús?",
      "alternates": []
    },
    {
      "id": "nat-059",
      "topic": "natal_definicoes",
      "pt": "árvore de Natal",
      "es": "árbol de Navidad",
      "note": "Definição 01 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Planta decorada com luzes e bolas durante o Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Planta decorada com luzes e bolas durante o Natal.",
      "sourceOrder": 1
    },
    {
      "id": "nat-060",
      "topic": "natal_definicoes",
      "pt": "presente",
      "es": "regalo",
      "note": "Definição 02 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Objeto que damos a alguém numa ocasião especial.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Objeto que damos a alguém numa ocasião especial.",
      "sourceOrder": 2
    },
    {
      "id": "nat-061",
      "topic": "natal_definicoes",
      "pt": "Pai Natal",
      "es": "Papá Noel",
      "note": "Definição 03 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Homem simpático que, segundo a tradição, traz presentes às crianças.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Homem simpático que, segundo a tradição, traz presentes às crianças.",
      "sourceOrder": 3
    },
    {
      "id": "nat-062",
      "topic": "natal_definicoes",
      "pt": "rena",
      "es": "reno",
      "note": "Definição 04 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Animal que puxa o trenó do Pai Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Animal que puxa o trenó do Pai Natal.",
      "sourceOrder": 4
    },
    {
      "id": "nat-063",
      "topic": "natal_definicoes",
      "pt": "trenó",
      "es": "trineo",
      "note": "Definição 05 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Veículo que desliza na neve.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Veículo que desliza na neve.",
      "sourceOrder": 5
    },
    {
      "id": "nat-064",
      "topic": "natal_definicoes",
      "pt": "neve",
      "es": "nieve",
      "note": "Definição 06 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pequenos flocos brancos e frios que caem do céu.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pequenos flocos brancos e frios que caem do céu.",
      "sourceOrder": 6
    },
    {
      "id": "nat-065",
      "topic": "natal_definicoes",
      "pt": "boneco de neve",
      "es": "muñeco de nieve",
      "note": "Definição 07 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Figura feita com bolas de neve.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Figura feita com bolas de neve.",
      "sourceOrder": 7
    },
    {
      "id": "nat-066",
      "topic": "natal_definicoes",
      "pt": "estrela",
      "es": "estrella",
      "note": "Definição 08 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Forma que muitas pessoas colocam no topo da árvore.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Forma que muitas pessoas colocam no topo da árvore.",
      "sourceOrder": 8
    },
    {
      "id": "nat-067",
      "topic": "natal_definicoes",
      "pt": "luzes",
      "es": "luces",
      "note": "Definição 09 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pequenas lâmpadas que decoram casas e árvores.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pequenas lâmpadas que decoram casas e árvores.",
      "sourceOrder": 9
    },
    {
      "id": "nat-068",
      "topic": "natal_definicoes",
      "pt": "bolas de Natal",
      "es": "bolas navideñas",
      "note": "Definição 10 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Decorações redondas e coloridas para a árvore.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Decorações redondas e coloridas para a árvore.",
      "sourceOrder": 10
    },
    {
      "id": "nat-069",
      "topic": "natal_definicoes",
      "pt": "grinalda",
      "es": "guirnalda",
      "note": "Definição 11 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Decoração redonda, muitas vezes feita de ramos, para a porta.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Decoração redonda, muitas vezes feita de ramos, para a porta.",
      "sourceOrder": 11
    },
    {
      "id": "nat-070",
      "topic": "natal_definicoes",
      "pt": "presépio",
      "es": "belén / nacimiento",
      "note": "Definição 12 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Representação do nascimento de Jesus.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Representação do nascimento de Jesus.",
      "sourceOrder": 12
    },
    {
      "id": "nat-071",
      "topic": "natal_definicoes",
      "pt": "anjo",
      "es": "ángel",
      "note": "Definição 13 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Ser com asas que aparece em muitas histórias de Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Ser com asas que aparece em muitas histórias de Natal.",
      "sourceOrder": 13
    },
    {
      "id": "nat-072",
      "topic": "natal_definicoes",
      "pt": "sino",
      "es": "campana",
      "note": "Definição 14 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Objeto que faz «din-don» quando se toca.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Objeto que faz «din-don» quando se toca.",
      "sourceOrder": 14
    },
    {
      "id": "nat-073",
      "topic": "natal_definicoes",
      "pt": "vela",
      "es": "vela",
      "note": "Definição 15 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Objeto que ilumina quando está escuro.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Objeto que ilumina quando está escuro.",
      "sourceOrder": 15
    },
    {
      "id": "nat-074",
      "topic": "natal_definicoes",
      "pt": "cartão de Natal",
      "es": "tarjeta navideña",
      "note": "Definição 16 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Mensagem escrita que enviamos para desejar boas festas.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Mensagem escrita que enviamos para desejar boas festas.",
      "sourceOrder": 16
    },
    {
      "id": "nat-075",
      "topic": "natal_definicoes",
      "pt": "ceia de Natal",
      "es": "cena de Navidad",
      "note": "Definição 17 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Refeição especial da noite de 24 de dezembro.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Refeição especial da noite de 24 de dezembro.",
      "sourceOrder": 17
    },
    {
      "id": "nat-076",
      "topic": "natal_definicoes",
      "pt": "bacalhau",
      "es": "bacalao",
      "note": "Definição 18 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Peixe muito tradicional na ceia de Natal em Portugal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Peixe muito tradicional na ceia de Natal em Portugal.",
      "sourceOrder": 18
    },
    {
      "id": "nat-077",
      "topic": "natal_definicoes",
      "pt": "rabanadas",
      "es": "torrijas",
      "note": "Definição 19 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Doce feito com pão, leite, ovos e açúcar.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Doce feito com pão, leite, ovos e açúcar.",
      "sourceOrder": 19
    },
    {
      "id": "nat-078",
      "topic": "natal_definicoes",
      "pt": "bolo-rei",
      "es": "pastel navideño portugués",
      "note": "Definição 20 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Bolo redondo com frutas cristalizadas e frutos secos.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Bolo redondo com frutas cristalizadas e frutos secos.",
      "sourceOrder": 20
    },
    {
      "id": "nat-079",
      "topic": "natal_definicoes",
      "pt": "chocolate quente",
      "es": "chocolate caliente",
      "note": "Definição 21 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Bebida doce e quente feita com chocolate.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Bebida doce e quente feita com chocolate.",
      "sourceOrder": 21
    },
    {
      "id": "nat-080",
      "topic": "natal_definicoes",
      "pt": "meias",
      "es": "calcetines",
      "note": "Definição 22 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Peças de roupa que aquecem os pés; às vezes ficam penduradas na lareira.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Peças de roupa que aquecem os pés; às vezes ficam penduradas na lareira.",
      "sourceOrder": 22
    },
    {
      "id": "nat-081",
      "topic": "natal_definicoes",
      "pt": "lareira",
      "es": "chimenea (hogar)",
      "note": "Definição 23 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Lugar da casa onde fazemos fogo para aquecer.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Lugar da casa onde fazemos fogo para aquecer.",
      "sourceOrder": 23
    },
    {
      "id": "nat-082",
      "topic": "natal_definicoes",
      "pt": "coroa de Natal",
      "es": "corona de Navidad",
      "note": "Definição 24 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Decoração em forma de círculo, muitas vezes colocada na porta.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Decoração em forma de círculo, muitas vezes colocada na porta.",
      "sourceOrder": 24
    },
    {
      "id": "nat-083",
      "topic": "natal_definicoes",
      "pt": "embrulho",
      "es": "papel de regalo / envoltorio",
      "note": "Definição 25 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Papel que usamos para cobrir um presente.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Papel que usamos para cobrir um presente.",
      "sourceOrder": 25
    },
    {
      "id": "nat-084",
      "topic": "natal_definicoes",
      "pt": "fita",
      "es": "lazo / cinta",
      "note": "Definição 26 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Tira decorativa que usamos para enfeitar um presente.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Tira decorativa que usamos para enfeitar um presente.",
      "sourceOrder": 26
    },
    {
      "id": "nat-085",
      "topic": "natal_definicoes",
      "pt": "lista de desejos",
      "es": "lista de deseos",
      "note": "Definição 27 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Papel onde escrevemos aquilo que gostaríamos de receber.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Papel onde escrevemos aquilo que gostaríamos de receber.",
      "sourceOrder": 27
    },
    {
      "id": "nat-086",
      "topic": "natal_definicoes",
      "pt": "família",
      "es": "familia",
      "note": "Definição 28 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pessoas com quem muitas vezes celebramos o Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pessoas com quem muitas vezes celebramos o Natal.",
      "sourceOrder": 28
    },
    {
      "id": "nat-087",
      "topic": "natal_definicoes",
      "pt": "amigos",
      "es": "amigos",
      "note": "Definição 29 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pessoas de quem gostamos e com quem partilhamos momentos.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pessoas de quem gostamos e com quem partilhamos momentos.",
      "sourceOrder": 29
    },
    {
      "id": "nat-088",
      "topic": "natal_definicoes",
      "pt": "canção de Natal",
      "es": "canción navideña",
      "note": "Definição 30 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Música que cantamos nesta época do ano.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Música que cantamos nesta época do ano.",
      "sourceOrder": 30
    },
    {
      "id": "nat-089",
      "topic": "natal_definicoes",
      "pt": "noite de Natal",
      "es": "Nochebuena",
      "note": "Definição 31 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Noite de 24 de dezembro.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Noite de 24 de dezembro.",
      "sourceOrder": 31
    },
    {
      "id": "nat-090",
      "topic": "natal_definicoes",
      "pt": "manhã de Natal",
      "es": "mañana de Navidad",
      "note": "Definição 32 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Manhã de 25 de dezembro.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Manhã de 25 de dezembro.",
      "sourceOrder": 32
    },
    {
      "id": "nat-091",
      "topic": "natal_definicoes",
      "pt": "frio",
      "es": "frío",
      "note": "Definição 33 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«O contrário de calor.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "O contrário de calor.",
      "sourceOrder": 33
    },
    {
      "id": "nat-092",
      "topic": "natal_definicoes",
      "pt": "inverno",
      "es": "invierno",
      "note": "Definição 34 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Estação do ano em que celebramos o Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Estação do ano em que celebramos o Natal.",
      "sourceOrder": 34
    },
    {
      "id": "nat-093",
      "topic": "natal_definicoes",
      "pt": "férias",
      "es": "vacaciones",
      "note": "Definição 35 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Dias em que não temos aulas ou trabalho.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Dias em que não temos aulas ou trabalho.",
      "sourceOrder": 35
    },
    {
      "id": "nat-094",
      "topic": "natal_definicoes",
      "pt": "caminho de luzes",
      "es": "camino de luces",
      "note": "Definição 36 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Decoração luminosa que vemos em ruas e jardins.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Decoração luminosa que vemos em ruas e jardins.",
      "sourceOrder": 36
    },
    {
      "id": "nat-095",
      "topic": "natal_definicoes",
      "pt": "chaminé",
      "es": "chimenea (conducto de humos)",
      "note": "Definição 37 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Parte da casa por onde sai o fumo da lareira.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Parte da casa por onde sai o fumo da lareira.",
      "sourceOrder": 37
    },
    {
      "id": "nat-096",
      "topic": "natal_definicoes",
      "pt": "duende",
      "es": "duende",
      "note": "Definição 38 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pequena personagem fantástica que ajuda o Pai Natal.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pequena personagem fantástica que ajuda o Pai Natal.",
      "sourceOrder": 38
    },
    {
      "id": "nat-097",
      "topic": "natal_definicoes",
      "pt": "saco de presentes",
      "es": "saco de regalos",
      "note": "Definição 39 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Saco grande onde o Pai Natal transporta os presentes.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Saco grande onde o Pai Natal transporta os presentes.",
      "sourceOrder": 39
    },
    {
      "id": "nat-098",
      "topic": "natal_definicoes",
      "pt": "boas festas",
      "es": "felices fiestas",
      "note": "Definição 40 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Expressão que usamos para desejar um bom Natal e um bom Ano Novo.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Expressão que usamos para desejar um bom Natal e um bom Ano Novo.",
      "sourceOrder": 40
    },
    {
      "id": "nat-099",
      "topic": "natal_definicoes",
      "pt": "Feliz Natal",
      "es": "Feliz Navidad",
      "note": "Definição 41 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Expressão que usamos para desejar um Natal feliz.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Expressão que usamos para desejar um Natal feliz.",
      "sourceOrder": 41
    },
    {
      "id": "nat-100",
      "topic": "natal_definicoes",
      "pt": "Ano Novo",
      "es": "Año Nuevo",
      "note": "Definição 42 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Celebração do início de um novo ano.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Celebração do início de um novo ano.",
      "sourceOrder": 42
    },
    {
      "id": "nat-101",
      "topic": "natal_definicoes",
      "pt": "fogo de artifício",
      "es": "fuegos artificiales",
      "note": "Definição 43 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Luzes coloridas que explodem no céu em festas.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Luzes coloridas que explodem no céu em festas.",
      "sourceOrder": 43
    },
    {
      "id": "nat-102",
      "topic": "natal_definicoes",
      "pt": "campainha",
      "es": "timbre",
      "note": "Definição 44 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Pequeno objeto que faz som para anunciar uma visita.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Pequeno objeto que faz som para anunciar uma visita.",
      "sourceOrder": 44
    },
    {
      "id": "nat-103",
      "topic": "natal_definicoes",
      "pt": "paz",
      "es": "paz",
      "note": "Definição 45 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Sentimento de tranquilidade, sem conflitos.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Sentimento de tranquilidade, sem conflitos.",
      "sourceOrder": 45
    },
    {
      "id": "nat-104",
      "topic": "natal_definicoes",
      "pt": "alegria",
      "es": "alegría",
      "note": "Definição 46 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Sentimento de felicidade.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Sentimento de felicidade.",
      "sourceOrder": 46
    },
    {
      "id": "nat-105",
      "topic": "natal_definicoes",
      "pt": "generosidade",
      "es": "generosidad",
      "note": "Definição 47 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Vontade de partilhar e ajudar os outros.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Vontade de partilhar e ajudar os outros.",
      "sourceOrder": 47
    },
    {
      "id": "nat-106",
      "topic": "natal_definicoes",
      "pt": "surpresa",
      "es": "sorpresa",
      "note": "Definição 48 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Algo inesperado que nos deixa admirados.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Algo inesperado que nos deixa admirados.",
      "sourceOrder": 48
    },
    {
      "id": "nat-107",
      "topic": "natal_definicoes",
      "pt": "tradição",
      "es": "tradición",
      "note": "Definição 49 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Costume que se repete todos os anos.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Costume que se repete todos os anos.",
      "sourceOrder": 49
    },
    {
      "id": "nat-108",
      "topic": "natal_definicoes",
      "pt": "decoração",
      "es": "decoración",
      "note": "Definição 50 da folha de vocabulário de Natal.",
      "prompt": "Que palavra corresponde a esta definição?\n«Objetos que usamos para tornar um espaço mais bonito.»",
      "alternates": [],
      "kind": "natal-definition",
      "definition": "Objetos que usamos para tornar um espaço mais bonito.",
      "sourceOrder": 50
    }
  ]
};
