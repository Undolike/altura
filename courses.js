/*
  Cursos de Altura: un curso por tema del Atlas de las Matemáticas (atlasData.json).
  Tipos de bloque: h, p, list, steps, tip, code, quiz, formula, cards, links, courses, videos, topics. Las fórmulas tienen su versión LaTeX (formulaTex, tex, ftex) para KaTeX.
*/
window.COURSES = [
 {
  "slug": "origins",
  "code": "01",
  "title": "Orígenes, Conteo y Notación",
  "en": "Origins · Counting, Zero & Mathematical Notation",
  "formula": "e^(iπ) + 1 = 0   ·   0, −8, 1, 2, 3...",
  "category": "Orígenes",
  "level": "Etapa I · Raíces",
  "color": "#c4932c",
  "status": "disponible",
  "summary": "Toda la matemática nació de contar objetos reales, medir tierras en Egipto, registrar deudas (números negativos en China, 200 a.C.), formalizar el cero en India (c. 628) y crear el álgebra en Persia (Al-Juarismi, c. 820) hasta la notación simbólica moderna de Euler (c. 1730).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Origins · Counting, Zero &amp; Mathematical Notation</i>"
     },
     {
      "type": "formula",
      "text": "e^(iπ) + 1 = 0   ·   0, −8, 1, 2, 3...",
      "tex": "e^{i\\pi }+1=0 \\qquad 0,-8,1,2,3..."
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Toda la matemática nació de contar objetos reales, medir tierras en Egipto, registrar deudas (números negativos en China, 200 a.C.), formalizar el cero en India (c. 628) y crear el álgebra en Persia (Al-Juarismi, c. 820) hasta la notación simbólica moderna de Euler (c. 1730)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "OmJ-4B-mS-Y",
        "title": "The Map of Mathematics",
        "channel": "Domain of Science (Dominic Walliman)",
        "lang": "EN+Sub"
       },
       {
        "id": "YzfdL58virc",
        "title": "How to Learn Mathematics Fast (Video de README.md)",
        "channel": "Siraj Raval",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Comprender que cada símbolo moderno fue inventado para resolver un cuello de botella humano quita el miedo a las fórmulas: la notación es compresión de ideas."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "number-systems",
        "title": "Sistemas Numéricos: ℕ hasta Octoniones"
       },
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "geometry-trig",
        "title": "Geometría y Trigonometría"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 12,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Conteo prehistórico",
        "def": "Antes de tener palabras o símbolos para los números, los humanos ya contaban haciendo muescas en huesos y palos. Cada marca representaba una cosa: un día, un animal, una luna.",
        "ex": "El hueso de Lebombo (sur de África) tiene unos 42.000 años. El hueso de Ishango (Congo), de unos 20.000 años, muestra muescas agrupadas en tres columnas; se discute si es una herramienta de conteo, un calendario lunar u otra cosa.",
        "f": "|||| |||| ||  →  12",
        "src": [
         {
          "title": "Wikipedia: Ishango bone",
          "url": "https://en.wikipedia.org/wiki/Ishango_bone"
         },
         {
          "title": "Wikipedia: Lebombo bone",
          "url": "https://en.wikipedia.org/wiki/Lebombo_bone"
         }
        ],
        "simple": "Imagina que tienes ovejas y no sabes contar. Por cada oveja que sale haces una rayita en un palo. Por la noche, por cada oveja que vuelve tachas una rayita. Si sobran rayitas, falta una oveja. Así empezó la matemática: emparejar cosas con marcas.",
        "ftex": "||||\\,||||\\,||\\to 12"
       },
       {
        "t": "Ecuaciones en Egipto (3000 a.C.)",
        "def": "Los egipcios resolvían problemas prácticos (repartir pan, calcular graneros) con lo que hoy llamamos ecuaciones lineales. Solo usaban fracciones unitarias, de la forma 1/n, y resolvían con el «método de la falsa posición»: probar un valor cómodo y luego corregirlo en proporción.",
        "ex": "Problema 24 del papiro de Rhind (copiado por el escriba Ahmes hacia 1550 a.C.): «una cantidad más su séptima parte da 19». Prueban con 7: 7 + 1 = 8. Como querían 19, multiplican 7 por 19/8 y obtienen 16 + 1/2 + 1/8.",
        "f": "x + x/7 = 19   ⇒   x = 16 + 1/2 + 1/8",
        "src": [
         {
          "title": "MacTutor: Mathematics in Egyptian Papyri",
          "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/"
         }
        ],
        "simple": "Una ecuación es una adivinanza con números: «pensé un número, le sumé su séptima parte y me dio 19, ¿cuál era?». Los egipcios hacían trampa inteligente: probaban con un número fácil y, si no salía, lo agrandaban o achicaban en la misma proporción hasta acertar.",
        "ftex": "x+x/7=19\\Rightarrow x=16+1/2+1/8"
       },
       {
        "t": "Geometría griega",
        "def": "Los griegos cambiaron la pregunta de «cómo se calcula» a «cómo se demuestra». Euclides, hacia el 300 a.C., reunió la geometría de su época en los Elementos: partió de cinco postulados que parecían evidentes y dedujo de ellos cientos de teoremas, usando solo regla y compás.",
        "ex": "La proposición 47 del Libro I de los Elementos es el teorema de Pitágoras, demostrado paso a paso desde los postulados. El quinto postulado, el de las paralelas, siglos después dio origen a las geometrías no euclidianas.",
        "f": "a² + b² = c²",
        "src": [
         {
          "title": "Wikipedia: Euclidean geometry",
          "url": "https://en.wikipedia.org/wiki/Euclidean_geometry"
         },
         {
          "title": "Britannica: Euclidean geometry",
          "url": "https://www.britannica.com/science/Euclidean-geometry"
         }
        ],
        "simple": "Los griegos decidieron no creerse nada sin pruebas. Aceptaban solo unas pocas reglas muy obvias, como «por dos puntos pasa una sola recta», y a partir de ellas demostraban todo lo demás, como quien arma una torre de Lego pieza a pieza.",
        "ftex": "a^{2}+b^{2}=c^{2}"
       },
       {
        "t": "Cero indio (c. 628)",
        "def": "En el año 628 el matemático indio Brahmagupta escribió el Brahmasphutasiddhanta, el primer libro que da reglas para operar con el cero como número y con números negativos, a los que llamaba «deudas» frente a las «fortunas» positivas.",
        "ex": "Algunas de sus reglas: una fortuna menos cero es una fortuna; cero por cualquier número es cero; deuda por deuda es fortuna. Afirmó que 0/0 = 0, algo que hoy se considera indefinido.",
        "f": "a − a = 0   ·   0 · a = 0   ·   (−a)(−b) = ab",
        "src": [
         {
          "title": "Wikipedia: Brahmagupta",
          "url": "https://en.wikipedia.org/wiki/Brahmagupta"
         }
        ],
        "simple": "Hoy el cero parece obvio, pero durante miles de años nadie lo trató como un número de verdad. Brahmagupta escribió las reglas para usarlo: si tienes 5 y quitas 5, te quedan 0; y cualquier número multiplicado por 0 da 0. También explicó los negativos como deudas.",
        "ftex": "a-a=0 \\qquad 0\\cdot a=0 \\qquad (-a)(-b)=ab"
       },
       {
        "t": "Álgebra persa (c. 820)",
        "def": "Hacia el año 820, en Bagdad, el persa al-Juarismi escribió el libro del cálculo por al-jabr («completar», pasar lo que se resta al otro lado) y al-muqabala («equilibrar»). De al-jabr viene la palabra «álgebra», y de su nombre latinizado, Algoritmi, la palabra «algoritmo».",
        "ex": "Su ejemplo clásico: x² + 10x = 39. Se completa el cuadrado sumando 25 a ambos lados: x² + 10x + 25 = 64, es decir (x + 5)² = 64, así que x + 5 = 8 y x = 3. Él lo justificaba dibujando un cuadrado.",
        "f": "x² + 10x = 39   ⇒   (x + 5)² = 64   ⇒   x = 3",
        "src": [
         {
          "title": "Wikipedia: Al-Khwarizmi",
          "url": "https://en.wikipedia.org/wiki/Al-Khwarizmi"
         }
        ],
        "simple": "Al-Juarismi enseñó a resolver adivinanzas numéricas siguiendo pasos fijos, como una receta de cocina. Su idea principal: lo que hagas a un lado de la igualdad, hazlo también al otro, igual que en una balanza, para que siga equilibrada.",
        "ftex": "x^{2}+10x=39\\Rightarrow (x+5)^{2}=64\\Rightarrow x=3"
       },
       {
        "t": "Notación moderna (Euler)",
        "def": "Gran parte de los símbolos que usamos hoy los introdujo o popularizó Leonhard Euler en el siglo XVIII a través de sus libros: escribir f(x) para una función, e para la base del logaritmo natural, i para la unidad imaginaria y Σ para las sumas. También popularizó π, que había propuesto antes William Jones (1706).",
        "ex": "Con su notación se puede escribir en una línea la «identidad de Euler», que une los cinco números más famosos: 0, 1, e, i y π.",
        "f": "e^(iπ) + 1 = 0",
        "src": [
         {
          "title": "Wikipedia: Leonhard Euler",
          "url": "https://en.wikipedia.org/wiki/Leonhard_Euler"
         }
        ],
        "simple": "Euler inventó gran parte del «abecedario» que usamos para escribir matemáticas, como f(x), π o la letra i. Antes había que explicar todo con frases largas; con sus símbolos, una idea de un párrafo cabe en una sola línea.",
        "ftex": "e^{i\\pi }+1=0"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Por qué la invención del número 0 (India, c. 628) revolucionó el cálculo?",
        "a": "Porque permitió el sistema posicional completo: distinguir 25 de 205 sin inventar símbolos nuevos y operar algebraicamente con la ausencia de cantidad.",
        "f": "a + 0 = a  ·  a · 0 = 0",
        "ftex": "a+0=a \\qquad a\\cdot 0=0"
       },
       {
        "type": "Historia",
        "q": "¿De dónde proviene la palabra «Álgebra» en el Mapa de las Matemáticas?",
        "a": "Del tratado de Al-Juarismi (Persia, c. 820) «Al-Jabr», que significaba restaurar o equilibrar términos a ambos lados de una ecuación.",
        "f": "x² + 10x = 39  ⇒  completar el cuadrado",
        "ftex": "x^{2}+10x=39\\Rightarrow \\ \\text{completar el cuadrado}"
       },
       {
        "type": "Conexión",
        "q": "¿Por qué la identidad de Euler resume la evolución de la notación moderna?",
        "a": "Porque conecta en una sola igualdad las cinco constantes fundamentales de distintas épocas: 0, 1, π (geometría), e (cálculo) e i (números complejos).",
        "f": "e^(iπ) = −1",
        "ftex": "e^{i\\pi }=-1"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Qué ventaja clave aportó la notación simbólica moderna (c. 1730) frente al álgebra retórica escrita en prosa?",
      "options": [
       "Eliminó la necesidad de demostrar teoremas geométricos",
       "Sustituyó los números irracionales por fracciones exactas",
       "Solo sirvió para abreviar textos de astronomía",
       "Permitió manipular estructuras complejas visualmente y descubrir patrones generales sin ambigüedad verbal"
      ],
      "answer": 3,
      "explain": "Pasar de describir ecuaciones con frases largas a símbolos compactos (como =, +, √, e, π, f(x)) liberó memoria de trabajo para descubrir cálculo, álgebra abstracta y física moderna."
     },
     {
      "type": "quiz",
      "q": "¿Qué cinco constantes une la célebre identidad de Euler presente en la región «Origins» del mapa?",
      "options": [
       "0, 1, e, i, π",
       "0, 1, √2, φ, π",
       "1, 2, 3, e, ∞",
       "0, ∞, π, i, ℵ₀"
      ],
      "answer": 0,
      "explain": "e^(iπ) + 1 = 0 enlaza la aritmética (0, 1), la geometría (π), el análisis (e) y el álgebra compleja (i)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "BetterExplained — Intuición matemática histórica",
        "sub": "Kalid Azad",
        "url": "https://betterexplained.com/",
        "kind": "doc"
       },
       {
        "title": "Understanding Mathematics (Learn to Learn)",
        "sub": "Nelson Brochado",
        "url": "https://github.com/nelson-brochado/understanding-math",
        "kind": "doc"
       },
       {
        "title": "Areas of Mathematics",
        "sub": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Areas_of_mathematics",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "e^{i\\pi }+1=0 \\qquad 0,-8,1,2,3..."
 },
 {
  "slug": "logic",
  "code": "02",
  "title": "Lógica Matemática y Gödel",
  "en": "Mathematical Logic & Gödel's Incompleteness",
  "formula": "(p ⇒ q) ⇔ (¬p ∨ q)   ·   ∀x ∃y P(x, y)",
  "category": "Fundamentos",
  "level": "Etapa I · Raíces",
  "color": "#7a5cc4",
  "status": "disponible",
  "summary": "Es la gramática del razonamiento exacto. Estudia qué significa que una afirmación se deduzca válidamente de unos axiomas y cuáles son los límites intrínsecos de cualquier sistema formal.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Mathematical Logic &amp; Gödel's Incompleteness</i>"
     },
     {
      "type": "formula",
      "text": "(p ⇒ q) ⇔ (¬p ∨ q)   ·   ∀x ∃y P(x, y)",
      "tex": "(p\\Rightarrow q)\\Leftrightarrow (\\neg p\\lor q) \\qquad \\forall x\\exists y\\,P(x,y)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Es la gramática del razonamiento exacto. Estudia qué significa que una afirmación se deduzca válidamente de unos axiomas y cuáles son los límites intrínsecos de cualquier sistema formal."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "HeQX2HjkcNo",
        "title": "Math's Fundamental Flaw (Teoremas de Incompletitud de Gödel)",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Sustenta las demostraciones matemáticas, los circuitos digitales, los lenguajes de programación, la verificación formal de software y la IA simbólica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "set-theory",
        "title": "Teoría de Conjuntos e Infinitos"
       },
       {
        "slug": "computation-theory",
        "title": "Teoría de la Computación y Complejidad"
       },
       {
        "slug": "category-theory",
        "title": "Teoría de Categorías y Tipos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Lógica proposicional y de predicados",
        "simple": "Es la gramática de las matemáticas. Enseña a unir frases con «y», «o», «no» y «si… entonces», y a saber cuándo una conclusión se sigue de verdad de lo que ya sabes.",
        "def": "La lógica proposicional combina afirmaciones que son verdaderas o falsas con conectores (∧, ∨, ¬, ⇒). La lógica de predicados añade variables y los cuantificadores «para todo» (∀) y «existe» (∃), lo que permite hablar de propiedades de objetos.",
        "ex": "«Si llueve, la calle se moja» (p ⇒ q) solo es falsa cuando llueve y la calle no se moja. «Todo número par es divisible por 2» se escribe ∀n (Par(n) ⇒ 2 | n).",
        "f": "¬(p ∧ q) ≡ ¬p ∨ ¬q   ·   ∀x P(x)",
        "src": [
         {
          "title": "Wikipedia: Propositional calculus",
          "url": "https://en.wikipedia.org/wiki/Propositional_calculus"
         },
         {
          "title": "Wikipedia: First-order logic",
          "url": "https://en.wikipedia.org/wiki/First-order_logic"
         }
        ],
        "ftex": "\\neg (p\\land q)\\equiv \\neg p\\lor \\neg q \\qquad \\forall x\\,P(x)"
       },
       {
        "t": "Sistemas axiomáticos consistentes",
        "simple": "Un sistema axiomático es un juego con pocas reglas de partida. «Consistente» significa que con esas reglas nunca puedes demostrar a la vez una cosa y su contraria.",
        "def": "Un sistema axiomático fija unos axiomas (enunciados que se aceptan sin demostración) y reglas de deducción. Es consistente si no permite deducir una contradicción, y completo si cualquier enunciado de su lenguaje se puede demostrar o refutar.",
        "ex": "La aritmética de Peano parte de axiomas como «0 es un número natural» y «todo número tiene un siguiente». De ellos se deducen la suma, la multiplicación y todos sus teoremas.",
        "f": "Consistente:  no existe φ tal que ⊢ φ y ⊢ ¬φ",
        "src": [
         {
          "title": "Wikipedia: Axiomatic system",
          "url": "https://en.wikipedia.org/wiki/Axiomatic_system"
         },
         {
          "title": "Wikipedia: Peano axioms",
          "url": "https://en.wikipedia.org/wiki/Peano_axioms"
         }
        ],
        "ftex": "\\text{Consistente:  no existe}\\ \\varphi \\ \\text{tal que}\\ \\vdash \\varphi \\ \\text{y}\\ \\vdash \\neg \\varphi "
       },
       {
        "t": "Métodos de demostración (inducción, contradicción)",
        "simple": "La inducción es como una fila de fichas de dominó: si tiras la primera y cada una tira a la siguiente, caen todas. La contradicción consiste en suponer lo contrario y llegar a un absurdo.",
        "def": "Por inducción se prueba P(1) y que P(n) implica P(n+1); entonces P vale para todo n. Por contradicción se supone que el enunciado es falso y se deduce algo imposible, así que el enunciado debe ser verdadero.",
        "ex": "Inducción: 1 + 2 + … + n = n(n+1)/2. Contradicción: si √2 = a/b con la fracción simplificada, entonces a y b serían ambos pares, lo cual es imposible; por tanto √2 es irracional.",
        "f": "P(1) ∧ [P(n) ⇒ P(n+1)]  ⇒  ∀n P(n)",
        "src": [
         {
          "title": "Wikipedia: Mathematical induction",
          "url": "https://en.wikipedia.org/wiki/Mathematical_induction"
         },
         {
          "title": "Wikipedia: Proof by contradiction",
          "url": "https://en.wikipedia.org/wiki/Proof_by_contradiction"
         }
        ],
        "ftex": "P(1)\\land [P(n)\\Rightarrow P(n+1)]\\Rightarrow \\forall n\\,P(n)"
       },
       {
        "t": "Teoremas de Incompletitud de Gödel",
        "simple": "Gödel demostró que en matemáticas siempre habrá verdades que no se pueden demostrar con las reglas del juego. Ningún sistema de reglas lo puede demostrar todo.",
        "def": "Kurt Gödel probó en 1931 que todo sistema axiomático consistente capaz de expresar la aritmética básica es incompleto: contiene enunciados verdaderos que no puede demostrar. El segundo teorema añade que ese sistema no puede demostrar su propia consistencia.",
        "ex": "Gödel construyó un enunciado que, en esencia, dice «este enunciado no se puede demostrar». Si el sistema es consistente, ese enunciado es verdadero pero indemostrable dentro de él.",
        "f": "G ⇔ ¬Demostrable(⌜G⌝)",
        "src": [
         {
          "title": "Wikipedia: Gödel's incompleteness theorems",
          "url": "https://en.wikipedia.org/wiki/G%C3%B6del%27s_incompleteness_theorems"
         }
        ],
        "ftex": "G\\Leftrightarrow \\neg \\text{Demostrable}(\\ulcorner G\\urcorner )"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Cuándo es falsa únicamente la implicación lógica p ⇒ q?",
        "a": "Únicamente cuando la hipótesis p es verdadera y la conclusión q es falsa. Si p es falsa, la implicación p ⇒ q se considera verdadera por vacuidad.",
        "f": "V ⇒ F  es Falso;  en todo otro caso es Verdadero",
        "ftex": "V\\Rightarrow F\\ \\text{es Falso} \\qquad \\text{en todo otro caso es Verdadero}"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué demostró Kurt Gödel con su Primer Teorema de Incompletitud (el «NOPE» del mapa)?",
        "a": "Que en cualquier sistema axiomático consistente capaz de expresar la aritmética básica existen verdades matemáticas que no se pueden demostrar dentro de ese mismo sistema.",
        "f": "Consistente + Aritmética ⇒ Incompleto",
        "ftex": "\\text{Consistente}\\ +\\ \\text{Aritmética}\\ \\Rightarrow \\ \\text{Incompleto}"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué es la contrarrecíproca de p ⇒ q y por qué es tan útil al demostrar?",
        "a": "Es ¬q ⇒ ¬p. Es lógicamente equivalente a p ⇒ q, pero a menudo resulta mucho más sencillo asumir que q falla y deducir que p no pudo cumplirse.",
        "f": "(p ⇒ q) ⇔ (¬q ⇒ ¬p)",
        "ftex": "(p\\Rightarrow q)\\Leftrightarrow (\\neg q\\Rightarrow \\neg p)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si quieres demostrar «Si n² es par, entonces n es par» usando la contrarrecíproca, ¿qué debes demostrar?",
      "options": [
       "Si n es par, entonces n² es par",
       "Si n es impar, entonces n² es impar",
       "Si n² es impar, entonces n es par",
       "Que existen infinitos números pares"
      ],
      "answer": 1,
      "explain": "La contrarrecíproca de (p ⇒ q) es (¬q ⇒ ¬p): negar «n es par» (n es impar) implica negar «n² es par» (n² es impar), lo cual es inmediato: (2k+1)² = 4k²+4k+1."
     },
     {
      "type": "quiz",
      "q": "¿Por qué en el Mapa de las Matemáticas aparece un «NOPE» junto a «Consistent Set of Axioms?» y Gödel?",
      "options": [
       "Porque las matemáticas contienen contradicciones inevitables en la suma",
       "Porque los axiomas solo funcionan en geometría plana",
       "Porque ningún sistema axiomático consistente y suficientemente rico puede ser completo ni demostrar su propia consistencia",
       "Porque p ⇒ q no puede escribirse en binario"
      ],
      "answer": 2,
      "explain": "Los Teoremas de Incompletitud de Gödel derrumbaron el sueño de encerrar toda verdad matemática en un único conjunto finito/recursivo de axiomas completo y autoconsistente."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Introduction to Logic (Stanford)",
        "sub": "M. Genesereth, E. Kao · copia archivada",
        "url": "https://web.archive.org/web/20191207062223/http://logic.stanford.edu:80/intrologic/secondary/index.html",
        "kind": "doc"
       },
       {
        "title": "forall x: An Introduction to Formal Logic (PDF)",
        "sub": "P.D. Magnus",
        "url": "https://www.fecundity.com/codex/forallx.pdf",
        "kind": "doc"
       },
       {
        "title": "Mathematical Reasoning: Writing and Proof",
        "sub": "Ted Sundstrom · copia archivada",
        "url": "https://web.archive.org/web/20201029142118/https://www.tedsundstrom.com/mathreasoning",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "(p\\Rightarrow q)\\Leftrightarrow (\\neg p\\lor q) \\qquad \\forall x\\exists y\\,P(x,y)"
 },
 {
  "slug": "set-theory",
  "code": "03",
  "title": "Teoría de Conjuntos e Infinitos",
  "en": "Set Theory, Cardinal Numbers & Surreal Numbers",
  "formula": "A ∩ B = {x : x ∈ A ∧ x ∈ B}   ·   |ℕ| = ℵ₀ < |ℝ| = 2^(ℵ₀)",
  "category": "Fundamentos",
  "level": "Etapa I · Raíces",
  "color": "#7a5cc4",
  "status": "disponible",
  "summary": "Construye todos los objetos matemáticos (números, funciones, espacios) a partir de una sola noción primitiva: colecciones de elementos y la relación de pertenencia (∈). Además permite comparar distintos tamaños de infinito.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Set Theory, Cardinal Numbers &amp; Surreal Numbers</i>"
     },
     {
      "type": "formula",
      "text": "A ∩ B = {x : x ∈ A ∧ x ∈ B}   ·   |ℕ| = ℵ₀ &lt; |ℝ| = 2^(ℵ₀)",
      "tex": "A\\cap B=\\{x:x\\in A\\land x\\in B\\} \\qquad |\\mathbb{N}|=\\aleph _{0}<|\\mathbb{R}|=2^{\\aleph _{0}}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Construye todos los objetos matemáticos (números, funciones, espacios) a partir de una sola noción primitiva: colecciones de elementos y la relación de pertenencia (∈). Además permite comparar distintos tamaños de infinito."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "OxGsU8oIWjY",
        "title": "How An Infinite Hotel Ran Out Of Room (Infinitos de Cantor)",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       },
       {
        "id": "SrU9YDoXE88",
        "title": "How To Count Past Infinity (Cardinales y Ordinales)",
        "channel": "Vsauce",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es el lenguaje universal de las matemáticas, las bases de datos relacionales (SQL joins/uniones), la teoría de la medida y la probabilidad."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "logic",
        "title": "Lógica Matemática y Gödel"
       },
       {
        "slug": "measure-theory",
        "title": "Teoría de la Medida"
       },
       {
        "slug": "topology",
        "title": "Topología y Topología Algebraica"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Unión, intersección, producto cartesiano",
        "simple": "Un conjunto es una bolsa de cosas. La unión junta dos bolsas, la intersección se queda con lo que tienen en común y el producto cartesiano forma todas las parejas posibles.",
        "def": "A ∪ B contiene los elementos que están en A o en B; A ∩ B, los que están en ambos. El producto cartesiano A × B es el conjunto de pares ordenados (a, b) con a en A y b en B.",
        "ex": "Si A = {1, 2} y B = {2, 3}: A ∪ B = {1, 2, 3}, A ∩ B = {2} y A × B = {(1,2), (1,3), (2,2), (2,3)}.",
        "f": "A ∪ B   ·   A ∩ B   ·   |A × B| = |A| · |B|",
        "src": [
         {
          "title": "Wikipedia: Set (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Set_(mathematics)"
         },
         {
          "title": "Wikipedia: Cartesian product",
          "url": "https://en.wikipedia.org/wiki/Cartesian_product"
         }
        ],
        "ftex": "A\\cup B \\qquad A\\cap B \\qquad |A\\times B|=|A|\\cdot |B|"
       },
       {
        "t": "Relaciones de equivalencia y funciones",
        "simple": "Una relación de equivalencia agrupa cosas que «son iguales en algo», como personas nacidas el mismo mes. Una función es una máquina que a cada entrada le da exactamente una salida.",
        "def": "Una relación de equivalencia es reflexiva, simétrica y transitiva, y parte el conjunto en clases que no se solapan. Una función f: A → B asigna a cada elemento de A un único elemento de B.",
        "ex": "En los enteros, «a y b dan el mismo resto al dividir entre 3» es una relación de equivalencia con tres clases: restos 0, 1 y 2. f(x) = x² es una función, pero «x es la raíz de y» no lo es, porque 4 tendría dos salidas (2 y −2).",
        "f": "a ~ a   ·   a ~ b ⇒ b ~ a   ·   a ~ b ∧ b ~ c ⇒ a ~ c",
        "src": [
         {
          "title": "Wikipedia: Equivalence relation",
          "url": "https://en.wikipedia.org/wiki/Equivalence_relation"
         },
         {
          "title": "Wikipedia: Function (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Function_(mathematics)"
         }
        ],
        "ftex": "a\\sim a \\qquad a\\sim b\\Rightarrow b\\sim a \\qquad a\\sim b\\land b\\sim c\\Rightarrow a\\sim c"
       },
       {
        "t": "Axiomas ZFC",
        "simple": "Son las reglas básicas con las que se construyen casi todas las matemáticas. A partir de unos pocos axiomas sobre conjuntos salen los números, las funciones y todo lo demás.",
        "def": "ZFC (Zermelo-Fraenkel con el Axioma de Elección) es el sistema estándar de fundamentos. Incluye axiomas como los de extensionalidad, unión, conjunto potencia e infinito. Se adoptó para evitar paradojas como la de Russell.",
        "ex": "La paradoja de Russell: ¿el conjunto de todos los conjuntos que no se contienen a sí mismos se contiene a sí mismo? ZFC la evita porque no permite formar conjuntos con cualquier propiedad, solo a partir de conjuntos ya existentes.",
        "f": "Extensionalidad:  ∀z (z ∈ A ⇔ z ∈ B) ⇒ A = B",
        "src": [
         {
          "title": "Wikipedia: Zermelo–Fraenkel set theory",
          "url": "https://en.wikipedia.org/wiki/Zermelo%E2%80%93Fraenkel_set_theory"
         },
         {
          "title": "Wikipedia: Russell's paradox",
          "url": "https://en.wikipedia.org/wiki/Russell%27s_paradox"
         }
        ],
        "ftex": "\\text{Extensionalidad}:\\forall z\\,(z\\in A\\Leftrightarrow z\\in B)\\Rightarrow A=B"
       },
       {
        "t": "Cardinales transfinitos (ℵ₀) y argumento diagonal de Cantor",
        "simple": "Hay infinitos de distintos tamaños. Los números 1, 2, 3… son infinitos, pero los números con decimales son «todavía más infinitos»: no se pueden poner en una lista.",
        "def": "Dos conjuntos tienen el mismo cardinal si se pueden emparejar uno a uno. Los naturales tienen cardinal ℵ₀ («contable»). Cantor demostró en 1891 con su argumento diagonal que los números reales no son contables: tienen un cardinal mayor.",
        "ex": "Los pares {2, 4, 6…} tienen tantos elementos como los naturales: basta emparejar n con 2n. En cambio, cualquier lista de números reales entre 0 y 1 deja fuera al número que difiere del primero en su primera cifra, del segundo en su segunda cifra, y así sucesivamente.",
        "f": "|ℕ| = ℵ₀ &lt; 2^ℵ₀ = |ℝ|",
        "src": [
         {
          "title": "Wikipedia: Cantor's diagonal argument",
          "url": "https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument"
         },
         {
          "title": "Wikipedia: Aleph number",
          "url": "https://en.wikipedia.org/wiki/Aleph_number"
         }
        ],
        "ftex": "|\\mathbb{N}|=\\aleph _{0}<2^{\\aleph _{0}}=|\\mathbb{R}|"
       },
       {
        "t": "Números surreales (Knuth / Conway)",
        "simple": "Son una familia gigante de números que incluye los normales, los infinitamente grandes y los infinitamente pequeños, todos construidos con una sola regla muy simple.",
        "def": "John Conway los definió en los años 70 a partir de juegos; Donald Knuth los popularizó en su novela «Surreal Numbers» (1974). Cada número se construye como {L | R}, un hueco entre un conjunto izquierdo y uno derecho, y forman el mayor cuerpo ordenado posible.",
        "ex": "{ | } = 0, { 0 | } = 1 y { 0 | 1 } = 1/2. Repitiendo el proceso infinitas veces aparecen ω (un infinito) y 1/ω (un infinitesimal).",
        "f": "x = { L | R }   ·   { 0 | 1 } = ½",
        "src": [
         {
          "title": "Wikipedia: Surreal number",
          "url": "https://en.wikipedia.org/wiki/Surreal_number"
         }
        ],
        "ftex": "x=\\{L\\,|\\,R\\,\\} \\qquad \\{0\\,|\\,1\\,\\}=\\tfrac{1}{2}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Cómo sabemos si dos conjuntos infinitos tienen el mismo tamaño (cardinalidad)?",
        "a": "Si podemos emparejar sus elementos uno a uno sin que sobre ninguno (una biyección). Por ejemplo, hay tantos números pares como números naturales (ℵ₀).",
        "f": "f: ℕ → Pares,  f(n) = 2n (biyección)",
        "ftex": "f:\\mathbb{N}\\to \\ \\text{Pares},f(n)=2n\\,(\\text{biyección})"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué demostró el argumento diagonal de Cantor sobre ℝ frente a ℕ?",
        "a": "Que el infinito de los números reales (ℝ) es estrictamente mayor que el infinito numerable de los naturales (ℕ): es imposible listar todos los reales en orden 1, 2, 3...",
        "f": "|ℕ| = ℵ₀  &lt;  |ℝ| = c = 2^(ℵ₀)",
        "ftex": "|\\mathbb{N}|=\\aleph _{0}<|\\mathbb{R}|=c=2^{\\aleph _{0}}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es el conjunto potencia P(A) y cuántos elementos tiene si |A| = n?",
        "a": "Es el conjunto formado por todos los subconjuntos posibles de A (incluyendo ∅ y A). Siempre tiene 2ⁿ elementos, y por teorema de Cantor |P(A)| &gt; |A| siempre.",
        "f": "|P(A)| = 2^|A|",
        "ftex": "|P(A)|=2^{|A|}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si el conjunto A tiene 4 elementos, ¿cuántos subconjuntos tiene su conjunto potencia P(A)?",
      "options": [
       "8",
       "16",
       "12",
       "24"
      ],
      "answer": 1,
      "explain": "Para decidir un subconjunto, cada uno de los 4 elementos tiene 2 opciones (estar o no estar), dando 2⁴ = 16 subconjuntos."
     },
     {
      "type": "quiz",
      "q": "¿Cuál de los siguientes conjuntos tiene un infinito NO numerable (mayor que ℵ₀)?",
      "options": [
       "Los números enteros ℤ",
       "Los números racionales ℚ (fracciones)",
       "Los números primos",
       "Los números reales ℝ en el intervalo [0, 1]"
      ],
      "answer": 3,
      "explain": "ℤ, ℚ y los primos son todos numerables (cardinal ℵ₀), mientras que el intervalo [0, 1] de números reales es no numerable por la diagonalización de Cantor."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Basic Concepts of Mathematics",
        "sub": "Elias Zakon",
        "url": "http://www.trillia.com/zakon1.html",
        "kind": "doc"
       },
       {
        "title": "An Introduction to Set Theory (PDF)",
        "sub": "William A. R. Weiss",
        "url": "https://www.math.toronto.edu/weiss/set_theory.pdf",
        "kind": "doc"
       },
       {
        "title": "Surreal Numbers (PDF)",
        "sub": "Donald E. Knuth · copia archivada",
        "url": "https://web.archive.org/web/20180205010912/http://www.math.harvard.edu:80/~knill/teaching/mathe320_2015_fall/blog15/surreal1.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "A\\cap B=\\{x:x\\in A\\land x\\in B\\} \\qquad |\\mathbb{N}|=\\aleph _{0}<|\\mathbb{R}|=2^{\\aleph _{0}}"
 },
 {
  "slug": "category-theory",
  "code": "04",
  "title": "Teoría de Categorías y Tipos",
  "en": "Category Theory & Homotopy Type Theory",
  "formula": "f: X → Y,  g: Y → Z   ⇒   (g ∘ f): X → Z",
  "category": "Fundamentos",
  "level": "Etapa I · Raíces",
  "color": "#7a5cc4",
  "status": "disponible",
  "summary": "La «matemática de las matemáticas»: en vez de mirar qué hay dentro de los objetos, los estudia exclusivamente por las flechas (morfismos/transformaciones) que los conectan y cómo se componen.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Category Theory &amp; Homotopy Type Theory</i>"
     },
     {
      "type": "formula",
      "text": "f: X → Y,  g: Y → Z   ⇒   (g ∘ f): X → Z",
      "tex": "f:X\\to Y,g:Y\\to Z\\Rightarrow (g\\circ f):X\\to Z"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La «matemática de las matemáticas»: en vez de mirar qué hay dentro de los objetos, los estudia exclusivamente por las flechas (morfismos/transformaciones) que los conectan y cómo se componen."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "I8LbkfSSR58",
        "title": "Category Theory 1.1: Motivation and Philosophy",
        "channel": "Bartosz Milewski",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Unifica álgebra, topología y lógica, y es la base directa de la programación funcional moderna (funtores, mónadas en Haskell/Rust/Scala) y de Homotopy Type Theory (asistentes de pruebas como Lean/Coq)."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "logic",
        "title": "Lógica Matemática y Gödel"
       },
       {
        "slug": "group-theory",
        "title": "Teoría de Grupos y Orden"
       },
       {
        "slug": "topology",
        "title": "Topología y Topología Algebraica"
       },
       {
        "slug": "computer-science",
        "title": "Ciencias de la Computación e Información"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Objetos, morfismos y composición asociativa",
        "simple": "Una categoría es un mapa de cosas (objetos) y flechas entre ellas. Lo importante no es qué hay dentro de cada cosa, sino cómo se conectan.",
        "def": "Una categoría consta de objetos y morfismos (flechas) entre ellos. Cada objeto tiene una flecha identidad, y las flechas se pueden componer: si f: A → B y g: B → C, existe g ∘ f: A → C. La composición es asociativa.",
        "ex": "En la categoría de conjuntos, los objetos son conjuntos y las flechas son funciones. Componer dos funciones es aplicarlas una detrás de otra.",
        "f": "h ∘ (g ∘ f) = (h ∘ g) ∘ f   ·   f ∘ id_A = f",
        "src": [
         {
          "title": "Wikipedia: Category (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Category_(mathematics)"
         }
        ],
        "ftex": "h\\circ (g\\circ f)=(h\\circ g)\\circ f \\qquad f\\circ \\mathrm{id} _{A}=f"
       },
       {
        "t": "Funtores y transformaciones naturales",
        "simple": "Un funtor es un traductor entre dos categorías: lleva los objetos y las flechas de una a la otra sin romper las conexiones. Una transformación natural compara dos traductores.",
        "def": "Un funtor F: C → D asigna a cada objeto y flecha de C un objeto y una flecha de D, respetando identidades y composiciones. Una transformación natural η: F ⇒ G es una familia de flechas que conecta F con G de forma compatible con todas las flechas de C.",
        "ex": "El funtor «lista» lleva cada conjunto A al conjunto de listas de elementos de A, y cada función f a la función que aplica f a cada elemento de la lista (lo que en programación se llama map).",
        "f": "F(g ∘ f) = F(g) ∘ F(f)",
        "src": [
         {
          "title": "Wikipedia: Functor",
          "url": "https://en.wikipedia.org/wiki/Functor"
         },
         {
          "title": "Wikipedia: Natural transformation",
          "url": "https://en.wikipedia.org/wiki/Natural_transformation"
         }
        ],
        "ftex": "F(g\\circ f)=F(g)\\circ F(f)"
       },
       {
        "t": "Propiedades universales (productos, coproductos)",
        "simple": "En vez de decir qué es algo por dentro, se define por cómo se relaciona con todo lo demás: «es la mejor forma de hacer tal cosa».",
        "def": "Una propiedad universal caracteriza un objeto, salvo isomorfismo, mediante una flecha única hacia o desde cualquier otro objeto que cumpla la misma condición. El producto A × B tiene proyecciones hacia A y B; el coproducto A + B tiene inclusiones desde A y B.",
        "ex": "En conjuntos, el producto es el conjunto de pares (a, b) y el coproducto es la unión disjunta. En programación corresponden a una tupla y a un tipo «uno u otro».",
        "f": "f: X → A, g: X → B  ⇒  ∃! ⟨f, g⟩: X → A × B",
        "src": [
         {
          "title": "Wikipedia: Universal property",
          "url": "https://en.wikipedia.org/wiki/Universal_property"
         },
         {
          "title": "Wikipedia: Product (category theory)",
          "url": "https://en.wikipedia.org/wiki/Product_(category_theory)"
         }
        ],
        "ftex": "f:X\\to A,g:X\\to B\\Rightarrow \\exists !\\langle f,g\\rangle :X\\to A\\times B"
       },
       {
        "t": "Mónadas",
        "simple": "Una mónada es un patrón para encadenar pasos que llevan algo «extra», como un posible error o un efecto, sin tener que revisarlo a mano en cada paso.",
        "def": "Una mónada es un endofuntor T con dos transformaciones naturales: unit (η: Id ⇒ T) y multiplicación (μ: T∘T ⇒ T), que cumplen leyes de asociatividad e identidad. En programación funcional se usan para modelar efectos.",
        "ex": "En Haskell, el tipo Maybe es una mónada: si una operación falla y devuelve Nothing, las siguientes se saltan solas sin escribir comprobaciones en cada paso.",
        "f": "μ ∘ Tμ = μ ∘ μT   ·   μ ∘ Tη = μ ∘ ηT = id",
        "src": [
         {
          "title": "Wikipedia: Monad (category theory)",
          "url": "https://en.wikipedia.org/wiki/Monad_(category_theory)"
         },
         {
          "title": "Wikipedia: Monad (functional programming)",
          "url": "https://en.wikipedia.org/wiki/Monad_(functional_programming)"
         }
        ],
        "ftex": "\\mu \\circ T\\mu =\\mu \\circ \\mu T \\qquad \\mu \\circ T\\eta =\\mu \\circ \\eta T=\\mathrm{id} "
       },
       {
        "t": "Homotopy Type Theory (HoTT)",
        "simple": "Es una forma nueva de construir las matemáticas en la que demostrar algo es como dibujar caminos entre puntos. Además, los ordenadores pueden comprobar esas demostraciones.",
        "def": "HoTT une la teoría de tipos de Martin-Löf con la teoría de homotopía: los tipos se interpretan como espacios y una prueba de igualdad como un camino entre puntos. Su axioma de univalencia, propuesto por Vladimir Voevodsky, dice que los tipos equivalentes son iguales.",
        "ex": "El libro «Homotopy Type Theory» (2013) fue escrito colectivamente en el Institute for Advanced Study, y asistentes de prueba como Coq y Agda permiten verificar formalmente sus resultados.",
        "f": "(A = B) ≃ (A ≃ B)   (univalencia)",
        "src": [
         {
          "title": "Wikipedia: Homotopy type theory",
          "url": "https://en.wikipedia.org/wiki/Homotopy_type_theory"
         }
        ],
        "ftex": "(A=B)\\simeq (A\\simeq B)\\,(\\text{univalencia})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué dos leyes mínimas definen cualquier Categoría?",
        "a": "1) Cada objeto X tiene una flecha identidad id_X, y 2) Las flechas se componen de forma asociativa: h ∘ (g ∘ f) = (h ∘ g) ∘ f.",
        "f": "id_Y ∘ f = f = f ∘ id_X",
        "ftex": "\\mathrm{id} _{Y}\\circ f=f=f\\circ \\mathrm{id} _{X}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es un Funtor F: C → D entre dos categorías?",
        "a": "Un traductor que preserva la estructura: lleva objetos a objetos y flechas a flechas respetando identidades y composiciones: F(g ∘ f) = F(g) ∘ F(f).",
        "f": "En programación: List.map(f) es un funtor",
        "ftex": "\\text{En programación: List.map}(f)\\ \\text{es un funtor}"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué relación descubre la correspondencia Curry-Howard-Lambek?",
        "a": "Que Lógica, Programación y Teoría de Categorías son tres caras de lo mismo: una proposición es un tipo, una demostración es un programa y ambos son morfismos.",
        "f": "Proposiciones ≅ Tipos ≅ Objetos",
        "ftex": "\\text{Proposiciones}\\ \\cong \\ \\text{Tipos}\\ \\cong \\ \\text{Objetos}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En Teoría de Categorías, ¿cómo se caracteriza un objeto (por ejemplo, el conjunto vacío o el producto cartesiano)?",
      "options": [
       "Contando cuántos números reales contiene internamente",
       "Midiendo su área euclídea",
       "Mediante una propiedad universal expresada únicamente con flechas hacia o desde otros objetos",
       "Ordenando sus elementos de menor a mayor"
      ],
      "answer": 2,
      "explain": "Las propiedades universales definen un objeto salvo isomorfismo por cómo interactúa mediante morfismos con el resto de la categoría, sin abrir la «caja»."
     },
     {
      "type": "quiz",
      "q": "Si F es un funtor y componemos dos morfismos g ∘ f, ¿qué propiedad debe cumplirse?",
      "options": [
       "F(g ∘ f) = F(g) + F(f)",
       "F(g ∘ f) = 0",
       "F(f) = id",
       "F(g ∘ f) = F(g) ∘ F(f)"
      ],
      "answer": 3,
      "explain": "Un funtor preserva la composición de morfismos y las flechas identidad."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Category Theory for Computing Science (PDF)",
        "sub": "M. Barr, C. Wells",
        "url": "https://www.math.mcgill.ca/triples/Barr-Wells-ctcs.pdf",
        "kind": "doc"
       },
       {
        "title": "Abstract and Concrete Categories: The Joy of Cats",
        "sub": "Adámek, Herrlich, Strecker",
        "url": "http://www.tac.mta.ca/tac/reprints/articles/17/tr17abs.html",
        "kind": "doc"
       },
       {
        "title": "Homotopy Type Theory Book (PDF)",
        "sub": "Univalent Foundations Program",
        "url": "https://hottheory.files.wordpress.com/2013/03/hott-online-611-ga1a258c.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "f:X\\to Y,g:Y\\to Z\\Rightarrow (g\\circ f):X\\to Z"
 },
 {
  "slug": "computation-theory",
  "code": "05",
  "title": "Teoría de la Computación y Complejidad",
  "en": "Theory of Computation & Complexity (P vs NP)",
  "formula": "P ⊆ NP   ·   ¿P = NP?   ·   O(n log n) vs O(2ⁿ)",
  "category": "Fundamentos",
  "level": "Etapa I · Raíces",
  "color": "#7a5cc4",
  "status": "disponible",
  "summary": "Pregunta qué problemas pueden resolverse mediante un algoritmo mecánico (computabilidad, Máquina de Turing) y cuántos recursos de tiempo y memoria exigen al crecer los datos (complejidad).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Theory of Computation &amp; Complexity (P vs NP)</i>"
     },
     {
      "type": "formula",
      "text": "P ⊆ NP   ·   ¿P = NP?   ·   O(n log n) vs O(2ⁿ)",
      "tex": "P\\subseteq \\mathrm{NP} \\qquad \\text{¿}P=\\mathrm{NP}? \\qquad O(n\\,\\log \\,n)\\ \\text{vs}\\ O(2^{n})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Pregunta qué problemas pueden resolverse mediante un algoritmo mecánico (computabilidad, Máquina de Turing) y cuántos recursos de tiempo y memoria exigen al crecer los datos (complejidad)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "YX40hbAHx3s",
        "title": "P vs. NP and the Computational Complexity Zoo",
        "channel": "hackerdashery",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Define qué es posible programar, distingue algoritmos escalables de intratables y sostiene toda la seguridad criptográfica moderna."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "logic",
        "title": "Lógica Matemática y Gödel"
       },
       {
        "slug": "computer-science",
        "title": "Ciencias de la Computación e Información"
       },
       {
        "slug": "cryptography",
        "title": "Criptografía"
       },
       {
        "slug": "combinatorics",
        "title": "Combinatoria y Particiones"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Autómatas y lenguajes formales",
        "simple": "Un autómata es una máquina muy simple que lee letras una a una y, al final, dice «sí» o «no». Sirve para reconocer patrones, como comprobar si un texto es un correo válido.",
        "def": "Un autómata finito tiene un número finito de estados y cambia de estado con cada símbolo leído. Los lenguajes que reconoce son los regulares. Chomsky ordenó los lenguajes en una jerarquía: regulares, libres de contexto, sensibles al contexto y recursivamente enumerables.",
        "ex": "Un autómata de dos estados (par, impar) reconoce las cadenas binarias con un número par de unos. Las expresiones regulares que usan los buscadores de texto equivalen a autómatas finitos.",
        "f": "Regulares ⊂ Libres de contexto ⊂ Sensibles al contexto ⊂ Rec. enumerables",
        "src": [
         {
          "title": "Wikipedia: Finite-state machine",
          "url": "https://en.wikipedia.org/wiki/Finite-state_machine"
         },
         {
          "title": "Wikipedia: Chomsky hierarchy",
          "url": "https://en.wikipedia.org/wiki/Chomsky_hierarchy"
         }
        ],
        "ftex": "\\text{Regulares}\\ \\subset \\ \\text{Libres de contexto}\\ \\subset \\ \\text{Sensibles al contexto}\\ \\subset \\ \\text{Rec. enumerables}"
       },
       {
        "t": "Máquina de Turing y Problema de la Parada",
        "simple": "La máquina de Turing es el modelo más simple de un ordenador: una cinta, un lápiz y reglas. Turing demostró que ningún programa puede adivinar siempre si otro programa terminará o se quedará colgado.",
        "def": "Alan Turing definió su máquina en 1936: una cinta infinita, un cabezal que lee y escribe y una tabla de reglas. Todo lo que hoy es computable lo puede hacer una máquina de Turing. Turing también probó que el problema de la parada es indecidible.",
        "ex": "Si existiera un programa P(x) que decide si x termina, se podría crear otro que termina justo cuando P dice que no termina. Al darle su propio código, se contradice.",
        "f": "HALT = { ⟨M, w⟩ : M se detiene con la entrada w }  es indecidible",
        "src": [
         {
          "title": "Wikipedia: Turing machine",
          "url": "https://en.wikipedia.org/wiki/Turing_machine"
         },
         {
          "title": "Wikipedia: Halting problem",
          "url": "https://en.wikipedia.org/wiki/Halting_problem"
         }
        ],
        "ftex": "\\mathrm{HALT}=\\{\\langle M,w\\rangle :M\\ \\text{se detiene con la entrada}\\ w\\,\\}\\ \\text{es indecidible}"
       },
       {
        "t": "Clases P, NP y NP-Completo",
        "simple": "P son los problemas que un ordenador resuelve rápido. NP son los problemas cuya respuesta, si te la dan, puedes comprobar rápido. Nadie sabe si los dos grupos son el mismo.",
        "def": "P es la clase de problemas resolubles en tiempo polinómico; NP, la de problemas cuya solución se verifica en tiempo polinómico. Un problema es NP-completo si está en NP y cualquier problema de NP se reduce a él. ¿P = NP? es uno de los siete Problemas del Milenio.",
        "ex": "Resolver un sudoku gigante es difícil, pero comprobar uno ya resuelto es rápido. SAT, el problema de saber si una fórmula lógica se puede hacer verdadera, fue el primero que se demostró NP-completo (Cook, 1971).",
        "f": "P ⊆ NP   ·   ¿P = NP?",
        "src": [
         {
          "title": "Wikipedia: P versus NP problem",
          "url": "https://en.wikipedia.org/wiki/P_versus_NP_problem"
         },
         {
          "title": "Wikipedia: NP-completeness",
          "url": "https://en.wikipedia.org/wiki/NP-completeness"
         }
        ],
        "ftex": "P\\subseteq \\mathrm{NP} \\qquad \\text{¿}P=\\mathrm{NP}?"
       },
       {
        "t": "Notación asintótica Big-O",
        "simple": "Big-O dice cómo crece el tiempo de un programa cuando le das muchos más datos. No importa si tarda 1 o 2 segundos, sino si al duplicar los datos tarda el doble o cuatro veces más.",
        "def": "f(n) = O(g(n)) significa que, para n grande, f crece como mucho tan rápido como g, salvo una constante. Se usa para comparar algoritmos independientemente del ordenador.",
        "ex": "Buscar en una lista desordenada es O(n). La búsqueda binaria en una lista ordenada es O(log n): con un millón de elementos bastan unas 20 comparaciones. Ordenar con merge sort es O(n log n).",
        "f": "f(n) = O(g(n))  ⇔  ∃ c, n₀: f(n) ≤ c·g(n) para todo n ≥ n₀",
        "src": [
         {
          "title": "Wikipedia: Big O notation",
          "url": "https://en.wikipedia.org/wiki/Big_O_notation"
         }
        ],
        "ftex": "f(n)=O(g(n))\\Leftrightarrow \\exists c,n_{0}:f(n)\\le c\\cdot g(n)\\ \\text{para todo}\\ n\\ge n_{0}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Qué afirma la indecidibilidad del Problema de la Parada (Alan Turing, 1936)?",
        "a": "Que no puede existir ningún programa general capaz de analizar cualquier código fuente arbitrario y decidir siempre sin equivocarse si terminará o entrará en bucle infinito.",
        "f": "Halt(Programa, Entrada) es no computable",
        "ftex": "\\text{Halt(Programa, Entrada) es no computable}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué pregunta exactamente el problema del millón de dólares «¿P = NP?»?",
        "a": "Si todo problema cuya solución es rápida de VERIFICAR en tiempo polinómico (NP) también es rápido de RESOLVER desde cero en tiempo polinómico (P).",
        "f": "Verificar Sudoku = fácil (NP); ¿Resolver N×N rápido = P?",
        "ftex": "\\text{Verificar Sudoku}\\ =\\ \\text{fácil}\\ (\\mathrm{NP});\\ \\text{¿Resolver}\\ N\\times N\\ \\text{rápido}\\ =P?"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué significa que un problema sea NP-Completo (como SAT o el Viajante)?",
        "a": "Que está en NP y cualquier otro problema de NP puede transformarse en él en tiempo polinómico: si encuentras un algoritmo rápido para uno, los resuelves todos.",
        "f": "∀L ∈ NP,  L ≤_p Problema_NPC",
        "ftex": "\\forall L\\in \\mathrm{NP},L\\le _{p}\\ \\text{Problema}_{\\mathrm{NPC}}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Qué distingue a la clase de complejidad NP?",
      "options": [
       "Significa «No Polinómico», problemas imposibles de verificar",
       "Problemas que solo pueden ejecutarse en computadoras cuánticas",
       "Algoritmos de complejidad constante O(1)",
       "Problemas cuyas soluciones candidatas pueden verificarse rápidamente (en tiempo polinómico)"
      ],
      "answer": 3,
      "explain": "NP significa «Nondeterministic Polynomial time», equivalente a que si alguien te da un certificado/solución, puedes comprobar su validez en tiempo polinómico."
     },
     {
      "type": "quiz",
      "q": "Si duplicas el tamaño n de entrada en un algoritmo O(2ⁿ), ¿qué ocurre con el trabajo aproximado?",
      "options": [
       "Se eleva al cuadrado: pasa de 2ⁿ a 2^(2n) = (2ⁿ)²",
       "Se duplica",
       "Aumenta en 2 operaciones",
       "Crece logarítmicamente"
      ],
      "answer": 0,
      "explain": "El crecimiento exponencial explota rapidísimo: pasar de n=30 (~mil millones de pasos) a n=60 pasa a ~10¹⁸ pasos."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Mathematics for Computer Science (MIT, PDF)",
        "sub": "Lehman, Leighton, Meyer",
        "url": "https://people.csail.mit.edu/meyer/mcs.pdf",
        "kind": "doc"
       },
       {
        "title": "Algorithms and Complexity",
        "sub": "Herbert S. Wilf · copia archivada",
        "url": "https://web.archive.org/web/20260721090614/https://www2.math.upenn.edu/~wilf/AlgComp3.html",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "P\\subseteq \\mathrm{NP} \\qquad \\text{¿}P=\\mathrm{NP}? \\qquad O(n\\,\\log \\,n)\\ \\text{vs}\\ O(2^{n})"
 },
 {
  "slug": "number-systems",
  "code": "06",
  "title": "Sistemas Numéricos: ℕ hasta Octoniones",
  "en": "Number Systems: ℕ, ℤ, ℚ, ℝ, ℂ, Quaternions & Octonions",
  "formula": "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ ⊂ ℍ   ·   i² = j² = k² = ijk = −1",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Cada nuevo conjunto numérico nació para hacer posibles operaciones antes prohibidas: restar siempre (ℤ), dividir (ℚ), medir diagonales y límites continuos (ℝ), sacar raíces de negativos (ℂ) y rotar en 3D sin bloqueos (cuaterniones ℍ).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Number Systems: ℕ, ℤ, ℚ, ℝ, ℂ, Quaternions &amp; Octonions</i>"
     },
     {
      "type": "formula",
      "text": "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ ⊂ ℍ   ·   i² = j² = k² = ijk = −1",
      "tex": "\\mathbb{N}\\subset \\mathbb{Z}\\subset \\mathbb{Q}\\subset \\mathbb{R}\\subset \\mathbb{C}\\subset \\mathbb{H} \\qquad i^{2}=j^{2}=k^{2}=ijk=-1"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Cada nuevo conjunto numérico nació para hacer posibles operaciones antes prohibidas: restar siempre (ℤ), dividir (ℚ), medir diagonales y límites continuos (ℝ), sacar raíces de negativos (ℂ) y rotar en 3D sin bloqueos (cuaterniones ℍ)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 30,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "bZNG2h2n7S0",
        "title": "NÚMEROS COMPLEJOS desde CERO (con @eltraductor_ok)",
        "channel": "shurprofe + El Traductor de Ingeniería",
        "lang": "ES"
       },
       {
        "id": "cUzklzVXJwo",
        "title": "How Imaginary Numbers Were Invented",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       },
       {
        "id": "d4EgbgTm0Bg",
        "title": "Visualizing the 4D numbers: Quaternions",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Los reales modelan magnitudes continuas; los complejos dominan ondas, electricidad y cuántica; los cuaterniones rotan cámaras en videojuegos, drones y robótica espacial."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "origins",
        "title": "Orígenes, Conteo y Notación"
       },
       {
        "slug": "number-theory",
        "title": "Teoría de Números y Primos"
       },
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "complex-analysis",
        "title": "Análisis Complejo y Funcional"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Naturales (ℕ) y Enteros (ℤ)",
        "simple": "Los naturales son los números para contar: 1, 2, 3… Los enteros añaden el cero y los negativos, para poder restar siempre, por ejemplo para hablar de deudas o de temperaturas bajo cero.",
        "def": "ℕ = {0, 1, 2, …} (algunos autores empiezan en 1) está cerrado bajo la suma y la multiplicación, pero no bajo la resta. ℤ = {…, −2, −1, 0, 1, 2, …} añade los opuestos y forma un anillo.",
        "ex": "En ℕ, 3 − 5 no tiene solución; en ℤ es −2. La ecuación x + 5 = 3 obliga a «inventar» los negativos.",
        "f": "ℕ ⊂ ℤ   ·   a + (−a) = 0",
        "src": [
         {
          "title": "Wikipedia: Natural number",
          "url": "https://en.wikipedia.org/wiki/Natural_number"
         },
         {
          "title": "Wikipedia: Integer",
          "url": "https://en.wikipedia.org/wiki/Integer"
         }
        ],
        "ftex": "\\mathbb{N}\\subset \\mathbb{Z} \\qquad a+(-a)=0"
       },
       {
        "t": "Racionales (ℚ) vs Irracionales (√2, π, e)",
        "simple": "Los racionales son las fracciones, como 1/2 o 3/4. Los irracionales son números que no se pueden escribir como fracción: sus decimales siguen para siempre sin repetirse.",
        "def": "ℚ contiene los cocientes a/b con b ≠ 0, cuyos decimales terminan o se repiten. Los irracionales completan la recta real ℝ. √2 es irracional (lo sabían los pitagóricos); que π y e son irracionales se demostró en el siglo XVIII (Lambert y Euler).",
        "ex": "1/3 = 0,333… se repite, así que es racional. √2 = 1,41421356… nunca se repite. La diagonal de un cuadrado de lado 1 mide √2, así que no se puede medir con ninguna fracción exacta.",
        "f": "ℚ = { a/b : a, b ∈ ℤ, b ≠ 0 }   ·   √2 ∉ ℚ",
        "src": [
         {
          "title": "Wikipedia: Rational number",
          "url": "https://en.wikipedia.org/wiki/Rational_number"
         },
         {
          "title": "Wikipedia: Irrational number",
          "url": "https://en.wikipedia.org/wiki/Irrational_number"
         }
        ],
        "ftex": "\\mathbb{Q}=\\{a/b:a,b\\in \\mathbb{Z},b\\ne 0\\,\\} \\qquad \\sqrt{2}\\notin \\mathbb{Q}"
       },
       {
        "t": "Números Complejos (ℂ): plano de Argand y rotaciones",
        "simple": "Los números complejos añaden un número nuevo, i, que al multiplicarse por sí mismo da −1. Se dibujan en un plano, y multiplicar por i equivale a girar un cuarto de vuelta.",
        "def": "Un número complejo es a + bi con i² = −1. Se representa como el punto (a, b) del plano de Argand. Multiplicar por un complejo de módulo 1, e^(iθ), rota θ radianes. Con ellos, todo polinomio tiene raíces (Teorema Fundamental del Álgebra).",
        "ex": "x² + 1 = 0 no tiene solución real, pero sí compleja: x = ±i. Multiplicar 1 por i cuatro veces da i, −1, −i y otra vez 1: cuatro giros de 90°.",
        "f": "i² = −1   ·   e^(iθ) = cos θ + i sen θ",
        "src": [
         {
          "title": "Wikipedia: Complex number",
          "url": "https://en.wikipedia.org/wiki/Complex_number"
         },
         {
          "title": "Wikipedia: Complex plane",
          "url": "https://en.wikipedia.org/wiki/Complex_plane"
         }
        ],
        "ftex": "i^{2}=-1 \\qquad e^{i\\theta }=\\cos \\,\\theta +i\\,\\operatorname{sen} \\,\\theta "
       },
       {
        "t": "Cuaterniones (ℍ, no conmutativos) y Octoniones (𝕆, no asociativos)",
        "simple": "Son números con más «dimensiones» que los complejos. Los cuaterniones sirven para girar objetos en 3D, por ejemplo en videojuegos y drones, pero con ellos el orden de la multiplicación importa.",
        "def": "Los cuaterniones (Hamilton, 1843) tienen la forma a + bi + cj + dk con i² = j² = k² = ijk = −1; su multiplicación no es conmutativa. Los octoniones tienen 8 dimensiones y además pierden la asociatividad.",
        "ex": "En cuaterniones, ij = k pero ji = −k. Los motores de videojuegos como Unity guardan las rotaciones como cuaterniones porque evitan el «bloqueo de cardán».",
        "f": "i² = j² = k² = ijk = −1",
        "src": [
         {
          "title": "Wikipedia: Quaternion",
          "url": "https://en.wikipedia.org/wiki/Quaternion"
         },
         {
          "title": "Wikipedia: Octonion",
          "url": "https://en.wikipedia.org/wiki/Octonion"
         }
        ],
        "ftex": "i^{2}=j^{2}=k^{2}=ijk=-1"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "Geométricamente, ¿qué hace multiplicar cualquier número complejo por i?",
        "a": "Lo rota exactamente 90° en sentido antihorario en el plano complejo. Aplicarlo dos veces (multiplicar por i²) rota 180°, que equivale a multiplicar por −1.",
        "f": "z · i = rotación +90°   ⇒   i² = −1",
        "ftex": "z\\cdot i=\\ \\text{rotación}\\ +90^{\\circ}\\Rightarrow i^{2}=-1"
       },
       {
        "type": "Concepto",
        "q": "¿Qué propiedad algebraica perdemos al pasar de los Complejos (ℂ) a los Cuaterniones (ℍ) y luego a los Octoniones (𝕆)?",
        "a": "En los Cuaterniones (a+bi+cj+dk) perdemos la conmutatividad del producto (ij = k, pero ji = −k). En los Octoniones perdemos además la asociatividad.",
        "f": "ℍ: ab ≠ ba   ·   𝕆: (ab)c ≠ a(bc)",
        "ftex": "\\mathbb{H}:ab\\ne ba \\qquad \\mathbb{O}:(ab)c\\ne a(bc)"
       },
       {
        "type": "Aplicación",
        "q": "¿Por qué los motores 3D (Unity, Unreal, satélites) usan cuaterniones unitarios en vez de ángulos de Euler?",
        "a": "Porque evitan el «Gimbal Lock» (pérdida de un grado de libertad al alinearse dos ejes) e interpolan rotaciones 3D de forma suave y numéricamente estable.",
        "f": "q = cos(θ/2) + u · sin(θ/2)",
        "ftex": "q=\\cos (\\theta /2)+u\\cdot \\sin (\\theta /2)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En el plano complejo, si multiplicas z = 3 + 2i por i, ¿qué número obtienes y qué representa geométricamente?",
      "options": [
       "3 − 2i (reflexión horizontal)",
       "2 + 3i (intercambio de ejes)",
       "−2 + 3i (rotación de 90° antihoraria)",
       "−3 − 2i (rotación de 180°)"
      ],
      "answer": 2,
      "explain": "(3 + 2i)·i = 3i + 2i² = −2 + 3i, un vector de igual longitud girado 90° en sentido antihorario."
     },
     {
      "type": "quiz",
      "q": "¿Cuál de estos números NO puede escribirse como fracción p/q de enteros (es decir, pertenece a ℝ \\ ℚ)?",
      "options": [
       "−7",
       "√2",
       "2.32",
       "1/3"
      ],
      "answer": 1,
      "explain": "√2, π y e son irracionales: su expansión decimal es infinita y no periódica."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Paul's Online Math Notes (Algebra &amp; Complex)",
        "sub": "Paul Dawkins",
        "url": "https://tutorial.math.lamar.edu/",
        "kind": "doc"
       },
       {
        "title": "3Blue1Brown — Visualizando números complejos y cuaterniones",
        "sub": "Grant Sanderson",
        "url": "https://www.3blue1brown.com/",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\mathbb{N}\\subset \\mathbb{Z}\\subset \\mathbb{Q}\\subset \\mathbb{R}\\subset \\mathbb{C}\\subset \\mathbb{H} \\qquad i^{2}=j^{2}=k^{2}=ijk=-1"
 },
 {
  "slug": "number-theory",
  "code": "07",
  "title": "Teoría de Números y Primos",
  "en": "Number Theory · Primes, Algebraic & Analytic NT",
  "formula": "a ≡ b (mod n)   ·   π(x) ~ x / ln(x)",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Estudia la arquitectura profunda de los números enteros y los números primos: los «átomos multiplicativos» con los que se construye de manera única cualquier entero.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Number Theory · Primes, Algebraic &amp; Analytic NT</i>"
     },
     {
      "type": "formula",
      "text": "a ≡ b (mod n)   ·   π(x) ~ x / ln(x)",
      "tex": "a\\equiv b\\pmod{n} \\qquad \\pi (x)\\sim x/\\ln (x)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Estudia la arquitectura profunda de los números enteros y los números primos: los «átomos multiplicativos» con los que se construye de manera única cualquier entero."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "sD0NjbwqlYw",
        "title": "But what is the Riemann hypothesis? Visualizing analytic continuation",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "M7kEpw1tn50",
        "title": "Encryption and HUGE numbers (Primos y RSA)",
        "channel": "Numberphile",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Durante siglos fue el emblema de la matemática pura; hoy protege todas las compras por internet, firmas digitales, TLS/HTTPS y criptomonedas."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "number-systems",
        "title": "Sistemas Numéricos: ℕ hasta Octoniones"
       },
       {
        "slug": "cryptography",
        "title": "Criptografía"
       },
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "complex-analysis",
        "title": "Análisis Complejo y Funcional"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Teorema Fundamental de la Aritmética",
        "def": "Todo número entero mayor que 1 se puede escribir como producto de números primos, y de una única forma (sin contar el orden). Los primos son los «átomos» de la multiplicación.",
        "ex": "1200 = 2⁴ · 3 · 5². Da igual cómo empieces a factorizar: siempre saldrán cuatro 2, un 3 y dos 5. Por eso el 1 no se considera primo: si lo fuera, 2 = 2·1 = 2·1·1… y la factorización dejaría de ser única.",
        "f": "n = p₁^a₁ · p₂^a₂ · … · pₖ^aₖ",
        "src": [
         {
          "title": "Wikipedia: Fundamental theorem of arithmetic",
          "url": "https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic"
         }
        ],
        "simple": "Los números primos, como 2, 3, 5 o 7, son las piezas básicas: no se pueden partir. Cualquier otro número se construye multiplicando primos, y siempre con las mismas piezas. Es como una receta: el 12 siempre lleva dos 2 y un 3, y nada más.",
        "ftex": "n=p_{1}^{a_{1}}\\cdot p_{2}^{a_{2}}\\cdot \\ldots \\cdot p_{k}^{a_{k}}"
       },
       {
        "t": "Aritmética modular y Pequeño Teorema de Fermat",
        "def": "La aritmética modular es la «aritmética del reloj»: solo importa el resto al dividir entre un número n. El Pequeño Teorema de Fermat dice que si p es primo, entonces a^p deja el mismo resto que a al dividir entre p.",
        "ex": "En un reloj de 12 horas, 15 ≡ 3 (mod 12). Con Fermat y p = 7: 2⁶ = 64 = 9·7 + 1, así que 2⁶ ≡ 1 (mod 7). Este resultado se usa para detectar números que no son primos y está en la base del cifrado RSA.",
        "f": "a^p ≡ a (mod p)   ·   si p ∤ a:  a^(p−1) ≡ 1 (mod p)",
        "src": [
         {
          "title": "Wikipedia: Fermat's little theorem",
          "url": "https://en.wikipedia.org/wiki/Fermat%27s_little_theorem"
         },
         {
          "title": "Wikipedia: Modular arithmetic",
          "url": "https://en.wikipedia.org/wiki/Modular_arithmetic"
         }
        ],
        "simple": "Piensa en un reloj: después de las 12 vuelves a la 1. Si son las 10 y pasan 5 horas, son las 3, no las 15. La aritmética modular cuenta así, dando vueltas. Fermat descubrió un patrón que siempre se repite al contar así con números primos.",
        "ftex": "a^{p}\\equiv a\\pmod{p} \\qquad \\text{si}\\ p\\nmid a:a^{p-1}\\equiv 1\\pmod{p}"
       },
       {
        "t": "Teoría Algebraica de Números",
        "def": "Estudia «enteros» más generales, como los enteros gaussianos a + bi o los números de la forma a + b√−5. En algunos de estos sistemas la factorización única deja de cumplirse, y para recuperarla Kummer y Dedekind inventaron los «ideales».",
        "ex": "En los números a + b√−5, el 6 se factoriza de dos formas distintas: 6 = 2 · 3 = (1 + √−5)(1 − √−5), y ninguno de esos factores se puede descomponer más. Este fallo fue clave en los intentos de demostrar el Último Teorema de Fermat.",
        "f": "6 = 2 · 3 = (1 + √−5)(1 − √−5)",
        "src": [
         {
          "title": "UC Irvine: Gaussian Integers and Rings of Algebraic Integers (PDF)",
          "url": "https://www.math.uci.edu/~ndonalds/math180b/6gaussian.pdf"
         }
        ],
        "simple": "Con los números normales, cada número se descompone en primos de una sola forma. Pero si inventas números nuevos, como los que llevan √−5, a veces un número se puede romper de dos formas distintas. Esta rama estudia esos mundos raros y cómo poner orden en ellos.",
        "ftex": "6=2\\cdot 3=(1+\\sqrt{-5})(1-\\sqrt{-5})"
       },
       {
        "t": "Teoría Analítica de Números (Función Zeta de Riemann)",
        "def": "Usa herramientas del cálculo para estudiar cómo se reparten los primos. Euler descubrió que la suma de 1/nˢ es igual a un producto sobre todos los primos; Riemann extendió esa función, ζ(s), a los números complejos en 1859.",
        "ex": "El Teorema de los Números Primos dice que hasta x hay aproximadamente x/ln x primos. La Hipótesis de Riemann, que todos los ceros «no triviales» de ζ tienen parte real 1/2, controlaría el error de esa aproximación. Sigue sin demostrarse y tiene un premio de un millón de dólares.",
        "f": "ζ(s) = Σ 1/nˢ = ∏ₚ 1/(1 − p^(−s))",
        "src": [
         {
          "title": "Clay Mathematics Institute: Riemann Hypothesis",
          "url": "https://www.claymath.org/millennium/riemann-hypothesis/"
         },
         {
          "title": "Privatdozent: The Riemann Hypothesis, explained",
          "url": "https://www.privatdozent.co/p/the-riemann-hypothesis-explained-478"
         }
        ],
        "simple": "Los primos aparecen aparentemente al azar: 2, 3, 5, 7, 11, 13… ¿Hay un patrón? Esta rama usa fórmulas especiales para predecir cuántos primos hay hasta cierto número. El mayor misterio pendiente es la Hipótesis de Riemann, y quien la demuestre gana un millón de dólares.",
        "ftex": "\\zeta (s)=\\sum \\,1/n^{s}=\\prod _{p}\\,1/(1-p^{-s})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Qué garantiza el Teorema Fundamental de la Aritmética?",
        "a": "Que todo entero mayor que 1 se factoriza de manera única (salvo el orden de los factores) como producto de números primos.",
        "f": "60 = 2² · 3 · 5 (huella primo única)",
        "ftex": "60=2^{2}\\cdot 3\\cdot 5\\,(\\text{huella primo única})"
       },
       {
        "type": "Intuición",
        "q": "¿Qué es la aritmética modular a ≡ b (mod n)?",
        "a": "Es la «aritmética del reloj»: dos números son congruentes módulo n si al dividirlos entre n dejan exactamente el mismo resto (su diferencia es múltiplo de n).",
        "f": "17 ≡ 5 (mod 12)  porque 17 − 5 = 12",
        "ftex": "17\\equiv 5\\pmod{12}\\ \\text{porque}\\ 17-5=12"
       },
       {
        "type": "Conexión",
        "q": "¿Qué dice el Teorema de los Números Primos sobre cómo se distribuyen?",
        "a": "Aunque individualmente parecen azarosos, a gran escala la densidad de primos cerca de x es aproximadamente 1 / ln(x), por lo que hay alrededor de x / ln(x) primos menores que x.",
        "f": "π(x) ≈ x / ln(x)",
        "ftex": "\\pi (x)\\approx x/\\ln (x)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Cuánto vale 29 mod 7 (el resto de dividir 29 entre 7)?",
      "options": [
       "0",
       "2",
       "1",
       "4"
      ],
      "answer": 2,
      "explain": "29 = 4 × 7 + 1, por lo tanto 29 ≡ 1 (mod 7)."
     },
     {
      "type": "quiz",
      "q": "¿Por qué el número 1 NO se define como número primo?",
      "options": [
       "Porque es impar",
       "Porque no tiene raíz cuadrada",
       "Por pura tradición sin motivo matemático",
       "Porque si 1 fuera primo se rompería la unicidad de la factorización prima (6 = 2·3 = 1·2·3 = 1²·2·3...)"
      ],
      "answer": 3,
      "explain": "Excluir al 1 preserva limpio el Teorema Fundamental de la Aritmética: una única factorización prima para cada entero &gt; 1."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Elementary Number Theory: Primes, Congruences, and Secrets (PDF)",
        "sub": "William Stein",
        "url": "https://wstein.org/ent/ent.pdf",
        "kind": "doc"
       },
       {
        "title": "A Computational Introduction to Number Theory and Algebra (PDF)",
        "sub": "Victor Shoup",
        "url": "https://shoup.net/ntb/ntb-v2.pdf",
        "kind": "doc"
       },
       {
        "title": "Algebraic Number Theory (PDF)",
        "sub": "J.S. Milne",
        "url": "https://www.jmilne.org/math/CourseNotes/ANT.pdf",
        "kind": "doc"
       },
       {
        "title": "Introduction to Analytic Number Theory (PDF)",
        "sub": "A.J. Hildebrand · copia archivada",
        "url": "https://web.archive.org/web/20150226092155/http://www.math.uiuc.edu:80/~hildebr/ant/main.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "a\\equiv b\\pmod{n} \\qquad \\pi (x)\\sim x/\\ln (x)"
 },
 {
  "slug": "algebra",
  "code": "08",
  "title": "Álgebra, Anillos y Teoría de Galois",
  "en": "Algebra · Abstract Algebra, Rings, Fields, Galois & Lie",
  "formula": "ax² + bx + c = 0   ·   Anillos (R, +, ·)   ·   Cuerpos (𝔽_p)",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Empieza despejando incógnitas en ecuaciones (y = mx + c) y asciende al Álgebra Abstracta: estudiar las reglas mismas de la suma y la multiplicación en anillos, cuerpos, polinomios y simetrías continuas (Álgebras de Lie).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Algebra · Abstract Algebra, Rings, Fields, Galois &amp; Lie</i>"
     },
     {
      "type": "formula",
      "text": "ax² + bx + c = 0   ·   Anillos (R, +, ·)   ·   Cuerpos (𝔽_p)",
      "tex": "ax^{2}+bx+c=0 \\qquad \\text{Anillos}\\ (R,+,\\cdot ) \\qquad \\text{Cuerpos}\\ (\\mathbb{F}_{p})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Empieza despejando incógnitas en ecuaciones (y = mx + c) y asciende al Álgebra Abstracta: estudiar las reglas mismas de la suma y la multiplicación en anillos, cuerpos, polinomios y simetrías continuas (Álgebras de Lie)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "pSSAkrECg5A",
        "title": "El increíble caso de Évariste Galois",
        "channel": "Derivando",
        "lang": "ES"
       },
       {
        "id": "XC4SX3iEeRM",
        "title": "Galois y las matrices encriptan tus datos en internet",
        "channel": "Derivando",
        "lang": "ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Los cuerpos finitos (Galois) hacen funcionar los códigos QR, el almacenamiento RAID/SSD y la criptografía AES; las Álgebras de Lie describen la física cuántica y robótica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "origins",
        "title": "Orígenes, Conteo y Notación"
       },
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "group-theory",
        "title": "Teoría de Grupos y Orden"
       },
       {
        "slug": "cryptography",
        "title": "Criptografía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Ecuaciones polinómicas y funciones",
        "simple": "Una ecuación es una balanza con un número escondido. Resolverla es descubrir qué número la deja equilibrada. Un polinomio es una expresión con potencias de x, como x² − 5x + 6.",
        "def": "Un polinomio de grado n es aₙxⁿ + … + a₁x + a₀. Sus raíces son los valores que lo anulan. Para grado 2 existe la fórmula cuadrática; para grados 3 y 4 hay fórmulas del siglo XVI (Cardano, Ferrari).",
        "ex": "x² − 5x + 6 = 0 se factoriza como (x − 2)(x − 3) = 0, así que x = 2 o x = 3.",
        "f": "x = (−b ± √(b² − 4ac)) / 2a",
        "src": [
         {
          "title": "Wikipedia: Polynomial",
          "url": "https://en.wikipedia.org/wiki/Polynomial"
         },
         {
          "title": "Wikipedia: Quadratic formula",
          "url": "https://en.wikipedia.org/wiki/Quadratic_formula"
         }
        ],
        "ftex": "x=(-b\\pm \\sqrt{b^{2}-4ac})/2a"
       },
       {
        "t": "Anillos e Ideales (Ring Theory)",
        "simple": "Un anillo es cualquier conjunto donde puedes sumar, restar y multiplicar con las reglas de siempre, como los números enteros. Un ideal es un «trozo» especial que absorbe multiplicaciones.",
        "def": "Un anillo es un conjunto con suma (que forma un grupo abeliano) y una multiplicación asociativa que se distribuye sobre la suma. Un ideal I cumple que, si a está en I y r es cualquier elemento del anillo, ra está en I. Con un ideal se forma el anillo cociente.",
        "ex": "Los múltiplos de 3, 3ℤ = {…, −3, 0, 3, 6, …}, son un ideal de ℤ: cualquier entero por un múltiplo de 3 sigue siendo múltiplo de 3. El cociente ℤ/3ℤ es la aritmética del reloj de 3 horas.",
        "f": "a ∈ I, r ∈ R  ⇒  r·a ∈ I",
        "src": [
         {
          "title": "Wikipedia: Ring (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Ring_(mathematics)"
         },
         {
          "title": "Wikipedia: Ideal (ring theory)",
          "url": "https://en.wikipedia.org/wiki/Ideal_(ring_theory)"
         }
        ],
        "ftex": "a\\in I,r\\in R\\Rightarrow r\\cdot a\\in I"
       },
       {
        "t": "Cuerpos y Teoría de Galois (insolubilidad de la quíntica)",
        "simple": "Hay fórmulas para resolver ecuaciones de grado 2, 3 y 4, pero no existe ninguna fórmula general con raíces para las de grado 5. Galois explicó por qué, estudiando las simetrías de sus soluciones.",
        "def": "Un cuerpo es un anillo donde se puede dividir por cualquier elemento no nulo (ℚ, ℝ, ℂ, ℤ_p). La Teoría de Galois asocia a cada polinomio un grupo de permutaciones de sus raíces: la ecuación es resoluble por radicales si y solo si ese grupo es «resoluble». Abel había probado antes (1824) la imposibilidad para grado 5.",
        "ex": "El grupo de Galois de x⁵ − x − 1 es S₅, que no es resoluble, así que sus raíces no se pueden escribir con +, −, ×, ÷ y raíces.",
        "f": "Resoluble por radicales  ⇔  Gal(f) es un grupo resoluble",
        "src": [
         {
          "title": "Wikipedia: Galois theory",
          "url": "https://en.wikipedia.org/wiki/Galois_theory"
         },
         {
          "title": "Wikipedia: Abel–Ruffini theorem",
          "url": "https://en.wikipedia.org/wiki/Abel%E2%80%93Ruffini_theorem"
         }
        ],
        "ftex": "\\text{Resoluble por radicales}\\ \\Leftrightarrow \\operatorname{Gal} (f)\\ \\text{es un grupo resoluble}"
       },
       {
        "t": "Álgebras de Lie",
        "simple": "Describen los giros y movimientos «infinitamente pequeños». En lugar de estudiar una rotación entera, estudian el empujón diminuto que la empieza, lo que es mucho más fácil de calcular.",
        "def": "Un álgebra de Lie es un espacio vectorial con un corchete [X, Y] bilineal, antisimétrico y que cumple la identidad de Jacobi. Toda simetría continua (grupo de Lie) tiene un álgebra de Lie asociada, su «versión infinitesimal».",
        "ex": "Las rotaciones en 3D forman el grupo SO(3); su álgebra de Lie so(3) son las rotaciones infinitesimales, que se comportan como el producto vectorial. En física cuántica describen el momento angular.",
        "f": "[X, Y] = XY − YX   ·   [X,[Y,Z]] + [Y,[Z,X]] + [Z,[X,Y]] = 0",
        "src": [
         {
          "title": "Wikipedia: Lie algebra",
          "url": "https://en.wikipedia.org/wiki/Lie_algebra"
         }
        ],
        "ftex": "[X,Y]=XY-YX \\qquad [X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Cuál es la diferencia esencial entre un Anillo (Ring) y un Cuerpo (Field)?",
        "a": "En un Anillo puedes sumar, restar y multiplicar (como en los enteros ℤ), pero no siempre dividir. En un Cuerpo todo elemento no nulo tiene inverso multiplicativo (como en ℚ, ℝ, ℂ o ℤ_p con p primo).",
        "f": "ℤ es anillo;  ℚ y 𝔽_p son cuerpos",
        "ftex": "\\mathbb{Z}\\ \\text{es anillo} \\qquad \\mathbb{Q}\\ \\text{y}\\ \\,\\mathbb{F}_{p}\\ \\text{son cuerpos}"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué gran misterio resolvió Évariste Galois con apenas 20 años?",
        "a": "Conectó las raíces de los polinomios con grupos de permutaciones (Teoría de Galois) y demostró por qué NO existe ninguna fórmula general con radicales para ecuaciones de grado 5 o superior.",
        "f": "Grado ≥ 5 ⇒ Grupo S₅ no es soluble",
        "ftex": "\\text{Grado}\\ \\ge 5\\Rightarrow \\ \\text{Grupo}\\ S_{5}\\ \\text{no es soluble}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué es un Álgebra de Lie?",
        "a": "Es la «versión infinitesimal» (el espacio tangente en la identidad) de un grupo de simetrías continuas (Grupo de Lie), convirtiendo geometría curva difícil en álgebra lineal manejable.",
        "f": "[X, Y] = XY − YX (corchete de Lie)",
        "ftex": "[X,Y]=XY-YX\\,(\\text{corchete de Lie})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Para qué valores de n el conjunto de restos ℤ_n forma un Cuerpo (todo elemento ≠ 0 puede dividirse)?",
      "options": [
       "Únicamente cuando n es un número primo",
       "Para cualquier número par n",
       "Solo cuando n = 10",
       "Nunca, los conjuntos finitos no pueden ser cuerpos"
      ],
      "answer": 0,
      "explain": "Si n es compuesto (ej. 6), 2·3 ≡ 0 (mod 6) tiene divisores de cero; cuando p es primo, todo elemento no nulo tiene inverso módulo p."
     },
     {
      "type": "quiz",
      "q": "¿Existe una fórmula cerrada con raíces (+, −, ×, ÷, ⁿ√) para resolver cualquier polinomio de grado 5?",
      "options": [
       "No, la Teoría de Galois demuestra que es imposible en general para grado ≥ 5",
       "Sí, pero tiene más de mil términos",
       "Solo funciona si los coeficientes son complejos",
       "Aún es un problema abierto"
      ],
      "answer": 0,
      "explain": "El teorema de Abel-Ruffini, explicado estructuralmente por la Teoría de Galois, prueba que el grupo simétrico S₅ no es soluble."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Beginning and Intermediate Algebra (PDF)",
        "sub": "Tyler Wallace",
        "url": "https://www.wallace.ccfaculty.org/book/Beginning_and_Intermediate_Algebra.pdf",
        "kind": "doc"
       },
       {
        "title": "Abstract Algebra: Theory and Applications (PDF)",
        "sub": "T. Judson, R. Beezer · copia archivada",
        "url": "https://web.archive.org/web/20260204235851/http://abstract.ups.edu/download/aata-20150812.pdf",
        "kind": "doc"
       },
       {
        "title": "Fields and Galois Theory (PDF)",
        "sub": "J.S. Milne",
        "url": "https://www.jmilne.org/math/CourseNotes/FT.pdf",
        "kind": "doc"
       },
       {
        "title": "Lie Algebras (PDF)",
        "sub": "Shlomo Sternberg · copia archivada",
        "url": "https://web.archive.org/web/20191104201420/http://math.harvard.edu:80/~shlomo/docs/lie_algebras.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "ax^{2}+bx+c=0 \\qquad \\text{Anillos}\\ (R,+,\\cdot ) \\qquad \\text{Cuerpos}\\ (\\mathbb{F}_{p})"
 },
 {
  "slug": "linear-algebra",
  "code": "09",
  "title": "Álgebra Lineal: Vectores y Matrices",
  "en": "Linear Algebra · Vectors, Matrices, Eigenvalues & Tensors",
  "formula": "A v = λ v   ·   A = U Σ Vᵀ",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Una matriz no es una tabla aburrida de números: es una transformación del espacio (estirar, rotar, proyectar) que mantiene rectas las líneas de la cuadrícula y fijo el origen.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Linear Algebra · Vectors, Matrices, Eigenvalues &amp; Tensors</i>"
     },
     {
      "type": "formula",
      "text": "A v = λ v   ·   A = U Σ Vᵀ",
      "tex": "A\\,v=\\lambda \\,v \\qquad A=U\\,\\Sigma \\,V^{T}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Una matriz no es una tabla aburrida de números: es una transformación del espacio (estirar, rotar, proyectar) que mantiene rectas las líneas de la cuadrícula y fijo el origen."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 40,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "fNk_zzaMoSs",
        "title": "Vectors | Chapter 1, Essence of linear algebra",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "kYB8IZa5AuE",
        "title": "Linear transformations and matrices | Chapter 3",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "PFDu9oVAE-g",
        "title": "Eigenvectors and eigenvalues | Chapter 14",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "ZK3O402wf1c",
        "title": "Lec 1 | MIT 18.06 Linear Algebra (Gilbert Strang)",
        "channel": "MIT OpenCourseWare",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es el motor absoluto del Machine Learning, gráficos 3D, compresión de imágenes (SVD), Google PageRank, cuántica y sistemas de ecuaciones de millones de variables."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       },
       {
        "slug": "numerical-signal",
        "title": "Análisis Numérico y Procesamiento de Señales"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Espacios vectoriales, bases y dimensión",
        "simple": "Un vector es una flecha con dirección y tamaño. Una base son las flechas mínimas con las que puedes llegar a cualquier punto combinándolas, y la dimensión es cuántas necesitas.",
        "def": "Un espacio vectorial es un conjunto donde se pueden sumar vectores y multiplicarlos por números, con reglas fijas. Una base es un conjunto de vectores linealmente independientes que genera todo el espacio; su número de elementos es la dimensión.",
        "ex": "En el plano, (1, 0) y (0, 1) forman una base: el punto (3, 2) es 3·(1, 0) + 2·(0, 1). Cualquier base del plano tiene exactamente 2 vectores.",
        "f": "v = a₁e₁ + a₂e₂ + … + aₙeₙ   ·   dim ℝⁿ = n",
        "src": [
         {
          "title": "Wikipedia: Vector space",
          "url": "https://en.wikipedia.org/wiki/Vector_space"
         },
         {
          "title": "Wikipedia: Basis (linear algebra)",
          "url": "https://en.wikipedia.org/wiki/Basis_(linear_algebra)"
         }
        ],
        "ftex": "v=a_{1}e_{1}+a_{2}e_{2}+\\ldots +a_{n}e_{n} \\qquad \\dim \\,\\mathbb{R}^{n}=n"
       },
       {
        "t": "Transformaciones lineales y multiplicación matricial",
        "simple": "Una matriz es una tabla de números que transforma el espacio: lo estira, lo gira o lo refleja. Multiplicar matrices es hacer una transformación detrás de otra.",
        "def": "Una transformación lineal T cumple T(u + v) = T(u) + T(v) y T(cv) = cT(v). Cada una se representa con una matriz, y componer transformaciones equivale a multiplicar sus matrices (el orden importa).",
        "ex": "La matriz [[0, −1], [1, 0]] gira el plano 90°. Aplicarla dos veces, es decir, multiplicarla por sí misma, da [[−1, 0], [0, −1]], que es un giro de 180°.",
        "f": "T(au + bv) = aT(u) + bT(v)   ·   (AB)x = A(Bx)",
        "src": [
         {
          "title": "Wikipedia: Linear map",
          "url": "https://en.wikipedia.org/wiki/Linear_map"
         },
         {
          "title": "Wikipedia: Matrix multiplication",
          "url": "https://en.wikipedia.org/wiki/Matrix_multiplication"
         }
        ],
        "ftex": "T(au+bv)=aT(u)+bT(v) \\qquad (AB)x=A(Bx)"
       },
       {
        "t": "Determinante (factor de escala de volumen)",
        "simple": "El determinante dice cuánto agranda o achica una matriz las áreas. Si da 0, la matriz aplasta todo a una línea o a un punto, y ese aplastamiento no se puede deshacer.",
        "def": "El determinante de una matriz cuadrada es el factor por el que se multiplica el área (en 2D) o el volumen (en 3D). Si es negativo, también invierte la orientación. Una matriz es invertible si y solo si su determinante no es cero.",
        "ex": "Para [[a, b], [c, d]], det = ad − bc. La matriz [[2, 0], [0, 3]] multiplica las áreas por 6: un cuadrado de área 1 se convierte en un rectángulo de 2 × 3.",
        "f": "det [[a, b], [c, d]] = ad − bc   ·   det(AB) = det A · det B",
        "src": [
         {
          "title": "Wikipedia: Determinant",
          "url": "https://en.wikipedia.org/wiki/Determinant"
         }
        ],
        "ftex": "\\det \\,[[a,b],[c,d]]=ad-bc \\qquad \\det (AB)=\\det \\,A\\cdot \\det \\,B"
       },
       {
        "t": "Autovalores/Autovectores (Eigenvalues) y SVD",
        "simple": "Un autovector es una dirección que la matriz no gira: solo la estira o la encoge. El autovalor dice cuánto. La SVD descompone cualquier matriz en giro, estiramiento y otro giro.",
        "def": "Si Av = λv con v ≠ 0, v es un autovector y λ su autovalor. La descomposición en valores singulares (SVD) escribe toda matriz como A = UΣVᵀ, con U y V ortogonales y Σ diagonal. Se usa en compresión de datos, PCA y sistemas de recomendación.",
        "ex": "La matriz [[2, 0], [0, 3]] tiene autovectores (1, 0) con λ = 2 y (0, 1) con λ = 3. Quedarse con los valores singulares mayores de la SVD de una foto la comprime perdiendo poca calidad.",
        "f": "Av = λv   ·   A = UΣVᵀ",
        "src": [
         {
          "title": "Wikipedia: Eigenvalues and eigenvectors",
          "url": "https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors"
         },
         {
          "title": "Wikipedia: Singular value decomposition",
          "url": "https://en.wikipedia.org/wiki/Singular_value_decomposition"
         }
        ],
        "ftex": "Av=\\lambda v \\qquad A=U\\Sigma V^{T}"
       },
       {
        "t": "Tensores",
        "simple": "Un tensor es una generalización de números, vectores y matrices: un número es un tensor de orden 0, un vector de orden 1, una tabla de orden 2, un cubo de números de orden 3…",
        "def": "Un tensor es un objeto multilineal que se transforma de forma determinada al cambiar de base. En física describe magnitudes como la tensión en un material o la curvatura del espacio-tiempo; en machine learning, «tensor» suele significar simplemente un arreglo de varias dimensiones.",
        "ex": "Una foto en color es un tensor de orden 3: alto × ancho × 3 canales (rojo, verde, azul). En la relatividad general, el tensor métrico g_μν describe distancias en el espacio-tiempo curvo.",
        "f": "T^{i}_{jk}   ·   foto ∈ ℝ^{alto × ancho × 3}",
        "src": [
         {
          "title": "Wikipedia: Tensor",
          "url": "https://en.wikipedia.org/wiki/Tensor"
         }
        ],
        "ftex": "T^{i}_{jk} \\qquad \\text{foto} \\in \\mathbb{R}^{\\text{alto} \\times \\text{ancho} \\times 3}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué significa geométricamente el determinante det(A) de una matriz?",
        "a": "Es el factor por el cual la transformación A multiplica las áreas (en 2D) o volúmenes (en 3D). Si det(A) = 0, aplasta el espacio a menor dimensión y no es invertible.",
        "f": "det(A) = 0  ⇔  A aplasta volumen (singular)",
        "ftex": "\\det (A)=0\\Leftrightarrow A\\ \\text{aplasta volumen (singular})"
       },
       {
        "type": "Concepto",
        "q": "¿Qué son los autovectores (eigenvectors) y autovalores (eigenvalues) en Av = λv?",
        "a": "Son los ejes privilegiados que NO cambian de dirección cuando aplicas la transformación A; solo se estiran o encogen por un factor escalar λ.",
        "f": "A v = λ v   (v ≠ 0)",
        "ftex": "A\\,v=\\lambda \\,v\\,(v\\ne 0)"
       },
       {
        "type": "Aplicación",
        "q": "¿Por qué la Descomposición en Valores Singulares (SVD: A = UΣVᵀ) es la «navaja suiza» de datos e IA?",
        "a": "Porque factoriza CUALQUIER matriz rectangular en rotación + estiramiento por importancia (Σ) + rotación, permitiendo PCA, reducción de ruido y sistemas de recomendación.",
        "f": "A = U Σ Vᵀ",
        "ftex": "A=U\\,\\Sigma \\,V^{T}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si una transformación lineal en 2D tiene determinante igual a 0, ¿qué le ha ocurrido geométricamente al plano?",
      "options": [
       "Ha rotado exactamente 90 grados sin cambiar tamaño",
       "Ha duplicado su área",
       "Se ha aplastado sobre una recta o sobre un único punto, perdiendo área e invertibilidad",
       "Ha desplazado el origen al punto (1, 1)"
      ],
      "answer": 2,
      "explain": "El determinante mide el cambio de área/volumen. Un factor 0 implica colapso dimensional y pérdida de información irreversible."
     },
     {
      "type": "quiz",
      "q": "Si v es un autovector de la matriz A con autovalor λ = 3, ¿cuánto vale A(A v)?",
      "options": [
       "3v",
       "6v",
       "9v",
       "0"
      ],
      "answer": 2,
      "explain": "A(Av) = A(3v) = 3(Av) = 3(3v) = 9v (en general, Aᵏv = λᵏv, lo que acelera enormemente calcular potencias de matrices)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Introduction to Applied Linear Algebra (Stanford/UCLA, PDF)",
        "sub": "S. Boyd, L. Vandenberghe",
        "url": "https://web.stanford.edu/~boyd/vmls/vmls.pdf",
        "kind": "doc"
       },
       {
        "title": "MIT 18.06 Linear Algebra Notebooks",
        "sub": "Gilbert Strang / J. Klopper",
        "url": "https://github.com/juanklopper/MIT_OCW_Linear_Algebra_18_06",
        "kind": "doc"
       },
       {
        "title": "Linear Algebra (Libro gratuito completo)",
        "sub": "Jim Hefferon · copia archivada",
        "url": "https://web.archive.org/web/20231004154906/https://joshua.smcvt.edu/linearalgebra/",
        "kind": "doc"
       },
       {
        "title": "3Blue1Brown — Essence of Linear Algebra",
        "sub": "Grant Sanderson",
        "url": "https://www.3blue1brown.com/",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "A\\,v=\\lambda \\,v \\qquad A=U\\,\\Sigma \\,V^{T}"
 },
 {
  "slug": "group-theory",
  "code": "10",
  "title": "Teoría de Grupos y Orden",
  "en": "Group Theory & Order Theory",
  "formula": "(G, ∗): clausura, asociatividad, identidad e, inverso g⁻¹",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "La Teoría de Grupos es la ciencia pura de la simetría: captura todas las acciones reversibles que dejan un objeto invariante (rotar un cuadrado, mover un Cubo de Rubik). La Teoría del Orden estudia jerarquías y retículos (como qué números dividen a 30).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Group Theory &amp; Order Theory</i>"
     },
     {
      "type": "formula",
      "text": "(G, ∗): clausura, asociatividad, identidad e, inverso g⁻¹",
      "tex": "(G,\\ast ):\\ \\text{clausura, asociatividad, identidad e, inverso}\\ g^{-1}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La Teoría de Grupos es la ciencia pura de la simetría: captura todas las acciones reversibles que dejan un objeto invariante (rotar un cuadrado, mover un Cubo de Rubik). La Teoría del Orden estudia jerarquías y retículos (como qué números dividen a 30)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "mvmuCPvRoWQ",
        "title": "Euler's formula with introductory group theory",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "mH0oCDa74tE",
        "title": "Group theory, abstraction, and the 196,883-dimensional monster",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Clasifica los cristales en química, predijo partículas elementales en física (quark model SU(3)), resuelve el Cubo de Rubik y estructura retículos en ciencias de la computación."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "category-theory",
        "title": "Teoría de Categorías y Tipos"
       },
       {
        "slug": "math-physics",
        "title": "Física Matemática y Química Matemática"
       },
       {
        "slug": "cryptography",
        "title": "Criptografía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Axiomas de grupo y subgrupos",
        "simple": "Un grupo es un conjunto de movimientos que se pueden combinar y deshacer. Si giras un cuadrado y luego lo vuelves a girar, sigue siendo un giro del cuadrado, y siempre puedes volver atrás.",
        "def": "Un grupo es un conjunto con una operación que es asociativa, tiene elemento neutro y en el que cada elemento tiene inverso. Un subgrupo es un subconjunto que también es grupo con la misma operación.",
        "ex": "Los giros de un cuadrado (0°, 90°, 180°, 270°) forman un grupo de 4 elementos; los giros {0°, 180°} forman un subgrupo. Los enteros con la suma son un grupo infinito.",
        "f": "(ab)c = a(bc)   ·   ea = a   ·   a·a⁻¹ = e",
        "src": [
         {
          "title": "Wikipedia: Group (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Group_(mathematics)"
         },
         {
          "title": "Wikipedia: Subgroup",
          "url": "https://en.wikipedia.org/wiki/Subgroup"
         }
        ],
        "ftex": "(ab)c=a(bc) \\qquad ea=a \\qquad a\\cdot a^{-1}=e"
       },
       {
        "t": "Grupos de permutaciones y Cubo de Rubik",
        "simple": "Una permutación es una forma de reordenar cosas. Todos los movimientos de un cubo de Rubik forman un grupo, y estudiarlo ayuda a entender cómo resolverlo.",
        "def": "El grupo simétrico Sₙ contiene todas las permutaciones de n objetos y tiene n! elementos. Por el Teorema de Cayley, todo grupo finito es un subgrupo de algún Sₙ. Las posiciones alcanzables del cubo de Rubik forman un grupo de unos 4,3 × 10¹⁹ elementos.",
        "ex": "S₃ tiene 3! = 6 formas de ordenar tres libros. En 2010 se demostró con ayuda de ordenadores que cualquier posición del Rubik se resuelve en 20 movimientos o menos («el número de Dios»).",
        "f": "|Sₙ| = n!   ·   |Grupo de Rubik| ≈ 4,3 × 10¹⁹",
        "src": [
         {
          "title": "Wikipedia: Symmetric group",
          "url": "https://en.wikipedia.org/wiki/Symmetric_group"
         },
         {
          "title": "Wikipedia: Rubik's Cube group",
          "url": "https://en.wikipedia.org/wiki/Rubik%27s_Cube_group"
         }
        ],
        "ftex": "|S_{n}|=n! \\qquad |\\text{Grupo de Rubik}|\\approx 4,3\\times 10^{19}"
       },
       {
        "t": "Teorema de Lagrange y grupos cociente",
        "simple": "Lagrange dice que el tamaño de un subgrupo siempre divide exactamente al tamaño del grupo. Un grupo de 12 elementos puede tener subgrupos de 1, 2, 3, 4, 6 o 12, pero nunca de 5.",
        "def": "En un grupo finito G, el orden de cualquier subgrupo H divide al orden de G. Si H es normal, las clases laterales de H forman un nuevo grupo, el cociente G/H, de orden |G|/|H|.",
        "ex": "El grupo de los restos ℤ/12ℤ tiene 12 elementos, y {0, 4, 8} es un subgrupo de orden 3, que divide a 12. Del teorema se deduce además el Pequeño Teorema de Fermat.",
        "f": "|G| = |H| · [G : H]",
        "src": [
         {
          "title": "Wikipedia: Lagrange's theorem (group theory)",
          "url": "https://en.wikipedia.org/wiki/Lagrange%27s_theorem_(group_theory)"
         },
         {
          "title": "Wikipedia: Quotient group",
          "url": "https://en.wikipedia.org/wiki/Quotient_group"
         }
        ],
        "ftex": "|G|=|H|\\cdot [G:H]"
       },
       {
        "t": "Teoría del Orden: conjuntos parcialmente ordenados (posets) y retículos",
        "simple": "No todo se puede ordenar en una sola fila. En un orden parcial, algunas cosas se pueden comparar y otras no, como las tareas de un proyecto en las que solo algunas dependen de otras.",
        "def": "Un conjunto parcialmente ordenado (poset) tiene una relación ≤ reflexiva, antisimétrica y transitiva, donde puede haber pares incomparables. Un retículo es un poset en el que cada par tiene un supremo (unión) y un ínfimo (intersección).",
        "ex": "Los divisores de 12 ordenados por «divide a» forman un retículo: 2 y 3 no se comparan, pero su ínfimo es 1 (su mcd) y su supremo es 6 (su mcm).",
        "f": "a ≤ b ∧ b ≤ a ⇒ a = b   ·   a ∨ b = sup{a, b}",
        "src": [
         {
          "title": "Wikipedia: Partially ordered set",
          "url": "https://en.wikipedia.org/wiki/Partially_ordered_set"
         },
         {
          "title": "Wikipedia: Lattice (order)",
          "url": "https://en.wikipedia.org/wiki/Lattice_(order)"
         }
        ],
        "ftex": "a\\le b\\land b\\le a\\Rightarrow a=b \\qquad a\\lor b=\\sup \\{a,b\\}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Por qué los movimientos del Cubo de Rubik forman un Grupo?",
        "a": "Porque combinar secuencias es otro movimiento válido (clausura, asociativo), no mover nada es la identidad (e) y toda secuencia puede deshacerse paso a paso al revés (inverso).",
        "f": "(R · U)⁻¹ = U⁻¹ · R⁻¹",
        "ftex": "(R\\cdot U)^{-1}=U^{-1}\\cdot R^{-1}"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué establece el Teorema de Lagrange para cualquier grupo finito G?",
        "a": "Que el tamaño (orden) de cualquier subgrupo H divide exactamente al tamaño total del grupo G. Esto restringe drásticamente qué subestructuras pueden existir.",
        "f": "|H| divide a |G|",
        "ftex": "|H|\\ \\text{divide}\\ a\\,|G|"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es un Orden Parcial (como el retículo de divisores de 30 en el mapa)?",
        "a": "Una relación reflexiva, antisimétrica y transitiva donde NO todos los pares tienen por qué ser comparables (ej. 2 divide a 6, pero 3 no divide a 5 ni 5 a 3).",
        "f": "a | b  en divisores de 30: {1,2,3,5,6,10,15,30}",
        "ftex": "a\\,|\\,b\\ \\text{en divisores de}\\ 30:\\{1,2,3,5,6,10,15,30\\}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si un grupo finito G tiene 15 elementos, ¿cuál de los siguientes números NO puede ser el tamaño de un subgrupo de G?",
      "options": [
       "4",
       "1",
       "3",
       "5"
      ],
      "answer": 0,
      "explain": "Por el Teorema de Lagrange, el orden de todo subgrupo debe dividir a 15. Los divisores de 15 son 1, 3, 5 y 15; el 4 no divide a 15."
     },
     {
      "type": "quiz",
      "q": "¿Cómo se invierte el producto de dos operaciones no conmutativas (g · h)⁻¹ en un grupo?",
      "options": [
       "g⁻¹ · h⁻¹",
       "h⁻¹ · g⁻¹",
       "g · h",
       "−g − h"
      ],
      "answer": 1,
      "explain": "Regla de «calcetines y zapatos»: para deshacer ponerte calcetines y luego zapatos, primero quitas los zapatos (h⁻¹) y después los calcetines (g⁻¹)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Group Theory Course Notes (PDF)",
        "sub": "J.S. Milne",
        "url": "https://www.jmilne.org/math/CourseNotes/GT.pdf",
        "kind": "doc"
       },
       {
        "title": "Notes on Finite Group Theory (PDF)",
        "sub": "Peter J. Cameron",
        "url": "http://www.maths.qmul.ac.uk/~pjc/notes/gt.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "(G,\\ast ):\\ \\text{clausura, asociatividad, identidad e, inverso}\\ g^{-1}"
 },
 {
  "slug": "combinatorics",
  "code": "11",
  "title": "Combinatoria y Particiones",
  "en": "Combinatorics & Partition Theory",
  "formula": "C(n, k) = n! / (k!(n − k)!)   ·   F(x) = ∑ aₙ xⁿ",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "El arte de contar inteligentemente sin enumerar uno por uno: cuántas configuraciones, árboles, rutas o particiones de un entero existen bajo ciertas restricciones.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Combinatorics &amp; Partition Theory</i>"
     },
     {
      "type": "formula",
      "text": "C(n, k) = n! / (k!(n − k)!)   ·   F(x) = ∑ aₙ xⁿ",
      "tex": "C(n,k)=n!/(k!(n-k)!) \\qquad F(x)=\\sum a_{n}\\,x^{n}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "El arte de contar inteligentemente sin enumerar uno por uno: cuántas configuraciones, árboles, rutas o particiones de un entero existen bajo ciertas restricciones."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "bOXCLR3Wric",
        "title": "Olympiad level counting (Generating functions)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es la base de la probabilidad discreta, el análisis de algoritmos, la bioinformática (secuencias de ADN) y la física estadística."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "graph-theory",
        "title": "Teoría de Grafos"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "computation-theory",
        "title": "Teoría de la Computación y Complejidad"
       },
       {
        "slug": "number-theory",
        "title": "Teoría de Números y Primos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Permutaciones y combinaciones",
        "simple": "Las permutaciones cuentan de cuántas formas puedes ordenar cosas; las combinaciones, cuántos grupos distintos puedes formar cuando el orden no importa.",
        "def": "El número de ordenaciones de n objetos es n!. Las formas de elegir k objetos de n sin importar el orden son el coeficiente binomial C(n, k) = n! / (k!(n − k)!), que es también el número del triángulo de Pascal.",
        "ex": "Hay 3! = 6 formas de ordenar 3 libros. De 5 amigos puedes elegir 2 para ir al cine de C(5, 2) = 10 formas.",
        "f": "n! = n·(n−1)·…·1   ·   C(n, k) = n! / (k!(n−k)!)",
        "src": [
         {
          "title": "Wikipedia: Permutation",
          "url": "https://en.wikipedia.org/wiki/Permutation"
         },
         {
          "title": "Wikipedia: Combination",
          "url": "https://en.wikipedia.org/wiki/Combination"
         }
        ],
        "ftex": "n!=n\\cdot (n-1)\\cdot \\ldots \\cdot 1 \\qquad C(n,k)=n!/(k!(n-k)!)"
       },
       {
        "t": "Principio del Palomar e Inclusión-Exclusión",
        "simple": "Si metes 10 palomas en 9 nidos, al menos un nido tendrá dos palomas. Parece obvio, pero sirve para demostrar cosas sorprendentes. Inclusión-exclusión cuenta sin repetir lo que se solapa.",
        "def": "Principio del palomar: si n + 1 objetos se reparten en n cajas, alguna caja tiene al menos 2. Inclusión-exclusión: para contar la unión de conjuntos se suman sus tamaños, se restan las intersecciones de dos en dos, se suman las de tres en tres, etc.",
        "ex": "En cualquier grupo de 367 personas, dos cumplen años el mismo día. En una clase con 20 alumnos que juegan al fútbol, 15 al baloncesto y 8 a ambos, hay 20 + 15 − 8 = 27 que juegan a alguno.",
        "f": "|A ∪ B| = |A| + |B| − |A ∩ B|",
        "src": [
         {
          "title": "Wikipedia: Pigeonhole principle",
          "url": "https://en.wikipedia.org/wiki/Pigeonhole_principle"
         },
         {
          "title": "Wikipedia: Inclusion–exclusion principle",
          "url": "https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle"
         }
        ],
        "ftex": "|A\\cup B|=|A|+|B|-|A\\cap B|"
       },
       {
        "t": "Teoría de Particiones (Ramanujan)",
        "simple": "Una partición es una forma de escribir un número como suma de otros números, sin importar el orden. El 4 se puede partir de 5 maneras. Esa cantidad crece de forma explosiva.",
        "def": "La función p(n) cuenta las particiones de n. Hardy y Ramanujan encontraron en 1918 una fórmula asintótica sorprendentemente precisa, y Ramanujan descubrió congruencias como que p(5k + 4) es siempre divisible por 5.",
        "ex": "4 = 4 = 3+1 = 2+2 = 2+1+1 = 1+1+1+1, así que p(4) = 5. Pero p(100) = 190.569.292.",
        "f": "p(n) ~ (1 / 4n√3) · e^(π√(2n/3))",
        "src": [
         {
          "title": "Wikipedia: Integer partition",
          "url": "https://en.wikipedia.org/wiki/Integer_partition"
         },
         {
          "title": "Wikipedia: Partition function (number theory)",
          "url": "https://en.wikipedia.org/wiki/Partition_function_(number_theory)"
         }
        ],
        "ftex": "p(n)\\sim (1/4n\\sqrt{3})\\cdot e^{\\pi \\sqrt{2n/3}}"
       },
       {
        "t": "Funciones generatrices y Combinatoria Analítica",
        "simple": "Una función generatriz es un «tendedero» donde cuelgas una sucesión de números como coeficientes de un polinomio infinito. Manipular el polinomio es más fácil que manipular la lista.",
        "def": "La función generatriz de una sucesión (aₙ) es la serie Σ aₙxⁿ. Operaciones algebraicas sobre la serie (sumar, multiplicar, derivar) resuelven problemas de conteo. La combinatoria analítica (Flajolet y Sedgewick) estudia su comportamiento asintótico con análisis complejo.",
        "ex": "Los números de Fibonacci tienen función generatriz x / (1 − x − x²). De ella sale la fórmula de Binet, que da cada Fibonacci directamente con potencias de φ = (1 + √5)/2.",
        "f": "F(x) = Σ Fₙ xⁿ = x / (1 − x − x²)",
        "src": [
         {
          "title": "Wikipedia: Generating function",
          "url": "https://en.wikipedia.org/wiki/Generating_function"
         },
         {
          "title": "Wikipedia: Analytic combinatorics",
          "url": "https://en.wikipedia.org/wiki/Analytic_combinatorics"
         }
        ],
        "ftex": "F(x)=\\sum \\,F_{n}\\,x^{n}=x/(1-x-x^{2})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Cuándo usas Permutaciones y cuándo Combinaciones C(n, k)?",
        "a": "Permutaciones cuando el ORDEN importa (un podio oro-plata-bronce); Combinaciones cuando solo importa el GRUPO elegido y el orden da igual (un comité de 3 personas).",
        "f": "C(n, k) = P(n, k) / k!",
        "ftex": "C(n,k)=P(n,k)/k!"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es el Principio del Palomar (Pigeonhole Principle)?",
        "a": "Si repartes n+1 objetos en n cajas, al menos una caja contendrá 2 o más objetos. Simple en apariencia, permite demostrar teoremas sorprendentes de existencia.",
        "f": "367 personas ⇒ al menos 2 comparten cumpleaños",
        "ftex": "367\\ \\text{personas}\\ \\Rightarrow \\ \\text{al menos}\\ 2\\ \\text{comparten cumpleaños}"
       },
       {
        "type": "Herramienta",
        "q": "¿Qué es una función generatriz F(x) = ∑ aₙ xⁿ?",
        "a": "Una «cuerda de tender ropa» algebraica donde colgamos una sucesión infinita a₀, a₁, a₂... como coeficientes de una serie de potencias para resolver recurrencias de golpe.",
        "f": "1 / (1 − x − x²) genera la sucesión de Fibonacci",
        "ftex": "1/(1-x-x^{2})\\ \\text{genera la sucesión de Fibonacci}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "De un equipo de 6 desarrolladores hay que elegir un subequipo de 2 personas (sin cargos distintos). ¿Cuántos subequipos posibles hay?",
      "options": [
       "15",
       "12",
       "30",
       "36"
      ],
      "answer": 0,
      "explain": "Como el orden no importa, es C(6, 2) = (6 × 5) / 2! = 15."
     },
     {
      "type": "quiz",
      "q": "¿Qué estudia la Teoría de Particiones que aparece junto a Combinatoria en el mapa?",
      "options": [
       "Dividir polígonos en triángulos iguales",
       "De cuántas formas se puede escribir un entero positivo como suma de enteros positivos (ej. 4 = 3+1 = 2+2...)",
       "Separar números reales de imaginarios",
       "Particionar discos duros"
      ],
      "answer": 1,
      "explain": "Por ejemplo, p(4) = 5 porque 4 puede escribirse como 4, 3+1, 2+2, 2+1+1 y 1+1+1+1."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Applied Combinatorics (PDF)",
        "sub": "M. Keller, W. Trotter",
        "url": "https://people.math.gatech.edu/~trotter/book.pdf",
        "kind": "doc"
       },
       {
        "title": "generatingfunctionology",
        "sub": "Herbert S. Wilf · copia archivada",
        "url": "https://web.archive.org/web/20260910001553/https://www2.math.upenn.edu/~wilf/DownldGF.html",
        "kind": "doc"
       },
       {
        "title": "Analytic Combinatorics (PDF)",
        "sub": "P. Flajolet, R. Sedgewick",
        "url": "https://algo.inria.fr/flajolet/Publications/book.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "C(n,k)=n!/(k!(n-k)!) \\qquad F(x)=\\sum a_{n}\\,x^{n}"
 },
 {
  "slug": "graph-theory",
  "code": "12",
  "title": "Teoría de Grafos",
  "en": "Graph Theory · Networks, Trees & Connectivity",
  "formula": "G = (V, E)   ·   ∑ deg(v) = 2|E|   ·   V − E + F = 2",
  "category": "Matemática Pura",
  "level": "Etapa II · Pura I",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Nació cuando Euler resolvió el acertijo de los 7 puentes de Königsberg (1736): ignora distancias y formas, y quédate únicamente con nodos (vértices V) y conexiones (aristas E).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Graph Theory · Networks, Trees &amp; Connectivity</i>"
     },
     {
      "type": "formula",
      "text": "G = (V, E)   ·   ∑ deg(v) = 2|E|   ·   V − E + F = 2",
      "tex": "G=(V,E) \\qquad \\sum \\deg (v)=2|E| \\qquad V-E+F=2"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Nació cuando Euler resolvió el acertijo de los 7 puentes de Königsberg (1736): ignora distancias y formas, y quédate únicamente con nodos (vértices V) y conexiones (aristas E)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "W18FDEA1jRQ",
        "title": "The Seven Bridges of Königsberg (Origen de la Teoría de Grafos)",
        "channel": "Numberphile",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Modela internet, rutas GPS (Dijkstra/A*), redes sociales, dependencias de paquetes, moléculas químicas y Graph Neural Networks."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "combinatorics",
        "title": "Combinatoria y Particiones"
       },
       {
        "slug": "computer-science",
        "title": "Ciencias de la Computación e Información"
       },
       {
        "slug": "topology",
        "title": "Topología y Topología Algebraica"
       },
       {
        "slug": "math-finance",
        "title": "Finanzas Matemáticas y Economía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Grafos dirigidos, no dirigidos y ponderados",
        "simple": "Un grafo son puntos unidos por líneas, como un mapa de ciudades y carreteras o una red de amigos. Si las líneas tienen flecha, el camino tiene sentido único; si tienen un número, ese número es una distancia o un coste.",
        "def": "Un grafo G = (V, E) tiene vértices V y aristas E. En un grafo dirigido las aristas tienen sentido; en uno ponderado cada arista tiene un peso. El grado de un vértice es el número de aristas que lo tocan.",
        "ex": "Las amistades de Facebook forman un grafo no dirigido; los seguidores de Instagram, uno dirigido. Google Maps usa un grafo ponderado con los tiempos de viaje y busca el camino más corto con algoritmos como el de Dijkstra.",
        "f": "G = (V, E)   ·   Σ grado(v) = 2|E|",
        "src": [
         {
          "title": "Wikipedia: Graph (discrete mathematics)",
          "url": "https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)"
         },
         {
          "title": "Wikipedia: Dijkstra's algorithm",
          "url": "https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm"
         }
        ],
        "ftex": "G=(V,E) \\qquad \\sum \\ \\text{grado}(v)=2|E|"
       },
       {
        "t": "Árboles, caminos eulerianos y hamiltonianos",
        "simple": "Un árbol es un grafo sin ciclos, como un árbol genealógico. Un camino euleriano recorre todas las calles una sola vez; uno hamiltoniano visita todas las ciudades una sola vez.",
        "def": "Un árbol es un grafo conexo sin ciclos; con n vértices tiene n − 1 aristas. Un grafo conexo tiene un ciclo euleriano si y solo si todos sus vértices tienen grado par (Euler, 1736). Saber si existe un ciclo hamiltoniano es un problema NP-completo.",
        "ex": "Euler demostró que no se podían cruzar los siete puentes de Königsberg una sola vez cada uno: las cuatro zonas de tierra tenían un número impar de puentes. Ese problema fundó la teoría de grafos.",
        "f": "Árbol con n vértices ⇒ n − 1 aristas",
        "src": [
         {
          "title": "Wikipedia: Seven Bridges of Königsberg",
          "url": "https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg"
         },
         {
          "title": "Wikipedia: Hamiltonian path",
          "url": "https://en.wikipedia.org/wiki/Hamiltonian_path"
         }
        ],
        "ftex": "\\text{Árbol con}\\ n\\ \\text{vértices}\\ \\Rightarrow n-1\\ \\text{aristas}"
       },
       {
        "t": "Grafos planares y coloración de mapas",
        "simple": "Un grafo planar se puede dibujar en un papel sin que se crucen las líneas. El Teorema de los Cuatro Colores dice que cualquier mapa se puede pintar con 4 colores sin que dos países vecinos compartan color.",
        "def": "Un grafo es planar si admite un dibujo en el plano sin cruces; para un grafo planar conexo vale la fórmula de Euler V − E + F = 2. El Teorema de los Cuatro Colores, probado por Appel y Haken en 1976, fue el primer gran teorema demostrado con ayuda de un ordenador.",
        "ex": "K₅ (5 puntos todos unidos entre sí) no es planar: siempre aparece un cruce. Un cubo dibujado en plano tiene V = 8, E = 12 y F = 6, y 8 − 12 + 6 = 2.",
        "f": "V − E + F = 2   ·   χ(G planar) ≤ 4",
        "src": [
         {
          "title": "Wikipedia: Planar graph",
          "url": "https://en.wikipedia.org/wiki/Planar_graph"
         },
         {
          "title": "Wikipedia: Four color theorem",
          "url": "https://en.wikipedia.org/wiki/Four_color_theorem"
         }
        ],
        "ftex": "V-E+F=2 \\qquad \\chi (G\\ \\text{planar})\\le 4"
       },
       {
        "t": "Flujo máximo / corte mínimo y espectros de grafos",
        "simple": "Imagina tuberías de distintos grosores: ¿cuánta agua puede pasar como máximo de un punto a otro? La respuesta es igual al grosor del «cuello de botella» más estrecho de la red.",
        "def": "El teorema de flujo máximo y corte mínimo (Ford-Fulkerson, 1956) dice que el máximo flujo de una fuente a un sumidero es igual a la capacidad mínima de un corte que los separa. La teoría espectral estudia los autovalores de la matriz de un grafo, que revelan su estructura.",
        "ex": "Se usa para repartir tráfico en redes o emparejar trabajadores con tareas. Con la teoría espectral, el segundo autovalor del laplaciano indica lo bien conectado que está un grafo y se usa para agrupar datos (clustering espectral).",
        "f": "max flujo = min corte",
        "src": [
         {
          "title": "Wikipedia: Max-flow min-cut theorem",
          "url": "https://en.wikipedia.org/wiki/Max-flow_min-cut_theorem"
         },
         {
          "title": "Wikipedia: Spectral graph theory",
          "url": "https://en.wikipedia.org/wiki/Spectral_graph_theory"
         }
        ],
        "ftex": "\\max \\ \\text{flujo}\\ =\\min \\ \\text{corte}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué dice el Lema del Apretón de Manos en cualquier grafo no dirigido?",
        "a": "La suma de los grados (conexiones) de todos los vértices es siempre el doble del número de aristas, porque cada arista aporta dos extremos. Por eso el número de vértices de grado impar siempre es par.",
        "f": "∑_{v ∈ V} deg(v) = 2|E|",
        "ftex": "\\sum _{v\\in V}\\,\\deg (v)=2|E|"
       },
       {
        "type": "Concepto",
        "q": "¿Qué caracteriza exactamente a un Árbol en teoría de grafos?",
        "a": "Es un grafo conexo y sin ciclos. Si tiene n vértices, siempre tiene exactamente n − 1 aristas y existe un único camino simple entre cualquier par de nodos.",
        "f": "Árbol de n nodos  ⇔  conexo con n − 1 aristas",
        "ftex": "\\text{Árbol de}\\ n\\ \\text{nodos}\\ \\Leftrightarrow \\ \\text{conexo con}\\ n-1\\ \\text{aristas}"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué afirma el Teorema de los Cuatro Colores?",
        "a": "Cualquier mapa plano (grafo planar) puede colorearse usando como máximo 4 colores de modo que dos regiones que compartan frontera nunca tengan el mismo color.",
        "f": "χ(G_planar) ≤ 4",
        "ftex": "\\chi (G_{\\mathrm{planar}})\\le 4"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si una red con forma de árbol conecta 10 servidores sin ciclos redundantes, ¿cuántos cables (aristas) tiene exactamente?",
      "options": [
       "8",
       "10",
       "45",
       "9"
      ],
      "answer": 3,
      "explain": "Todo árbol conexo con n vértices posee exactamente n − 1 aristas: 10 − 1 = 9."
     },
     {
      "type": "quiz",
      "q": "¿Cuándo admite un grafo conexo un circuito euleriano (recorrer todas las aristas una sola vez y volver al inicio)?",
      "options": [
       "Cuando tiene menos de 7 aristas",
       "Cuando todos sus vértices tienen grado 3",
       "Sí y solo si todos sus vértices tienen grado par",
       "Siempre que sea un árbol"
      ],
      "answer": 2,
      "explain": "Euler demostró que cada vez que entras a un vértice por una arista debes salir por otra distinta, exigiendo un número par de aristas en cada nodo."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Graph Theory (Clásico de referencia, PDF)",
        "sub": "Reinhard Diestel",
        "url": "http://www.cs.unibo.it/babaoglu/courses/cas00-01/tutorials/GraphTheory.pdf",
        "kind": "doc"
       },
       {
        "title": "Graph Theory: Lecture Notes (PDF)",
        "sub": "Christopher Griffin · copia archivada",
        "url": "https://web.archive.org/web/20250526152645/https://www.personal.psu.edu/cxg286/Math485.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "G=(V,E) \\qquad \\sum \\deg (v)=2|E| \\qquad V-E+F=2"
 },
 {
  "slug": "geometry-trig",
  "code": "13",
  "title": "Geometría y Trigonometría",
  "en": "Geometry, Pythagoras & Trigonometry",
  "formula": "a² + b² = c²   ·   sin²(θ) + cos²(θ) = 1",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Estudia formas, distancias, ángulos y simetrías en el espacio. La trigonometría conecta triángulos con el círculo unitario, convirtiendo rotaciones circulares en ondas periódicas (seno y coseno).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Geometry, Pythagoras &amp; Trigonometry</i>"
     },
     {
      "type": "formula",
      "text": "a² + b² = c²   ·   sin²(θ) + cos²(θ) = 1",
      "tex": "a^{2}+b^{2}=c^{2} \\qquad \\sin ^{2}(\\theta )+\\cos ^{2}(\\theta )=1"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Estudia formas, distancias, ángulos y simetrías en el espacio. La trigonometría conecta triángulos con el círculo unitario, convirtiendo rotaciones circulares en ondas periódicas (seno y coseno)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "8GPy_UMV-08",
        "title": "The Wallis product for pi, proved geometrically",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "zwAD6dRSVyI",
        "title": "Thinking outside the 10-dimensional box (Geometría en N dimensiones)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Sin geometría y trigonometría no existirían GPS, gráficos por computadora, audio digital, análisis de Fourier, arquitectura ni física clásica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "origins",
        "title": "Orígenes, Conteo y Notación"
       },
       {
        "slug": "differential-geometry",
        "title": "Geometría Diferencial y Algebraica"
       },
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "numerical-signal",
        "title": "Análisis Numérico y Procesamiento de Señales"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Geometría euclídea (Elementos de Euclides)",
        "simple": "Es la geometría de la escuela: puntos, rectas, ángulos, triángulos y círculos en una hoja plana. Euclides la ordenó partiendo de unas pocas reglas obvias y demostrando todo lo demás.",
        "def": "Los Elementos (c. 300 a.C.) construyen la geometría plana y del espacio a partir de definiciones, cinco nociones comunes y cinco postulados. El quinto, el de las paralelas, equivale a que los ángulos de un triángulo sumen 180°.",
        "ex": "Con regla y compás se puede dividir un ángulo en dos partes iguales, pero no en tres en general: la imposibilidad de la trisección se demostró en 1837 (Wantzel).",
        "f": "α + β + γ = 180°",
        "src": [
         {
          "title": "Wikipedia: Euclidean geometry",
          "url": "https://en.wikipedia.org/wiki/Euclidean_geometry"
         },
         {
          "title": "Wikipedia: Euclid's Elements",
          "url": "https://en.wikipedia.org/wiki/Euclid%27s_Elements"
         }
        ],
        "ftex": "\\alpha +\\beta +\\gamma =180^{\\circ}"
       },
       {
        "t": "Teorema de Pitágoras y distancia",
        "simple": "En un triángulo con una esquina recta, el cuadrado del lado más largo es igual a la suma de los cuadrados de los otros dos. Con eso puedes medir la distancia entre dos puntos de un mapa.",
        "def": "En todo triángulo rectángulo con catetos a, b e hipotenusa c se cumple a² + b² = c². Aplicado a coordenadas da la fórmula de la distancia euclídea, que se generaliza a cualquier número de dimensiones.",
        "ex": "Un triángulo de lados 3, 4 y 5 es rectángulo porque 9 + 16 = 25. La distancia entre (1, 2) y (4, 6) es √(3² + 4²) = 5.",
        "f": "a² + b² = c²   ·   d = √((x₂−x₁)² + (y₂−y₁)²)",
        "src": [
         {
          "title": "Wikipedia: Pythagorean theorem",
          "url": "https://en.wikipedia.org/wiki/Pythagorean_theorem"
         },
         {
          "title": "Wikipedia: Euclidean distance",
          "url": "https://en.wikipedia.org/wiki/Euclidean_distance"
         }
        ],
        "ftex": "a^{2}+b^{2}=c^{2} \\qquad d=\\sqrt{(x_{2}-x_{1})^{2}+(y_{2}-y_{1})^{2}}"
       },
       {
        "t": "Círculo unitario, radianes y funciones sin/cos/tan",
        "simple": "Imagina un punto que da vueltas en un círculo de radio 1. Su altura es el seno y su distancia horizontal es el coseno. Así, las vueltas se convierten en ondas.",
        "def": "En el círculo unitario, el punto de ángulo θ tiene coordenadas (cos θ, sen θ), y tan θ = sen θ / cos θ. Un radián es el ángulo cuyo arco mide lo mismo que el radio; una vuelta completa son 2π radianes.",
        "ex": "90° = π/2 radianes, y en ese ángulo cos = 0 y sen = 1. Las ondas de sonido, la corriente alterna y las mareas se describen con senos y cosenos.",
        "f": "sen²θ + cos²θ = 1   ·   180° = π rad",
        "src": [
         {
          "title": "Wikipedia: Unit circle",
          "url": "https://en.wikipedia.org/wiki/Unit_circle"
         },
         {
          "title": "Wikipedia: Trigonometric functions",
          "url": "https://en.wikipedia.org/wiki/Trigonometric_functions"
         }
        ],
        "ftex": "\\operatorname{sen} ^{2}\\theta +\\cos ^{2}\\theta =1 \\qquad 180^{\\circ}=\\pi \\ \\text{rad}"
       },
       {
        "t": "Geometrías no euclídeas (esférica e hiperbólica)",
        "simple": "En una pelota, las reglas de la geometría cambian: los triángulos suman más de 180° y dos «rectas» siempre se cruzan. Hay otras superficies donde pasa justo lo contrario.",
        "def": "Si se cambia el postulado de las paralelas aparecen geometrías consistentes distintas. En la esférica no hay paralelas y los triángulos suman más de 180°. En la hiperbólica (Lobachevski, Bolyai, siglo XIX) hay infinitas paralelas y suman menos de 180°.",
        "ex": "Un triángulo con un vértice en el Polo Norte y dos en el ecuador, separados un cuarto de vuelta, tiene tres ángulos de 90°: suman 270°. Los aviones siguen esas «rectas» de la esfera, los círculos máximos.",
        "f": "Esférica: α+β+γ &gt; 180°   ·   Hiperbólica: α+β+γ &lt; 180°",
        "src": [
         {
          "title": "Wikipedia: Non-Euclidean geometry",
          "url": "https://en.wikipedia.org/wiki/Non-Euclidean_geometry"
         },
         {
          "title": "Wikipedia: Spherical geometry",
          "url": "https://en.wikipedia.org/wiki/Spherical_geometry"
         }
        ],
        "ftex": "\\text{Esférica}:\\alpha +\\beta +\\gamma >180^{\\circ} \\qquad \\text{Hiperbólica}:\\alpha +\\beta +\\gamma <180^{\\circ}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Cómo entender sin(θ) y cos(θ) más allá de triángulos rectángulos?",
        "a": "Son simplemente las coordenadas (x, y) = (cos θ, sin θ) de un punto que gira alrededor de un círculo de radio 1. Por eso Pitágoras da inmediatamente cos²θ + sin²θ = 1.",
        "f": "(x, y) = (cos θ, sin θ)  ⇒  x² + y² = 1",
        "ftex": "(x,y)=(\\cos \\,\\theta ,\\sin \\,\\theta )\\Rightarrow x^{2}+y^{2}=1"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es 1 radián y por qué en cálculo siempre se usan radianes en vez de grados?",
        "a": "Es el ángulo donde la longitud del arco recorrido sobre el círculo coincide con el radio (1 vuelta = 2π rad). En radianes, la derivada de sin(x) es limpiamente cos(x) sin factores extra.",
        "f": "d/dx sin(x) = cos(x)  (solo en radianes)",
        "ftex": "d/dx\\,\\sin (x)=\\cos (x)\\,(\\text{solo en radianes})"
       },
       {
        "type": "Conexión",
        "q": "¿Cuánto suman los ángulos de un triángulo sobre una esfera (como la Tierra)?",
        "a": "Más de 180° (geometría elíptica/esférica, curvatura positiva). En una silla de montar (geometría hiperbólica, curvatura negativa) suman menos de 180°.",
        "f": "Esfera: α + β + γ &gt; π",
        "ftex": "\\text{Esfera}:\\alpha +\\beta +\\gamma >\\pi "
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En el círculo unitario (radio 1), ¿qué identidad fundamental sale directamente de aplicar el Teorema de Pitágoras?",
      "options": [
       "sin(θ) + cos(θ) = 1",
       "sin²(θ) + cos²(θ) = 1",
       "tan(θ) = sin(θ) · cos(θ)",
       "sin(2θ) = 2 sin(θ)"
      ],
      "answer": 1,
      "explain": "El cateto horizontal mide |cos θ|, el vertical |sin θ| y la hipotenusa es el radio 1, luego cos²θ + sin²θ = 1²."
     },
     {
      "type": "quiz",
      "q": "¿A cuántos radianes equivale media vuelta completa (180°)?",
      "options": [
       "1 radián",
       "π / 2 radianes",
       "2π radianes",
       "π radianes"
      ],
      "answer": 3,
      "explain": "Una circunferencia de radio 1 mide 2π; media circunferencia mide exactamente π radianes."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Euclid's Elements Interactive",
        "sub": "David Joyce",
        "url": "http://aleph0.clarku.edu/~djoyce/java/elements/toc.html",
        "kind": "doc"
       },
       {
        "title": "Trigonometry Free Textbook (PDF)",
        "sub": "Michael Corral · copia archivada",
        "url": "https://web.archive.org/web/20201216180745/http://mecmath.net/trig/trigbook.pdf",
        "kind": "doc"
       },
       {
        "title": "Fundamentals of Geometry (PDF)",
        "sub": "Oleg A. Belyaev · copia archivada",
        "url": "https://web.archive.org/web/20260815150040/https://polly.phys.msu.ru/~belyaev/geometry.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "a^{2}+b^{2}=c^{2} \\qquad \\sin ^{2}(\\theta )+\\cos ^{2}(\\theta )=1"
 },
 {
  "slug": "topology",
  "code": "14",
  "title": "Topología y Topología Algebraica",
  "en": "Topology · Möbius Strip, Manifolds & Algebraic Topology",
  "formula": "Taza ≅ Rosquilla (Género g = 1)   ·   χ = 2 − 2g",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "La «geometría de plastilina»: dos formas son equivalentes (homeomorfas) si puedes estirar, doblar o encoger una en la otra sin romperla ni pegar bordes. Solo importan propiedades globales como conectividad, orientabilidad y número de agujeros.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Topology · Möbius Strip, Manifolds &amp; Algebraic Topology</i>"
     },
     {
      "type": "formula",
      "text": "Taza ≅ Rosquilla (Género g = 1)   ·   χ = 2 − 2g",
      "tex": "\\text{Taza}\\ \\cong \\ \\text{Rosquilla (Género}\\ g=1) \\qquad \\chi =2-2g"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La «geometría de plastilina»: dos formas son equivalentes (homeomorfas) si puedes estirar, doblar o encoger una en la otra sin romperla ni pegar bordes. Solo importan propiedades globales como conectividad, orientabilidad y número de agujeros."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "bGhrBHSVvig",
        "title": "¿CUÁNTOS AGUJEROS TIENE UN PANTALÓN? La topología te responde",
        "channel": "Derivando",
        "lang": "ES"
       },
       {
        "id": "IQqtsm-bBRU",
        "title": "This open problem taught me what topology is",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Permite analizar datos de alta dimensión (Topological Data Analysis), estados cuánticos de la materia (aislantes topológicos), robótica y espacios de fases."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "set-theory",
        "title": "Teoría de Conjuntos e Infinitos"
       },
       {
        "slug": "differential-geometry",
        "title": "Geometría Diferencial y Algebraica"
       },
       {
        "slug": "group-theory",
        "title": "Teoría de Grupos y Orden"
       },
       {
        "slug": "category-theory",
        "title": "Teoría de Categorías y Tipos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Espacios topológicos, abiertos y continuidad",
        "simple": "La topología es la geometría de la plastilina: no importan las distancias ni los ángulos, solo qué está «cerca» de qué. Puedes estirar y doblar, pero no romper ni pegar.",
        "def": "Un espacio topológico es un conjunto con una colección de subconjuntos «abiertos» cerrada bajo uniones arbitrarias e intersecciones finitas. Una función es continua si la preimagen de cada abierto es abierta. Un homeomorfismo es una deformación continua con inversa continua.",
        "ex": "Una taza y una dona son homeomorfas: las dos tienen un solo agujero y se puede deformar una en la otra. Una esfera y una dona no lo son.",
        "f": "f continua  ⇔  f⁻¹(U) abierto para todo abierto U",
        "src": [
         {
          "title": "Wikipedia: Topological space",
          "url": "https://en.wikipedia.org/wiki/Topological_space"
         },
         {
          "title": "Wikipedia: Homeomorphism",
          "url": "https://en.wikipedia.org/wiki/Homeomorphism"
         }
        ],
        "ftex": "f\\ \\text{continua}\\ \\Leftrightarrow f^{-1}(U)\\ \\text{abierto para todo abierto}\\ U"
       },
       {
        "t": "Compacidad y conexidad",
        "simple": "Un espacio conexo es de una sola pieza. Un espacio compacto es, en cierto sentido, «cerrado y limitado»: no se escapa al infinito ni le faltan los bordes.",
        "def": "Un espacio es conexo si no se puede partir en dos abiertos disjuntos no vacíos. Es compacto si todo recubrimiento por abiertos tiene un subrecubrimiento finito. En ℝⁿ, compacto equivale a cerrado y acotado (Heine-Borel).",
        "ex": "El intervalo [0, 1] es compacto y conexo; (0, 1) es conexo pero no compacto; {0} ∪ {1} es compacto pero no conexo. Por compacidad, una función continua en [0, 1] siempre alcanza un máximo.",
        "f": "K ⊂ ℝⁿ compacto  ⇔  K cerrado y acotado",
        "src": [
         {
          "title": "Wikipedia: Compact space",
          "url": "https://en.wikipedia.org/wiki/Compact_space"
         },
         {
          "title": "Wikipedia: Connected space",
          "url": "https://en.wikipedia.org/wiki/Connected_space"
         }
        ],
        "ftex": "K\\subset \\mathbb{R}^{n}\\ \\text{compacto}\\ \\Leftrightarrow K\\ \\text{cerrado y acotado}"
       },
       {
        "t": "Banda de Möbius y botella de Klein",
        "simple": "Si tomas una tira de papel, le das media vuelta y pegas los extremos, obtienes una banda de Möbius: tiene una sola cara. Si recorres el centro con un lápiz, vuelves al inicio por «el otro lado» sin levantar el lápiz.",
        "def": "La banda de Möbius es una superficie no orientable con un solo borde. La botella de Klein es una superficie cerrada no orientable sin borde; no se puede construir en 3D sin que se atraviese a sí misma, pero sí en 4D.",
        "ex": "Si cortas una banda de Möbius por la mitad a lo largo, no se separa en dos: sale una única tira más larga con dos medias vueltas. La botella de Klein se obtiene pegando dos bandas de Möbius por su borde.",
        "f": "χ(Möbius) = 0   ·   χ(Klein) = 0",
        "src": [
         {
          "title": "Wikipedia: Möbius strip",
          "url": "https://en.wikipedia.org/wiki/M%C3%B6bius_strip"
         },
         {
          "title": "Wikipedia: Klein bottle",
          "url": "https://en.wikipedia.org/wiki/Klein_bottle"
         }
        ],
        "ftex": "\\chi (\\text{Möbius})=0 \\qquad \\chi (\\text{Klein})=0"
       },
       {
        "t": "Topología Algebraica: grupo fundamental π₁ y homología (Hatcher)",
        "simple": "Para distinguir formas se cuentan sus agujeros. Si atas una cuerda a una dona pasándola por el agujero, no puedes recogerla sin cortarla; en una esfera, sí.",
        "def": "El grupo fundamental π₁(X) clasifica los lazos de un espacio salvo deformación continua. Los grupos de homología Hₙ(X) cuentan agujeros de cada dimensión. Son invariantes: si difieren, los espacios no son homeomorfos. El libro de texto estándar es «Algebraic Topology» de Allen Hatcher, gratuito en línea.",
        "ex": "π₁ de la circunferencia es ℤ: cuenta cuántas vueltas da el lazo. π₁ de la esfera es trivial, porque todo lazo se encoge a un punto. Esa diferencia demuestra que no son el mismo espacio.",
        "f": "π₁(S¹) ≅ ℤ   ·   π₁(S²) = 0",
        "src": [
         {
          "title": "Wikipedia: Fundamental group",
          "url": "https://en.wikipedia.org/wiki/Fundamental_group"
         },
         {
          "title": "Allen Hatcher: Algebraic Topology (libro gratuito)",
          "url": "https://pi.math.cornell.edu/~hatcher/AT/ATpage.html"
         }
        ],
        "ftex": "\\pi _{1}(S^{1})\\cong \\mathbb{Z} \\qquad \\pi _{1}(S^{2})=0"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Por qué para un topólogo una taza de café con asa y un donut (toro) son el mismo objeto?",
        "a": "Porque ambos tienen exactamente 1 agujero (género g = 1): el cuerpo de la taza puede contraerse continuamente hasta el grosor del asa sin desgarrar ni pegar material.",
        "f": "Género(Esfera) = 0  ≠  Género(Toro/Taza) = 1",
        "ftex": "\\text{Género(Esfera})=0\\ne \\ \\text{Género}(\\mathrm{Toro}/\\mathrm{Taza})=1"
       },
       {
        "type": "Concepto",
        "q": "¿Qué propiedad sorprendente tiene la Banda de Möbius dibujada en el mapa?",
        "a": "Es una superficie NO orientable con una sola cara y un solo borde: si caminas a lo largo de ella das una vuelta y regresas al mismo punto pero «boca abajo».",
        "f": "1 cara, 1 borde, no orientable",
        "ftex": "1\\ \\text{cara},1\\ \\text{borde, no orientable}"
       },
       {
        "type": "Herramienta",
        "q": "¿Qué hace la Topología Algebraica?",
        "a": "Traduce espacios geométricos difíciles en grupos algebraicos (como el grupo fundamental π₁ de lazos o grupos de homología Hₙ) para contar agujeros de cualquier dimensión.",
        "f": "Espacio X  ↦  Grupo π₁(X), Hₙ(X)",
        "ftex": "\\text{Espacio}\\ X\\mapsto \\ \\text{Grupo}\\ \\pi _{1}(X),H_{n}(X)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Topológicamente (permitiendo deformar sin romper ni pegar), ¿cuál de estos objetos NO es equivalente a una esfera?",
      "options": [
       "Un neumático o cámara de aire (toro)",
       "Un cubo sólido hueco por dentro",
       "Una pelota de rugby",
       "Un plato de arcilla sin agujeros (comparado con una bola maciza respecto a género 0)"
      ],
      "answer": 0,
      "explain": "El toro tiene género 1 (un agujero pasante que impide contraer ciertos lazos a un punto), mientras que la superficie de una esfera, cubo o pelota tiene género 0."
     },
     {
      "type": "quiz",
      "q": "¿Cuántas caras y cuántos bordes tiene una Banda de Möbius?",
      "options": [
       "2 caras y 2 bordes",
       "1 cara y 0 bordes",
       "1 cara y 1 borde",
       "2 caras y 1 borde"
      ],
      "answer": 2,
      "explain": "Al dar media torsión a una tira antes de pegar sus extremos, las dos caras y los dos bordes originales quedan conectados en 1 sola cara y 1 solo borde."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Algebraic Topology (Libro completo, PDF)",
        "sub": "Allen Hatcher",
        "url": "https://www.math.cornell.edu/~hatcher/AT/AT.pdf",
        "kind": "doc"
       },
       {
        "title": "Elementary Topology Problem Textbook (PDF)",
        "sub": "Viro, Ivanov, Netsvetaev, Kharlamov · copia archivada",
        "url": "https://web.archive.org/web/20260518185311/http://www.pdmi.ras.ru/~olegviro/topoman/eng-book-nopfs.pdf",
        "kind": "doc"
       },
       {
        "title": "A Concise Course in Algebraic Topology (PDF)",
        "sub": "J. P. May",
        "url": "https://www.math.uchicago.edu/~may/CONCISE/ConciseRevised.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\text{Taza}\\ \\cong \\ \\text{Rosquilla (Género}\\ g=1) \\qquad \\chi =2-2g"
 },
 {
  "slug": "differential-geometry",
  "code": "15",
  "title": "Geometría Diferencial y Algebraica",
  "en": "Differential Geometry & Algebraic Geometry",
  "formula": "ds² = g_{ij} dxⁱ dxʲ   ·   G_{μν} = (8πG/c⁴) T_{μν}",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "La Geometría Diferencial aplica el cálculo a espacios curvos suaves (variedades/manifolds) que de cerca parecen planos (como la Tierra), midiendo su curvatura intrínseca. La Geometría Algebraica estudia formas definidas por ceros de polinomios.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Differential Geometry &amp; Algebraic Geometry</i>"
     },
     {
      "type": "formula",
      "text": "ds² = g_{ij} dxⁱ dxʲ   ·   G_{μν} = (8πG/c⁴) T_{μν}",
      "tex": "ds^{2}=g_{ij}\\,dx^{i}\\,dx^{j} \\qquad G_{\\mu \\nu }=(8\\pi G/c^{4})\\,T_{\\mu \\nu }"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La Geometría Diferencial aplica el cálculo a espacios curvos suaves (variedades/manifolds) que de cerca parecen planos (como la Tierra), midiendo su curvatura intrínseca. La Geometría Algebraica estudia formas definidas por ceros de polinomios."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "U5iMpOn5IHw",
        "title": "Tensor Calculus: The Covariant Derivative",
        "channel": "eigenchris",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "La Relatividad General de Einstein ES geometría diferencial (la gravedad es la curvatura del espacio-tiempo); la geometría algebraica impulsa curvas elípticas en criptografía y teoría de cuerdas."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "geometry-trig",
        "title": "Geometría y Trigonometría"
       },
       {
        "slug": "topology",
        "title": "Topología y Topología Algebraica"
       },
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "math-physics",
        "title": "Física Matemática y Química Matemática"
       },
       {
        "slug": "cryptography",
        "title": "Criptografía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Curvas, superficies y variedades (manifolds)",
        "simple": "Una variedad es un espacio que, visto de muy cerca, parece plano, aunque en grande sea curvo. La Tierra parece plana desde tu calle, pero es una esfera.",
        "def": "Una variedad de dimensión n es un espacio que localmente se parece a ℝⁿ, descrito por un atlas de cartas (mapas) compatibles. Si los cambios de carta son derivables, la variedad es diferenciable y se puede hacer cálculo sobre ella.",
        "ex": "La superficie de la Tierra es una variedad de dimensión 2: un atlas de papel tiene muchas páginas planas que juntas la describen. El espacio-tiempo de la relatividad es una variedad de dimensión 4.",
        "f": "M localmente ≅ ℝⁿ",
        "src": [
         {
          "title": "Wikipedia: Manifold",
          "url": "https://en.wikipedia.org/wiki/Manifold"
         },
         {
          "title": "Wikipedia: Differentiable manifold",
          "url": "https://en.wikipedia.org/wiki/Differentiable_manifold"
         }
        ],
        "ftex": "M\\ \\text{localmente}\\ \\cong \\mathbb{R}^{n}"
       },
       {
        "t": "Métrica de Riemann, geodésicas y transporte paralelo",
        "simple": "Una métrica es una regla para medir distancias en un espacio curvo. Una geodésica es el camino más corto, como la ruta de un avión. El transporte paralelo es mover una flecha sin girarla «a propósito».",
        "def": "Una métrica riemanniana asigna un producto escalar a cada punto de la variedad, lo que permite medir longitudes y ángulos. Las geodésicas generalizan las rectas. El transporte paralelo mueve vectores a lo largo de curvas; en un espacio curvo, al volver al punto de partida, el vector puede haber girado.",
        "ex": "Si caminas con una lanza apuntando siempre «recto» desde el Polo Norte al ecuador, avanzas por el ecuador y vuelves al polo, la lanza llega girada 90°. Ese giro revela la curvatura.",
        "f": "ds² = g_ij dxⁱ dxʲ",
        "src": [
         {
          "title": "Wikipedia: Riemannian manifold",
          "url": "https://en.wikipedia.org/wiki/Riemannian_manifold"
         },
         {
          "title": "Wikipedia: Geodesic",
          "url": "https://en.wikipedia.org/wiki/Geodesic"
         },
         {
          "title": "Wikipedia: Parallel transport",
          "url": "https://en.wikipedia.org/wiki/Parallel_transport"
         }
        ],
        "ftex": "ds^{2}=g_{ij}\\,dx^{i}\\,dx^{j}"
       },
       {
        "t": "Curvatura gaussiana y Teorema Egregium",
        "simple": "La curvatura dice cuánto se dobla una superficie. Gauss descubrió que una hormiga que vive en la superficie puede medirla sin salir de ella. Por eso no se puede aplanar una naranja sin romper la cáscara.",
        "def": "La curvatura gaussiana K es el producto de las dos curvaturas principales en un punto. El Theorema Egregium de Gauss (1827) prueba que K depende solo de la métrica de la superficie, no de cómo está metida en el espacio. Por eso ningún mapa plano de la Tierra conserva todas las distancias.",
        "ex": "Un plano tiene K = 0, una esfera K &gt; 0 y una silla de montar K &lt; 0. Un cilindro también tiene K = 0, por eso se puede desenrollar una lata sin estirarla. También por eso doblas una porción de pizza para que no se caiga la punta.",
        "f": "K = κ₁ · κ₂",
        "src": [
         {
          "title": "Wikipedia: Gaussian curvature",
          "url": "https://en.wikipedia.org/wiki/Gaussian_curvature"
         },
         {
          "title": "Wikipedia: Theorema Egregium",
          "url": "https://en.wikipedia.org/wiki/Theorema_Egregium"
         }
        ],
        "ftex": "K=\\kappa _{1}\\cdot \\kappa _{2}"
       },
       {
        "t": "Geometría Algebraica: variedades polinómicas y esquemas",
        "simple": "Estudia las formas que dibujan las ecuaciones con polinomios, como círculos, parábolas y superficies, usando álgebra en lugar de dibujos.",
        "def": "Una variedad algebraica es el conjunto de soluciones comunes de un sistema de ecuaciones polinómicas. Grothendieck generalizó el concepto en los años 60 con los esquemas, que permiten trabajar sobre cualquier anillo, incluidos los enteros, y conectan la geometría con la teoría de números.",
        "ex": "x² + y² = 1 define una circunferencia. Las curvas elípticas y² = x³ + ax + b son variedades algebraicas clave en la demostración del Último Teorema de Fermat (Wiles, 1995) y en la criptografía moderna.",
        "f": "V(f₁, …, fₖ) = { x : f₁(x) = … = fₖ(x) = 0 }",
        "src": [
         {
          "title": "Wikipedia: Algebraic geometry",
          "url": "https://en.wikipedia.org/wiki/Algebraic_geometry"
         },
         {
          "title": "Wikipedia: Scheme (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Scheme_(mathematics)"
         }
        ],
        "ftex": "V(f_{1},\\ldots ,f_{k})=\\{x:f_{1}(x)=\\ldots =f_{k}(x)=0\\,\\}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué es una geodésica en una variedad curva?",
        "a": "Es el equivalente a una «línea recta» sobre un espacio curvo: el camino localmente más corto que sigue alguien que avanza sin girar a izquierda ni derecha (como las rutas de avión sobre el globo).",
        "f": "En una esfera: círculos máximos (ecuador)",
        "ftex": "\\text{En una esfera: círculos máximos (ecuador})"
       },
       {
        "type": "Teorema clave",
        "q": "¿Por qué Gauss llamó «Teorema Egregium» (admirable) a su descubrimiento sobre la curvatura?",
        "a": "Porque probó que la curvatura gaussiana es intrínseca (se puede medir sin salir de la superficie) y no cambia al doblar sin estirar: por eso una hoja plana puede enrollarse en cilindro (K=0), pero jamás aplanar una cáscara de naranja (K&gt;0) sin deformarla.",
        "f": "K(plano) = K(cilindro) = 0  ≠  K(esfera) = 1/R²",
        "ftex": "K(\\text{plano})=K(\\text{cilindro})=0\\ne K(\\text{esfera})=1/R^{2}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué estudia la Geometría Algebraica?",
        "a": "Los conjuntos de soluciones geométricas (variedades algebraicas) de sistemas de ecuaciones polinómicas, como cónicas, curvas elípticas y superficies de grado superior.",
        "f": "Curva elíptica:  y² = x³ + ax + b",
        "ftex": "\\text{Curva elíptica}:y^{2}=x^{3}+ax+b"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Por qué ningún mapa mundi plano puede representar la Tierra sin distorsionar distancias o áreas?",
      "options": [
       "Por el Teorema Egregium de Gauss: la esfera tiene curvatura gaussiana positiva (1/R²) y el plano tiene curvatura 0",
       "Porque la Tierra gira sobre su eje",
       "Porque falta potencia computacional para proyectarla",
       "Porque los meridianos no son círculos"
      ],
      "answer": 0,
      "explain": "Como la curvatura gaussiana es invariante bajo isometrías, es matemáticamente imposible aplanar un trozo de esfera sin estirar o rasgar."
     },
     {
      "type": "quiz",
      "q": "Si caminas sobre una esfera llevando una lanza siempre «paralela a sí misma» a lo largo de un triángulo cerrado grande (como muestra el dibujo del mapa), ¿qué ocurre al regresar al inicio?",
      "options": [
       "La lanza vuelve apuntando exactamente en la misma dirección",
       "La lanza duplica su longitud",
       "La lanza regresa girada un ángulo proporcional a la curvatura encerrada (holonomía)",
       "Es imposible volver al punto de partida en una esfera"
      ],
      "answer": 2,
      "explain": "El transporte paralelo alrededor de un bucle cerrado detecta directamente la curvatura intrínseca del espacio."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Notes on Differential Geometry and Lie Groups (PDF)",
        "sub": "Jean Gallier (UPenn) · copia archivada",
        "url": "https://web.archive.org/web/20160402163224/http://www.seas.upenn.edu/~jean/diffgeom.pdf",
        "kind": "doc"
       },
       {
        "title": "Semi-Riemannian Geometry and General Relativity (PDF)",
        "sub": "Shlomo Sternberg · copia archivada",
        "url": "https://web.archive.org/web/20191104201425/http://math.harvard.edu:80/~shlomo/docs/semi_riemannian_geometry.pdf",
        "kind": "doc"
       },
       {
        "title": "Foundations of Algebraic Geometry (PDF)",
        "sub": "Ravi Vakil (Stanford)",
        "url": "https://math.stanford.edu/~vakil/216blog/FOAGjun1113public.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "ds^{2}=g_{ij}\\,dx^{i}\\,dx^{j} \\qquad G_{\\mu \\nu }=(8\\pi G/c^{4})\\,T_{\\mu \\nu }"
 },
 {
  "slug": "measure-theory",
  "code": "16",
  "title": "Teoría de la Medida",
  "en": "Measure Theory & Lebesgue Integration",
  "formula": "μ(⋃ Aᵢ) = ∑ μ(Aᵢ)   ·   ∫_Ω f dμ",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Generaliza con rigor absoluto qué significa «longitud», «área», «volumen» o «probabilidad» para subconjuntos arbitrariamente complicados, superando las limitaciones de la integral clásica de Riemann.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Measure Theory &amp; Lebesgue Integration</i>"
     },
     {
      "type": "formula",
      "text": "μ(⋃ Aᵢ) = ∑ μ(Aᵢ)   ·   ∫_Ω f dμ",
      "tex": "\\mu (\\bigcup A_{i})=\\sum \\mu (A_{i}) \\qquad \\int _{\\Omega }\\,f\\,d\\mu "
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Generaliza con rigor absoluto qué significa «longitud», «área», «volumen» o «probabilidad» para subconjuntos arbitrariamente complicados, superando las limitaciones de la integral clásica de Riemann."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "cyW5z-M2yzw",
        "title": "Music And Measure Theory",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es el cimiento axiomático moderno de toda la Teoría de la Probabilidad (Kolmogórov), los procesos estocásticos, el análisis funcional y las ecuaciones diferenciales modernas."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "set-theory",
        "title": "Teoría de Conjuntos e Infinitos"
       },
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "fractal-geometry",
        "title": "Geometría Fractal"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "σ-álgebras y conjuntos medibles",
        "simple": "Antes de medir algo hay que decidir qué cosas se pueden medir. Una σ-álgebra es la lista de conjuntos «medibles», con la regla de que si puedes medir unos, también puedes medir sus uniones y sus complementos.",
        "def": "Una σ-álgebra sobre un conjunto X es una colección de subconjuntos que contiene a X y es cerrada bajo complemento y uniones numerables. Sus elementos son los conjuntos medibles. En probabilidad, son los «eventos» a los que se asigna probabilidad.",
        "ex": "Al lanzar un dado, la σ-álgebra completa incluye eventos como «sale par» = {2, 4, 6}. En la recta real se usa la σ-álgebra de Borel, generada por los intervalos.",
        "f": "A ∈ Σ ⇒ Aᶜ ∈ Σ   ·   A₁, A₂, … ∈ Σ ⇒ ⋃ Aₙ ∈ Σ",
        "src": [
         {
          "title": "Wikipedia: σ-algebra",
          "url": "https://en.wikipedia.org/wiki/%CE%A3-algebra"
         },
         {
          "title": "Wikipedia: Borel set",
          "url": "https://en.wikipedia.org/wiki/Borel_set"
         }
        ],
        "ftex": "A\\in \\Sigma \\Rightarrow A^{c}\\in \\Sigma  \\qquad A_{1},A_{2},\\ldots \\in \\Sigma \\Rightarrow \\bigcup A_{n}\\in \\Sigma "
       },
       {
        "t": "Medida de Lebesgue vs paradoja de Banach-Tarski",
        "simple": "La medida de Lebesgue es la forma rigurosa de medir longitudes, áreas y volúmenes. Pero existen conjuntos tan raros que no se pueden medir, y con ellos se puede «duplicar» una bola en teoría.",
        "def": "La medida de Lebesgue extiende la longitud de los intervalos a una enorme familia de conjuntos. La paradoja de Banach-Tarski (1924) prueba, usando el axioma de elección, que una bola se puede partir en 5 trozos no medibles y reensamblarlos, solo con giros y traslaciones, en dos bolas idénticas a la original.",
        "ex": "Los racionales entre 0 y 1 son infinitos pero tienen medida de Lebesgue 0. La paradoja no viola la física: los trozos no son medibles, así que la idea de volumen no se les aplica.",
        "f": "λ([a, b]) = b − a   ·   λ(ℚ) = 0",
        "src": [
         {
          "title": "Wikipedia: Lebesgue measure",
          "url": "https://en.wikipedia.org/wiki/Lebesgue_measure"
         },
         {
          "title": "Wikipedia: Banach–Tarski paradox",
          "url": "https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox"
         }
        ],
        "ftex": "\\lambda ([a,b])=b-a \\qquad \\lambda (\\mathbb{Q})=0"
       },
       {
        "t": "Integral de Lebesgue (cortar horizontalmente el rango)",
        "simple": "Para sumar monedas, la integral de Riemann las cuenta una por una en el orden en que están; la de Lebesgue primero las agrupa por valor (todas las de 1 €, todas las de 2 €…) y luego suma. Así funciona con funciones mucho más raras.",
        "def": "La integral de Riemann parte el eje horizontal (el dominio); la de Lebesgue parte el eje vertical (los valores) y mide cuánto «tiempo» pasa la función en cada franja. Integra todas las funciones Riemann-integrables y muchas más.",
        "ex": "La función de Dirichlet (1 en los racionales, 0 en los irracionales) no es integrable según Riemann en [0, 1], pero su integral de Lebesgue es 0, porque los racionales tienen medida 0.",
        "f": "∫ f dμ = sup { ∫ s dμ : s simple, 0 ≤ s ≤ f }",
        "src": [
         {
          "title": "Wikipedia: Lebesgue integration",
          "url": "https://en.wikipedia.org/wiki/Lebesgue_integration"
         }
        ],
        "ftex": "\\int f\\,d\\mu =\\sup \\{\\int s\\,d\\mu :s\\ \\text{simple},0\\le s\\le f\\,\\}"
       },
       {
        "t": "Teoremas de convergencia dominada y monótona",
        "simple": "Estos teoremas dicen cuándo puedes intercambiar «hacer un límite» y «hacer una integral» sin cometer errores, algo que se necesita constantemente en análisis y probabilidad.",
        "def": "Convergencia monótona: si fₙ ≥ 0 crecen hacia f, entonces ∫fₙ → ∫f. Convergencia dominada: si fₙ → f y |fₙ| ≤ g con g integrable, entonces ∫fₙ → ∫f. Sin estas hipótesis el intercambio puede fallar.",
        "ex": "fₙ = n·1_(0, 1/n) tiende a 0 en cada punto, pero su integral siempre vale 1. Falla porque ninguna función integrable domina a todas las fₙ.",
        "f": "lim ∫ fₙ dμ = ∫ lim fₙ dμ",
        "src": [
         {
          "title": "Wikipedia: Dominated convergence theorem",
          "url": "https://en.wikipedia.org/wiki/Dominated_convergence_theorem"
         },
         {
          "title": "Wikipedia: Monotone convergence theorem",
          "url": "https://en.wikipedia.org/wiki/Monotone_convergence_theorem"
         }
        ],
        "ftex": "\\lim \\int f_{n}\\,d\\mu =\\int \\lim \\,f_{n}\\,d\\mu "
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Cómo explicó el propio Henri Lebesgue la diferencia entre la integral de Riemann y la suya?",
        "a": "Un comerciante de Riemann suma monedas en el orden caótico en que salen del cajón (eje x); Lebesgue primero agrupa las monedas por su valor (eje y) y multiplica cada valor por cuántas hay (su medida).",
        "f": "Riemann corta eje X  ·  Lebesgue agrupa valores en Y",
        "ftex": "\\text{Riemann corta eje}\\ X \\qquad \\text{Lebesgue agrupa valores en}\\ Y"
       },
       {
        "type": "Concepto",
        "q": "¿Cuánto vale la medida de Lebesgue de todos los números racionales ℚ dentro de [0, 1]?",
        "a": "Exactamente 0. Aunque los racionales son densos e infinitos, son numerables, por lo que pueden cubrirse con intervalos cuya suma de longitudes sea tan pequeña como queramos (ε).",
        "f": "μ(ℚ ∩ [0,1]) = 0,   μ(Irracionales ∩ [0,1]) = 1",
        "ftex": "\\mu (\\mathbb{Q}\\cap [0,1])=0,\\mu (\\text{Irracionales}\\ \\cap [0,1])=1"
       },
       {
        "type": "Conexión",
        "q": "¿Cómo conecta la Teoría de la Medida con la Probabilidad?",
        "a": "Un espacio de probabilidad (Ω, F, P) ES literalmente un espacio de medida cuya medida total vale 1: P(Ω) = 1, y el valor esperado E[X] es una integral de Lebesgue.",
        "f": "P(Ω) = 1   ·   E[X] = ∫_Ω X dP",
        "ftex": "P(\\Omega )=1 \\qquad E[X]=\\int _{\\Omega }\\,X\\,dP"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si eliges un número real uniformemente al azar en [0, 1], ¿cuál es la probabilidad exacta de que caiga en un número racional (fracción)?",
      "options": [
       "1/2",
       "1",
       "0 (porque ℚ tiene medida de Lebesgue nula)",
       "1/π"
      ],
      "answer": 2,
      "explain": "Los racionales son un conjunto numerable de medida 0 frente al continuo [0,1] de medida 1; casi todos los números reales son irracionales."
     },
     {
      "type": "quiz",
      "q": "¿Por qué no se puede asignar un «volumen» consistente a absolutamente TODOS los subconjuntos de ℝ³ (asumiendo el Axioma de Elección)?",
      "options": [
       "Porque ℝ³ es infinito",
       "Porque las esferas no tienen volumen exacto",
       "Porque π es irracional",
       "Por conjuntos patológicos no medibles (Vitali / Banach-Tarski), motivo por el cual restringimos la medida a una σ-álgebra"
      ],
      "answer": 3,
      "explain": "Las σ-álgebras seleccionan la familia enorme pero bien portada de subconjuntos medibles donde la aditividad numerable e invariancia traslacional funcionan sin paradojas."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "An Introduction to Measure Theory (PDF)",
        "sub": "Terence Tao (UCLA) · copia archivada",
        "url": "https://web.archive.org/web/20210506132554/https://terrytao.files.wordpress.com/2011/01/measure-book1.pdf",
        "kind": "doc"
       },
       {
        "title": "A Crash Course on the Lebesgue Integral (PDF)",
        "sub": "Steve Cheng · copia archivada",
        "url": "https://web.archive.org/web/20220129031316/https://www.gold-saucer.org/math/lebesgue/lebesgue.pdf",
        "kind": "doc"
       },
       {
        "title": "Measure Theory Notes (PDF)",
        "sub": "John K. Hunter (UC Davis)",
        "url": "https://www.math.ucdavis.edu/~hunter/measure_theory/measure_notes.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\mu (\\bigcup A_{i})=\\sum \\mu (A_{i}) \\qquad \\int _{\\Omega }\\,f\\,d\\mu "
 },
 {
  "slug": "fractal-geometry",
  "code": "17",
  "title": "Geometría Fractal",
  "en": "Fractal Geometry & Mandelbrot Set",
  "formula": "z_{n+1} = z_n² + c   ·   D = log(N) / log(1/r)",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "La geometría clásica usa líneas lisas y esferas, pero las nubes, costas, pulmones y relámpagos son rugosos a todas las escalas (autosimilitud). Los fractales capturan esa rugosidad infinita y tienen dimensiones fraccionarias.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Fractal Geometry &amp; Mandelbrot Set</i>"
     },
     {
      "type": "formula",
      "text": "z_{n+1} = z_n² + c   ·   D = log(N) / log(1/r)",
      "tex": "z_{n+1}=z_{n}^{2}+c \\qquad D=\\log (N)/\\log (1/r)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La geometría clásica usa líneas lisas y esferas, pero las nubes, costas, pulmones y relámpagos son rugosos a todas las escalas (autosimilitud). Los fractales capturan esa rugosidad infinita y tienen dimensiones fraccionarias."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "gB9n2gHsHN4",
        "title": "Fractals are typically not self-similar",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "-RdOwhmqP5s",
        "title": "Newton's fractal (which Newton knew nothing about)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Modela antenas compactas de teléfonos móviles, redes vasculares en biología, compresión de texturas y terrenos procedurales en gráficos."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "complex-analysis",
        "title": "Análisis Complejo y Funcional"
       },
       {
        "slug": "dynamical-chaos",
        "title": "Sistemas Dinámicos y Teoría del Caos"
       },
       {
        "slug": "measure-theory",
        "title": "Teoría de la Medida"
       },
       {
        "slug": "geometry-trig",
        "title": "Geometría y Trigonometría"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Autosimilitud e iteración",
        "simple": "Un fractal es una figura que se parece a sí misma cuando haces zoom, como un brócoli romanesco: cada trocito es una copia pequeña del todo. Se fabrica repitiendo una regla muchas veces.",
        "def": "Un conjunto es autosimilar si está formado por copias reducidas de sí mismo. Muchos fractales se generan iterando una función o un conjunto de transformaciones (sistemas de funciones iteradas). Benoit Mandelbrot acuñó la palabra «fractal» en 1975.",
        "ex": "Las costas, los helechos, los rayos y los vasos sanguíneos tienen estructura aproximadamente fractal. Mandelbrot preguntó en 1967 cuánto mide la costa de Gran Bretaña: depende del tamaño de la regla con que se mida.",
        "f": "zₙ₊₁ = f(zₙ)",
        "src": [
         {
          "title": "Wikipedia: Fractal",
          "url": "https://en.wikipedia.org/wiki/Fractal"
         },
         {
          "title": "Wikipedia: Self-similarity",
          "url": "https://en.wikipedia.org/wiki/Self-similarity"
         }
        ],
        "ftex": "z_{n+1}=f(z_{n})"
       },
       {
        "t": "Conjunto de Mandelbrot y conjuntos de Julia",
        "simple": "Se toma un número, se eleva al cuadrado y se le suma una constante, una y otra vez. Si el resultado no se escapa al infinito, el punto se pinta de negro. Con una regla tan simple aparece una figura infinitamente detallada.",
        "def": "El conjunto de Mandelbrot contiene los números complejos c para los que la sucesión zₙ₊₁ = zₙ² + c, empezando en z₀ = 0, permanece acotada. Para cada c, el conjunto de Julia es la frontera entre los puntos z₀ que se escapan y los que no.",
        "ex": "c = −1 da 0, −1, 0, −1… (acotada), así que está en el conjunto. c = 1 da 0, 1, 2, 5, 26… (se escapa), así que no está.",
        "f": "zₙ₊₁ = zₙ² + c,   z₀ = 0",
        "src": [
         {
          "title": "Wikipedia: Mandelbrot set",
          "url": "https://en.wikipedia.org/wiki/Mandelbrot_set"
         },
         {
          "title": "Wikipedia: Julia set",
          "url": "https://en.wikipedia.org/wiki/Julia_set"
         }
        ],
        "ftex": "z_{n+1}=z_{n}^{2}+c,z_{0}=0"
       },
       {
        "t": "Dimensión de Hausdorff-Besicovitch (no entera)",
        "simple": "Una línea tiene dimensión 1 y un cuadrado dimensión 2. Los fractales tienen dimensiones «con decimales», como 1,26: son más que una línea pero menos que una superficie.",
        "def": "La dimensión de Hausdorff generaliza la dimensión a conjuntos arbitrarios. Para un fractal autosimilar formado por N copias reducidas por un factor r, la dimensión es D = log N / log(1/r).",
        "ex": "El copo de Koch está hecho de 4 copias reducidas a 1/3, así que D = log 4 / log 3 ≈ 1,26. La costa de Gran Bretaña tiene una dimensión estimada de alrededor de 1,25.",
        "f": "D = log N / log(1/r)",
        "src": [
         {
          "title": "Wikipedia: Hausdorff dimension",
          "url": "https://en.wikipedia.org/wiki/Hausdorff_dimension"
         }
        ],
        "ftex": "D=\\log \\,N/\\log (1/r)"
       },
       {
        "t": "Copo de nieve de Koch y triángulo de Sierpiński",
        "simple": "El copo de Koch se fabrica añadiendo un piquito triangular en medio de cada lado, una y otra vez. El triángulo de Sierpiński, quitando el triángulo del centro una y otra vez.",
        "def": "La curva de Koch (1904) tiene perímetro infinito pero encierra un área finita (8/5 del triángulo inicial). El triángulo de Sierpiński (1915) tiene área 0 y dimensión log 3 / log 2 ≈ 1,585.",
        "ex": "En cada paso, el perímetro del copo se multiplica por 4/3, así que crece sin límite. En el triángulo de Pascal, al pintar los números impares aparece el triángulo de Sierpiński.",
        "f": "Perímetro_n = P₀ · (4/3)ⁿ → ∞",
        "src": [
         {
          "title": "Wikipedia: Koch snowflake",
          "url": "https://en.wikipedia.org/wiki/Koch_snowflake"
         },
         {
          "title": "Wikipedia: Sierpiński triangle",
          "url": "https://en.wikipedia.org/wiki/Sierpi%C5%84ski_triangle"
         }
        ],
        "ftex": "\\text{Perímetro}_{n}=P_{0}\\cdot (4/3)^{n}\\to \\infty "
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Qué condición define que un número complejo c pertenezca al Conjunto de Mandelbrot?",
        "a": "Empezando en z₀ = 0 e iterando una y otra vez z_{n+1} = z_n² + c, el punto c está en el conjunto si la órbita z_n permanece acotada y nunca escapa al infinito.",
        "f": "z₀ = 0,  z_{n+1} = z_n² + c  no diverge",
        "ftex": "z_{0}=0,z_{n+1}=z_{n}^{2}+c\\ \\text{no diverge}"
       },
       {
        "type": "Intuición",
        "q": "¿Cómo puede la curva de Koch tener dimensión D ≈ 1.2618 (entre 1D y 2D)?",
        "a": "Porque es demasiado rugosa e infinitamente larga para ser una curva 1D normal, pero demasiado fina (área cero) para rellenar un parche 2D.",
        "f": "D = log(4) / log(3) ≈ 1.2618",
        "ftex": "D=\\log (4)/\\log (3)\\approx 1.2618"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué es la «Paradoja de la Línea Costera» descubierta por Richardson y popularizada por Mandelbrot?",
        "a": "La longitud medida de una costa no converge a un valor fijo: cuanto más corta es la regla con la que mides, más recovecos capturas y mayor sale la longitud total.",
        "f": "L(ε) ∝ ε^(1 − D)",
        "ftex": "L(\\varepsilon )\\propto \\varepsilon ^{1-D}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Para comprobar si c = 1 pertenece al Conjunto de Mandelbrot (z₀=0, z_{n+1} = z_n² + c), ¿qué valores toman z₁, z₂, z₃?",
      "options": [
       "1, 2, 5 (escapa al infinito, NO pertenece)",
       "0, 0, 0 (pertenece al conjunto)",
       "1, −1, 1 (oscila acotado, pertenece)",
       "i, −1, −i"
      ],
      "answer": 0,
      "explain": "z₁ = 0²+1 = 1; z₂ = 1²+1 = 2; z₃ = 2²+1 = 5; z₄ = 26... En cuanto |z| &gt; 2 sabemos con certeza que diverge al infinito."
     },
     {
      "type": "quiz",
      "q": "Si al escalar un objeto por factor 3 aparecen 8 copias idénticas de sí mismo (alfombra de Sierpiński), ¿cuál es su dimensión fractal?",
      "options": [
       "1",
       "log(8) / log(3) ≈ 1.89",
       "2",
       "8 / 3 ≈ 2.67"
      ],
      "answer": 1,
      "explain": "De N = r^D con r = 3 y N = 8 obtenemos D = log(8)/log(3) ≈ 1.8928, entre una línea (1) y un cuadrado lleno (2)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "3Blue1Brown — Fractals are typically not self-similar",
        "sub": "Grant Sanderson",
        "url": "https://www.3blue1brown.com/",
        "kind": "doc"
       },
       {
        "title": "Mathematical Illustrations",
        "sub": "Bill Casselman",
        "url": "https://www.math.ubc.ca/~cass/graphics/manual/",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "z_{n+1}=z_{n}^{2}+c \\qquad D=\\log (N)/\\log (1/r)"
 },
 {
  "slug": "calculus-analysis",
  "code": "18",
  "title": "Cálculo, Análisis Real y Fourier",
  "en": "Calculus · Real Analysis & Harmonic/Fourier Analysis",
  "formula": "df/dx = lim_{h→0} (f(x+h)−f(x))/h   ·   ∫ₐᵇ f'(x) dx = f(b) − f(a)",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "La matemática del cambio continuo: la derivada hace «zoom» para medir la velocidad instantánea (pendiente), y la integral suma infinitas rebanadas diminutas para acumular área, distancia o energía. El Análisis Armónico (Fourier) descompone cualquier señal en ondas puras.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Calculus · Real Analysis &amp; Harmonic/Fourier Analysis</i>"
     },
     {
      "type": "formula",
      "text": "df/dx = lim_{h→0} (f(x+h)−f(x))/h   ·   ∫ₐᵇ f'(x) dx = f(b) − f(a)",
      "tex": "df/dx=\\lim _{h\\to 0}\\,(f(x+h)-f(x))/h \\qquad \\int _{a}^{b}\\,f'(x)\\,dx=f(b)-f(a)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La matemática del cambio continuo: la derivada hace «zoom» para medir la velocidad instantánea (pendiente), y la integral suma infinitas rebanadas diminutas para acumular área, distancia o energía. El Análisis Armónico (Fourier) descompone cualquier señal en ondas puras."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 50,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "_6-zwdrqD3U",
        "title": "DERIVADAS: Clase Completa desde Cero",
        "channel": "El Traductor de Ingeniería",
        "lang": "ES"
       },
       {
        "id": "Ec-cGjh0Fr0",
        "title": "INTEGRALES: Clase Completa desde Cero",
        "channel": "El Traductor de Ingeniería",
        "lang": "ES"
       },
       {
        "id": "WUvTyaaNkzM",
        "title": "The essence of calculus | Chapter 1",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "spUNpyF58BY",
        "title": "But what is the Fourier Transform? A visual introduction",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "fJtdgW7Buj4",
        "title": "TRANSFORMADA DE FOURIER — Parte 1: Interpretación Frecuencial",
        "channel": "El Traductor de Ingeniería",
        "lang": "ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Sin cálculo no hay física, optimización por gradiente en Deep Learning, compresión MP3/JPEG (Fourier), economía marginal ni ingeniería."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "geometry-trig",
        "title": "Geometría y Trigonometría"
       },
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       },
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "measure-theory",
        "title": "Teoría de la Medida"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Límites, continuidad y rigor ε-δ (Análisis Real)",
        "simple": "Un límite responde a «¿a qué valor se acerca esto cuando me acerco a tal punto?», aunque nunca llegue. Una función continua es una que puedes dibujar sin levantar el lápiz.",
        "def": "lím(x→a) f(x) = L significa que, para cada ε &gt; 0, existe δ &gt; 0 tal que |x − a| &lt; δ implica |f(x) − L| &lt; ε. Esta definición (Cauchy, Weierstrass, siglo XIX) dio rigor al cálculo de Newton y Leibniz. f es continua en a si lím(x→a) f(x) = f(a).",
        "ex": "f(x) = (x² − 1)/(x − 1) no está definida en x = 1, pero su límite ahí es 2. 1/x no es continua en 0: salta de −∞ a +∞.",
        "f": "∀ε&gt;0 ∃δ&gt;0: 0&lt;|x−a|&lt;δ ⇒ |f(x)−L|&lt;ε",
        "src": [
         {
          "title": "Wikipedia: Limit of a function",
          "url": "https://en.wikipedia.org/wiki/Limit_of_a_function"
         },
         {
          "title": "Wikipedia: (ε, δ)-definition of limit",
          "url": "https://en.wikipedia.org/wiki/(%CE%B5,_%CE%B4)-definition_of_limit"
         }
        ],
        "ftex": "\\forall \\varepsilon >0\\exists \\delta >0:0<|x-a|<\\delta \\Rightarrow |f(x)-L|<\\varepsilon "
       },
       {
        "t": "Derivadas y tasas de cambio",
        "simple": "La derivada mide lo rápido que cambia algo en un instante. El velocímetro de un coche muestra la derivada de la distancia recorrida respecto al tiempo.",
        "def": "La derivada f′(x) es el límite del cociente [f(x + h) − f(x)]/h cuando h → 0. Geométricamente es la pendiente de la recta tangente. Reglas como la del producto y la de la cadena permiten derivar casi cualquier fórmula.",
        "ex": "Si la posición es s(t) = 5t² metros, la velocidad es s′(t) = 10t; a los 3 segundos va a 30 m/s. La derivada de x² es 2x, y la de sen x es cos x.",
        "f": "f′(x) = lím(h→0) [f(x+h) − f(x)] / h",
        "src": [
         {
          "title": "Wikipedia: Derivative",
          "url": "https://en.wikipedia.org/wiki/Derivative"
         }
        ],
        "ftex": "f'(x)=\\ \\text{lím}(h\\to 0)\\,[f(x+h)-f(x)]/h"
       },
       {
        "t": "Integrales y Teorema Fundamental del Cálculo",
        "simple": "Integrar es sumar muchísimos trocitos diminutos para obtener un total, como calcular el área bajo una curva. El Teorema Fundamental dice que integrar y derivar son operaciones opuestas.",
        "def": "La integral definida ∫ₐᵇ f(x) dx es el límite de sumas de áreas de rectángulos. El Teorema Fundamental del Cálculo, descubierto por Newton y Leibniz en el siglo XVII, afirma que si F′ = f, entonces la integral es F(b) − F(a).",
        "ex": "El área bajo y = x² entre 0 y 3 es [x³/3] de 0 a 3 = 9. Si conoces la velocidad en cada instante, integrándola obtienes la distancia recorrida.",
        "f": "∫ₐᵇ f(x) dx = F(b) − F(a),  con F′ = f",
        "src": [
         {
          "title": "Wikipedia: Integral",
          "url": "https://en.wikipedia.org/wiki/Integral"
         },
         {
          "title": "Wikipedia: Fundamental theorem of calculus",
          "url": "https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus"
         }
        ],
        "ftex": "\\int _{a}^{b}\\,f(x)\\,dx=F(b)-F(a),\\ \\text{con}\\ F'=f"
       },
       {
        "t": "Series de Taylor y Transformada de Fourier (Análisis Armónico)",
        "simple": "Taylor aproxima cualquier curva suave con un polinomio, sumando términos cada vez más finos. Fourier descompone cualquier señal, como un sonido, en una suma de ondas simples, igual que un acorde se separa en notas.",
        "def": "La serie de Taylor de f en a es Σ f⁽ⁿ⁾(a)(x − a)ⁿ / n!. La transformada de Fourier expresa una función como superposición de senos y cosenos de distintas frecuencias. Es la base del procesamiento de audio, imagen y señales.",
        "ex": "eˣ = 1 + x + x²/2! + x³/3! + …, y con x = 1 da e ≈ 2,718. Los formatos MP3 y JPEG usan variantes de Fourier para descartar las frecuencias que apenas se perciben.",
        "f": "f(x) = Σ f⁽ⁿ⁾(a)(x−a)ⁿ/n!   ·   f̂(ξ) = ∫ f(x) e^(−2πixξ) dx",
        "src": [
         {
          "title": "Wikipedia: Taylor series",
          "url": "https://en.wikipedia.org/wiki/Taylor_series"
         },
         {
          "title": "Wikipedia: Fourier transform",
          "url": "https://en.wikipedia.org/wiki/Fourier_transform"
         }
        ],
        "ftex": "f(x)=\\sum \\,f^{(n)}(a)(x-a)^{n}/n! \\qquad \\hat{f}(\\xi )=\\int f(x)\\,e^{-2\\pi ix\\xi }\\,dx"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Por qué es tan asombroso el Teorema Fundamental del Cálculo?",
        "a": "Porque revela que dos problemas aparentemente sin relación —hallar la pendiente tangente (derivar) y medir el área acumulada bajo una curva (integrar)— son operaciones exactamente inversas.",
        "f": "d/dx ∫ₐˣ f(t) dt = f(x)",
        "ftex": "d/dx\\int _{a}^{x}\\,f(t)\\,dt=f(x)"
       },
       {
        "type": "Intuición",
        "q": "¿Qué hace la Transformada de Fourier (Análisis Armónico)?",
        "a": "Toma un «batido» de señal compleja en el tiempo (como un acorde musical o una imagen) y separa la receta exacta de qué frecuencias puras (senos y cosenos) contiene.",
        "f": "f̂(ω) = ∫ f(t) e^(−iωt) dt",
        "ftex": "\\hat{f}(\\omega )=\\int f(t)\\,e^{-i\\omega t}\\,dt"
       },
       {
        "type": "Concepto",
        "q": "¿Para qué sirve la Regla de la Cadena d/dx f(g(x)) = f'(g(x))·g'(x) en Inteligencia Artificial?",
        "a": "Es literalmente el algoritmo de Backpropagation: propaga cuánto influye cada peso de una capa profunda multiplicando las tasas de cambio locales capa tras capa.",
        "f": "∂L/∂w = (∂L/∂y) · (∂y/∂z) · (∂z/∂w)",
        "ftex": "\\partial L/\\partial w=(\\partial L/\\partial y)\\cdot (\\partial y/\\partial z)\\cdot (\\partial z/\\partial w)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si v(t) es la velocidad de un cohete en cada instante t, ¿qué representa físicamente la integral ∫₀¹⁰ v(t) dt?",
      "options": [
       "La aceleración en el segundo 10",
       "La velocidad máxima alcanzada",
       "La pendiente de la velocidad",
       "El desplazamiento neto acumulado entre t = 0 y t = 10"
      ],
      "answer": 3,
      "explain": "Como la velocidad es la derivada de la posición x'(t) = v(t), por el Teorema Fundamental del Cálculo ∫₀¹⁰ v(t) dt = x(10) − x(0)."
     },
     {
      "type": "quiz",
      "q": "¿Qué herramienta matemática permite aproximar funciones suaves cerca de un punto usando un polinomio con sus derivadas sucesivas?",
      "options": [
       "Criba de Eratóstenes",
       "Producto vectorial",
       "Lema de Zorn",
       "Serie de Taylor"
      ],
      "answer": 3,
      "explain": "f(x) ≈ f(a) + f'(a)(x−a) + f''(a)(x−a)²/2! + ... aproxima localmente funciones complicadas mediante polinomios."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Basic Analysis: Introduction to Real Analysis (PDF)",
        "sub": "Jiří Lebl",
        "url": "https://www.jirka.org/ra/realanal.pdf",
        "kind": "doc"
       },
       {
        "title": "Active Calculus",
        "sub": "Matt Boelkins",
        "url": "https://faculty.gvsu.edu/boelkinm/Home/Active_Calculus.html",
        "kind": "doc"
       },
       {
        "title": "Fourier Transform and its Applications (Stanford, PDF)",
        "sub": "Brad Osgood",
        "url": "https://see.stanford.edu/materials/lsoftaee261/book-fall-07.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "df/dx=\\lim _{h\\to 0}\\,(f(x+h)-f(x))/h \\qquad \\int _{a}^{b}\\,f'(x)\\,dx=f(b)-f(a)"
 },
 {
  "slug": "vector-calculus",
  "code": "19",
  "title": "Cálculo Vectorial",
  "en": "Vector Calculus · Gradient, Divergence, Curl & Stokes",
  "formula": "∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)   ·   ∫_∂Ω ω = ∫_Ω dω",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "Lleva el cálculo a 2D, 3D y campos de flechas (viento, gravedad, electromagnetismo): mide hacia dónde sube más rápido una montaña (gradiente ∇f), cuánto fluido brota de un punto (divergencia ∇·F) y cuánto remolino hay (rotacional ∇×F).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Vector Calculus · Gradient, Divergence, Curl &amp; Stokes</i>"
     },
     {
      "type": "formula",
      "text": "∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)   ·   ∫_∂Ω ω = ∫_Ω dω",
      "tex": "\\nabla f=(\\partial f/\\partial x,\\partial f/\\partial y,\\partial f/\\partial z) \\qquad \\int _{\\partial \\Omega }\\,\\omega =\\int _{\\Omega }\\,d\\omega "
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Lleva el cálculo a 2D, 3D y campos de flechas (viento, gravedad, electromagnetismo): mide hacia dónde sube más rápido una montaña (gradiente ∇f), cuánto fluido brota de un punto (divergencia ∇·F) y cuánto remolino hay (rotacional ∇×F)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "rB83DpBJQsE",
        "title": "Divergence and curl: The language of Maxwell's equations and fluid flow",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Las 4 ecuaciones de Maxwell del electromagnetismo (luz, radio, Wi-Fi), la mecánica de fluidos y el descenso del gradiente en ML se escriben en cálculo vectorial."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "math-physics",
        "title": "Física Matemática y Química Matemática"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Derivadas parciales y vector Gradiente (∇f)",
        "simple": "Si estás en una montaña, el gradiente es una flecha que apunta hacia donde la cuesta sube más rápido. Su tamaño dice lo empinada que está.",
        "def": "La derivada parcial ∂f/∂x mide cómo cambia f si solo se mueve x. El gradiente ∇f = (∂f/∂x, ∂f/∂y, …) reúne todas las parciales y apunta en la dirección de máximo crecimiento; es perpendicular a las curvas de nivel.",
        "ex": "Para f(x, y) = x² + y² (un cuenco), ∇f = (2x, 2y): en el punto (1, 2) apunta hacia (2, 4), alejándose del fondo. El descenso de gradiente de las redes neuronales se mueve en la dirección −∇f.",
        "f": "∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)",
        "src": [
         {
          "title": "Wikipedia: Partial derivative",
          "url": "https://en.wikipedia.org/wiki/Partial_derivative"
         },
         {
          "title": "Wikipedia: Gradient",
          "url": "https://en.wikipedia.org/wiki/Gradient"
         }
        ],
        "ftex": "\\nabla f=(\\partial f/\\partial x,\\partial f/\\partial y,\\partial f/\\partial z)"
       },
       {
        "t": "Divergencia (fuentes/sumideros) y Rotacional (vórtices)",
        "simple": "Imagina el agua de una piscina. La divergencia dice si en un punto sale agua (un grifo) o entra (un desagüe). El rotacional dice si el agua gira en ese punto, como un remolino.",
        "def": "Para un campo vectorial F, la divergencia ∇·F es un número que mide el flujo neto que sale de un punto. El rotacional ∇×F es un vector que mide la rotación local. Ambos aparecen en las ecuaciones de Maxwell del electromagnetismo.",
        "ex": "F = (x, y) tiene divergencia 2: todo sale del origen, como una fuente. F = (−y, x) tiene divergencia 0 y rotacional (0, 0, 2): gira como un remolino.",
        "f": "∇·F = ∂Fₓ/∂x + ∂F_y/∂y + ∂F_z/∂z   ·   ∇×F",
        "src": [
         {
          "title": "Wikipedia: Divergence",
          "url": "https://en.wikipedia.org/wiki/Divergence"
         },
         {
          "title": "Wikipedia: Curl (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Curl_(mathematics)"
         }
        ],
        "ftex": "\\nabla \\cdot F=\\partial F_{x}/\\partial x+\\partial F_{y}/\\partial y+\\partial F_{z}/\\partial z \\qquad \\nabla \\times F"
       },
       {
        "t": "Integrales de línea y de superficie",
        "simple": "Una integral de línea suma algo a lo largo de un camino, como el trabajo que hace el viento sobre un ciclista durante su ruta. Una de superficie suma algo sobre una sábana, como el agua que atraviesa una red.",
        "def": "La integral de línea ∫_C F·dr suma la componente de F a lo largo de la curva C (trabajo). La integral de superficie ∬_S F·n dS mide el flujo de F a través de la superficie S.",
        "ex": "El trabajo de la gravedad al bajar una montaña no depende del camino, solo de la altura inicial y final, porque la gravedad es un campo conservativo.",
        "f": "W = ∫_C F·dr   ·   Φ = ∬_S F·n dS",
        "src": [
         {
          "title": "Wikipedia: Line integral",
          "url": "https://en.wikipedia.org/wiki/Line_integral"
         },
         {
          "title": "Wikipedia: Surface integral",
          "url": "https://en.wikipedia.org/wiki/Surface_integral"
         }
        ],
        "ftex": "W=\\int _{C}\\,F\\cdot dr \\qquad \\Phi =\\iint _{S}\\,F\\cdot n\\,dS"
       },
       {
        "t": "Teoremas de Green, Gauss (Divergencia) y Stokes generalizado",
        "simple": "Todos dicen lo mismo con distinto disfraz: lo que pasa en el borde de una región es igual a la suma de lo que pasa dentro. Para saber cuánta agua sale de una caja, basta mirar sus paredes.",
        "def": "Green relaciona una integral de línea en el borde de una región plana con una doble integral dentro. Gauss iguala el flujo por una superficie cerrada a la integral de la divergencia en su interior. Stokes generalizado los unifica todos, junto con el Teorema Fundamental del Cálculo: ∫_∂Ω ω = ∫_Ω dω.",
        "ex": "La ley de Gauss del electromagnetismo, que relaciona el flujo eléctrico con la carga encerrada, es el teorema de la divergencia aplicado al campo eléctrico.",
        "f": "∫_∂Ω ω = ∫_Ω dω",
        "src": [
         {
          "title": "Wikipedia: Divergence theorem",
          "url": "https://en.wikipedia.org/wiki/Divergence_theorem"
         },
         {
          "title": "Wikipedia: Generalized Stokes theorem",
          "url": "https://en.wikipedia.org/wiki/Generalized_Stokes_theorem"
         }
        ],
        "ftex": "\\int _{\\partial \\Omega }\\,\\omega =\\int _{\\Omega }\\,d\\omega "
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Hacia dónde apunta siempre el vector Gradiente ∇f(x, y)?",
        "a": "Apunta en la dirección de MÁXIMO crecimiento de la función f, y es perpendicular a las curvas de nivel. Por eso en Machine Learning caminamos hacia −∇L para bajar el error lo más rápido posible.",
        "f": "w_{nuevo} = w − η ∇L(w)",
        "ftex": "w_{\\mathrm{nuevo}}=w-\\eta \\,\\nabla L(w)"
       },
       {
        "type": "Concepto",
        "q": "¿Qué miden intuitivamente la Divergencia (∇·F) y el Rotacional (∇×F) de un fluido?",
        "a": "La Divergencia mide cuánto se expande o escapa fluido desde un punto (fuente &gt; 0, sumidero &lt; 0); el Rotacional mide cuánto giraría una ruedecita de paletas puesta en ese punto.",
        "f": "div F = ∇ · F   ·   rot F = ∇ × F",
        "ftex": "\\text{div}\\ F=\\nabla \\cdot F \\qquad \\text{rot}\\ F=\\nabla \\times F"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué unifica el Teorema de Stokes generalizado ∫_Ω dω = ∫_∂Ω ω?",
        "a": "Unifica el Teorema Fundamental del Cálculo, Green, Stokes clásico y Divergencia de Gauss: sumar el cambio microscópico dentro de una región equivale a medir el flujo en su frontera.",
        "f": "Interior (dω)  ⇔  Frontera (∂Ω)",
        "ftex": "\\text{Interior}\\ (d\\omega )\\Leftrightarrow \\ \\text{Frontera}\\ (\\partial \\Omega )"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si estás entrenando una red neuronal minimizando la función de pérdida L(w) y calculas el gradiente ∇L(w), ¿en qué dirección debes mover los pesos w?",
      "options": [
       "En la dirección +∇L(w)",
       "Perpendicular a ∇L(w) para mantener constante la pérdida",
       "En la dirección opuesta −∇L(w), que es la de máximo descenso local",
       "Hacia donde el rotacional sea máximo"
      ],
      "answer": 2,
      "explain": "Como +∇L apunta cuesta arriba con máxima pendiente, −∇L apunta directamente cuesta abajo."
     },
     {
      "type": "quiz",
      "q": "Si un fluido incompresible (como el agua) no tiene fuentes ni sumideros en una región, ¿cuánto vale su divergencia ∇ · v?",
      "options": [
       "1",
       "Infinito",
       "Igual a su velocidad",
       "0 en todo punto"
      ],
      "answer": 3,
      "explain": "Todo lo que entra en un volumen infinitesimal sale en igual cantidad, de modo que ∇ · v = 0."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Multivariable Calculus (Georgia Tech)",
        "sub": "G. Cain, J. Herod",
        "url": "https://people.math.gatech.edu/%7Ecain/notes/calculus.html",
        "kind": "doc"
       },
       {
        "title": "The Calculus of Functions of Several Variables",
        "sub": "Dan Sloughter",
        "url": "https://www.synechism.org/wp/the-calculus-of-functions-of-several-variables/",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\nabla f=(\\partial f/\\partial x,\\partial f/\\partial y,\\partial f/\\partial z) \\qquad \\int _{\\partial \\Omega }\\,\\omega =\\int _{\\Omega }\\,d\\omega "
 },
 {
  "slug": "diff-equations",
  "code": "20",
  "title": "Ecuaciones Diferenciales (EDO y EDP)",
  "en": "Differential Equations · ODEs & PDEs",
  "formula": "dy/dt = k y   ·   ∂u/∂t = α ∇²u   ·   ∂²u/∂t² = c² ∇²u",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "En vez de buscar un número desconocido x, aquí la incógnita es una FUNCIÓN entera (una trayectoria o campo) sabiendo cómo se relaciona su estado actual con su velocidad o curvatura de cambio.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Differential Equations · ODEs &amp; PDEs</i>"
     },
     {
      "type": "formula",
      "text": "dy/dt = k y   ·   ∂u/∂t = α ∇²u   ·   ∂²u/∂t² = c² ∇²u",
      "tex": "dy/dt=k\\,y \\qquad \\partial u/\\partial t=\\alpha \\,\\nabla ^{2}u \\qquad \\partial ^{2}u/\\partial t^{2}=c^{2}\\,\\nabla ^{2}u"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "En vez de buscar un número desconocido x, aquí la incógnita es una FUNCIÓN entera (una trayectoria o campo) sabiendo cómo se relaciona su estado actual con su velocidad o curvatura de cambio."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 30,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "p_di4Zn4wz4",
        "title": "Differential equations, a tourist's guide | DE1",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "ly4S0oi3Yz8",
        "title": "But what is a partial differential equation? | DE2",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "r6sGWTCMz2k",
        "title": "But what is a Fourier series? Heat flow to circles | DE4",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Las leyes de la naturaleza se escriben como EDOs y EDPs: órbitas planetarias, circuitos eléctricos, difusión del calor, ondas acústicas, Schrödinger, Navier-Stokes y Black-Scholes."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       },
       {
        "slug": "dynamical-chaos",
        "title": "Sistemas Dinámicos y Teoría del Caos"
       },
       {
        "slug": "math-physics",
        "title": "Física Matemática y Química Matemática"
       },
       {
        "slug": "numerical-signal",
        "title": "Análisis Numérico y Procesamiento de Señales"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Ecuaciones Diferenciales Ordinarias (EDO / ODE): 1 variable temporal",
        "simple": "Una ecuación diferencial no te da el número que buscas, sino una regla de cómo cambia. Por ejemplo: «la población crece más rápido cuanto más grande es». Resolverla es encontrar la historia completa a partir de esa regla.",
        "def": "Una EDO relaciona una función de una variable con sus derivadas. Con una condición inicial, el teorema de Picard-Lindelöf garantiza, bajo condiciones razonables, que existe una única solución.",
        "ex": "y′ = ky describe crecimiento o decaimiento exponencial: y(t) = y₀e^(kt). Se usa para poblaciones, interés compuesto y desintegración radiactiva. El carbono-14 tiene una vida media de unos 5.730 años.",
        "f": "dy/dt = k·y  ⇒  y(t) = y₀ e^(kt)",
        "src": [
         {
          "title": "Wikipedia: Ordinary differential equation",
          "url": "https://en.wikipedia.org/wiki/Ordinary_differential_equation"
         },
         {
          "title": "Wikipedia: Exponential growth",
          "url": "https://en.wikipedia.org/wiki/Exponential_growth"
         }
        ],
        "ftex": "dy/dt=k\\cdot y\\Rightarrow y(t)=y_{0}\\,e^{kt}"
       },
       {
        "t": "Sistemas lineales y estabilidad",
        "simple": "Cuando varias cosas cambian a la vez y se afectan entre sí, se usa un sistema de ecuaciones. La estabilidad responde a si, al darle un empujoncito, el sistema vuelve a su sitio o se descontrola.",
        "def": "Un sistema lineal x′ = Ax se resuelve con los autovalores de A. Si todos tienen parte real negativa, el equilibrio es estable: las soluciones vuelven a él. Si alguno tiene parte real positiva, es inestable.",
        "ex": "Un péndulo con rozamiento vuelve al reposo (estable). Un lápiz en equilibrio sobre su punta cae ante el menor soplo (inestable).",
        "f": "x′ = Ax   ·   estable ⇔ Re(λᵢ) &lt; 0 para todo i",
        "src": [
         {
          "title": "Wikipedia: Linear system",
          "url": "https://en.wikipedia.org/wiki/Linear_system"
         },
         {
          "title": "Wikipedia: Stability theory",
          "url": "https://en.wikipedia.org/wiki/Stability_theory"
         }
        ],
        "ftex": "x'=Ax \\qquad \\text{estable}\\ \\Leftrightarrow \\operatorname{Re} (\\lambda _{i})<0\\ \\text{para todo}\\ i"
       },
       {
        "t": "Ecuaciones en Derivadas Parciales (EDP / PDE): calor, onda, Laplace",
        "simple": "Cuando algo cambia en el tiempo y también en el espacio, como el calor que se reparte por una barra o una ola que avanza, se usan ecuaciones en derivadas parciales.",
        "def": "Las EDP involucran derivadas respecto a varias variables. Las tres clásicas son la del calor (difusión), la de onda (propagación) y la de Laplace (equilibrio). Describen fenómenos como la conducción térmica, el sonido, la luz y la electrostática.",
        "ex": "La ecuación del calor explica por qué una sartén se calienta primero cerca del fuego y luego se uniformiza. Fourier inventó sus series en 1822 precisamente para resolverla.",
        "f": "Calor: uₜ = α∇²u   ·   Onda: uₜₜ = c²∇²u   ·   Laplace: ∇²u = 0",
        "src": [
         {
          "title": "Wikipedia: Partial differential equation",
          "url": "https://en.wikipedia.org/wiki/Partial_differential_equation"
         },
         {
          "title": "Wikipedia: Heat equation",
          "url": "https://en.wikipedia.org/wiki/Heat_equation"
         }
        ],
        "ftex": "\\text{Calor}:u_{t}=\\alpha \\nabla ^{2}u \\qquad \\text{Onda}:u_{tt}=c^{2}\\nabla ^{2}u \\qquad \\text{Laplace}:\\nabla ^{2}u=0"
       },
       {
        "t": "Métodos analíticos vs numéricos",
        "simple": "Algunas ecuaciones se resuelven con una fórmula exacta, pero la mayoría no. Entonces el ordenador las resuelve paso a paso, avanzando un poquito cada vez, como quien camina siguiendo una brújula.",
        "def": "Los métodos analíticos dan soluciones cerradas (separación de variables, transformadas). Los numéricos aproximan la solución: el método de Euler avanza en línea recta durante un paso h; Runge-Kutta de orden 4 es mucho más preciso con el mismo paso.",
        "ex": "Para y′ = y con y(0) = 1 y paso h = 0,1, Euler da y(1) ≈ 2,594, mientras que el valor exacto es e ≈ 2,718. Con pasos más pequeños el error disminuye.",
        "f": "Euler: yₙ₊₁ = yₙ + h·f(tₙ, yₙ)",
        "src": [
         {
          "title": "Wikipedia: Euler method",
          "url": "https://en.wikipedia.org/wiki/Euler_method"
         },
         {
          "title": "Wikipedia: Runge–Kutta methods",
          "url": "https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods"
         }
        ],
        "ftex": "\\text{Euler}:y_{n+1}=y_{n}+h\\cdot f(t_{n},y_{n})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué función resuelve dy/dt = k·y (la velocidad de crecimiento es proporcional al tamaño actual)?",
        "a": "La función exponencial y(t) = y₀ · e^(kt). Aparece en interés compuesto continuo, desintegración radiactiva (k &lt; 0) y crecimiento poblacional inicial.",
        "f": "dy/dt = k y   ⇒   y(t) = y₀ e^(kt)",
        "ftex": "dy/dt=k\\,y\\Rightarrow y(t)=y_{0}\\,e^{kt}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué diferencia una EDO (ODE) de una EDP (PDE)?",
        "a": "Una EDO depende de una sola variable independiente (usualmente el tiempo t); una EDP involucra derivadas parciales respecto a varias variables simultáneas (tiempo t y espacio x, y, z).",
        "f": "EDO: x'' + ω²x = 0  ·  EDP: ∂u/∂t = α ∂²u/∂x²",
        "ftex": "\\mathrm{EDO}:x''+\\omega ^{2}x=0 \\qquad \\mathrm{EDP}:\\partial u/\\partial t=\\alpha \\,\\partial ^{2}u/\\partial x^{2}"
       },
       {
        "type": "Intuición",
        "q": "¿Por qué en la ecuación del calor ∂u/∂t = α ∂²u/∂x² aparece la segunda derivada espacial?",
        "a": "Porque la segunda derivada mide la concavidad: si un punto está más frío que el promedio de sus vecinos (curva cóncava hacia arriba, u_xx &gt; 0), su temperatura sube (u_t &gt; 0).",
        "f": "El calor suaviza picos y valles hacia el promedio",
        "ftex": "\\text{El calor suaviza picos y valles hacia el promedio}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si una sustancia radiactiva se desintegra con tasa proporcional a la cantidad presente (dm/dt = −λm), ¿cómo decae su masa en el tiempo?",
      "options": [
       "Exponencialmente: m(t) = m₀ e^(−λt)",
       "En línea recta hasta tocar cero en tiempo finito",
       "Como una parábola cuadrática",
       "Oscilando con función seno"
      ],
      "answer": 0,
      "explain": "La única familia de funciones cuya derivada es múltiplo constante de sí misma es la exponencial m₀ e^(−λt)."
     },
     {
      "type": "quiz",
      "q": "¿Qué tipo de ecuación es ∂²u/∂t² = c² ∂²u/∂x², que modela una cuerda de guitarra vibrando?",
      "options": [
       "Una ecuación algebraica de segundo grado",
       "Una congruencia modular",
       "Una ecuación diferencial ordinaria de primer orden",
       "Una Ecuación en Derivadas Parciales (EDP de onda)"
      ],
      "answer": 3,
      "explain": "Relaciona derivadas parciales respecto al tiempo t y a la posición x simultáneamente: es la ecuación clásica de ondas."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Notes on Diffy Qs: Differential Equations for Engineers",
        "sub": "Jiří Lebl",
        "url": "https://www.jirka.org/diffyqs/",
        "kind": "doc"
       },
       {
        "title": "ODEs and Dynamical Systems (PDF)",
        "sub": "Gerald Teschl",
        "url": "https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf",
        "kind": "doc"
       },
       {
        "title": "Notes on Partial Differential Equations (PDF)",
        "sub": "John K. Hunter (UC Davis)",
        "url": "https://www.math.ucdavis.edu/~hunter/pdes/pde_notes.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "dy/dt=k\\,y \\qquad \\partial u/\\partial t=\\alpha \\,\\nabla ^{2}u \\qquad \\partial ^{2}u/\\partial t^{2}=c^{2}\\,\\nabla ^{2}u"
 },
 {
  "slug": "dynamical-chaos",
  "code": "21",
  "title": "Sistemas Dinámicos y Teoría del Caos",
  "en": "Dynamical Systems, Fluid Flow, Ecosystems & Chaos Theory",
  "formula": "dx/dt = f(x)   ·   |δx(t)| ≈ |δx(0)| e^(λt)   (λ > 0)",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "En lugar de buscar una fórmula exacta (casi siempre imposible en sistemas no lineales como el clima, fluidos o depredador-presa), estudia la geometría cualitativa del espacio de estados: equilibrios, ciclos límite y el Caos determinista.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Dynamical Systems, Fluid Flow, Ecosystems &amp; Chaos Theory</i>"
     },
     {
      "type": "formula",
      "text": "dx/dt = f(x)   ·   |δx(t)| ≈ |δx(0)| e^(λt)   (λ &gt; 0)",
      "tex": "dx/dt=f(x) \\qquad |\\delta x(t)|\\approx |\\delta x(0)|\\,e^{\\lambda t}\\,(\\lambda >0)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "En lugar de buscar una fórmula exacta (casi siempre imposible en sistemas no lineales como el clima, fluidos o depredador-presa), estudia la geometría cualitativa del espacio de estados: equilibrios, ciclos límite y el Caos determinista."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "fDek6cYijxI",
        "title": "Chaos: The Science of the Butterfly Effect",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       },
       {
        "id": "ovJcsL7vyrk",
        "title": "This equation will change how you see the world (Logistic Map)",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Explica por qué el pronóstico meteorológico exacto tiene un horizonte límite (~2 semanas), cómo oscilan los ecosistemas y cómo fluye la turbulencia."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "fractal-geometry",
        "title": "Geometría Fractal"
       },
       {
        "slug": "biomathematics",
        "title": "Biomatemáticas"
       },
       {
        "slug": "control-theory",
        "title": "Teoría de Control e Ingeniería"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Espacio de fases, puntos fijos y bifurcaciones",
        "simple": "El espacio de fases es un mapa donde cada punto es un estado posible del sistema, por ejemplo la posición y la velocidad de un péndulo. Una bifurcación es el momento en que, al girar un poco una perilla, el comportamiento cambia de golpe.",
        "def": "El espacio de fases representa todos los estados de un sistema dinámico; su evolución dibuja trayectorias. Un punto fijo es un estado que no cambia. Una bifurcación es un cambio cualitativo, como la aparición de oscilaciones, al variar un parámetro.",
        "ex": "En el mapa logístico xₙ₊₁ = r·xₙ(1 − xₙ), al subir r el sistema pasa de un equilibrio a oscilar entre 2, luego 4, luego 8 valores, y hacia r ≈ 3,57 se vuelve caótico.",
        "f": "xₙ₊₁ = r·xₙ(1 − xₙ)",
        "src": [
         {
          "title": "Wikipedia: Phase space",
          "url": "https://en.wikipedia.org/wiki/Phase_space"
         },
         {
          "title": "Wikipedia: Bifurcation theory",
          "url": "https://en.wikipedia.org/wiki/Bifurcation_theory"
         },
         {
          "title": "Wikipedia: Logistic map",
          "url": "https://en.wikipedia.org/wiki/Logistic_map"
         }
        ],
        "ftex": "x_{n+1}=r\\cdot x_{n}(1-x_{n})"
       },
       {
        "t": "Ecosistemas: ecuaciones depredador-presa (Lotka-Volterra)",
        "simple": "Si hay muchos conejos, los zorros comen bien y se multiplican; luego quedan pocos conejos y los zorros pasan hambre; entonces los conejos se recuperan… Las dos poblaciones suben y bajan en ciclos.",
        "def": "Las ecuaciones de Lotka-Volterra (años 1920) modelan presas x y depredadores y: las presas crecen solas y mueren al ser cazadas; los depredadores crecen al comer y mueren sin comida. Las soluciones son ciclos cerrados alrededor de un equilibrio.",
        "ex": "Los registros de pieles de linces y liebres de la Compañía de la Bahía de Hudson muestran ciclos de unos 10 años, un ejemplo clásico de este comportamiento.",
        "f": "x′ = αx − βxy   ·   y′ = δxy − γy",
        "src": [
         {
          "title": "Wikipedia: Lotka–Volterra equations",
          "url": "https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations"
         }
        ],
        "ftex": "x'=\\alpha x-\\beta xy \\qquad y'=\\delta xy-\\gamma y"
       },
       {
        "t": "Flujo de fluidos (Navier-Stokes)",
        "simple": "Las ecuaciones de Navier-Stokes describen cómo se mueven el agua, el aire o el humo. Se usan para diseñar aviones y predecir el tiempo, pero nadie ha demostrado que sus soluciones siempre se comporten bien.",
        "def": "Son EDP que expresan la conservación del momento en un fluido viscoso, a partir de la presión, la viscosidad y las fuerzas externas. Demostrar si en 3D siempre existen soluciones suaves es uno de los siete Problemas del Milenio, con un premio de un millón de dólares.",
        "ex": "Explican por qué se forma turbulencia en el humo de una vela o tras un avión. La predicción del tiempo resuelve versiones numéricas de estas ecuaciones con superordenadores.",
        "f": "ρ(∂u/∂t + u·∇u) = −∇p + μ∇²u + f",
        "src": [
         {
          "title": "Wikipedia: Navier–Stokes equations",
          "url": "https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations"
         },
         {
          "title": "Clay Mathematics Institute: Navier–Stokes Equation",
          "url": "https://www.claymath.org/millennium/navier-stokes-equation/"
         }
        ],
        "ftex": "\\rho (\\partial u/\\partial t+u\\cdot \\nabla u)=-\\nabla p+\\mu \\nabla ^{2}u+f"
       },
       {
        "t": "Efecto Mariposa, exponentes de Lyapunov y atractores extraños (Lorenz)",
        "simple": "En un sistema caótico, un cambio diminuto al principio provoca resultados totalmente distintos al final. Por eso no se puede predecir el tiempo con exactitud más allá de unos días.",
        "def": "Edward Lorenz descubrió en 1963, simulando la convección atmosférica, que su sistema era extremadamente sensible a las condiciones iniciales. El exponente de Lyapunov mide lo rápido que se separan dos trayectorias cercanas; si es positivo hay caos. Las trayectorias quedan atrapadas en un «atractor extraño» de forma fractal.",
        "ex": "Lorenz reinició una simulación con un dato redondeado de 0,506127 a 0,506 y obtuvo un pronóstico completamente distinto. Su atractor tiene forma de alas de mariposa.",
        "f": "x′ = σ(y − x)   ·   y′ = x(ρ − z) − y   ·   z′ = xy − βz",
        "src": [
         {
          "title": "Wikipedia: Butterfly effect",
          "url": "https://en.wikipedia.org/wiki/Butterfly_effect"
         },
         {
          "title": "Wikipedia: Lorenz system",
          "url": "https://en.wikipedia.org/wiki/Lorenz_system"
         },
         {
          "title": "Wikipedia: Lyapunov exponent",
          "url": "https://en.wikipedia.org/wiki/Lyapunov_exponent"
         }
        ],
        "ftex": "x'=\\sigma (y-x) \\qquad y'=x(\\rho -z)-y \\qquad z'=xy-\\beta z"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Es lo mismo «Caos» que «azar aleatorio»?",
        "a": "¡No! Un sistema caótico (como el péndulo doble o el sistema de Lorenz) es 100% DETERMINISTA (sin dados), pero tan sensible a las condiciones iniciales que cualquier error microscópico crece exponencialmente.",
        "f": "Determinista + Sensibilidad exponencial = Caos",
        "ftex": "\\text{Determinista}\\ +\\ \\text{Sensibilidad exponencial}\\ =\\ \\text{Caos}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué es el «Efecto Mariposa» medido matemáticamente?",
        "a": "Es tener un exponente de Lyapunov positivo (λ &gt; 0): dos estados iniciales casi idénticos se separan a ritmo e^(λt), haciendo impredecible el largo plazo aunque conozcas la ecuación exacta.",
        "f": "||δ(t)|| ≈ ||δ(0)|| e^(λt),   λ &gt; 0",
        "ftex": "||\\delta (t)||\\approx ||\\delta (0)||\\,e^{\\lambda t},\\lambda >0"
       },
       {
        "type": "Conexión",
        "q": "¿Qué es un «Atractor Extraño» (como la mariposa de Lorenz)?",
        "a": "Una región acotada del espacio de fases hacia la que convergen las trayectorias del sistema sin repetirse jamás exactamente, formando una estructura de geometría fractal.",
        "f": "Acotado + aperiódico + dimensión fractal",
        "ftex": "\\text{Acotado}\\ +\\ \\text{aperiódico}\\ +\\ \\text{dimensión fractal}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Por qué la atmósfera es impredecible con exactitud a meses vista aunque siga leyes físicas deterministas?",
      "options": [
       "Por sensibilidad extrema a condiciones iniciales (caos determinista): errores minúsculos de medición se amplifican exponencialmente",
       "Porque las nubes no obedecen ecuaciones diferenciales",
       "Porque no conocemos la gravedad terrestre",
       "Porque la temperatura solo toma números enteros"
      ],
      "answer": 0,
      "explain": "Edward Lorenz descubrió en 1963 que redondear el sexto decimal cambiaba por completo la evolución meteorológica simulada tras pocos días."
     },
     {
      "type": "quiz",
      "q": "En el modelo depredador-presa de Lotka-Volterra (conejos y zorros en la sección Ecosystems del mapa), ¿qué comportamiento típico emerge?",
      "options": [
       "Oscilaciones periódicas desfasadas: suben las presas, luego suben los depredadores, bajan las presas y caen los depredadores",
       "Ambos crecen hasta el infinito en línea recta",
       "Siempre se extinguen en 1 segundo",
       "Las poblaciones permanecen fijas cualesquiera que sean los valores iniciales"
      ],
      "answer": 0,
      "explain": "En el espacio de fases (presas vs depredadores) las trayectorias describen órbitas cerradas alrededor del punto de coexistencia."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Ordinary Differential Equations and Dynamical Systems (PDF)",
        "sub": "Gerald Teschl",
        "url": "https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf",
        "kind": "doc"
       },
       {
        "title": "Difference Equations to Differential Equations",
        "sub": "Dan Sloughter",
        "url": "https://www.synechism.org/wp/difference-equations-to-differential-equations/",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "dx/dt=f(x) \\qquad |\\delta x(t)|\\approx |\\delta x(0)|\\,e^{\\lambda t}\\,(\\lambda >0)"
 },
 {
  "slug": "complex-analysis",
  "code": "22",
  "title": "Análisis Complejo y Funcional",
  "en": "Complex Analysis & Functional Analysis",
  "formula": "∮_γ f(z) dz = 2πi ∑ Res(f, aₖ)   ·   Espacios de Hilbert ℋ",
  "category": "Matemática Pura",
  "level": "Etapa III · Pura II",
  "color": "#3b86c8",
  "status": "disponible",
  "summary": "El Análisis Complejo hace cálculo con funciones de variable compleja f(z): exigir derivabilidad en todas las direcciones del plano complejo es tan restrictivo que las funciones holomorfas resultan casi «mágicas» (infinitamente derivables y conformes). El Análisis Funcional trata funciones enteras como vectores en espacios de dimensión infinita.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Complex Analysis &amp; Functional Analysis</i>"
     },
     {
      "type": "formula",
      "text": "∮_γ f(z) dz = 2πi ∑ Res(f, aₖ)   ·   Espacios de Hilbert ℋ",
      "tex": "\\oint _{\\gamma }\\,f(z)\\,dz=2\\pi i\\sum \\operatorname{Res} (f,a_{k}) \\qquad \\text{Espacios de Hilbert}\\ \\mathcal{H}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "El Análisis Complejo hace cálculo con funciones de variable compleja f(z): exigir derivabilidad en todas las direcciones del plano complejo es tan restrictivo que las funciones holomorfas resultan casi «mágicas» (infinitamente derivables y conformes). El Análisis Funcional trata funciones enteras como vectores en espacios de dimensión infinita."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "LqbZpur38nw",
        "title": "Beyond the Mandelbrot set: Intro to holomorphic dynamics",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Resuelve integrales reales imposibles mediante residuos, diseña perfiles aerodinámicos de alas (mapeos conformes) y el Análisis Funcional (espacios de Hilbert) es el marco matemático exacto de la Mecánica Cuántica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "number-systems",
        "title": "Sistemas Numéricos: ℕ hasta Octoniones"
       },
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "number-theory",
        "title": "Teoría de Números y Primos"
       },
       {
        "slug": "fractal-geometry",
        "title": "Geometría Fractal"
       },
       {
        "slug": "math-physics",
        "title": "Física Matemática y Química Matemática"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Ecuaciones de Cauchy-Riemann y funciones holomorfas",
        "simple": "Derivar con números complejos es mucho más exigente que con números normales. Las funciones que lo cumplen, llamadas holomorfas, resultan ser extraordinariamente «suaves» y predecibles.",
        "def": "Una función f = u + iv es holomorfa si es derivable en sentido complejo, lo que equivale a cumplir las ecuaciones de Cauchy-Riemann. Una función holomorfa es infinitamente derivable y coincide con su serie de Taylor.",
        "ex": "f(z) = z² = (x² − y²) + i(2xy) cumple ∂u/∂x = 2x = ∂v/∂y y ∂u/∂y = −2y = −∂v/∂x, así que es holomorfa. f(z) = z̄ (el conjugado) no lo es.",
        "f": "∂u/∂x = ∂v/∂y   ·   ∂u/∂y = −∂v/∂x",
        "src": [
         {
          "title": "Wikipedia: Cauchy–Riemann equations",
          "url": "https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations"
         },
         {
          "title": "Wikipedia: Holomorphic function",
          "url": "https://en.wikipedia.org/wiki/Holomorphic_function"
         }
        ],
        "ftex": "\\partial u/\\partial x=\\partial v/\\partial y \\qquad \\partial u/\\partial y=-\\partial v/\\partial x"
       },
       {
        "t": "Mapeos conformes (preservan ángulos)",
        "simple": "Un mapeo conforme deforma una figura, la estira o la curva, pero mantiene exactamente los ángulos de las esquinas. Es como un mapa que deforma los tamaños pero no las formas pequeñas.",
        "def": "Una función holomorfa con derivada no nula conserva los ángulos entre curvas. El teorema de Riemann afirma que toda región simplemente conexa del plano, distinta del plano entero, se puede transformar conformemente en el disco unidad.",
        "ex": "La proyección de Mercator es conforme: conserva los ángulos, por eso sirve para navegar, pero exagera mucho los tamaños cerca de los polos (Groenlandia parece tan grande como África). Joukowski usó estos mapeos para diseñar perfiles de alas.",
        "f": "f′(z) ≠ 0  ⇒  f conserva ángulos",
        "src": [
         {
          "title": "Wikipedia: Conformal map",
          "url": "https://en.wikipedia.org/wiki/Conformal_map"
         },
         {
          "title": "Wikipedia: Riemann mapping theorem",
          "url": "https://en.wikipedia.org/wiki/Riemann_mapping_theorem"
         }
        ],
        "ftex": "f'(z)\\ne 0\\Rightarrow f\\ \\text{conserva ángulos}"
       },
       {
        "t": "Fórmula integral de Cauchy y Teorema de los Residuos",
        "simple": "Con una función holomorfa, si conoces sus valores en un círculo, conoces todos sus valores dentro. Y con el Teorema de los Residuos se calculan integrales muy difíciles mirando solo unos pocos puntos especiales.",
        "def": "La fórmula integral de Cauchy da el valor de f en un punto interior a partir de una integral sobre el borde. El teorema de los residuos calcula ∮ f dz como 2πi por la suma de los residuos de f en sus singularidades interiores.",
        "ex": "Con residuos se calcula ∫ dx/(1 + x²) sobre toda la recta real = π mirando solo el polo en z = i. Se usa en física y en ingeniería para invertir transformadas de Laplace.",
        "f": "f(a) = (1/2πi) ∮ f(z)/(z − a) dz   ·   ∮ f dz = 2πi Σ Res",
        "src": [
         {
          "title": "Wikipedia: Cauchy's integral formula",
          "url": "https://en.wikipedia.org/wiki/Cauchy%27s_integral_formula"
         },
         {
          "title": "Wikipedia: Residue theorem",
          "url": "https://en.wikipedia.org/wiki/Residue_theorem"
         }
        ],
        "ftex": "f(a)=(1/2\\pi i)\\oint f(z)/(z-a)\\,dz \\qquad \\oint f\\,dz=2\\pi i\\,\\sum \\,\\operatorname{Res} "
       },
       {
        "t": "Análisis Funcional: espacios de Banach y de Hilbert",
        "simple": "El análisis funcional trata a las funciones como si fueran puntos o flechas en un espacio con infinitas dimensiones. Así se puede usar geometría para estudiar funciones.",
        "def": "Un espacio de Banach es un espacio vectorial normado completo. Un espacio de Hilbert es un espacio de Banach cuya norma viene de un producto interior, lo que permite hablar de ángulos y proyecciones. Son el marco de la mecánica cuántica y de las series de Fourier.",
        "ex": "L²[0, 2π], las funciones de cuadrado integrable, es un espacio de Hilbert: las funciones sen(nx) y cos(nx) son «direcciones perpendiculares», y la serie de Fourier es como dar las coordenadas de una función en esa base.",
        "f": "⟨f, g⟩ = ∫ f(x) g(x)* dx   ·   ‖f‖ = √⟨f, f⟩",
        "src": [
         {
          "title": "Wikipedia: Banach space",
          "url": "https://en.wikipedia.org/wiki/Banach_space"
         },
         {
          "title": "Wikipedia: Hilbert space",
          "url": "https://en.wikipedia.org/wiki/Hilbert_space"
         }
        ],
        "ftex": "\\langle f,g\\rangle =\\int f(x)\\,g(x)*dx \\qquad \\| f\\| =\\sqrt{}\\langle f,f\\rangle "
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Qué milagro ocurre si una función compleja f(z) es derivable solo UNA vez en un abierto (holomorfa)?",
        "a": "Automáticamente es derivable INFINITAS veces y es igual a su serie de Taylor localmente. En variable real esto es falso (existen funciones derivables una vez pero no dos).",
        "f": "f derivable en ℂ una vez ⇒ f ∈ C^∞ y analítica",
        "ftex": "f\\ \\text{derivable en}\\ \\mathbb{C}\\ \\text{una vez}\\ \\Rightarrow f\\in C^{\\infty }\\ \\text{y analítica}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué es un mapeo conforme (la cuadrícula coloreada de Complex Analysis en el mapa)?",
        "a": "Una transformación compleja con derivada no nula que curva las líneas pero preserva exactamente los ÁNGULOS locales con los que se cruzan.",
        "f": "f'(z₀) ≠ 0  ⇒  preserva ángulos en z₀",
        "ftex": "f'(z_{0})\\ne 0\\Rightarrow \\ \\text{preserva ángulos en}\\ z_{0}"
       },
       {
        "type": "Concepto",
        "q": "¿Qué idea central aporta el Análisis Funcional (espacios de Hilbert)?",
        "a": "Tratar cada función f(x) como un único punto/vector en un espacio de infinitas dimensiones con producto interno ⟨f, g⟩ = ∫ f(x)g*(x)dx, permitiendo proyectar ondas igual que vectores en 3D.",
        "f": "⟨f, g⟩ = 0  ⇒  funciones ortogonales (ej. base de Fourier)",
        "ftex": "\\langle f,g\\rangle =0\\Rightarrow \\ \\text{funciones ortogonales (ej. base de Fourier})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Según el Teorema Integral de Cauchy, si f(z) es holomorfa (sin singularidades) dentro y sobre una curva cerrada simple γ, ¿cuánto vale ∮_γ f(z) dz?",
      "options": [
       "Exactamente 0",
       "2πi",
       "El área encerrada por γ",
       "1"
      ],
      "answer": 0,
      "explain": "Si no hay polos ni singularidades encerradas por el contorno γ, la integral cerrada se anula idénticamente."
     },
     {
      "type": "quiz",
      "q": "¿Qué estructura del Análisis Funcional modela los estados cuánticos |ψ⟩ y las series de Fourier con noción de ángulo/ortogonalidad en dimensión infinita?",
      "options": [
       "Un grupo finito",
       "Un retículo booleano",
       "Un espacio de Hilbert",
       "Un grafo bipartito"
      ],
      "answer": 2,
      "explain": "Un espacio de Hilbert es un espacio vectorial completo dotado de producto interno, generalizando la geometría euclídea a dimensión infinita."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "A First Course in Complex Analysis (PDF)",
        "sub": "Beck, Marchesi, Pixton, Sabalka · copia archivada",
        "url": "https://web.archive.org/web/20220629210958/http://math.sfsu.edu/beck/papers/complex.pdf",
        "kind": "doc"
       },
       {
        "title": "Topics in Real and Functional Analysis (PDF)",
        "sub": "Gerald Teschl · copia archivada",
        "url": "https://web.archive.org/web/20260426092214/https://www.mat.univie.ac.at/~gerald/ftp/book-fa/fa.pdf",
        "kind": "doc"
       },
       {
        "title": "An Introduction to Functional Analysis (PDF)",
        "sub": "Laurent W. Marcoux · copia archivada",
        "url": "https://web.archive.org/web/20180920180340/http://www.math.uwaterloo.ca:80/~lwmarcou/Preprints/LinearAnalysis.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\oint _{\\gamma }\\,f(z)\\,dz=2\\pi i\\sum \\operatorname{Res} (f,a_{k}) \\qquad \\text{Espacios de Hilbert}\\ \\mathcal{H}"
 },
 {
  "slug": "cryptography",
  "code": "23",
  "title": "Criptografía",
  "en": "Cryptography · Public-Key, Elliptic Curves & Zero-Knowledge",
  "formula": "c ≡ mᵉ (mod n),   m ≡ cᵈ (mod n)   ·   Curvas Elípticas E(𝔽_p)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Construye «candados matemáticos asimétricos» (funciones trampa de un solo sentido): operaciones facilísimas de calcular hacia adelante (multiplicar dos primos gigantes), pero computacionalmente inviables de invertir sin la llave privada (factorizarlos).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Cryptography · Public-Key, Elliptic Curves &amp; Zero-Knowledge</i>"
     },
     {
      "type": "formula",
      "text": "c ≡ mᵉ (mod n),   m ≡ cᵈ (mod n)   ·   Curvas Elípticas E(𝔽_p)",
      "tex": "c\\equiv m^{e}\\pmod{n},m\\equiv c^{d}\\pmod{n} \\qquad \\text{Curvas Elípticas}\\ E(\\mathbb{F}_{p})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Construye «candados matemáticos asimétricos» (funciones trampa de un solo sentido): operaciones facilísimas de calcular hacia adelante (multiplicar dos primos gigantes), pero computacionalmente inviables de invertir sin la llave privada (factorizarlos)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "GSIDS_lvRv4",
        "title": "Public Key Cryptography",
        "channel": "Computerphile",
        "lang": "EN+Sub"
       },
       {
        "id": "bBC-nXj3Ng4",
        "title": "But how does bitcoin actually work? (Hashes y firmas criptográficas)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Permite que dos desconocidos hablen en secreto frente a espías en internet: banca online, WhatsApp/Signal, SSH, firmas digitales y protocolos de conocimiento cero."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "number-theory",
        "title": "Teoría de Números y Primos"
       },
       {
        "slug": "algebra",
        "title": "Álgebra, Anillos y Teoría de Galois"
       },
       {
        "slug": "group-theory",
        "title": "Teoría de Grupos y Orden"
       },
       {
        "slug": "computation-theory",
        "title": "Teoría de la Computación y Complejidad"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Cifrado simétrico (AES sobre cuerpos de Galois)",
        "simple": "En el cifrado simétrico, la misma llave sirve para cerrar y abrir el candado. Es muy rápido, pero las dos personas tienen que compartir la llave en secreto antes.",
        "def": "AES (Advanced Encryption Standard, adoptado en 2001) cifra bloques de 128 bits con claves de 128, 192 o 256 bits mediante varias rondas de sustitución, permutación y mezcla. Sus operaciones se hacen en el cuerpo finito GF(2⁸), de 256 elementos.",
        "ex": "Cuando ves el candado en el navegador (HTTPS), los datos viajan cifrados casi siempre con AES. Probar todas las claves de 128 bits supondría 2¹²⁸ ≈ 3,4 × 10³⁸ intentos.",
        "f": "C = E_k(M)   ·   M = D_k(C)   ·   GF(2⁸)",
        "src": [
         {
          "title": "Wikipedia: Advanced Encryption Standard",
          "url": "https://en.wikipedia.org/wiki/Advanced_Encryption_Standard"
         },
         {
          "title": "Wikipedia: Finite field arithmetic",
          "url": "https://en.wikipedia.org/wiki/Finite_field_arithmetic"
         }
        ],
        "ftex": "C=E_{k}(M) \\qquad M=D_{k}(C) \\qquad \\mathrm{GF}(2^{8})"
       },
       {
        "t": "Clave pública y privada (Diffie-Hellman, RSA)",
        "simple": "Imagina un buzón: cualquiera puede echar una carta por la ranura (clave pública), pero solo quien tiene la llave puede abrirlo y leerla (clave privada). Así dos desconocidos pueden comunicarse en secreto.",
        "def": "Diffie-Hellman (1976) permite acordar una clave secreta común a través de un canal público usando potencias modulares. RSA (1977) cifra con la clave pública (n, e) y descifra con la privada d; su seguridad se basa en lo difícil que es factorizar n = p·q cuando p y q son primos enormes.",
        "ex": "Ejemplo de juguete de RSA: p = 3, q = 11, n = 33, e = 3, d = 7. Para cifrar M = 4: 4³ = 64 ≡ 31 (mod 33). Para descifrar: 31⁷ ≡ 4 (mod 33).",
        "f": "C = Mᵉ mod n   ·   M = Cᵈ mod n   ·   e·d ≡ 1 (mod φ(n))",
        "src": [
         {
          "title": "Wikipedia: Diffie–Hellman key exchange",
          "url": "https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange"
         },
         {
          "title": "Wikipedia: RSA (cryptosystem)",
          "url": "https://en.wikipedia.org/wiki/RSA_(cryptosystem)"
         }
        ],
        "ftex": "C=M^{e}\\,\\operatorname{mod} \\,n \\qquad M=C^{d}\\,\\operatorname{mod} \\,n \\qquad e\\cdot d\\equiv 1\\pmod{\\varphi (n})"
       },
       {
        "t": "Criptografía de Curvas Elípticas (ECC) y funciones hash",
        "simple": "Las curvas elípticas permiten tener la misma seguridad que RSA con claves mucho más cortas. Una función hash es como una «huella dactilar» de un archivo: cambia por completo si cambias una sola letra.",
        "def": "En ECC, los puntos de una curva y² = x³ + ax + b sobre un cuerpo finito forman un grupo, y calcular k a partir de k·P es muy difícil (logaritmo discreto). Una función hash como SHA-256 produce un resumen de tamaño fijo, del que no se puede recuperar el original ni es práctico encontrar dos entradas con el mismo resumen.",
        "ex": "Una clave ECC de 256 bits ofrece una seguridad comparable a una clave RSA de unos 3.072 bits. Bitcoin firma transacciones con la curva secp256k1 y usa SHA-256.",
        "f": "y² = x³ + ax + b   ·   Q = k·P",
        "src": [
         {
          "title": "Wikipedia: Elliptic-curve cryptography",
          "url": "https://en.wikipedia.org/wiki/Elliptic-curve_cryptography"
         },
         {
          "title": "Wikipedia: SHA-2",
          "url": "https://en.wikipedia.org/wiki/SHA-2"
         }
        ],
        "ftex": "y^{2}=x^{3}+ax+b \\qquad Q=k\\cdot P"
       },
       {
        "t": "Criptografía post-cuántica (retículos)",
        "simple": "Un ordenador cuántico lo bastante grande podría romper RSA y las curvas elípticas. La criptografía post-cuántica usa problemas que ni siquiera esos ordenadores sabrían resolver rápido.",
        "def": "El algoritmo de Shor (1994) factoriza en tiempo polinómico en un ordenador cuántico. La criptografía basada en retículos se apoya en problemas como Learning With Errors (LWE): encontrar el punto de una red multidimensional más cercano a otro dado. En 2024 el NIST publicó sus primeros estándares post-cuánticos, entre ellos ML-KEM (Kyber).",
        "ex": "En dos dimensiones, encontrar el punto de una cuadrícula torcida más cercano a otro es fácil; en 500 dimensiones, con ruido añadido, se vuelve extremadamente difícil, incluso para un ordenador cuántico.",
        "f": "b = A·s + e  (mod q)",
        "src": [
         {
          "title": "Wikipedia: Post-quantum cryptography",
          "url": "https://en.wikipedia.org/wiki/Post-quantum_cryptography"
         },
         {
          "title": "Wikipedia: Lattice-based cryptography",
          "url": "https://en.wikipedia.org/wiki/Lattice-based_cryptography"
         }
        ],
        "ftex": "b=A\\cdot s+e\\pmod{q}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué problema resolvió la Criptografía de Clave Pública (1976–77)?",
        "a": "Antes, para enviar mensajes cifrados había que reunirse antes en persona a compartir la llave. Con clave pública repartes candados abiertos (clave pública) a todo el mundo, pero solo tú tienes la llave que los abre (clave privada).",
        "f": "Cifrar(m, K_pub) → cualquiera · Descifrar(c, K_priv) → solo tú",
        "ftex": "\\text{Cifrar}(m,K_{\\mathrm{pub}})\\to \\ \\text{cualquiera}\\ \\cdot \\ \\text{Descifrar}(c,K_{\\mathrm{priv}})\\to \\ \\text{solo tú}"
       },
       {
        "type": "Concepto",
        "q": "¿En qué asimetría matemática se apoya RSA?",
        "a": "Multiplicar dos primos de 300 dígitos (p · q = n) toma milisegundos en tu laptop, pero recuperar p y q conociendo solo n tomaría miles de años con los algoritmos clásicos conocidos.",
        "f": "ed ≡ 1 (mod (p−1)(q−1))",
        "ftex": "ed\\equiv 1\\pmod{(p-1}(q-1))"
       },
       {
        "type": "Aplicación",
        "q": "¿Para qué sirve una Firma Digital invirtiendo el uso de las claves?",
        "a": "Firmas el hash de un documento con tu clave PRIVADA; cualquiera verifica con tu clave PÚBLICA que fuiste tú y que no se alteró ni un solo bit.",
        "f": "Verificar(Firma, Mensaje, K_pub) = Válido",
        "ftex": "\\text{Verificar(Firma, Mensaje},K_{\\mathrm{pub}})=\\ \\text{Válido}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si Alicia quiere enviarle un mensaje confidencial a Beto usando criptografía de clave pública, ¿qué clave debe usar Alicia para cifrarlo?",
      "options": [
       "La clave privada de Alicia",
       "La clave pública de Alicia",
       "Ninguna, primero envía la contraseña en texto plano",
       "La clave pública de Beto"
      ],
      "answer": 3,
      "explain": "Alicia cierra el mensaje con el «candado abierto» de Beto (clave pública de Beto), de modo que únicamente la clave privada de Beto pueda descifrarlo."
     },
     {
      "type": "quiz",
      "q": "¿Qué ramas de la matemática pura sostienen directamente AES, RSA y las Curvas Elípticas?",
      "options": [
       "Solo geometría de triángulos",
       "Teoría de Números, Grupos Finitos, Cuerpos de Galois y Geometría Algebraica",
       "Dinámica de fluidos únicamente",
       "Estadística descriptiva"
      ],
      "answer": 1,
      "explain": "La criptografía moderna es aplicación directa de aritmética modular, cuerpos finitos GF(2⁸) y grupos sobre curvas elípticas."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Elementary Number Theory: Primes, Congruences, and Secrets (PDF)",
        "sub": "William Stein",
        "url": "https://wstein.org/ent/ent.pdf",
        "kind": "doc"
       },
       {
        "title": "A Computational Introduction to Number Theory and Algebra (PDF)",
        "sub": "Victor Shoup",
        "url": "https://shoup.net/ntb/ntb-v2.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "c\\equiv m^{e}\\pmod{n},m\\equiv c^{d}\\pmod{n} \\qquad \\text{Curvas Elípticas}\\ E(\\mathbb{F}_{p})"
 },
 {
  "slug": "computer-science",
  "code": "24",
  "title": "Ciencias de la Computación e Información",
  "en": "Computer Science · Algorithms, Discrete Math & Information Theory",
  "formula": "H(X) = −∑ p(x) log₂ p(x)   ·   T(n) = 2T(n/2) + O(n)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Convierte estructuras discretas (grafos, lógica, árboles, recurrencias) en algoritmos eficientes y mide matemáticamente la cantidad pura de información y compresión posible en bits (Teoría de la Información de Shannon).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Computer Science · Algorithms, Discrete Math &amp; Information Theory</i>"
     },
     {
      "type": "formula",
      "text": "H(X) = −∑ p(x) log₂ p(x)   ·   T(n) = 2T(n/2) + O(n)",
      "tex": "H(X)=-\\sum p(x)\\,\\log _{2}\\,p(x) \\qquad T(n)=2T(n/2)+O(n)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Convierte estructuras discretas (grafos, lógica, árboles, recurrencias) en algoritmos eficientes y mide matemáticamente la cantidad pura de información y compresión posible en bits (Teoría de la Información de Shannon)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "v68zYyaEmEA",
        "title": "Solving Wordle using Information Theory (Entropía de Shannon)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es la ingeniería detrás de buscadores, bases de datos, compiladores, compresión ZIP/video, códigos correctores de errores en sondas espaciales y redes."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "computation-theory",
        "title": "Teoría de la Computación y Complejidad"
       },
       {
        "slug": "graph-theory",
        "title": "Teoría de Grafos"
       },
       {
        "slug": "combinatorics",
        "title": "Combinatoria y Particiones"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Estructuras discretas, inducción y recurrencias",
        "simple": "Los ordenadores trabajan con cosas que se cuentan una a una, no con cantidades continuas. Una recurrencia es una regla que calcula cada paso a partir de los anteriores, como subir una escalera peldaño a peldaño.",
        "def": "Las matemáticas discretas estudian conjuntos finitos o numerables: grafos, lógica, combinatoria y recurrencias. Una relación de recurrencia define cada término en función de los anteriores, y se suele resolver o acotar por inducción.",
        "ex": "Fibonacci: F(n) = F(n−1) + F(n−2). El tiempo de merge sort cumple T(n) = 2T(n/2) + n, cuya solución es O(n log n).",
        "f": "T(n) = 2T(n/2) + O(n)  ⇒  T(n) = O(n log n)",
        "src": [
         {
          "title": "Wikipedia: Discrete mathematics",
          "url": "https://en.wikipedia.org/wiki/Discrete_mathematics"
         },
         {
          "title": "Wikipedia: Recurrence relation",
          "url": "https://en.wikipedia.org/wiki/Recurrence_relation"
         }
        ],
        "ftex": "T(n)=2T(n/2)+O(n)\\Rightarrow T(n)=O(n\\,\\log \\,n)"
       },
       {
        "t": "Diseño de algoritmos (Divide y vencerás, Programación Dinámica, Grafos)",
        "simple": "Un algoritmo es una receta para resolver un problema. «Divide y vencerás» parte el problema en trozos pequeños; la programación dinámica guarda los resultados que ya calculó para no repetir trabajo.",
        "def": "Divide y vencerás resuelve subproblemas independientes y combina sus soluciones (merge sort, búsqueda binaria). La programación dinámica (Bellman, años 50) resuelve subproblemas solapados guardando sus resultados. Los algoritmos de grafos resuelven caminos mínimos, conectividad y flujos.",
        "ex": "Calcular Fibonacci(50) de forma ingenua repite millones de cálculos; guardando los valores, bastan 50 sumas. Dijkstra encuentra la ruta más corta en un mapa.",
        "f": "F(n) = F(n−1) + F(n−2), guardando cada F(k) una sola vez",
        "src": [
         {
          "title": "Wikipedia: Divide-and-conquer algorithm",
          "url": "https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm"
         },
         {
          "title": "Wikipedia: Dynamic programming",
          "url": "https://en.wikipedia.org/wiki/Dynamic_programming"
         }
        ],
        "ftex": "F(n)=F(n-1)+F(n-2),\\ \\text{guardando cada}\\ F(k)\\ \\text{una sola vez}"
       },
       {
        "t": "Teoría de la Información de Claude Shannon (Entropía en bits)",
        "simple": "La información mide la sorpresa. Si siempre sale cara, saber el resultado no te dice nada; si la moneda es justa, cada lanzamiento te da 1 bit de información.",
        "def": "Claude Shannon fundó la teoría de la información en 1948. La entropía H mide la incertidumbre media de una fuente en bits y es el límite de cuánto se puede comprimir sin pérdida. También definió la capacidad máxima de un canal con ruido.",
        "ex": "Una moneda justa tiene H = 1 bit; un dado justo, log₂ 6 ≈ 2,58 bits. Un texto en inglés tiene mucha redundancia, por eso los archivos ZIP lo comprimen tanto.",
        "f": "H(X) = −Σ p(x) log₂ p(x)",
        "src": [
         {
          "title": "Wikipedia: Information theory",
          "url": "https://en.wikipedia.org/wiki/Information_theory"
         },
         {
          "title": "Wikipedia: Entropy (information theory)",
          "url": "https://en.wikipedia.org/wiki/Entropy_(information_theory)"
         }
        ],
        "ftex": "H(X)=-\\sum \\,p(x)\\,\\log _{2}\\,p(x)"
       },
       {
        "t": "Códigos correctores de errores",
        "simple": "Al enviar datos pueden colarse errores, como una mancha en un CD o una interferencia en una llamada. Estos códigos añaden información extra para detectar y arreglar los errores sin volver a pedir los datos.",
        "def": "Un código corrector añade redundancia de forma estructurada. El código de Hamming (1950) corrige 1 error por bloque; los de Reed-Solomon trabajan sobre cuerpos finitos y corrigen ráfagas de errores; LDPC y los códigos turbo se acercan al límite de Shannon.",
        "ex": "Los códigos QR usan Reed-Solomon: aunque se tape hasta un 30 % de un código en su nivel de corrección más alto, se puede leer. Los CD, DVD, el 5G y las sondas espaciales también usan estos códigos.",
        "f": "Hamming(7,4): 4 bits de datos + 3 de paridad, corrige 1 error",
        "src": [
         {
          "title": "Wikipedia: Error correction code",
          "url": "https://en.wikipedia.org/wiki/Error_correction_code"
         },
         {
          "title": "Wikipedia: Reed–Solomon error correction",
          "url": "https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction"
         }
        ],
        "ftex": "\\text{Hamming}(7,4):4\\ \\text{bits de datos}\\ +3\\ \\text{de paridad, corrige}\\ 1\\ \\text{error}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué mide la Entropía de Shannon H(X) = −∑ p(x) log₂ p(x)?",
        "a": "Mide la «sorpresa promedio» de una fuente aleatoria y, a la vez, el número MÍNIMO teórico de preguntas sí/no (bits) necesarias por símbolo para comprimirla sin perder nada.",
        "f": "Moneda justa: H = 1 bit  ·  Moneda trucada 100% cara: H = 0 bits",
        "ftex": "\\text{Moneda justa}:H=1\\ \\text{bit} \\qquad \\text{Moneda trucada}\\ 100\\%\\ \\text{cara}:H=0\\ \\text{bits}"
       },
       {
        "type": "Concepto",
        "q": "¿Por qué la búsqueda binaria en una lista ordenada de 1 millón de datos tarda como máximo 20 pasos?",
        "a": "Porque cada comparación descarta la mitad del espacio restante: log₂(1,000,000) ≈ 19.93. Pasar de O(n) a O(log n) es una ganancia colosal.",
        "f": "2²⁰ = 1,048,576",
        "ftex": "2^{20}=1,048,576"
       },
       {
        "type": "Conexión",
        "q": "¿Dónde reaparece la Teoría de la Información dentro del Deep Learning?",
        "a": "La función de pérdida Cross-Entropy (entropía cruzada) usada para entrenar clasificadores y LLMs proviene directamente de minimizar la divergencia KL de la Teoría de la Información.",
        "f": "H(p, q) = H(p) + D_KL(p || q)",
        "ftex": "H(p,q)=H(p)+D_{\\mathrm{KL}}(p\\,||\\,q)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si una variable aleatoria tiene 8 resultados igualmente probables (p = 1/8 cada uno), ¿cuántos bits de entropía de Shannon tiene?",
      "options": [
       "1 bit",
       "3 bits",
       "8 bits",
       "64 bits"
      ],
      "answer": 1,
      "explain": "H = −8 × (1/8) log₂(1/8) = log₂(8) = 3 bits (bastan 3 preguntas binarias para identificar 1 entre 8 opciones)."
     },
     {
      "type": "quiz",
      "q": "¿Qué técnica algorítmica resuelve problemas guardando los resultados de subproblemas solapados para no recalcularlos exponencialmente?",
      "options": [
       "Fuerza bruta",
       "Programación Dinámica (memoización / tabulación)",
       "Ordenación burbuja",
       "Eliminación de Gauss"
      ],
      "answer": 1,
      "explain": "La Programación Dinámica (Bellman) transforma árboles exponenciales con subproblemas repetidos en algoritmos polinómicos."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Mathematics for Computer Science (MIT, PDF)",
        "sub": "Lehman, Leighton, Meyer",
        "url": "https://people.csail.mit.edu/meyer/mcs.pdf",
        "kind": "doc"
       },
       {
        "title": "Information Theory, Inference, and Learning Algorithms",
        "sub": "David J. C. MacKay",
        "url": "https://www.inference.org.uk/mackay/itila/book.html",
        "kind": "doc"
       },
       {
        "title": "Algorithms and Complexity",
        "sub": "Herbert S. Wilf · copia archivada",
        "url": "https://web.archive.org/web/20260721090614/https://www2.math.upenn.edu/~wilf/AlgComp3.html",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "H(X)=-\\sum p(x)\\,\\log _{2}\\,p(x) \\qquad T(n)=2T(n/2)+O(n)"
 },
 {
  "slug": "machine-learning",
  "code": "25",
  "title": "Machine Learning y Aprendizaje Estadístico",
  "en": "Machine Learning, Deep Learning & Reinforcement Learning",
  "formula": "θ* = argmin_θ 𝔼_{(x,y)}[ ℒ(f_θ(x), y) ]   ·   y = σ(W x + b)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "En vez de programar reglas manuales («si tiene orejas puntiagudas → gato»), ajustamos millones de parámetros de una función matemática continua combinando Álgebra Lineal (capas), Cálculo Vectorial (gradientes), Probabilidad (incertidumbre) y Optimización.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Machine Learning, Deep Learning &amp; Reinforcement Learning</i>"
     },
     {
      "type": "formula",
      "text": "θ* = argmin_θ 𝔼_{(x,y)}[ ℒ(f_θ(x), y) ]   ·   y = σ(W x + b)",
      "tex": "\\theta *=\\operatorname{argmin} _{\\theta }\\,\\mathbb{E}_{(x,y)}[\\mathcal{L}(f_{\\theta }(x),y)\\,] \\qquad y=\\sigma (W\\,x+b)"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "En vez de programar reglas manuales («si tiene orejas puntiagudas → gato»), ajustamos millones de parámetros de una función matemática continua combinando Álgebra Lineal (capas), Cálculo Vectorial (gradientes), Probabilidad (incertidumbre) y Optimización."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 50,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "aircAruvnKk",
        "title": "But what is a neural network? | Deep Learning Ch. 1",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "Ilg3gGewQ5U",
        "title": "Backpropagation, intuitively | Deep Learning Ch. 3",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "wjZofJX0v4M",
        "title": "Transformers, the tech behind LLMs | Deep Learning Ch. 5",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "eMlx5fFNoYc",
        "title": "Attention in transformers, step-by-step | Deep Learning Ch. 6",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "vOppzHpvTiQ",
        "title": "Intro to Deep Learning #1 (Video de README.md)",
        "channel": "Siraj Raval",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Es la síntesis aplicada más potente hoy: visión artificial, modelos de lenguaje (Transformers), plegamiento de proteínas (AlphaFold) y agentes de aprendizaje por refuerzo."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "statistics",
        "title": "Estadística e Inferencia"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Aprendizaje supervisado, no supervisado y trade-off sesgo-varianza",
        "simple": "En el supervisado, la máquina aprende con ejemplos que ya traen la respuesta, como fotos etiquetadas con «gato» o «perro». En el no supervisado busca grupos por su cuenta. Si memoriza demasiado, falla con datos nuevos.",
        "def": "Supervisado: aprender una función a partir de pares (entrada, salida), sea clasificación o regresión. No supervisado: encontrar estructura sin etiquetas (clustering, reducción de dimensión). El error de predicción se descompone en sesgo (modelo demasiado simple), varianza (demasiado sensible a los datos) y ruido.",
        "ex": "Un filtro de spam aprende de correos ya marcados (supervisado). Agrupar clientes por hábitos de compra es no supervisado. Un polinomio de grado 20 que pasa por todos los puntos de entrenamiento suele predecir peor que una recta (sobreajuste).",
        "f": "Error = Sesgo² + Varianza + Ruido",
        "src": [
         {
          "title": "Wikipedia: Supervised learning",
          "url": "https://en.wikipedia.org/wiki/Supervised_learning"
         },
         {
          "title": "Wikipedia: Bias–variance tradeoff",
          "url": "https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff"
         }
        ],
        "ftex": "\\text{Error}\\ =\\ \\text{Sesgo}^{2}+\\ \\text{Varianza}\\ +\\ \\text{Ruido}"
       },
       {
        "t": "Redes Neuronales, Atención y Backpropagation",
        "simple": "Una red neuronal son capas de calculadoras simples conectadas. Aprende ajustando poco a poco la fuerza de cada conexión cuando se equivoca. La «atención» le permite fijarse en las palabras importantes de una frase.",
        "def": "Cada neurona calcula una suma ponderada de sus entradas y le aplica una función no lineal. Backpropagation (popularizado por Rumelhart, Hinton y Williams en 1986) calcula con la regla de la cadena cómo afecta cada peso al error. El mecanismo de atención (Transformer, 2017) pondera qué partes de la entrada son relevantes.",
        "ex": "Los modelos de lenguaje como Claude o GPT son Transformers: para cada palabra, la atención decide a qué otras palabras del texto mirar.",
        "f": "Atención(Q, K, V) = softmax(QKᵀ / √d) · V",
        "src": [
         {
          "title": "Wikipedia: Backpropagation",
          "url": "https://en.wikipedia.org/wiki/Backpropagation"
         },
         {
          "title": "Wikipedia: Attention (machine learning)",
          "url": "https://en.wikipedia.org/wiki/Attention_(machine_learning)"
         }
        ],
        "ftex": "\\text{Atención}(Q,K,V)=\\operatorname{softmax} (QK^{T}/\\sqrt{d})\\cdot V"
       },
       {
        "t": "Teoría del Aprendizaje Estadístico (ISLR / ESL)",
        "simple": "Explica con matemáticas por qué y cuándo una máquina que aprende de ejemplos acierta también con casos nuevos que nunca vio.",
        "def": "Estudia la generalización: la diferencia entre el error en los datos de entrenamiento y en datos nuevos. Incluye la regularización (Ridge, Lasso), la validación cruzada y medidas de complejidad como la dimensión VC. Los libros de referencia son «The Elements of Statistical Learning» (ESL) e «An Introduction to Statistical Learning» (ISLR), ambos gratuitos en línea.",
        "ex": "Con validación cruzada de 5 bloques se entrena el modelo 5 veces, dejando cada vez un bloque distinto para evaluar, y se promedia el error. Así se estima cómo funcionará con datos nuevos.",
        "f": "Lasso: min Σ(yᵢ − xᵢᵀβ)² + λ Σ|βⱼ|",
        "src": [
         {
          "title": "Wikipedia: Statistical learning theory",
          "url": "https://en.wikipedia.org/wiki/Statistical_learning_theory"
         },
         {
          "title": "An Introduction to Statistical Learning (libro gratuito)",
          "url": "https://www.statlearning.com/"
         }
        ],
        "ftex": "\\text{Lasso}:\\min \\,\\sum (y_{i}-x_{i}^{T}\\beta )^{2}+\\lambda \\,\\sum |\\beta _{j}|"
       },
       {
        "t": "Aprendizaje por Refuerzo (MDPs, ecuación de Bellman)",
        "simple": "La máquina aprende como una mascota: prueba acciones y recibe premios o castigos. Con el tiempo descubre qué hacer en cada situación para ganar más premios a la larga.",
        "def": "Un proceso de decisión de Markov (MDP) tiene estados, acciones, probabilidades de transición y recompensas. La ecuación de Bellman expresa el valor de un estado como la recompensa inmediata más el valor descontado del siguiente. Q-learning y los métodos de gradiente de política aprenden a partir de la experiencia.",
        "ex": "AlphaGo (DeepMind, 2016) venció al campeón Lee Sedol en Go combinando redes neuronales y aprendizaje por refuerzo.",
        "f": "V(s) = max_a [ R(s, a) + γ Σ P(s′|s, a) V(s′) ]",
        "src": [
         {
          "title": "Wikipedia: Reinforcement learning",
          "url": "https://en.wikipedia.org/wiki/Reinforcement_learning"
         },
         {
          "title": "Wikipedia: Bellman equation",
          "url": "https://en.wikipedia.org/wiki/Bellman_equation"
         }
        ],
        "ftex": "V(s)=\\max _{a}\\,[R(s,a)+\\gamma \\,\\sum \\,P(s'|s,a)\\,V(s')\\,]"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Síntesis",
        "q": "¿Qué 4 pilares matemáticos se fusionan dentro de cada paso de entrenamiento de una Red Neuronal?",
        "a": "1) Álgebra Lineal: multiplicar tensores W·x. 2) Cálculo: derivar con regla de la cadena (backprop). 3) Probabilidad/Info: medir pérdida (verosimilitud/entropía cruzada). 4) Optimización: actualizar pesos (SGD/Adam).",
        "f": "Álgebra Lineal + Cálculo + Probabilidad + Optimización",
        "ftex": "\\text{Álgebra Lineal}\\ +\\ \\text{Cálculo}\\ +\\ \\text{Probabilidad}\\ +\\ \\text{Optimización}"
       },
       {
        "type": "Intuición",
        "q": "¿Por qué una red neuronal profunda SIN funciones de activación no lineales (como ReLU) sería inútil?",
        "a": "Porque el producto de cualquier cantidad de matrices lineales W₃(W₂(W₁ x)) se colapsa en UNA sola matriz equivalente W_total · x, incapaz de curvar fronteras de decisión complejas.",
        "f": "Sin σ no lineal:  W₂(W₁ x) = (W₂W₁)x",
        "ftex": "\\text{Sin}\\ \\sigma \\ \\text{no lineal}:W_{2}(W_{1}\\,x)=(W_{2}W_{1})x"
       },
       {
        "type": "Concepto",
        "q": "¿Qué es el sobreajuste (Overfitting) en Aprendizaje Estadístico?",
        "a": "Cuando un modelo con demasiada capacidad memoriza el ruido particular de los datos de entrenamiento en vez de aprender el patrón subyacente, fallando en datos nuevos (alta varianza).",
        "f": "Error_train ↓ 0   pero   Error_test ↑",
        "ftex": "\\text{Error}_{\\mathrm{train}}\\downarrow 0\\ \\text{pero   Error}_{\\mathrm{test}}\\uparrow "
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Qué ocurriría si entrenaras una red neuronal de 50 capas sin ninguna función de activación no lineal entre capas?",
      "options": [
       "Aprendería funciones el doble de rápido",
       "Sus autovalores serían imaginarios",
       "No se podría calcular su derivada",
       "Toda la red colapsaría matemáticamente en una única transformación lineal incapaz de representar relaciones curvas"
      ],
      "answer": 3,
      "explain": "La composición de funciones afines/lineales sigue siendo afín/lineal; la no linealidad (ReLU, GELU, sigmoide) es lo que otorga aproximación universal."
     },
     {
      "type": "quiz",
      "q": "En Aprendizaje por Refuerzo (Sutton &amp; Barto), ¿qué descompone recursivamente la Ecuación de Bellman?",
      "options": [
       "Un número entero en factores primos",
       "El valor de un estado como la recompensa inmediata más el valor descontado esperado del estado siguiente",
       "Una señal de audio en frecuencias",
       "Una matriz en valores singulares"
      ],
      "answer": 1,
      "explain": "V(s) = E[ R_{t+1} + γ V(S_{t+1}) | S_t = s ], base de Q-Learning y RL moderno."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "An Introduction to Statistical Learning (ISLR, PDF)",
        "sub": "James, Witten, Hastie, Tibshirani · copia archivada",
        "url": "https://web.archive.org/web/20190418135734/http://www-bcf.usc.edu/~gareth/ISL/ISLR%20First%20Printing.pdf",
        "kind": "doc"
       },
       {
        "title": "The Elements of Statistical Learning (ESL, PDF)",
        "sub": "Hastie, Tibshirani, Friedman · copia archivada",
        "url": "https://web.archive.org/web/20211202145749/https://web.stanford.edu/~hastie/Papers/ESLII.pdf",
        "kind": "doc"
       },
       {
        "title": "Reinforcement Learning: An Introduction (PDF)",
        "sub": "R. Sutton, A. Barto · copia archivada",
        "url": "https://web.archive.org/web/20160927020220/http://webdocs.cs.ualberta.ca/%7Esutton/book/bookdraft2016sep.pdf",
        "kind": "doc"
       },
       {
        "title": "Statistical Learning Theory Notes (Stanford, PDF)",
        "sub": "Percy Liang",
        "url": "https://web.stanford.edu/class/cs229t/notes.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\theta *=\\operatorname{argmin} _{\\theta }\\,\\mathbb{E}_{(x,y)}[\\mathcal{L}(f_{\\theta }(x),y)\\,] \\qquad y=\\sigma (W\\,x+b)"
 },
 {
  "slug": "probability",
  "code": "26",
  "title": "Probabilidad, Bayes y Procesos Estocásticos",
  "en": "Probability Theory, Bayes' Rule & Stochastic Processes",
  "formula": "P(A|B) = P(B|A) P(A) / P(B)   ·   Cadenas de Markov",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "La lógica cuantitativa bajo incertidumbre. La Regla de Bayes nos enseña exactamente cómo actualizar nuestras creencias al recibir nueva evidencia, y los Procesos Estocásticos estudian sistemas que evolucionan al azar en el tiempo.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Probability Theory, Bayes' Rule &amp; Stochastic Processes</i>"
     },
     {
      "type": "formula",
      "text": "P(A|B) = P(B|A) P(A) / P(B)   ·   Cadenas de Markov",
      "tex": "P(A|B)=P(B|A)\\,P(A)/P(B) \\qquad \\text{Cadenas de Markov}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "La lógica cuantitativa bajo incertidumbre. La Regla de Bayes nos enseña exactamente cómo actualizar nuestras creencias al recibir nueva evidencia, y los Procesos Estocásticos estudian sistemas que evolucionan al azar en el tiempo."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "HZGCoVF3YvM",
        "title": "Bayes theorem, the geometry of changing beliefs",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "zeJD6dqJ5lo",
        "title": "But what is the Central Limit Theorem?",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Gobierna diagnósticos médicos, filtros de spam, IA generativa (modelos de difusión), colas de servidores, física térmica y mercados."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "measure-theory",
        "title": "Teoría de la Medida"
       },
       {
        "slug": "combinatorics",
        "title": "Combinatoria y Particiones"
       },
       {
        "slug": "statistics",
        "title": "Estadística e Inferencia"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       },
       {
        "slug": "math-finance",
        "title": "Finanzas Matemáticas y Economía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Variables aleatorias, esperanza E[X] y varianza",
        "def": "Una variable aleatoria asigna un número a cada resultado de un experimento al azar. Su esperanza E[X] es el promedio que esperas a la larga (cada valor pesado por su probabilidad) y la varianza mide cuánto se alejan los resultados de ese promedio.",
        "ex": "Al lanzar un dado justo: E[X] = (1+2+3+4+5+6)/6 = 3,5, aunque ningún lanzamiento dé 3,5. Su varianza es 35/12 ≈ 2,92, así que la desviación típica es ≈ 1,71.",
        "f": "E[X] = Σ x·P(X = x)   ·   Var(X) = E[(X − μ)²] = E[X²] − E[X]²",
        "src": [
         {
          "title": "Wikipedia: Variance",
          "url": "https://en.wikipedia.org/wiki/Variance"
         },
         {
          "title": "UC Berkeley Stat 20: Expected Value and Variance",
          "url": "https://stat20.berkeley.edu/fall-2024/3-generalization/05-ev-se/notes.html"
         }
        ],
        "simple": "Si lanzas un dado muchas veces y sacas el promedio, te dará cerca de 3,5: eso es la esperanza, lo que «esperas» en promedio. La varianza dice si los resultados están todos cerca de ese promedio o muy desparramados.",
        "ftex": "E[X]=\\sum \\,x\\cdot P(X=x) \\qquad \\operatorname{Var} (X)=E[(X-\\mu )^{2}]=E[X^{2}]-E[X]^{2}"
       },
       {
        "t": "Probabilidad condicional y Teorema de Bayes",
        "def": "La probabilidad condicional P(A | B) es la probabilidad de A sabiendo que ocurrió B. El Teorema de Bayes permite darla la vuelta: pasar de «qué tan probable es la prueba si tengo la enfermedad» a «qué tan probable es que tenga la enfermedad si la prueba salió positiva».",
        "ex": "Una enfermedad afecta al 1 % de la población; la prueba la detecta el 80 % de las veces y da falso positivo el 9,6 % de las veces. Si sales positivo, la probabilidad real de estar enfermo es 0,008 / (0,008 + 0,095) ≈ 7,8 %, porque hay muchos más sanos que dan falso positivo.",
        "f": "P(A | B) = P(B | A) · P(A) / P(B)",
        "src": [
         {
          "title": "BetterExplained: An Intuitive Explanation of Bayes’ Theorem",
          "url": "https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/"
         }
        ],
        "simple": "Bayes enseña a cambiar de opinión con nueva información. Ejemplo: si una prueba médica da positivo, no significa que estés enfermo seguro. Hay que pensar también en cuánta gente tiene de verdad la enfermedad y en cuántas veces se equivoca la prueba.",
        "ftex": "P(A\\,|\\,B)=P(B\\,|\\,A)\\cdot P(A)/P(B)"
       },
       {
        "t": "Ley de los Grandes Números y Teorema Central del Límite",
        "def": "Ambos hablan de promediar muchos experimentos independientes. La Ley de los Grandes Números dice hacia dónde va el promedio: se acerca cada vez más a la esperanza μ. El Teorema Central del Límite dice qué forma tiene: la suma o el promedio se reparte como una campana (distribución normal), sea cual sea la distribución original, si tiene varianza finita.",
        "ex": "Si lanzas una moneda muchas veces, la proporción de caras se acerca a 0,5 (Grandes Números). Si sumas 30 dados y repites el experimento miles de veces, el histograma de esas sumas dibuja una campana (Límite Central).",
        "f": "X̄ₙ → μ   ·   X̄ₙ ≈ Normal(μ, σ/√n)",
        "src": [
         {
          "title": "MIT 18.05: Central Limit Theorem and the Law of Large Numbers (PDF)",
          "url": "https://math.mit.edu/~dav/05.dir/class6-prep.pdf"
         }
        ],
        "simple": "Si lanzas una moneda 10 veces, quizá salgan 7 caras. Si la lanzas 10.000 veces, saldrán casi exactamente la mitad: eso es la Ley de los Grandes Números. Y si repites muchos experimentos y los dibujas, casi siempre aparece la misma forma de campana.",
        "ftex": "\\bar{X}_{n}\\to \\mu  \\qquad \\bar{X}_{n}\\approx \\ \\text{Normal}(\\mu ,\\sigma /\\sqrt{n})"
       },
       {
        "t": "Procesos Estocásticos: Cadenas de Markov y Movimiento Browniano",
        "def": "Un proceso estocástico es algo que evoluciona al azar en el tiempo. Una cadena de Markov es un proceso «sin memoria»: el siguiente paso solo depende del estado actual, no de cómo llegaste ahí. El movimiento browniano es el zigzag aleatorio de una partícula en un fluido, y también cumple esa propiedad.",
        "ex": "Un modelo del clima: si hoy está soleado, mañana hay 80 % de sol y 20 % de lluvia, sin importar los días anteriores. El algoritmo original PageRank de Google trata la web como una cadena de Markov. El movimiento browniano, que Einstein explicó en 1905, se usa hoy para modelar precios de acciones.",
        "f": "P(Xₙ₊₁ | Xₙ, …, X₀) = P(Xₙ₊₁ | Xₙ)",
        "src": [
         {
          "title": "Wikipedia: Markov property",
          "url": "https://en.wikipedia.org/wiki/Markov_property"
         },
         {
          "title": "Univ. of Leeds MATH2750: Stochastic processes and the Markov property",
          "url": "https://mpaldridge.github.io/math2750/S01-stochastic-processes.html"
         }
        ],
        "simple": "Un proceso estocástico es algo que cambia al azar con el tiempo, como el clima o el camino de una pelusa flotando en el aire. En una cadena de Markov, para adivinar qué pasará mañana solo importa cómo está hoy; lo que pasó antes ya no cuenta.",
        "ftex": "P(X_{n+1}\\,|\\,X_{n},\\ldots ,X_{0})=P(X_{n+1}\\,|\\,X_{n})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Por qué tanta gente cae en la «falacia de la tasa base» y cómo la corrige Bayes?",
        "a": "Si una enfermedad afecta a 1 de cada 10,000 personas (P(A) muy baja) y un test acierta al 99%, dar positivo NO significa 99% de estar enfermo: los falsos positivos de los 9,999 sanos superan a los verdaderos positivos.",
        "f": "Posterior ∝ Verosimilitud × Prior (tasa base)",
        "ftex": "\\text{Posterior}\\ \\propto \\ \\text{Verosimilitud}\\ \\times \\ \\text{Prior (tasa base})"
       },
       {
        "type": "Intuición",
        "q": "¿Por qué la campana de Gauss aparece por todas partes en la naturaleza?",
        "a": "Por el Teorema Central del Límite: al sumar muchas variables aleatorias independientes pequeñas (cualquiera que sea su forma original con varianza finita), la suma converge a una distribución Normal.",
        "f": "(∑ Xᵢ − nμ) / (σ√n)  →  𝒩(0, 1)",
        "ftex": "(\\sum X_{i}-n\\mu )/(\\sigma \\sqrt{n})\\to \\mathcal{N}(0,1)"
       },
       {
        "type": "Concepto",
        "q": "¿Qué define la «propiedad sin memoria» de una Cadena de Markov?",
        "a": "El futuro depende ÚNICAMENTE del estado presente en que estás hoy, no de todo el historial pasado de cómo llegaste hasta él.",
        "f": "P(X_{t+1} | X_t, X_{t-1}, ..., X_0) = P(X_{t+1} | X_t)",
        "ftex": "P(X_{t+1}\\,|\\,X_{t},X_{t-1},...,X_{0})=P(X_{t+1}\\,|\\,X_{t})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En la Regla de Bayes P(H | E) = P(E | H) P(H) / P(E), ¿qué representa P(H)?",
      "options": [
       "La probabilidad de que el experimento falle",
       "La varianza de los datos",
       "La probabilidad previa (prior) de la hipótesis H antes de observar la evidencia E",
       "Siempre vale 0.5"
      ],
      "answer": 2,
      "explain": "P(H) es la creencia previa (tasa base), P(E|H) es la verosimilitud de ver la evidencia si H fuera cierta, y P(H|E) es la creencia actualizada."
     },
     {
      "type": "quiz",
      "q": "Lanzas una moneda justa 5 veces seguidas y salen 5 caras. ¿Cuál es la probabilidad de que salga cara en el 6.º lanzamiento?",
      "options": [
       "Menor que 1/2 para compensar",
       "1/64",
       "Mayor que 1/2 por racha",
       "Exactamente 1/2 (eventos independientes)"
      ],
      "answer": 3,
      "explain": "La moneda no tiene memoria (falacia del apostador): cada lanzamiento individual sigue teniendo probabilidad 1/2."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Introduction to Probability (MIT, PDF)",
        "sub": "D. Bertsekas, J. Tsitsiklis",
        "url": "https://vfu.bg/en/e-Learning/Math--Bertsekas_Tsitsiklis_Introduction_to_probability.pdf",
        "kind": "doc"
       },
       {
        "title": "The Only Probability Cheatsheet You'll Ever Need",
        "sub": "William Chen (Harvard)",
        "url": "https://www.wzchen.com/probability-cheatsheet/",
        "kind": "doc"
       },
       {
        "title": "Introduction to Probability (Dartmouth, PDF)",
        "sub": "Grinstead, Snell · copia archivada",
        "url": "https://web.archive.org/web/20210224235231/http://www.dartmouth.edu/~chance/teaching_aids/books_articles/probability_book/amsbook.mac.pdf",
        "kind": "doc"
       },
       {
        "title": "Markov Chains and Mixing Times (PDF)",
        "sub": "Levin, Peres, Wilmer",
        "url": "https://pages.uoregon.edu/dlevin/MARKOV/markovmixing.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "P(A|B)=P(B|A)\\,P(A)/P(B) \\qquad \\text{Cadenas de Markov}"
 },
 {
  "slug": "statistics",
  "code": "27",
  "title": "Estadística e Inferencia",
  "en": "Statistics · Estimation, Hypothesis Testing & Causal Inference",
  "formula": "L(θ; x) = ∏ f(xᵢ | θ)   ·   IC 95%: x̄ ± 1.96 (s / √n)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Si la Probabilidad predice qué datos saldrán conociendo las reglas de la urna, la Estadística resuelve el problema INVERSO: viendo solo un puñado de datos ruidosos del mundo real, inferir cuáles son las reglas ocultas y cuánta incertidumbre tenemos.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Statistics · Estimation, Hypothesis Testing &amp; Causal Inference</i>"
     },
     {
      "type": "formula",
      "text": "L(θ; x) = ∏ f(xᵢ | θ)   ·   IC 95%: x̄ ± 1.96 (s / √n)",
      "tex": "L(\\theta ;x)=\\prod f(x_{i}\\,|\\,\\theta ) \\qquad \\mathrm{IC}\\,95\\%:\\bar{x}\\pm 1.96\\,(s/\\sqrt{n})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Si la Probabilidad predice qué datos saldrán conociendo las reglas de la urna, la Estadística resuelve el problema INVERSO: viendo solo un puñado de datos ruidosos del mundo real, inferir cuáles son las reglas ocultas y cuánta incertidumbre tenemos."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "vemZtEM63GY",
        "title": "p-values: What they are and how to interpret them",
        "channel": "StatQuest with Josh Starmer",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Separa descubrimientos científicos reales del puro ruido casual en ensayos clínicos, tests A/B de producto, física experimental (5 sigma en el CERN) y ciencias sociales."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       },
       {
        "slug": "biomathematics",
        "title": "Biomatemáticas"
       },
       {
        "slug": "math-finance",
        "title": "Finanzas Matemáticas y Economía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Estadística descriptiva y visualización",
        "simple": "Es resumir muchos datos en pocos números y gráficos fáciles de entender: el promedio, lo típico y lo raro. Un buen gráfico puede contar en un vistazo lo que una tabla esconde.",
        "def": "Medidas de centro (media, mediana, moda), de dispersión (rango, varianza, desviación típica, rango intercuartílico) y de forma (asimetría). Gráficos como histogramas, diagramas de caja y de dispersión revelan la distribución y los valores atípicos.",
        "ex": "Si en una empresa nueve personas ganan 2.000 € y una gana 100.000 €, la media es 11.800 €, pero la mediana, 2.000 €, describe mejor el salario típico. El «cuarteto de Anscombe» son cuatro conjuntos de datos con la misma media, varianza y correlación que se ven totalmente distintos al graficarlos.",
        "f": "x̄ = (1/n) Σ xᵢ   ·   s = √( Σ(xᵢ − x̄)² / (n−1) )",
        "src": [
         {
          "title": "Wikipedia: Descriptive statistics",
          "url": "https://en.wikipedia.org/wiki/Descriptive_statistics"
         },
         {
          "title": "Wikipedia: Anscombe's quartet",
          "url": "https://en.wikipedia.org/wiki/Anscombe%27s_quartet"
         }
        ],
        "ftex": "\\bar{x}=(1/n)\\,\\sum \\,x_{i} \\qquad s=\\sqrt{\\sum (x_{i}-\\bar{x})^{2}/(n-1)}"
       },
       {
        "t": "Estimación de Máxima Verosimilitud (MLE) e intervalos de confianza",
        "simple": "Máxima verosimilitud es elegir la explicación que hace más probable lo que observaste. Un intervalo de confianza no da un solo número, sino un rango donde probablemente está el valor real.",
        "def": "El estimador de máxima verosimilitud elige el parámetro θ que maximiza la verosimilitud L(θ) = P(datos | θ). Un intervalo de confianza del 95 % se construye con un procedimiento que, repetido muchas veces, contendría el valor verdadero en el 95 % de los casos.",
        "ex": "Si lanzas una moneda 100 veces y salen 60 caras, el estimador de máxima verosimilitud de la probabilidad de cara es 0,6. Un intervalo de confianza aproximado del 95 % es 0,6 ± 1,96·√(0,6·0,4/100) ≈ [0,50; 0,70].",
        "f": "θ̂ = argmax_θ L(θ)   ·   IC 95 % ≈ θ̂ ± 1,96·EE",
        "src": [
         {
          "title": "Wikipedia: Maximum likelihood estimation",
          "url": "https://en.wikipedia.org/wiki/Maximum_likelihood_estimation"
         },
         {
          "title": "Wikipedia: Confidence interval",
          "url": "https://en.wikipedia.org/wiki/Confidence_interval"
         }
        ],
        "ftex": "\\hat{\\theta }=\\operatorname{argmax} _{\\theta }\\,L(\\theta ) \\qquad \\mathrm{IC}\\,95\\%\\approx \\hat{\\theta }\\pm 1,96\\cdot \\mathrm{EE}"
       },
       {
        "t": "Contraste de hipótesis, p-valores y errores Tipo I / II",
        "simple": "Es como un juicio: se supone que «no pasa nada» hasta que los datos aporten pruebas fuertes en contra. Puedes equivocarte condenando a un inocente (error Tipo I) o absolviendo a un culpable (Tipo II).",
        "def": "Se plantea una hipótesis nula H₀. El p-valor es la probabilidad de obtener datos al menos tan extremos como los observados si H₀ fuera cierta. Si p &lt; α (a menudo 0,05), se rechaza H₀. Error Tipo I: rechazar una H₀ verdadera; Tipo II: no rechazar una H₀ falsa.",
        "ex": "Un p-valor de 0,03 no significa que haya un 3 % de probabilidad de que H₀ sea cierta: significa que, si H₀ fuera cierta, datos así de extremos saldrían un 3 % de las veces. Confundirlo es uno de los errores más comunes en ciencia.",
        "f": "p = P(datos tan extremos | H₀)   ·   α = P(error Tipo I)",
        "src": [
         {
          "title": "Wikipedia: Statistical hypothesis testing",
          "url": "https://en.wikipedia.org/wiki/Statistical_hypothesis_testing"
         },
         {
          "title": "Wikipedia: P-value",
          "url": "https://en.wikipedia.org/wiki/P-value"
         }
        ],
        "ftex": "p=P(\\text{datos}\\ \\tan \\ \\text{extremos}\\ |\\,H_{0}) \\qquad \\alpha =P(\\text{error Tipo}\\ I)"
       },
       {
        "t": "Inferencia Bayesiana y Bootstrap",
        "simple": "La inferencia bayesiana empieza con una creencia y la actualiza con los datos. El bootstrap es un truco de ordenador: remuestrear muchas veces tus propios datos para ver cuánto podrían variar los resultados.",
        "def": "En la inferencia bayesiana, la distribución a posteriori es proporcional a la verosimilitud por la distribución a priori. El bootstrap (Efron, 1979) estima la incertidumbre de un estadístico remuestreando los datos con reemplazo miles de veces.",
        "ex": "Para estimar el error de la mediana de 50 datos, se generan 10.000 muestras de 50 tomadas con reemplazo de los datos originales, se calcula la mediana de cada una y se observa cuánto varían.",
        "f": "P(θ | datos) ∝ P(datos | θ) · P(θ)",
        "src": [
         {
          "title": "Wikipedia: Bayesian inference",
          "url": "https://en.wikipedia.org/wiki/Bayesian_inference"
         },
         {
          "title": "Wikipedia: Bootstrapping (statistics)",
          "url": "https://en.wikipedia.org/wiki/Bootstrapping_(statistics)"
         }
        ],
        "ftex": "P(\\theta \\,|\\ \\text{datos})\\propto P(\\text{datos}\\ |\\,\\theta )\\cdot P(\\theta )"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué significa REALMENTE un p-valor = 0.03 (y qué NO significa)?",
        "a": "Significa: «SI el efecto fuera nulo (puro azar), habría un 3% de probabilidad de ver datos tan extremos o más que estos». NO significa que haya un 97% de probabilidad de que tu hipótesis sea cierta.",
        "f": "p-valor = P(Datos ≥ observados | H₀ cierta) ≠ P(H₀ | Datos)",
        "ftex": "p-\\text{valor}\\ =P(\\text{Datos}\\ \\ge \\ \\text{observados}\\ |\\,H_{0}\\ \\text{cierta})\\ne P(H_{0}\\,|\\ \\text{Datos})"
       },
       {
        "type": "Concepto",
        "q": "¿Qué hace la Estimación por Máxima Verosimilitud (MLE)?",
        "a": "Elige el valor del parámetro θ que hace MÁS PROBABLE haber observado la muestra de datos que realmente obtuviste. Entrenar con mínimos cuadrados o entropía cruzada suele ser equivalente a MLE.",
        "f": "θ̂_MLE = argmax_θ ∑ log f(xᵢ | θ)",
        "ftex": "\\hat{\\theta }_{\\mathrm{MLE}}=\\operatorname{argmax} _{\\theta }\\sum \\log \\,f(x_{i}\\,|\\,\\theta )"
       },
       {
        "type": "Advertencia",
        "q": "¿Por qué correlación no implica causalidad?",
        "a": "Porque dos variables X e Y pueden moverse juntas debido a un factor confusor oculto Z (ej. ventas de helados y quemaduras solares suben juntas en verano por Z = calor).",
        "f": "Z → X  y  Z → Y  crea correlación espuria X ↔ Y",
        "ftex": "Z\\to X\\ \\text{y}\\ \\,Z\\to Y\\ \\text{crea correlación espuria}\\ X\\leftrightarrow Y"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Qué relación invierten entre sí la Probabilidad y la Estadística?",
      "options": [
       "Son nombres sinónimos sin diferencia",
       "La probabilidad solo usa enteros y la estadística reales",
       "La estadística no utiliza distribuciones",
       "Probabilidad: Modelo conocido → predice datos; Estadística: Datos observados → infiere el modelo desconocido"
      ],
      "answer": 3,
      "explain": "Son problemas inversos complementarios: deducción desde el modelo generador frente a inducción cuantificada desde las observaciones."
     },
     {
      "type": "quiz",
      "q": "Si cuadruplicas el tamaño de muestra n (de 100 a 400 observaciones), ¿cómo se reduce el error estándar s / √n?",
      "options": [
       "Se reduce a la cuarta parte",
       "No cambia",
       "Se reduce a la mitad (porque √4 = 2)",
       "Se divide entre 16"
      ],
      "answer": 2,
      "explain": "La precisión estadística mejora con √n: para reducir el margen de error a la mitad necesitas 4 veces más datos."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "NIST Handbook of Statistical Methods",
        "sub": "NIST",
        "url": "https://itl.nist.gov/div898/handbook/index.htm",
        "kind": "doc"
       },
       {
        "title": "All of Statistics / Statistical Theory Notes (PDF)",
        "sub": "Ryan Martin (UIC)",
        "url": "https://homepages.math.uic.edu/~rgmartin/Teaching/Stat411/Notes/411notes.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "L(\\theta ;x)=\\prod f(x_{i}\\,|\\,\\theta ) \\qquad \\mathrm{IC}\\,95\\%:\\bar{x}\\pm 1.96\\,(s/\\sqrt{n})"
 },
 {
  "slug": "optimization",
  "code": "28",
  "title": "Optimización Matemática",
  "en": "Optimization · Convex, Linear Programming & Gradient Methods",
  "formula": "min_x f(x)   sujeto a   gᵢ(x) ≤ 0,  Ax = b",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Encontrar la mejor decisión posible (mínimo coste, máxima eficiencia, menor error) respetando recursos limitados. Cuando el paisaje f(x) tiene forma de cuenco (convexo), cualquier valle local es garantizadamente el mínimo global.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Optimization · Convex, Linear Programming &amp; Gradient Methods</i>"
     },
     {
      "type": "formula",
      "text": "min_x f(x)   sujeto a   gᵢ(x) ≤ 0,  Ax = b",
      "tex": "\\min _{x}\\,f(x)\\ \\text{sujeto}\\ a\\,g_{i}(x)\\le 0,Ax=b"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Encontrar la mejor decisión posible (mínimo coste, máxima eficiencia, menor error) respetando recursos limitados. Cuando el paisaje f(x) tiene forma de cuenco (convexo), cualquier valle local es garantizadamente el mínimo global."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "IHZwWFHWa-w",
        "title": "Gradient descent, how neural networks learn",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "GiJUAQMYNwo",
        "title": "Usamos Derivadas para Encontrar la Altura Máxima (Optimización)",
        "channel": "El Traductor de Ingeniería",
        "lang": "ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Planifica todas las rutas de aerolíneas y logística mundial, despacha redes eléctricas, entrena todo modelo de IA y optimiza carteras financieras."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       },
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       },
       {
        "slug": "control-theory",
        "title": "Teoría de Control e Ingeniería"
       },
       {
        "slug": "math-finance",
        "title": "Finanzas Matemáticas y Economía"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Programación Lineal (Simplex / puntos interiores)",
        "simple": "Es encontrar la mejor decisión cuando todo es «en línea recta»: ganar el máximo dinero con recursos limitados, o gastar lo mínimo cumpliendo ciertos requisitos.",
        "def": "Se maximiza o minimiza una función lineal sujeta a restricciones lineales. El óptimo está en un vértice de la región factible. El método Simplex (Dantzig, 1947) recorre vértices; los métodos de puntos interiores (Karmarkar, 1984) avanzan por dentro y garantizan tiempo polinómico.",
        "ex": "Una fábrica hace mesas (40 € de beneficio) y sillas (30 €) con madera y horas de trabajo limitadas. Las restricciones dibujan un polígono, y el máximo beneficio está en una de sus esquinas.",
        "f": "max cᵀx  sujeto a  Ax ≤ b, x ≥ 0",
        "src": [
         {
          "title": "Wikipedia: Linear programming",
          "url": "https://en.wikipedia.org/wiki/Linear_programming"
         },
         {
          "title": "Wikipedia: Simplex algorithm",
          "url": "https://en.wikipedia.org/wiki/Simplex_algorithm"
         }
        ],
        "ftex": "\\max \\,c^{T}x\\ \\text{sujeto}\\ a\\,Ax\\le b,x\\ge 0"
       },
       {
        "t": "Optimización Convexa (mínimo local = global)",
        "simple": "Si el terreno tiene forma de cuenco, cualquier punto donde ya no puedas bajar más es el fondo de verdad. No hay hoyos falsos donde quedarse atrapado.",
        "def": "Una función es convexa si el segmento entre dos puntos de su gráfica queda por encima de ella. En un problema convexo, todo mínimo local es global, y existen algoritmos eficientes para resolverlo. Mínimos cuadrados, SVM y muchos problemas de ingeniería son convexos.",
        "ex": "f(x) = x² es convexa: su único mínimo, en x = 0, es global. f(x) = x⁴ − x² no lo es: tiene dos hoyos, y un algoritmo de descenso puede caer en cualquiera de ellos.",
        "f": "f(tx + (1−t)y) ≤ t·f(x) + (1−t)·f(y)",
        "src": [
         {
          "title": "Wikipedia: Convex optimization",
          "url": "https://en.wikipedia.org/wiki/Convex_optimization"
         },
         {
          "title": "Wikipedia: Convex function",
          "url": "https://en.wikipedia.org/wiki/Convex_function"
         }
        ],
        "ftex": "f(tx+(1-t)y)\\le t\\cdot f(x)+(1-t)\\cdot f(y)"
       },
       {
        "t": "Multiplicadores de Lagrange y condiciones KKT",
        "simple": "Sirven para encontrar el máximo o el mínimo cuando hay una regla que cumplir, como sacar el mayor rectángulo posible con una cuerda de longitud fija.",
        "def": "Para optimizar f(x) con la restricción g(x) = 0, en el óptimo los gradientes son paralelos: ∇f = λ∇g, donde λ es el multiplicador de Lagrange. Las condiciones de Karush-Kuhn-Tucker (KKT) lo extienden a restricciones de desigualdad.",
        "ex": "Maximizar el área xy de un rectángulo de perímetro 2x + 2y = 20: con Lagrange, y = λ·2 y x = λ·2, así que x = y = 5. El mejor rectángulo es un cuadrado de área 25.",
        "f": "∇f(x) = λ ∇g(x)   ·   g(x) = 0",
        "src": [
         {
          "title": "Wikipedia: Lagrange multiplier",
          "url": "https://en.wikipedia.org/wiki/Lagrange_multiplier"
         },
         {
          "title": "Wikipedia: Karush–Kuhn–Tucker conditions",
          "url": "https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions"
         }
        ],
        "ftex": "\\nabla f(x)=\\lambda \\,\\nabla g(x) \\qquad g(x)=0"
       },
       {
        "t": "Descenso de Gradiente Estocástico (SGD, Momentum, Adam)",
        "simple": "Imagina que bajas una montaña con niebla: das un paso hacia donde más baja el terreno, una y otra vez. Así aprenden las redes neuronales, ajustando millones de números poco a poco para reducir su error.",
        "def": "El descenso de gradiente actualiza θ ← θ − η∇L(θ). En la versión estocástica (SGD) el gradiente se calcula con un pequeño lote de datos, lo que lo hace rápido. Momentum acumula velocidad para no zigzaguear; Adam (2014) adapta el tamaño de paso de cada parámetro.",
        "ex": "Si el paso η es demasiado grande, el algoritmo rebota y no converge; si es demasiado pequeño, tarda una eternidad. Adam es el optimizador por defecto en muchos proyectos de deep learning.",
        "f": "θₜ₊₁ = θₜ − η ∇L(θₜ)",
        "src": [
         {
          "title": "Wikipedia: Stochastic gradient descent",
          "url": "https://en.wikipedia.org/wiki/Stochastic_gradient_descent"
         },
         {
          "title": "Wikipedia: Gradient descent",
          "url": "https://en.wikipedia.org/wiki/Gradient_descent"
         }
        ],
        "ftex": "\\theta _{t+1}=\\theta _{t}-\\eta \\,\\nabla L(\\theta _{t})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Por qué la distinción clave en optimización no es «lineal vs no lineal», sino «convexo vs no convexo»?",
        "a": "En un problema CONVEXO (función y restricciones convexas) no existen trampas: todo mínimo local es automáticamente el mínimo GLOBAL y se resuelve rápido y con garantías en miles de variables.",
        "f": "f(λx + (1−λ)y) ≤ λf(x) + (1−λ)f(y)",
        "ftex": "f(\\lambda x+(1-\\lambda )y)\\le \\lambda f(x)+(1-\\lambda )f(y)"
       },
       {
        "type": "Intuición",
        "q": "¿Cuál es la intuición geométrica de los Multiplicadores de Lagrange ∇f = λ∇g?",
        "a": "En el punto óptimo sobre una valla de restricción g(x) = c, ya no puedes mejorar caminando a lo largo de la valla; por tanto, la pendiente de mejora ∇f debe ser perpendicular a la valla (paralela a ∇g).",
        "f": "∇f(x*) = λ ∇g(x*)",
        "ftex": "\\nabla f(x*)=\\lambda \\,\\nabla g(x*)"
       },
       {
        "type": "Aplicación",
        "q": "¿Por qué en Deep Learning usamos Descenso de Gradiente Estocástico (mini-batches) en vez de calcular el gradiente con los 10 millones de datos a la vez?",
        "a": "Porque un lote de 64 o 256 ejemplos da una estimación ruidosa pero sin sesgo de la pendiente costando 10,000 veces menos cómputo por paso, y ese ruido además ayuda a escapar de puntos de silla.",
        "f": "θ_{t+1} = θ_t − η ∇ℒ_{batch}(θ_t)",
        "ftex": "\\theta _{t+1}=\\theta _{t}-\\eta \\,\\nabla \\mathcal{L}_{\\mathrm{batch}}(\\theta _{t})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "¿Qué propiedad decisiva tiene minimizar una función estrictamente convexa (como f(x) = ||Ax − b||²)?",
      "options": [
       "Tiene infinitos mínimos locales distintos",
       "No tiene derivadas",
       "Solo puede resolverse probando números al azar",
       "Posee un único mínimo global y ningún mínimo local falso donde quedarse atrapado"
      ],
      "answer": 3,
      "explain": "La convexidad estricta garantiza que donde el gradiente se anula (∇f = 0) estás con total certeza en el único mínimo global."
     },
     {
      "type": "quiz",
      "q": "Si el learning rate η en descenso del gradiente se elige demasiado grande, ¿qué ocurre?",
      "options": [
       "Converge en exactamente un paso siempre",
       "Los pasos rebotan de un lado a otro del valle y el algoritmo oscila o diverge al infinito",
       "El gradiente se vuelve cero",
       "La matriz se vuelve simétrica"
      ],
      "answer": 1,
      "explain": "Un paso excesivo sobrepasa el fondo del valle y puede aumentar el valor de la función en cada iteración hasta explotar (NaN)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Lecture Notes on Optimization (UC Berkeley, PDF)",
        "sub": "Pravin Varaiya",
        "url": "https://people.eecs.berkeley.edu/~varaiya/papers_ps.dir/NOO.pdf",
        "kind": "doc"
       },
       {
        "title": "Introduction to Applied Linear Algebra (Least Squares &amp; Opt, PDF)",
        "sub": "S. Boyd, L. Vandenberghe",
        "url": "https://web.stanford.edu/~boyd/vmls/vmls.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "\\min _{x}\\,f(x)\\ \\text{sujeto}\\ a\\,g_{i}(x)\\le 0,Ax=b"
 },
 {
  "slug": "game-theory",
  "code": "29",
  "title": "Teoría de Juegos",
  "en": "Game Theory · Nash Equilibrium, Auctions & Mechanism Design",
  "formula": "uᵢ(sᵢ*, s_{-i}*) ≥ uᵢ(sᵢ, s_{-i}*)   ∀i",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "En optimización normal el entorno es pasivo; en Teoría de Juegos tu resultado depende de las decisiones de otros agentes inteligentes que también anticipan tus movimientos.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Game Theory · Nash Equilibrium, Auctions &amp; Mechanism Design</i>"
     },
     {
      "type": "formula",
      "text": "uᵢ(sᵢ*, s_{-i}*) ≥ uᵢ(sᵢ, s_{-i}*)   ∀i",
      "tex": "u_{i}(s_{i}*,s_{-i}*)\\ge u_{i}(s_{i},s_{-i}*)\\forall i"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "En optimización normal el entorno es pasivo; en Teoría de Juegos tu resultado depende de las decisiones de otros agentes inteligentes que también anticipan tus movimientos."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "mScpHTIi-kM",
        "title": "Once you understand game theory, you understand the world",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Diseña subastas de espectro 5G y anuncios online, explica tragedias de los bienes comunes, protocolos cripto/blockchain, evolución biológica y entrenamiento adversarial en IA."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "math-finance",
        "title": "Finanzas Matemáticas y Economía"
       },
       {
        "slug": "biomathematics",
        "title": "Biomatemáticas"
       },
       {
        "slug": "machine-learning",
        "title": "Machine Learning y Aprendizaje Estadístico"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Juegos de suma cero vs suma no nula",
        "simple": "En un juego de suma cero, lo que uno gana lo pierde el otro, como en el ajedrez. En uno de suma no nula, todos pueden ganar o todos perder, como en un acuerdo comercial.",
        "def": "En un juego de suma cero, la suma de los pagos de todos los jugadores es siempre cero. Von Neumann demostró en 1928 el teorema minimax: en los juegos finitos de suma cero entre dos jugadores, existe una estrategia mixta óptima para cada uno. En los de suma no nula, la cooperación puede beneficiar a todos.",
        "ex": "Piedra, papel o tijera es de suma cero, y su estrategia óptima es jugar cada opción al azar con probabilidad 1/3. El comercio entre dos países puede beneficiar a ambos (suma positiva).",
        "f": "Σ pagos = 0   ·   max_x min_y xᵀAy = min_y max_x xᵀAy",
        "src": [
         {
          "title": "Wikipedia: Zero-sum game",
          "url": "https://en.wikipedia.org/wiki/Zero-sum_game"
         },
         {
          "title": "Wikipedia: Minimax theorem",
          "url": "https://en.wikipedia.org/wiki/Minimax_theorem"
         }
        ],
        "ftex": "\\sum \\ \\text{pagos}\\ =0 \\qquad \\max _{x}\\,\\min _{y}\\,x^{T}Ay=\\min _{y}\\,\\max _{x}\\,x^{T}Ay"
       },
       {
        "t": "Dilema del Prisionero y estrategias dominantes",
        "simple": "Dos sospechosos están en celdas separadas. A cada uno le conviene delatar al otro, pase lo que pase, pero si ambos se callan les va mejor a los dos. Muestra por qué cooperar es difícil.",
        "def": "Una estrategia es dominante si da un mejor resultado sea cual sea la elección del rival. En el dilema del prisionero, confesar domina, así que ambos confiesan, aunque los dos callar sería mejor para ambos. Repetido muchas veces, estrategias como «ojo por ojo» (Axelrod, 1980) favorecen la cooperación.",
        "ex": "Si ambos callan, 1 año cada uno; si ambos delatan, 3 años; si uno delata y el otro calla, 0 y 5 años. Delatar siempre reduce tu condena, pero el resultado conjunto (3, 3) es peor que (1, 1).",
        "f": "(callar, callar) = (1, 1)  ·  (delatar, delatar) = (3, 3)  años de cárcel",
        "src": [
         {
          "title": "Wikipedia: Prisoner's dilemma",
          "url": "https://en.wikipedia.org/wiki/Prisoner%27s_dilemma"
         },
         {
          "title": "Wikipedia: Strategic dominance",
          "url": "https://en.wikipedia.org/wiki/Strategic_dominance"
         }
        ],
        "ftex": "(\\text{callar, callar})=(1,1) \\qquad (\\text{delatar, delatar})=(3,3)\\ \\text{años de cárcel}"
       },
       {
        "t": "Equilibrio de Nash (estrategias puras y mixtas)",
        "simple": "Un equilibrio de Nash es una situación en la que nadie gana cambiando su decisión por su cuenta, si los demás mantienen la suya. Es como un atasco donde ningún conductor gana cambiando de carril él solo.",
        "def": "Un perfil de estrategias es un equilibrio de Nash si ninguna estrategia individual mejora el pago de su jugador con las demás fijas. John Nash demostró en 1950 que todo juego finito tiene al menos un equilibrio, quizá en estrategias mixtas (al azar). Recibió el Nobel de Economía en 1994.",
        "ex": "En el dilema del prisionero, (delatar, delatar) es el único equilibrio de Nash. En piedra, papel o tijera no hay equilibrio en estrategias puras; el equilibrio es mezclar las tres opciones con probabilidad 1/3.",
        "f": "uᵢ(sᵢ*, s₋ᵢ*) ≥ uᵢ(sᵢ, s₋ᵢ*)  para toda sᵢ",
        "src": [
         {
          "title": "Wikipedia: Nash equilibrium",
          "url": "https://en.wikipedia.org/wiki/Nash_equilibrium"
         }
        ],
        "ftex": "u_{i}(s_{i}*,s_{-i}*)\\ge u_{i}(s_{i},s_{-i}*)\\ \\text{para toda}\\ s_{i}"
       },
       {
        "t": "Diseño de mecanismos y subastas (Vickrey)",
        "simple": "Es la teoría de juegos al revés: en vez de analizar un juego, diseñas las reglas para que a la gente le convenga decir la verdad. La subasta de Vickrey es un ejemplo famoso.",
        "def": "El diseño de mecanismos construye reglas para obtener un resultado deseado aunque los participantes actúen por interés propio. En la subasta de Vickrey (de sobre cerrado y segundo precio, 1961), gana quien puja más pero paga la segunda puja más alta; así, pujar tu valoración real es una estrategia dominante.",
        "ex": "Si valoras un cuadro en 100 € y pujas 100 €, nunca sales perdiendo: si ganas, pagas la puja del segundo, que es menor. Variantes de este mecanismo se usan en las subastas de anuncios online.",
        "f": "Ganador: max bᵢ   ·   Precio: segunda puja más alta",
        "src": [
         {
          "title": "Wikipedia: Mechanism design",
          "url": "https://en.wikipedia.org/wiki/Mechanism_design"
         },
         {
          "title": "Wikipedia: Vickrey auction",
          "url": "https://en.wikipedia.org/wiki/Vickrey_auction"
         }
        ],
        "ftex": "\\text{Ganador}:\\max \\,b_{i} \\qquad \\text{Precio: segunda puja más alta}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Qué es exactamente un Equilibrio de Nash?",
        "a": "Un perfil de estrategias donde NINGÚN jugador gana nada cambiando unilateralmente su propia decisión si los demás mantienen las suyas. John Nash demostró que siempre existe en juegos finitos permitiendo estrategias mixtas (probabilidades).",
        "f": "Nadie tiene incentivo unilateral a desviarse",
        "ftex": "\\text{Nadie tiene incentivo unilateral a desviarse}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué lección profunda enseña el Dilema del Prisionero?",
        "a": "Que la racionalidad egoísta individual puede conducir a un Equilibrio de Nash colectivamente pésimo (ambos traicionan) frente a cooperar, explicando carreras armamentísticas o sobrepesca.",
        "f": "Óptimo individual ≠ Óptimo colectivo (Pareto)",
        "ftex": "\\text{Óptimo individual}\\ \\ne \\ \\text{Óptimo colectivo (Pareto})"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué es el «Diseño de Mecanismos» (Teoría de Juegos inversa)?",
        "a": "En vez de analizar un juego dado, diseñar las REGLAS del juego (como la subasta de segundo precio de Vickrey) para que decir la verdad sea la estrategia dominante de cada participante.",
        "f": "Diseñar reglas ⇒ alinear incentivos",
        "ftex": "\\text{Diseñar reglas}\\ \\Rightarrow \\ \\text{alinear incentivos}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En piedra-papel-tijera, ¿cuál es el único Equilibrio de Nash?",
      "options": [
       "Elegir siempre piedra",
       "Jugar una estrategia mixta eligiendo cada opción con probabilidad 1/3",
       "Alternar piedra y papel de forma predecible",
       "No existe ningún equilibrio"
      ],
      "answer": 1,
      "explain": "Cualquier patrón determinista o sesgado puede ser explotado por el rival; 1/3, 1/3, 1/3 hace indiferente al oponente."
     },
     {
      "type": "quiz",
      "q": "¿Es siempre un Equilibrio de Nash el mejor resultado posible para el grupo en conjunto?",
      "options": [
       "No: como muestra el Dilema del Prisionero, un Equilibrio de Nash puede ser ineficiente para todos",
       "Sí, por definición maximiza la suma total",
       "Solo en juegos de dos robots",
       "Solo cuando el juego dura infinitas rondas"
      ],
      "answer": 0,
      "explain": "Estabilidad frente a desviaciones individuales (Nash) no garantiza optimalidad colectiva (óptimo de Pareto)."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Surreal Numbers and Games (MIT, PDF)",
        "sub": "MIT SP.268 Notes",
        "url": "https://web.mit.edu/sp.268/www/2010/surreal.pdf",
        "kind": "doc"
       },
       {
        "title": "Mathematics Stack Exchange — Game Theory",
        "sub": "Comunidad MSE · copia archivada",
        "url": "https://web.archive.org/web/20260731051025/https://math.stackexchange.com/questions/tagged/game-theory",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "u_{i}(s_{i}*,s_{-i}*)\\ge u_{i}(s_{i},s_{-i}*)\\forall i"
 },
 {
  "slug": "math-finance",
  "code": "30",
  "title": "Finanzas Matemáticas y Economía",
  "en": "Mathematical Finance & Economics",
  "formula": "dS_t = μ S_t dt + σ S_t dW_t   ·   Cálculo de Itô",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Combina procesos estocásticos (movimiento browniano), ecuaciones diferenciales parciales, optimización de carteras y teoría de redes/equilibrio general para valorar riesgo, derivados e incentivos económicos.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Mathematical Finance &amp; Economics</i>"
     },
     {
      "type": "formula",
      "text": "dS_t = μ S_t dt + σ S_t dW_t   ·   Cálculo de Itô",
      "tex": "dS_{t}=\\mu \\,S_{t}\\,dt+\\sigma \\,S_{t}\\,dW_{t} \\qquad \\text{Cálculo de Itô}"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Combina procesos estocásticos (movimiento browniano), ecuaciones diferenciales parciales, optimización de carteras y teoría de redes/equilibrio general para valorar riesgo, derivados e incentivos económicos."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "A5w-dEgIU1M",
        "title": "The Equation That Beat Wall Street (Black-Scholes)",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Gestiona pensiones, seguros, valoración de opciones (Black-Scholes), control de riesgo cuantitativo y política monetaria macroeconómica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "game-theory",
        "title": "Teoría de Juegos"
       },
       {
        "slug": "statistics",
        "title": "Estadística e Inferencia"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Valor temporal del dinero y optimización media-varianza (Markowitz)",
        "simple": "Un euro hoy vale más que un euro dentro de un año, porque lo puedes invertir. Markowitz enseñó que no hay que poner todos los huevos en la misma cesta: mezclar inversiones reduce el riesgo.",
        "def": "El valor presente de un pago futuro C dentro de t años, con un tipo de interés r, es C/(1 + r)ᵗ. Harry Markowitz (1952) propuso elegir carteras que maximicen el rendimiento esperado para cada nivel de riesgo (varianza), lo que dibuja la «frontera eficiente». Recibió el Nobel en 1990.",
        "ex": "1.000 € dentro de 5 años al 5 % equivalen hoy a 1.000/1,05⁵ ≈ 783,53 €. Combinar dos activos que no se mueven igual da una cartera con menos riesgo que cada uno por separado.",
        "f": "VP = C / (1 + r)ᵗ   ·   σ²_p = wᵀΣw",
        "src": [
         {
          "title": "Wikipedia: Time value of money",
          "url": "https://en.wikipedia.org/wiki/Time_value_of_money"
         },
         {
          "title": "Wikipedia: Modern portfolio theory",
          "url": "https://en.wikipedia.org/wiki/Modern_portfolio_theory"
         }
        ],
        "ftex": "\\mathrm{VP}=C/(1+r)^{t} \\qquad \\sigma ^{2}_{p}=w^{T}\\Sigma w"
       },
       {
        "t": "Movimiento Browniano Geométrico y Lema de Itô",
        "simple": "Los precios de las acciones tienen una tendencia más un temblor al azar. El movimiento browniano geométrico es el modelo matemático de ese temblor, y el lema de Itô es la regla para hacer cálculo con él.",
        "def": "El movimiento browniano geométrico modela un precio S con dS = μS dt + σS dW, donde W es un proceso de Wiener, y garantiza que el precio nunca sea negativo. El lema de Itô es la regla de la cadena del cálculo estocástico; incluye un término extra porque (dW)² = dt.",
        "ex": "Con μ = 7 % anual y σ = 20 %, el modelo genera trayectorias de precios con tendencia al alza pero con mucho ruido, parecidas a gráficos reales de bolsa.",
        "f": "dS = μS dt + σS dW   ·   df = (f_t + μS f_S + ½σ²S² f_SS) dt + σS f_S dW",
        "src": [
         {
          "title": "Wikipedia: Geometric Brownian motion",
          "url": "https://en.wikipedia.org/wiki/Geometric_Brownian_motion"
         },
         {
          "title": "Wikipedia: Itô's lemma",
          "url": "https://en.wikipedia.org/wiki/It%C3%B4%27s_lemma"
         }
        ],
        "ftex": "dS=\\mu S\\,dt+\\sigma S\\,dW \\qquad df=(f_{t}+\\mu S\\,f_{S}+\\tfrac{1}{2}\\sigma ^{2}S^{2}\\,f_{\\mathrm{SS}})\\,dt+\\sigma S\\,f_{S}\\,dW"
       },
       {
        "t": "Principio de no arbitraje y ecuación de Black-Scholes",
        "simple": "El arbitraje sería ganar dinero sin riesgo y sin invertir nada, como comprar barato en un sitio y vender caro en otro al instante. Suponiendo que eso no existe, se puede calcular el precio justo de una opción financiera.",
        "def": "Una opción da el derecho, no la obligación, de comprar o vender un activo a un precio fijado. Black y Scholes (1973), con aportes de Merton, dedujeron su precio construyendo una cartera sin riesgo y exigiendo que no haya arbitraje. Scholes y Merton recibieron el Nobel en 1997.",
        "ex": "La fórmula da el precio de una opción de compra según el precio actual, el precio de ejercicio, el tiempo, el tipo de interés y la volatilidad, sin depender de lo que se espere que suba la acción.",
        "f": "∂V/∂t + ½σ²S² ∂²V/∂S² + rS ∂V/∂S − rV = 0",
        "src": [
         {
          "title": "Wikipedia: Black–Scholes model",
          "url": "https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model"
         },
         {
          "title": "Wikipedia: Arbitrage",
          "url": "https://en.wikipedia.org/wiki/Arbitrage"
         }
        ],
        "ftex": "\\partial V/\\partial t+\\tfrac{1}{2}\\sigma ^{2}S^{2}\\,\\partial ^{2}V/\\partial S^{2}+rS\\,\\partial V/\\partial S-rV=0"
       },
       {
        "t": "Redes económicas y equilibrio general",
        "simple": "La economía es una red enorme: lo que pasa en un mercado afecta a todos los demás. El equilibrio general estudia si existen precios con los que todos los mercados quedan «en orden» a la vez.",
        "def": "La teoría del equilibrio general (Walras, siglo XIX) busca precios en los que la oferta iguala a la demanda en todos los mercados a la vez. Arrow y Debreu demostraron en 1954 que ese equilibrio existe bajo ciertas condiciones, usando teoremas de punto fijo. Las redes económicas estudian cómo se propagan los choques entre sectores.",
        "ex": "Una subida del precio del petróleo se transmite al transporte, luego a los alimentos y luego a casi todo. Las tablas input-output de Leontief (Nobel 1973) modelan esas dependencias entre sectores.",
        "f": "Exceso de demanda z(p*) = 0",
        "src": [
         {
          "title": "Wikipedia: General equilibrium theory",
          "url": "https://en.wikipedia.org/wiki/General_equilibrium_theory"
         },
         {
          "title": "Wikipedia: Input–output model",
          "url": "https://en.wikipedia.org/wiki/Input%E2%80%93output_model"
         }
        ],
        "ftex": "\\text{Exceso de demanda}\\ z(p*)=0"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué es el principio de «No Arbitraje» en finanzas matemáticas?",
        "a": "No existen «almuerzos gratis» sin riesgo: dos carteras que producen exactamente el mismo pago futuro en todos los escenarios posibles DEBEN tener exactamente el mismo precio hoy.",
        "f": "Mismo flujo futuro seguro ⇒ Mismo precio hoy",
        "ftex": "\\text{Mismo flujo futuro seguro}\\ \\Rightarrow \\ \\text{Mismo precio hoy}"
       },
       {
        "type": "Concepto",
        "q": "¿Por qué hace falta el Cálculo de Itô en vez del cálculo normal para precios bursátiles?",
        "a": "Porque una trayectoria browniana W_t es continua pero tan infinitamente dentada que (dW_t)² = dt no es despreciable, añadiendo un término extra de segunda derivada al cambiar de variable (Lema de Itô).",
        "f": "df(W_t) = f'(W_t) dW_t + ½ f''(W_t) dt",
        "ftex": "df(W_{t})=f'(W_{t})\\,dW_{t}+\\tfrac{1}{2}\\,f''(W_{t})\\,dt"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué demostró Harry Markowitz sobre la diversificación de carteras?",
        "a": "Que combinar activos no perfectamente correlacionados reduce la varianza (riesgo) total por debajo del promedio de sus riesgos individuales sin sacrificar retorno esperado.",
        "f": "Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y)",
        "ftex": "\\operatorname{Var} (X+Y)=\\operatorname{Var} (X)+\\operatorname{Var} (Y)+2\\,\\operatorname{Cov} (X,Y)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "En el Lema de Itô para procesos estocásticos con movimiento browniano W_t, ¿a qué equivale el cuadrado infinitesimal (dW_t)²?",
      "options": [
       "dt",
       "0",
       "(dt)²",
       "1"
      ],
      "answer": 0,
      "explain": "La varianza del movimiento browniano crece linealmente con el tiempo (Var(ΔW) = Δt), por lo que (dW_t)² es de orden dt y no se anula."
     },
     {
      "type": "quiz",
      "q": "¿Cuándo ofrece mayor reducción de riesgo combinar dos activos con igual rentabilidad esperada en una cartera?",
      "options": [
       "Cuando tienen correlación +1 (suben y bajan idéntico)",
       "Nunca, el riesgo siempre se suma",
       "Cuando tienen correlación baja o negativa",
       "Cuando se compra uno solo"
      ],
      "answer": 2,
      "explain": "Cuanto menor (o más negativa) es la covarianza entre activos, más se cancelan sus fluctuaciones mutuas."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Lectures on Stochastic Processes (PDF)",
        "sub": "Kiyosi Itô · copia archivada",
        "url": "https://web.archive.org/web/20210726222143/http://www.math.tifr.res.in/~publ/ln/tifr24.pdf",
        "kind": "doc"
       },
       {
        "title": "Introduction to Stochastic Processes (UT Austin, PDF)",
        "sub": "Gordan Žitković · copia archivada",
        "url": "https://web.archive.org/web/20171215082808/http://www.ma.utexas.edu:80/users/gordanz/notes/introduction_to_stochastic_processes.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "dS_{t}=\\mu \\,S_{t}\\,dt+\\sigma \\,S_{t}\\,dW_{t} \\qquad \\text{Cálculo de Itô}"
 },
 {
  "slug": "numerical-signal",
  "code": "31",
  "title": "Análisis Numérico y Procesamiento de Señales",
  "en": "Numerical Analysis & Signal Processing",
  "formula": "x_{n+1} = x_n − f(x_n)/f'(x_n)   ·   f_s > 2 f_{max} (Nyquist)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Las computadoras no manejan el infinito ni números reales de infinitos decimales: el Análisis Numérico discretiza ecuaciones continuas en mallas finitas controlando el error de redondeo y estabilidad. El Procesamiento de Señales filtra, muestrea y comprime ondas digitales.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Numerical Analysis &amp; Signal Processing</i>"
     },
     {
      "type": "formula",
      "text": "x_{n+1} = x_n − f(x_n)/f'(x_n)   ·   f_s &gt; 2 f_{max} (Nyquist)",
      "tex": "x_{n+1}=x_{n}-f(x_{n})/f'(x_{n}) \\qquad f_{s}>2\\,f_{\\max }\\,(\\text{Nyquist})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Las computadoras no manejan el infinito ni números reales de infinitos decimales: el Análisis Numérico discretiza ecuaciones continuas en mallas finitas controlando el error de redondeo y estabilidad. El Procesamiento de Señales filtra, muestrea y comprime ondas digitales."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 20,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "KuXjwB4LzSA",
        "title": "But what is a convolution? (Señales y Procesamiento)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       },
       {
        "id": "EFGrElc0FRk",
        "title": "SERIE DE FOURIER — Parte 2: La Interpretación",
        "channel": "El Traductor de Ingeniería",
        "lang": "ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Permite simular puentes y aviones antes de fabricarlos (Elementos Finitos), renderizar audio/video, telecomunicaciones 5G, resonancias magnéticas y álgebra lineal de supercomputación."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "calculus-analysis",
        "title": "Cálculo, Análisis Real y Fourier"
       },
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "computer-science",
        "title": "Ciencias de la Computación e Información"
       },
       {
        "slug": "control-theory",
        "title": "Teoría de Control e Ingeniería"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Aritmética de punto flotante (IEEE 754) y condicionamiento",
        "simple": "Los ordenadores guardan los números decimales con un número limitado de cifras, así que se redondean. Por eso 0,1 + 0,2 no da exactamente 0,3 en muchos lenguajes de programación.",
        "def": "El estándar IEEE 754 representa los números como signo × mantisa × 2^exponente; en doble precisión hay unas 15-16 cifras significativas. Un problema está mal condicionado si pequeños cambios en los datos producen grandes cambios en el resultado, lo que amplifica los errores de redondeo.",
        "ex": "En Python, 0.1 + 0.2 == 0.3 devuelve False, porque 0,1 no tiene representación binaria exacta. Restar dos números casi iguales hace perder muchas cifras correctas (cancelación catastrófica).",
        "f": "x = (−1)ˢ · 1,m · 2^(e − 1023)   ·   κ(A) = ‖A‖·‖A⁻¹‖",
        "src": [
         {
          "title": "Wikipedia: IEEE 754",
          "url": "https://en.wikipedia.org/wiki/IEEE_754"
         },
         {
          "title": "Wikipedia: Condition number",
          "url": "https://en.wikipedia.org/wiki/Condition_number"
         }
        ],
        "ftex": "x=(-1)^{s}\\cdot 1,m\\cdot 2^{e-1023} \\qquad \\kappa (A)=\\| A\\| \\cdot \\| A^{-1}\\| "
       },
       {
        "t": "Búsqueda de raíces (Newton-Raphson) e integración numérica",
        "simple": "Para resolver una ecuación difícil, el ordenador adivina un valor y lo mejora una y otra vez siguiendo la pendiente de la curva. Para integrar, suma áreas de muchos rectangulitos o trapecios.",
        "def": "El método de Newton-Raphson aproxima una raíz con xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ); cerca de la raíz converge cuadráticamente (las cifras correctas se duplican en cada paso). La integración numérica usa reglas como la del trapecio o la de Simpson.",
        "ex": "Para calcular √2 (raíz de x² − 2) desde x₀ = 1: x₁ = 1,5; x₂ ≈ 1,41667; x₃ ≈ 1,414216. En tres pasos ya hay 6 cifras correctas.",
        "f": "xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)",
        "src": [
         {
          "title": "Wikipedia: Newton's method",
          "url": "https://en.wikipedia.org/wiki/Newton%27s_method"
         },
         {
          "title": "Wikipedia: Numerical integration",
          "url": "https://en.wikipedia.org/wiki/Numerical_integration"
         }
        ],
        "ftex": "x_{n+1}=x_{n}-f(x_{n})/f'(x_{n})"
       },
       {
        "t": "Diferencias finitas y Elementos Finitos (FEM)",
        "simple": "Para simular cómo se dobla un puente o cómo fluye el calor, se divide el objeto en miles de trocitos pequeños y se resuelven ecuaciones sencillas en cada uno.",
        "def": "Las diferencias finitas aproximan derivadas con diferencias en una malla regular. El método de elementos finitos divide el dominio en elementos (triángulos, tetraedros) y aproxima la solución con funciones simples en cada uno; se adapta bien a geometrías complicadas.",
        "ex": "f′(x) ≈ [f(x + h) − f(x − h)] / 2h. Los ingenieros usan elementos finitos para simular choques de coches, el comportamiento de estructuras y el flujo de aire alrededor de un ala.",
        "f": "f′(x) ≈ [f(x+h) − f(x−h)] / 2h",
        "src": [
         {
          "title": "Wikipedia: Finite difference method",
          "url": "https://en.wikipedia.org/wiki/Finite_difference_method"
         },
         {
          "title": "Wikipedia: Finite element method",
          "url": "https://en.wikipedia.org/wiki/Finite_element_method"
         }
        ],
        "ftex": "f'(x)\\approx [f(x+h)-f(x-h)]/2h"
       },
       {
        "t": "Teorema de muestreo de Nyquist-Shannon, FFT y Wavelets",
        "simple": "Para grabar un sonido digitalmente hay que medirlo muchas veces por segundo. Si mides al menos el doble de rápido que la nota más aguda, puedes reconstruirlo perfectamente. La FFT separa rapidísimo un sonido en sus notas.",
        "def": "El teorema de Nyquist-Shannon dice que una señal sin frecuencias por encima de B se reconstruye exactamente si se muestrea a más de 2B muestras por segundo. La Transformada Rápida de Fourier (FFT, Cooley-Tukey, 1965) calcula la DFT en O(n log n) en vez de O(n²). Las wavelets analizan la señal a la vez en tiempo y en frecuencia.",
        "ex": "El oído humano llega a unos 20 kHz, por eso los CD muestrean a 44,1 kHz, algo más del doble. JPEG 2000 comprime imágenes con wavelets.",
        "f": "f_muestreo &gt; 2·f_máx   ·   FFT: O(n log n)",
        "src": [
         {
          "title": "Wikipedia: Nyquist–Shannon sampling theorem",
          "url": "https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem"
         },
         {
          "title": "Wikipedia: Fast Fourier transform",
          "url": "https://en.wikipedia.org/wiki/Fast_Fourier_transform"
         },
         {
          "title": "Wikipedia: Wavelet",
          "url": "https://en.wikipedia.org/wiki/Wavelet"
         }
        ],
        "ftex": "f_{\\text{muestreo}} > 2\\cdot f_{\\text{máx}} \\qquad \\mathrm{FFT}: O(n \\log n)"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "¿Por qué en Python/C/JS ocurre que 0.1 + 0.2 == 0.30000000000000004?",
        "a": "Porque el punto flotante IEEE 754 representa fracciones en base 2 (binario), y 1/10 en binario es periódico infinito (0.000110011...), introduciendo un error de redondeo de ~10⁻¹⁶.",
        "f": "Nunca compares floats con == directo; usa |a − b| &lt; ε",
        "ftex": "\\text{Nunca compares floats con}\\ ==\\ \\text{directo; usa}\\ |a-b|<\\varepsilon "
       },
       {
        "type": "Algoritmo",
        "q": "¿Por qué la Transformada Rápida de Fourier (FFT) se considera uno de los algoritmos más importantes del siglo XX?",
        "a": "Porque reduce calcular la transformada discreta de Fourier de O(N²) a O(N log N): para 1 millón de muestras pasa de 1 billón de operaciones a ~20 millones (tiempo real en audio y Wi-Fi).",
        "f": "DFT: O(N²)   →   FFT: O(N log₂ N)",
        "ftex": "\\mathrm{DFT}:O(N^{2})\\to \\mathrm{FFT}:O(N\\,\\log _{2}\\,N)"
       },
       {
        "type": "Teorema clave",
        "q": "¿Qué garantiza el Teorema de Muestreo de Nyquist-Shannon (por eso el audio CD usa 44.1 kHz)?",
        "a": "Que una señal continua limitada a frecuencia máxima f_max puede reconstruirse SIN PÉRDIDA alguna a partir de muestras discretas si muestreas a más del doble: f_s &gt; 2 f_max (oído humano ≤ 20 kHz → &gt; 40 kHz).",
        "f": "f_s &gt; 2 f_{max}  evita el aliasing",
        "ftex": "f_{s}>2\\,f_{\\max }\\ \\text{evita el aliasing}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si quieres digitalizar sin aliasing una señal cuya frecuencia más alta es 15 kHz, ¿cuál debe ser la frecuencia mínima de muestreo según Nyquist?",
      "options": [
       "Mayor que 30 kHz",
       "7.5 kHz",
       "15 kHz",
       "150 kHz"
      ],
      "answer": 0,
      "explain": "El criterio de Nyquist-Shannon exige muestrear estrictamente por encima del doble del ancho de banda máximo: 2 × 15 kHz = 30 kHz."
     },
     {
      "type": "quiz",
      "q": "En el método de Newton-Raphson x_{n+1} = x_n − f(x_n)/f'(x_n), ¿cómo converge típicamente cuando estás cerca de una raíz simple?",
      "options": [
       "No converge nunca",
       "Cuadráticamente: el número de decimales correctos aproximadamente se DUPLICA en cada iteración",
       "Gana 1 decimal cada 1000 pasos",
       "Solo funciona para rectas"
      ],
      "answer": 1,
      "explain": "La convergencia cuadrática hace que en apenas 4–6 iteraciones se alcance toda la precisión de 64 bits."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "A Concise Introduction to Numerical Analysis (PDF)",
        "sub": "Douglas N. Arnold · copia archivada",
        "url": "https://web.archive.org/web/20130718112346/http://www.ima.umn.edu:80/~arnold/597.00-01/nabook.pdf",
        "kind": "doc"
       },
       {
        "title": "Foundations of Signal Processing (PDF)",
        "sub": "Vetterli, Kovačević, Goyal",
        "url": "https://www.fourierandwavelets.org/FSP_v1.1_2014.pdf",
        "kind": "doc"
       },
       {
        "title": "Introduction to Signal Processing (PDF)",
        "sub": "Sophocles J. Orfanidis · copia archivada",
        "url": "https://web.archive.org/web/20240308012447/https://www.ece.rutgers.edu/~orfanidi/intro2sp/orfanidis-i2sp.pdf",
        "kind": "doc"
       },
       {
        "title": "Linear Algebra, Signal Processing, and Wavelets (Python, PDF)",
        "sub": "Øyvind Ryan · copia archivada",
        "url": "https://web.archive.org/web/20170329045704/http://www.uio.no:80/studier/emner/matnat/math/MAT-INF2360/v15/kompendium/applinalgpython.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "x_{n+1}=x_{n}-f(x_{n})/f'(x_{n}) \\qquad f_{s}>2\\,f_{\\max }\\,(\\text{Nyquist})"
 },
 {
  "slug": "control-theory",
  "code": "32",
  "title": "Teoría de Control e Ingeniería",
  "en": "Control Theory & Engineering · Feedback, PID & Kalman",
  "formula": "u(t) = K_p e(t) + K_i ∫ e(τ)dτ + K_d de/dt   ·   ẋ = Ax + Bu",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Cómo hacer que un sistema físico inestable o perturbado (un cohete aterrizando en vertical, un piloto automático, un termostato) se comporte como queremos midiendo el error con sensores y cerrando un bucle de realimentación (feedback).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Control Theory &amp; Engineering · Feedback, PID &amp; Kalman</i>"
     },
     {
      "type": "formula",
      "text": "u(t) = K_p e(t) + K_i ∫ e(τ)dτ + K_d de/dt   ·   ẋ = Ax + Bu",
      "tex": "u(t)=K_{p}\\,e(t)+K_{i}\\int e(\\tau )d\\tau +K_{d}\\,de/dt \\qquad \\dot{x}=Ax+Bu"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Cómo hacer que un sistema físico inestable o perturbado (un cohete aterrizando en vertical, un piloto automático, un termostato) se comporte como queremos midiendo el error con sensores y cerrando un bucle de realimentación (feedback)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "Pi7l8mMjYVE",
        "title": "Control Bootcamp: Overview (Feedback, Estabilidad y Espacio de Estados)",
        "channel": "Steve Brunton",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Mantiene en pie robots bípedos, aterriza cohetes Falcon 9, estabiliza redes eléctricas, guía aviones y estima posiciones con el Filtro de Kalman."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "linear-algebra",
        "title": "Álgebra Lineal: Vectores y Matrices"
       },
       {
        "slug": "complex-analysis",
        "title": "Análisis Complejo y Funcional"
       },
       {
        "slug": "optimization",
        "title": "Optimización Matemática"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Bucle abierto vs realimentación negativa (Feedback loop)",
        "simple": "En bucle abierto haces algo sin comprobar el resultado, como una tostadora con temporizador. Con realimentación mides el resultado y corriges, como un termostato que enciende la calefacción solo cuando hace frío.",
        "def": "Un sistema en lazo abierto aplica una entrada sin medir la salida. En lazo cerrado con realimentación negativa, el controlador compara la salida medida con la referencia y actúa según el error. Esto hace al sistema más robusto ante perturbaciones y errores del modelo.",
        "ex": "El regulador centrífugo de James Watt (1788) controlaba la velocidad de las máquinas de vapor por realimentación. Hoy el control de crucero de un coche mantiene la velocidad aunque haya cuestas.",
        "f": "e(t) = r(t) − y(t)",
        "src": [
         {
          "title": "Wikipedia: Negative feedback",
          "url": "https://en.wikipedia.org/wiki/Negative_feedback"
         },
         {
          "title": "Wikipedia: Open-loop controller",
          "url": "https://en.wikipedia.org/wiki/Open-loop_controller"
         }
        ],
        "ftex": "e(t)=r(t)-y(t)"
       },
       {
        "t": "Controlador PID (Proporcional-Integral-Derivativo)",
        "simple": "Un controlador PID corrige según tres cosas: cuánto te has desviado ahora (P), cuánto error has acumulado (I) y lo rápido que está cambiando el error (D). Es el controlador más usado del mundo.",
        "def": "La señal de control es u(t) = Kₚe + Kᵢ∫e dt + K_d de/dt. El término P reacciona al error actual, el I elimina el error que persiste y el D amortigua las oscilaciones. Ajustar las tres constantes (sintonizar) es todo un arte.",
        "ex": "Los drones mantienen el equilibrio con controladores PID que ajustan cientos de veces por segundo la velocidad de cada hélice. Un horno con solo P suele quedarse algo por debajo de la temperatura objetivo; el término I corrige esa diferencia.",
        "f": "u(t) = Kₚ e(t) + Kᵢ ∫ e(τ) dτ + K_d de/dt",
        "src": [
         {
          "title": "Wikipedia: PID controller",
          "url": "https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller"
         }
        ],
        "ftex": "u(t)=K_{p}\\,e(t)+K_{i}\\int e(\\tau )\\,d\\tau +K_{d}\\,de/dt"
       },
       {
        "t": "Transformada de Laplace, polos y estabilidad",
        "simple": "La transformada de Laplace convierte ecuaciones diferenciales difíciles en multiplicaciones sencillas. Los «polos» son números especiales que indican si el sistema se calma solo o se descontrola.",
        "def": "La transformada de Laplace F(s) = ∫₀^∞ f(t)e^(−st) dt convierte derivadas en multiplicaciones por s. La función de transferencia G(s) relaciona la entrada con la salida. El sistema es estable si todos los polos de G(s) tienen parte real negativa (están en el semiplano izquierdo).",
        "ex": "G(s) = 1/(s + 2) tiene un polo en −2: estable, la respuesta decae como e^(−2t). G(s) = 1/(s − 1) tiene un polo en +1: inestable, la respuesta crece como eᵗ.",
        "f": "F(s) = ∫₀^∞ f(t) e^(−st) dt   ·   estable ⇔ Re(polos) &lt; 0",
        "src": [
         {
          "title": "Wikipedia: Laplace transform",
          "url": "https://en.wikipedia.org/wiki/Laplace_transform"
         },
         {
          "title": "Wikipedia: Transfer function",
          "url": "https://en.wikipedia.org/wiki/Transfer_function"
         }
        ],
        "ftex": "F(s)=\\int _{0}^{\\infty }f(t)\\,e^{-st}\\,dt \\qquad \\text{estable}\\ \\Leftrightarrow \\operatorname{Re} (\\text{polos})<0"
       },
       {
        "t": "Espacio de estados, LQR y Filtro de Kalman",
        "simple": "El filtro de Kalman adivina dónde está algo combinando lo que predices con lo que miden sensores imperfectos, como un GPS que mezcla su cálculo con señales ruidosas. LQR busca la forma más eficiente de controlar el sistema.",
        "def": "El modelo en espacio de estados es ẋ = Ax + Bu, y = Cx. El regulador lineal cuadrático (LQR) elige la ley de control que minimiza un coste cuadrático entre el error y el esfuerzo. El filtro de Kalman (1960) estima el estado óptimo a partir de mediciones con ruido, alternando predicción y corrección.",
        "ex": "El filtro de Kalman se usó en la navegación del programa Apolo y hoy está en móviles, drones y coches autónomos para fusionar GPS, acelerómetros y giroscopios.",
        "f": "ẋ = Ax + Bu   ·   x̂ₖ = x̂ₖ⁻ + Kₖ (zₖ − H x̂ₖ⁻)",
        "src": [
         {
          "title": "Wikipedia: State-space representation",
          "url": "https://en.wikipedia.org/wiki/State-space_representation"
         },
         {
          "title": "Wikipedia: Kalman filter",
          "url": "https://en.wikipedia.org/wiki/Kalman_filter"
         },
         {
          "title": "Wikipedia: Linear–quadratic regulator",
          "url": "https://en.wikipedia.org/wiki/Linear%E2%80%93quadratic_regulator"
         }
        ],
        "ftex": "\\dot{x}=Ax+Bu \\qquad \\hat{x}_{k}=\\hat{x}_{k}^{-}+K_{k}\\,(z_{k}-H\\,\\hat{x}_{k}^{-})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Intuición",
        "q": "¿Qué papel cumple cada letra de un controlador PID frente al error e(t)?",
        "a": "P (Proporcional) reacciona al error PRESENTE; I (Integral) acumula errores PASADOS para eliminar desvíos residuales; D (Derivativo) frena anticipando la tendencia FUTURA para no pasarse de largo.",
        "f": "P: presente · I: pasado · D: futuro (amortiguación)",
        "ftex": "P:\\ \\text{presente}\\ \\cdot I:\\ \\text{pasado}\\ \\cdot D:\\ \\text{futuro (amortiguación})"
       },
       {
        "type": "Concepto",
        "q": "¿Cuándo es estable un sistema lineal continuo ẋ = Ax (o en el plano de Laplace s)?",
        "a": "Cuando TODOS los autovalores de A (los polos de la función de transferencia) tienen parte real estrictamente NEGATIVA, haciendo que las perturbaciones se amortigüen como e^(−αt).",
        "f": "Re(λᵢ) &lt; 0  ∀i  ⇒  sistema asintóticamente estable",
        "ftex": "\\operatorname{Re} (\\lambda _{i})<0\\forall i\\Rightarrow \\ \\text{sistema asintóticamente estable}"
       },
       {
        "type": "Aplicación",
        "q": "¿Qué logra el Filtro de Kalman (que llevó al Apolo 11 a la Luna)?",
        "a": "Fusiona de forma óptima las predicciones de un modelo físico ruidoso con lecturas de sensores también ruidosas (GPS, giroscopios), ponderando cada uno según su covarianza de incertidumbre.",
        "f": "Predicción física + Medición sensor → Estimación óptima",
        "ftex": "\\text{Predicción física}\\ +\\ \\text{Medición sensor}\\ \\to \\ \\text{Estimación óptima}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si en un controlador observas que el dron se acerca al objetivo a demasiada velocidad y oscila pasándose de largo (overshoot), ¿qué término ayuda a frenarlo anticipadamente?",
      "options": [
       "Aumentar indefinidamente el término Integral",
       "Apagar el sensor",
       "El término Derivativo (D), que mide la velocidad de cambio del error y actúa como amortiguador",
       "Cambiar a bucle abierto sin sensores"
      ],
      "answer": 2,
      "explain": "El término derivativo K_d (de/dt) se opone a cambios bruscos, amortiguando oscilaciones antes de cruzar la referencia."
     },
     {
      "type": "quiz",
      "q": "Para que el sistema lineal dx/dt = A x sea asintóticamente estable (tienda a 0 tras una perturbación), sus autovalores deben tener:",
      "options": [
       "Parte real estrictamente negativa (&lt; 0)",
       "Parte real positiva (&gt; 0)",
       "Valor igual a 1",
       "Parte imaginaria infinita"
      ],
      "answer": 0,
      "explain": "Las soluciones contienen términos e^((σ + iω)t) = e^(σt)(cos ωt + i sin ωt), que decaen a cero si y solo si σ = Re(λ) &lt; 0."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Notes on Diffy Qs (Laplace &amp; Systems)",
        "sub": "Jiří Lebl",
        "url": "https://www.jirka.org/diffyqs/",
        "kind": "doc"
       },
       {
        "title": "Lecture Notes on Optimization &amp; Control",
        "sub": "Pravin Varaiya",
        "url": "https://people.eecs.berkeley.edu/~varaiya/papers_ps.dir/NOO.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "u(t)=K_{p}\\,e(t)+K_{i}\\int e(\\tau )d\\tau +K_{d}\\,de/dt \\qquad \\dot{x}=Ax+Bu"
 },
 {
  "slug": "math-physics",
  "code": "33",
  "title": "Física Matemática y Química Matemática",
  "en": "Mathematical Physics, Theoretical Physics & Mathematical Chemistry",
  "formula": "iℏ ∂ψ/∂t = Ĥψ   ·   δS = δ∫ L(q, q̇, t) dt = 0",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Como escribió Galileo y luego Wigner («la irrazonable eficacia de las matemáticas»), el universo a todas las escalas se expresa con estructuras geométricas y algebraicas: desde el Principio de Mínima Acción y simetrías de Noether hasta orbitales moleculares y cinética química.",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Mathematical Physics, Theoretical Physics &amp; Mathematical Chemistry</i>"
     },
     {
      "type": "formula",
      "text": "iℏ ∂ψ/∂t = Ĥψ   ·   δS = δ∫ L(q, q̇, t) dt = 0",
      "tex": "i\\hbar \\,\\partial \\psi /\\partial t=\\hat{H}\\psi  \\qquad \\delta S=\\delta \\int L(q,\\dot{q},t)\\,dt=0"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Como escribió Galileo y luego Wigner («la irrazonable eficacia de las matemáticas»), el universo a todas las escalas se expresa con estructuras geométricas y algebraicas: desde el Principio de Mínima Acción y simetrías de Noether hasta orbitales moleculares y cinética química."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "lcjdwSY2AzM",
        "title": "The Biggest Misconception in Physics (Teorema de Noether)",
        "channel": "Veritasium",
        "lang": "EN+Sub"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Predijo las ondas electromagnéticas, la antimateria, el bosón de Higgs y las ondas gravitacionales en papel antes de verlas en ningún laboratorio, y permite simular moléculas en química cuántica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "differential-geometry",
        "title": "Geometría Diferencial y Algebraica"
       },
       {
        "slug": "group-theory",
        "title": "Teoría de Grupos y Orden"
       },
       {
        "slug": "complex-analysis",
        "title": "Análisis Complejo y Funcional"
       },
       {
        "slug": "vector-calculus",
        "title": "Cálculo Vectorial"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Mecánica Lagrangiana, Hamiltoniana y Teorema de Noether",
        "simple": "En lugar de sumar fuerzas como Newton, aquí se usa la energía: la naturaleza elige el camino que hace mínima una cierta cantidad. Noether descubrió que cada simetría de la naturaleza produce algo que se conserva.",
        "def": "La mecánica lagrangiana usa L = T − V (energía cinética menos potencial) y el principio de mínima acción. La hamiltoniana reformula todo con posiciones y momentos. El Teorema de Noether (1918) afirma que cada simetría continua de la acción implica una ley de conservación.",
        "ex": "Que las leyes de la física no cambien con el tiempo implica la conservación de la energía; que no cambien al desplazarse, la del momento lineal; que no cambien al girar, la del momento angular.",
        "f": "L = T − V   ·   d/dt (∂L/∂q̇) − ∂L/∂q = 0",
        "src": [
         {
          "title": "Wikipedia: Lagrangian mechanics",
          "url": "https://en.wikipedia.org/wiki/Lagrangian_mechanics"
         },
         {
          "title": "Wikipedia: Noether's theorem",
          "url": "https://en.wikipedia.org/wiki/Noether%27s_theorem"
         }
        ],
        "ftex": "L=T-V \\qquad d/dt\\,(\\partial L/\\partial \\dot{q})-\\partial L/\\partial q=0"
       },
       {
        "t": "Mecánica de medios continuos y Electromagnetismo",
        "simple": "La mecánica de medios continuos trata los materiales, como el agua, el acero o el aire, como si fueran continuos y no un montón de átomos. El electromagnetismo explica la electricidad, el magnetismo y la luz con solo cuatro ecuaciones.",
        "def": "La mecánica de medios continuos describe sólidos y fluidos con campos de desplazamiento, tensión y deformación. Las ecuaciones de Maxwell (1865) unifican electricidad y magnetismo y predicen ondas electromagnéticas que viajan a la velocidad de la luz.",
        "ex": "Al combinar las ecuaciones de Maxwell en el vacío sale una ecuación de onda con velocidad c = 1/√(μ₀ε₀) ≈ 300.000 km/s. Así se descubrió que la luz es una onda electromagnética.",
        "f": "∇·E = ρ/ε₀   ·   ∇·B = 0   ·   ∇×E = −∂B/∂t   ·   ∇×B = μ₀J + μ₀ε₀ ∂E/∂t",
        "src": [
         {
          "title": "Wikipedia: Continuum mechanics",
          "url": "https://en.wikipedia.org/wiki/Continuum_mechanics"
         },
         {
          "title": "Wikipedia: Maxwell's equations",
          "url": "https://en.wikipedia.org/wiki/Maxwell%27s_equations"
         }
        ],
        "ftex": "\\nabla \\cdot E=\\rho /\\varepsilon _{0} \\qquad \\nabla \\cdot B=0 \\qquad \\nabla \\times E=-\\partial B/\\partial t \\qquad \\nabla \\times B=\\mu _{0}J+\\mu _{0}\\varepsilon _{0}\\,\\partial E/\\partial t"
       },
       {
        "t": "Mecánica Cuántica (espacios de Hilbert) y Relatividad (geometría diferencial)",
        "simple": "La mecánica cuántica describe lo muy pequeño, donde las partículas se comportan como ondas de probabilidad. La relatividad describe lo muy grande y rápido, donde la gravedad es una curvatura del espacio y el tiempo.",
        "def": "En mecánica cuántica, el estado de un sistema es un vector de un espacio de Hilbert y evoluciona según la ecuación de Schrödinger; las magnitudes medibles son operadores. En la relatividad general (Einstein, 1915), la materia curva el espacio-tiempo, una variedad de 4 dimensiones, según las ecuaciones de campo.",
        "ex": "Los GPS deben corregir los efectos relativistas: sin esa corrección acumularían errores de unos 10 km al día. Los transistores de cualquier chip funcionan gracias a efectos cuánticos.",
        "f": "iħ ∂ψ/∂t = Ĥψ   ·   G_μν + Λg_μν = (8πG/c⁴) T_μν",
        "src": [
         {
          "title": "Wikipedia: Mathematical formulation of quantum mechanics",
          "url": "https://en.wikipedia.org/wiki/Mathematical_formulation_of_quantum_mechanics"
         },
         {
          "title": "Wikipedia: Einstein field equations",
          "url": "https://en.wikipedia.org/wiki/Einstein_field_equations"
         }
        ],
        "ftex": "i\\hbar \\,\\partial \\psi /\\partial t=\\hat{H}\\psi  \\qquad G_{\\mu \\nu }+\\Lambda g_{\\mu \\nu }=(8\\pi G/c^{4})\\,T_{\\mu \\nu }"
       },
       {
        "t": "Química Matemática: grafos moleculares, simetría puntual y cinética de reacciones",
        "simple": "Una molécula se puede dibujar como un grafo: los átomos son puntos y los enlaces líneas. La simetría de la molécula predice su comportamiento, y la cinética calcula lo rápido que ocurre una reacción.",
        "def": "La teoría de grafos química usa índices topológicos para predecir propiedades. Los grupos puntuales describen las simetrías de una molécula y predicen qué transiciones espectroscópicas están permitidas. La cinética química modela las concentraciones con ecuaciones diferenciales; la ley de Arrhenius relaciona la velocidad con la temperatura.",
        "ex": "El agua (H₂O) pertenece al grupo puntual C₂ᵥ. En una reacción de primer orden, la concentración decae exponencialmente: [A](t) = [A]₀e^(−kt).",
        "f": "k = A·e^(−Eₐ/RT)   ·   d[A]/dt = −k[A]",
        "src": [
         {
          "title": "Wikipedia: Chemical graph theory",
          "url": "https://en.wikipedia.org/wiki/Chemical_graph_theory"
         },
         {
          "title": "Wikipedia: Molecular symmetry",
          "url": "https://en.wikipedia.org/wiki/Molecular_symmetry"
         },
         {
          "title": "Wikipedia: Arrhenius equation",
          "url": "https://en.wikipedia.org/wiki/Arrhenius_equation"
         }
        ],
        "ftex": "k=A\\cdot e^{-E_{a}/RT} \\qquad d[A]/dt=-k[A]"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Teorema clave",
        "q": "¿Qué joya absoluta de la física matemática descubrió Emmy Noether (1915)?",
        "a": "Que CADA simetría continua de las leyes físicas genera automáticamente una ley de conservación: invarianza en el tiempo → conservación de la energía; en el espacio → momento lineal; rotacional → momento angular.",
        "f": "Simetría continua  ⇔  Cantidad conservada",
        "ftex": "\\text{Simetría continua}\\ \\Leftrightarrow \\ \\text{Cantidad conservada}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué dice el Principio de Acción Estacionaria δ∫ L dt = 0?",
        "a": "De todos los caminos imaginables entre A y B, una partícula o rayo de luz sigue aquel que hace estacionaria (extrema) una integral llamada Acción, unificando mecánica clásica, óptica y campos cuánticos.",
        "f": "Ecuaciones de Euler-Lagrange: d/dt(∂L/∂q̇) − ∂L/∂q = 0",
        "ftex": "\\text{Ecuaciones de Euler}-\\text{Lagrange}:d/dt(\\partial L/\\partial \\dot{q})-\\partial L/\\partial q=0"
       },
       {
        "type": "Aplicación",
        "q": "¿Cómo usa la Química Matemática la Teoría de Grafos y de Grupos?",
        "a": "Los grafos representan topología molecular (isómeros e índices químicos) y los grupos puntuales de simetría determinan los orbitales moleculares y qué vibraciones absorben luz infrarroja.",
        "f": "Simetría molecular → espectros y orbitales",
        "ftex": "\\text{Simetría molecular}\\ \\to \\ \\text{espectros y orbitales}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Según el Teorema de Emmy Noether, ¿de dónde surge la ley de conservación de la Energía?",
      "options": [
       "De que el universo es esférico",
       "De que las leyes físicas son invariantes frente a traslaciones en el tiempo (hoy funcionan igual que ayer)",
       "De que los átomos son indivisibles",
       "De la fricción del aire"
      ],
      "answer": 1,
      "explain": "Simetría de traslación temporal ⇒ conservación de energía; traslación espacial ⇒ momento lineal; rotación ⇒ momento angular."
     },
     {
      "type": "quiz",
      "q": "En Química Matemática, dos moléculas con la misma fórmula (ej. C₄H₁₀) pero distinta conectividad de enlaces corresponden a dos:",
      "options": [
       "Números primos gemelos",
       "Grafos no isomorfos con el mismo conjunto de vértices (isómeros estructurales)",
       "Espacios no medibles",
       "Matrices ortogonales de dimensión infinita"
      ],
      "answer": 1,
      "explain": "Arthur Cayley usó árboles y grafos en el siglo XIX precisamente para enumerar isómeros de alcanos."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Mathematical Tools for Physics (Libro completo)",
        "sub": "James Nearing (Univ. of Miami) · copia archivada",
        "url": "https://web.archive.org/web/20080726181249/http://www.physics.miami.edu/nearing/mathmethods/",
        "kind": "doc"
       },
       {
        "title": "Introduction to Continuum Mechanics",
        "sub": "Ray M. Bowen · copia archivada",
        "url": "https://web.archive.org/web/20240707053233/https://oaktrust.library.tamu.edu/handle/1969.1/2501",
        "kind": "doc"
       },
       {
        "title": "Mechanism of the Heavens",
        "sub": "Mary Somerville · copia archivada",
        "url": "https://web.archive.org/web/20221130205143/http://www.malaspina.com/etext/heavens.htm",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "i\\hbar \\,\\partial \\psi /\\partial t=\\hat{H}\\psi  \\qquad \\delta S=\\delta \\int L(q,\\dot{q},t)\\,dt=0"
 },
 {
  "slug": "biomathematics",
  "code": "34",
  "title": "Biomatemáticas",
  "en": "Biomathematics · Epidemiology, Genetics & Morphogenesis",
  "formula": "R₀ = β / γ   ·   ∂u/∂t = D_u ∇²u + f(u, v) (Turing)",
  "category": "Matemática Aplicada",
  "level": "Etapa IV · Aplicada",
  "color": "#F2643F",
  "status": "disponible",
  "summary": "Modela la complejidad de la vida: cómo se propagan epidemias (SIR), cómo evolucionan las frecuencias génicas en poblaciones, cómo disparan pulsos eléctricos las neuronas (Hodgkin-Huxley) y cómo emergen las manchas de un leopardo (morfogénesis de Alan Turing).",
  "lessons": [
   {
    "title": "Qué es",
    "minutes": 3,
    "blocks": [
     {
      "type": "p",
      "text": "<i>Biomathematics · Epidemiology, Genetics &amp; Morphogenesis</i>"
     },
     {
      "type": "formula",
      "text": "R₀ = β / γ   ·   ∂u/∂t = D_u ∇²u + f(u, v) (Turing)",
      "tex": "R_{0}=\\beta /\\gamma  \\qquad \\partial u/\\partial t=D_{u}\\,\\nabla ^{2}u+f(u,v)\\,(\\text{Turing})"
     },
     {
      "type": "h",
      "text": "Intuición"
     },
     {
      "type": "p",
      "text": "Modela la complejidad de la vida: cómo se propagan epidemias (SIR), cómo evolucionan las frecuencias génicas en poblaciones, cómo disparan pulsos eléctricos las neuronas (Hodgkin-Huxley) y cómo emergen las manchas de un leopardo (morfogénesis de Alan Turing)."
     }
    ]
   },
   {
    "title": "Videos",
    "minutes": 10,
    "blocks": [
     {
      "type": "p",
      "text": "Videos seleccionados para entender este tema. Se abren en YouTube."
     },
     {
      "type": "videos",
      "items": [
       {
        "id": "gxAaO2rsdIs",
        "title": "Simulating an epidemic (Modelo SIR y R₀)",
        "channel": "3Blue1Brown",
        "lang": "EN/ES"
       }
      ]
     }
    ]
   },
   {
    "title": "Por qué importa",
    "minutes": 2,
    "blocks": [
     {
      "type": "p",
      "text": "Guía campañas de vacunación, dosificación de fármacos (farmacocinética), neurociencia computacional, ecología de conservación y genómica."
     },
     {
      "type": "h",
      "text": "Se conecta con"
     },
     {
      "type": "courses",
      "items": [
       {
        "slug": "dynamical-chaos",
        "title": "Sistemas Dinámicos y Teoría del Caos"
       },
       {
        "slug": "diff-equations",
        "title": "Ecuaciones Diferenciales (EDO y EDP)"
       },
       {
        "slug": "probability",
        "title": "Probabilidad, Bayes y Procesos Estocásticos"
       },
       {
        "slug": "statistics",
        "title": "Estadística e Inferencia"
       },
       {
        "slug": "game-theory",
        "title": "Teoría de Juegos"
       }
      ]
     }
    ]
   },
   {
    "title": "Lo que abarca",
    "minutes": 8,
    "blocks": [
     {
      "type": "p",
      "text": "Los grandes bloques de este tema. Toca cada uno: primero verás una explicación sencilla y después la explicación completa, un ejemplo y la fórmula clave."
     },
     {
      "type": "topics",
      "items": [
       {
        "t": "Epidemiología matemática (modelos SIR y número básico R₀)",
        "simple": "El modelo SIR divide a la gente en tres grupos: Susceptibles (pueden contagiarse), Infectados y Recuperados. R₀ dice a cuántas personas contagia de media cada enfermo al principio: si es mayor que 1, la epidemia crece.",
        "def": "El modelo SIR (Kermack y McKendrick, 1927) usa ecuaciones diferenciales para el flujo de personas entre compartimentos. R₀ = β/γ (tasa de contagio dividida entre tasa de recuperación). Una epidemia se frena cuando la fracción inmune supera 1 − 1/R₀ (umbral de inmunidad de grupo).",
        "ex": "Con R₀ = 3, la inmunidad de grupo se alcanza cuando el 1 − 1/3 ≈ 67 % de la población es inmune. El sarampión tiene un R₀ estimado de entre 12 y 18, por eso necesita coberturas de vacunación muy altas.",
        "f": "S′ = −βSI   ·   I′ = βSI − γI   ·   R′ = γI   ·   R₀ = β/γ",
        "src": [
         {
          "title": "Wikipedia: Compartmental models in epidemiology",
          "url": "https://en.wikipedia.org/wiki/Compartmental_models_in_epidemiology"
         },
         {
          "title": "Wikipedia: Basic reproduction number",
          "url": "https://en.wikipedia.org/wiki/Basic_reproduction_number"
         }
        ],
        "ftex": "S'=-\\beta \\mathrm{SI} \\qquad I'=\\beta \\mathrm{SI}-\\gamma I \\qquad R'=\\gamma I \\qquad R_{0}=\\beta /\\gamma "
       },
       {
        "t": "Genética de poblaciones y Teoría de Juegos Evolutiva",
        "simple": "La genética de poblaciones estudia cómo cambian los genes de una especie con las generaciones. La teoría de juegos evolutiva explica qué comportamientos sobreviven cuando los animales compiten o cooperan.",
        "def": "La ley de Hardy-Weinberg (1908) dice que, sin evolución, las frecuencias de los alelos se mantienen: p² + 2pq + q² = 1. Fisher, Haldane y Wright modelaron la selección natural y la deriva genética. Maynard Smith introdujo las estrategias evolutivamente estables (ESS) en 1973.",
        "ex": "Si un alelo recesivo tiene frecuencia q = 0,1, el 1 % de la población (q²) muestra el rasgo, pero el 18 % (2pq) son portadores. En el juego «halcón-paloma», la mezcla estable de agresivos y pacíficos depende del valor del recurso y del coste de pelear.",
        "f": "p² + 2pq + q² = 1",
        "src": [
         {
          "title": "Wikipedia: Hardy–Weinberg principle",
          "url": "https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle"
         },
         {
          "title": "Wikipedia: Evolutionary game theory",
          "url": "https://en.wikipedia.org/wiki/Evolutionary_game_theory"
         }
        ],
        "ftex": "p^{2}+2pq+q^{2}=1"
       },
       {
        "t": "Reacción-difusión y patrones de Turing (manchas y rayas)",
        "simple": "Alan Turing, el padre de la informática, explicó cómo se forman las manchas del leopardo y las rayas de la cebra: dos sustancias químicas que se activan y se frenan mientras se extienden por la piel.",
        "def": "En 1952 Turing propuso que un activador de corto alcance y un inhibidor de largo alcance, al reaccionar y difundirse a distinto ritmo, rompen la uniformidad y generan patrones estables. Son ecuaciones de reacción-difusión.",
        "ex": "Este mecanismo se ha propuesto para explicar las manchas de los leopardos, las rayas del pez cebra y la separación de los dedos en el embrión. Cambiando un solo parámetro, el modelo pasa de dibujar manchas a dibujar rayas.",
        "f": "∂u/∂t = D_u ∇²u + f(u, v)   ·   ∂v/∂t = D_v ∇²v + g(u, v)",
        "src": [
         {
          "title": "Wikipedia: Turing pattern",
          "url": "https://en.wikipedia.org/wiki/Turing_pattern"
         },
         {
          "title": "Wikipedia: Reaction–diffusion system",
          "url": "https://en.wikipedia.org/wiki/Reaction%E2%80%93diffusion_system"
         }
        ],
        "ftex": "\\partial u/\\partial t=D_{u}\\,\\nabla ^{2}u+f(u,v) \\qquad \\partial v/\\partial t=D_{v}\\,\\nabla ^{2}v+g(u,v)"
       },
       {
        "t": "Neurociencia matemática (Hodgkin-Huxley)",
        "simple": "Las neuronas se comunican con pequeñas descargas eléctricas. Hodgkin y Huxley escribieron las ecuaciones que explican cómo se produce cada descarga, como si la neurona fuera un circuito eléctrico.",
        "def": "El modelo de Hodgkin-Huxley (1952), basado en experimentos con el axón gigante del calamar, describe el potencial de acción con ecuaciones diferenciales para la corriente de iones de sodio y potasio a través de la membrana. Les valió el Nobel de Medicina en 1963.",
        "ex": "La neurona funciona como un condensador con «puertas» que se abren y se cierran según el voltaje. Modelos simplificados, como el de FitzHugh-Nagumo, capturan lo esencial con solo dos ecuaciones.",
        "f": "C dV/dt = I − g_Na m³h(V − E_Na) − g_K n⁴(V − E_K) − g_L(V − E_L)",
        "src": [
         {
          "title": "Wikipedia: Hodgkin–Huxley model",
          "url": "https://en.wikipedia.org/wiki/Hodgkin%E2%80%93Huxley_model"
         }
        ],
        "ftex": "C\\,dV/dt=I-g_{\\mathrm{Na}}\\,m^{3}h(V-E_{\\mathrm{Na}})-g_{K}\\,n^{4}(V-E_{K})-g_{L}(V-E_{L})"
       }
      ]
     }
    ]
   },
   {
    "title": "Ideas clave",
    "minutes": 6,
    "blocks": [
     {
      "type": "p",
      "text": "Lee la pregunta, piensa tu respuesta y toca la tarjeta para comprobarla."
     },
     {
      "type": "cards",
      "items": [
       {
        "type": "Concepto",
        "q": "En el modelo epidemiológico SIR, ¿qué umbral marca el número reproductivo básico R₀?",
        "a": "R₀ es el promedio de contagios secundarios que genera un infectado en una población susceptible. Si R₀ &gt; 1 el brote crece exponencialmente al inicio; si logramos R_efectivo &lt; 1 la epidemia se extingue.",
        "f": "Inmunidad de grupo ≈ 1 − 1 / R₀",
        "ftex": "\\text{Inmunidad de grupo}\\ \\approx 1-1/R_{0}"
       },
       {
        "type": "Intuición",
        "q": "¿Qué descubrió Alan Turing (1952) sobre las manchas del leopardo y rayas de la cebra?",
        "a": "Con ecuaciones de reacción-difusión probó que dos sustancias químicas («morfógenos»: un activador lento y un inhibidor que difunde más rápido) rompen espontáneamente la simetría creando manchas y rayas.",
        "f": "Reacción local + Difusión desigual → Patrones biológicos",
        "ftex": "\\text{Reacción local}\\ +\\ \\text{Difusión desigual}\\ \\to \\ \\text{Patrones biológicos}"
       },
       {
        "type": "Conexión",
        "q": "¿Cómo se modela matemáticamente el potencial de acción de una neurona biológica?",
        "a": "Como un sistema dinámico no lineal excitable (ecuaciones diferenciales de Hodgkin-Huxley) donde canales iónicos de sodio y potasio generan picos todo-o-nada.",
        "f": "C_m dV/dt = I − I_{Na} − I_K − I_L",
        "ftex": "C_{m}\\,dV/dt=I-I_{\\mathrm{Na}}-I_{K}-I_{L}"
       }
      ]
     }
    ]
   },
   {
    "title": "Ponte a prueba",
    "minutes": 4,
    "blocks": [
     {
      "type": "quiz",
      "q": "Si una infección tiene R₀ = 4, ¿qué fracción mínima de la población necesita estar inmunizada para frenar el crecimiento epidémico (1 − 1/R₀)?",
      "options": [
       "25%",
       "50%",
       "75%",
       "99%"
      ],
      "answer": 2,
      "explain": "Con 1 − 1/4 = 3/4 = 75% inmunizado, de los 4 contactos potencialmente contagiables solo 1 sigue susceptible, bajando R_efectivo a ≤ 1."
     },
     {
      "type": "quiz",
      "q": "¿Qué mecanismo matemático propuso Alan Turing en Biomatemáticas para explicar patrones en pieles de animales?",
      "options": [
       "Cifrado RSA celular",
       "Sistemas de ecuaciones en derivadas parciales de reacción-difusión entre activador e inhibidor",
       "Geometría hiperbólica pura",
       "Teoría de números primos"
      ],
      "answer": 1,
      "explain": "Su artículo de 1952 «The Chemical Basis of Morphogenesis» fundó el estudio matemático de la formación espontánea de patrones biológicos."
     }
    ]
   },
   {
    "title": "Sigue aprendiendo",
    "minutes": 1,
    "blocks": [
     {
      "type": "h",
      "text": "Libros y apuntes"
     },
     {
      "type": "links",
      "items": [
       {
        "title": "Mathematical Biology (Libro completo, PDF)",
        "sub": "Jeffrey R. Chasnov (HKUST)",
        "url": "https://www.math.ust.hk/~machas/mathematical-biology.pdf",
        "kind": "doc"
       }
      ]
     }
    ]
   }
  ],
  "formulaTex": "R_{0}=\\beta /\\gamma  \\qquad \\partial u/\\partial t=D_{u}\\,\\nabla ^{2}u+f(u,v)\\,(\\text{Turing})"
 }
];
