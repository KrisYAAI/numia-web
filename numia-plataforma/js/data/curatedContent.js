/**
 * NUMIA — Banco Académico Curado para 3.º, 4.º y 6.º Semestre
 * Cada reactivo incluye enunciado claro, respuesta comprobada, procedimiento paso a paso,
 * pistas progresivas y retroalimentación explicativa (distinguido de los generadores procedurales).
 */
const NUMIA_CURATED_CONTENT = {
  sem3: {
    "s3-p1": {
      concept: "Los ángulos miden la abertura entre dos semirrectas con un vértice común. Al cortar dos rectas paralelas con una secante (transversal), se forman ocho ángulos con relaciones geométricas exactas que permiten resolver problemas de diseño, arquitectura y navegación.",
      rules: [
        "Ángulos complementarios: dos ángulos que suman 90° (α + β = 90°).",
        "Ángulos suplementarios: dos ángulos que suman 180° (α + β = 180°).",
        "Entre rectas paralelas cortadas por una secante: ángulos correspondientes, alternos internos y alternos externos son congruentes (iguales).",
        "Los ángulos colaterales (internos o externos) del mismo lado de la secante son suplementarios (suman 180°)."
      ],
      workedExample: {
        problem: "Dos ángulos suplementarios miden (4x + 10)° y (2x + 50)°. Calcula el valor de x y la medida de cada ángulo.",
        steps: [
          "Por definición de ángulos suplementarios, su suma es 180°: (4x + 10) + (2x + 50) = 180.",
          "Agrupamos términos semejantes: 6x + 60 = 180 ⇒ 6x = 120 ⇒ x = 20.",
          "Sustituimos x = 20: primer ángulo = 4(20) + 10 = 90°; segundo ángulo = 2(20) + 50 = 90°."
        ],
        answer: "x = 20 (ambos ángulos miden 90°)"
      },
      exercises: [
        {
          id: "s3-p1-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Calcula el complemento de un ángulo que mide 38° (escribe solo el número).",
          answer: "52",
          tolerance: 0,
          hints: ["Dos ángulos complementarios suman 90°.", "Calcula 90 - 38."],
          explanation: "Procedimiento: Complemento = 90° - 38° = 52°."
        },
        {
          id: "s3-p1-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Calcula el suplemento de un ángulo de 124° (escribe solo el número).",
          answer: "56",
          tolerance: 0,
          hints: ["Dos ángulos suplementarios suman 180°.", "Calcula 180 - 124."],
          explanation: "Procedimiento: Suplemento = 180° - 124° = 56°."
        },
        {
          id: "s3-p1-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Dos rectas paralelas cortadas por una secante forman un ángulo agudo de 65°. ¿Cuánto mide su ángulo alterno interno?",
          options: ["65°", "115°", "25°", "180°"],
          answer: "65°",
          hints: ["Recuerda la propiedad de los ángulos alternos internos entre rectas paralelas."],
          explanation: "Los ángulos alternos internos entre rectas paralelas son congruentes, por lo que miden exactamente lo mismo: 65°."
        },
        {
          id: "s3-p1-cur-4",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Dos ángulos suplementarios miden (2x + 10)° y (3x + 20)°. ¿Cuál es el valor de x?",
          answer: "30",
          tolerance: 0,
          hints: ["Plantea la ecuación (2x + 10) + (3x + 20) = 180.", "Simplifica a 5x + 30 = 180 y despeja x."],
          explanation: "Procedimiento: 5x + 30 = 180 ⇒ 5x = 150 ⇒ x = 150 / 5 = 30."
        },
        {
          id: "s3-p1-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Un estudiante afirma que el complemento de 40° es 140° porque 180° - 40° = 140°. ¿Cuál es el error?",
          options: [
            "Los ángulos complementarios suman 90°; los que suman 180° son suplementarios",
            "Debió sumar 40° + 180° = 220°",
            "Debió dividir 180° entre 40°",
            "No hay ningún error en el procedimiento"
          ],
          answer: "Los ángulos complementarios suman 90°; los que suman 180° son suplementarios",
          hints: ["Distingue entre ángulo complementario (90°) y suplementario (180°)."],
          explanation: "El complemento se calcula respecto a 90° (90° - 40° = 50°), mientras que 140° es el suplemento."
        }
      ]
    },
    "s3-p2": {
      concept: "Todo triángulo cumple leyes angulares invariantes y relaciones de proporcionalidad cuando se comparan figuras semejantes. El Teorema de Tales extiende esta proporcionalidad a segmentos formados por rectas paralelas, permitiendo medir alturas inaccesibles mediante sombras o proyecciones.",
      rules: [
        "Suma de ángulos interiores de todo triángulo: α + β + γ = 180°.",
        "Semejanza (criterio AA): dos triángulos son semejantes si tienen dos pares de ángulos respectivamente iguales.",
        "Razón de semejanza k: los lados homólogos guardan proporción constante a'/a = b'/b = c'/c = k.",
        "Teorema de Tales: rectas paralelas cortadas por dos secantes determinan segmentos proporcionales."
      ],
      workedExample: {
        problem: "Un árbol proyecta una sombra de 12 m a la misma hora en que un poste de 2 m proyecta una sombra de 1.5 m. ¿Cuál es la altura h del árbol?",
        steps: [
          "Por semejanza de triángulos (Teorema de Tales), la razón altura/sombra es constante: h / 12 = 2 / 1.5.",
          "Despejamos h multiplicando cruzado: h = (12 × 2) / 1.5.",
          "Operamos: h = 24 / 1.5 = 16 m."
        ],
        answer: "h = 16 m"
      },
      exercises: [
        {
          id: "s3-p2-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "En un triángulo, dos de sus ángulos interiores miden 54° y 71°. ¿Cuánto mide el tercer ángulo? (solo el número)",
          answer: "55",
          tolerance: 0,
          hints: ["La suma de los tres ángulos interiores es 180°.", "Calcula 180 - (54 + 71)."],
          explanation: "Procedimiento: 180° - (54° + 71°) = 180° - 125° = 55°."
        },
        {
          id: "s3-p2-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Dos triángulos son semejantes con razón de semejanza k = 3. Si un lado del triángulo menor mide 7 cm, ¿cuánto mide su lado homólogo en el mayor?",
          answer: "21",
          tolerance: 0,
          hints: ["Multiplica el lado del triángulo menor por la razón k = 3."],
          explanation: "Procedimiento: Lado mayor = k × Lado menor = 3 × 7 = 21 cm."
        },
        {
          id: "s3-p2-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Una torre proyecta una sombra de 6 m al mismo tiempo que una vara vertical de 2 m proyecta una sombra de 1.5 m. Calcula la altura de la torre en metros.",
          answer: "8",
          tolerance: 0,
          hints: ["Plantea la proporción h / 6 = 2 / 1.5."],
          explanation: "Procedimiento: h = (6 × 2) / 1.5 = 12 / 1.5 = 8 m."
        },
        {
          id: "s3-p2-cur-4",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "¿Qué criterio garantiza que dos triángulos son semejantes con solo verificar que tienen dos pares de ángulos iguales?",
          options: ["Criterio AA (Ángulo-Ángulo)", "Criterio LLL", "Teorema de Pitágoras", "Regla de Laplace"],
          answer: "Criterio AA (Ángulo-Ángulo)",
          hints: ["Si dos ángulos son iguales, el tercero también lo es automáticamente por sumar 180°."],
          explanation: "El criterio AA establece que basta con dos pares de ángulos congruentes para que ambos triángulos tengan la misma forma (semejanza)."
        },
        {
          id: "s3-p2-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Para hallar el tercer ángulo de un triángulo que ya tiene ángulos de 40° y 60°, un alumno calcula 360° - 100° = 260°. ¿Cuál fue su error?",
          options: [
            "Usó 360° en lugar de 180° para la suma interior del triángulo",
            "Debió multiplicar 40° × 60°",
            "La suma 40° + 60° es 110°",
            "El ángulo faltante es 260°"
          ],
          answer: "Usó 360° en lugar de 180° para la suma interior del triángulo",
          hints: ["360° corresponde a un cuadrilátero, no a un triángulo."],
          explanation: "En todo triángulo la suma interior es 180°, por lo que el tercer ángulo mide 180° - 100° = 80°."
        }
      ]
    },
    "s3-p3": {
      concept: "El Teorema de Pitágoras vincula los tres lados de cualquier triángulo rectángulo: el área del cuadrado construido sobre la hipotenusa equivale a la suma de las áreas de los cuadrados sobre los catetos. Es esencial en topografía, física vectorial y construcción.",
      rules: [
        "En un triángulo rectángulo, c es la hipotenusa (lado opuesto al ángulo de 90°) y a, b son los catetos.",
        "Fórmula general: a² + b² = c².",
        "Para hallar la hipotenusa: c = √(a² + b²).",
        "Para hallar un cateto: a = √(c² - b²) o b = √(c² - a²)."
      ],
      workedExample: {
        problem: "Una rampa tiene una longitud inclinada (hipotenusa) de 13 m y una base horizontal de 12 m. ¿Qué altura vertical alcanza?",
        steps: [
          "Identificamos c = 13 m y b = 12 m. Buscamos el cateto a.",
          "Aplicamos a = √(c² - b²) = √(13² - 12²) = √(169 - 144).",
          "Calculamos la raíz: a = √25 = 5 m."
        ],
        answer: "a = 5 m"
      },
      exercises: [
        {
          id: "s3-p3-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Calcula la hipotenusa de un triángulo rectángulo cuyos catetos miden 6 y 8.",
          answer: "10",
          tolerance: 0,
          hints: ["Usa c = √(a² + b²).", "Calcula √(36 + 64)."],
          explanation: "Procedimiento: c = √(6² + 8²) = √(36 + 64) = √100 = 10."
        },
        {
          id: "s3-p3-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "La hipotenusa de un triángulo rectángulo mide 15 y uno de sus catetos mide 9. ¿Cuánto mide el otro cateto?",
          answer: "12",
          tolerance: 0,
          hints: ["Para hallar un cateto se resta: b = √(c² - a²).", "Calcula √(225 - 81)."],
          explanation: "Procedimiento: b = √(15² - 9²) = √(225 - 81) = √144 = 12."
        },
        {
          id: "s3-p3-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Una escalera de 5 m se apoya con su base a 3 m de una pared vertical. ¿A qué altura de la pared llega la parte superior?",
          answer: "4",
          tolerance: 0,
          hints: ["La escalera es la hipotenusa (5 m) y la distancia a la pared es un cateto (3 m)."],
          explanation: "Procedimiento: h = √(5² - 3²) = √(25 - 9) = √16 = 4 m."
        },
        {
          id: "s3-p3-cur-4",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "¿Cuál de las siguientes ternas de números forma exactamente un triángulo rectángulo (terna pitagórica)?",
          options: ["(5, 12, 13)", "(4, 5, 6)", "(3, 4, 6)", "(6, 7, 10)"],
          answer: "(5, 12, 13)",
          hints: ["Verifica cuál cumple a² + b² = c²."],
          explanation: "5² + 12² = 25 + 144 = 169 = 13², por lo que (5, 12, 13) es una terna pitagórica exacta."
        },
        {
          id: "s3-p3-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Sabiendo que c = 10 y a = 6, un estudiante calcula el cateto b como √(10² + 6²) = √136. ¿Qué error cometió?",
          options: [
            "Sumó los cuadrados en lugar de restar: b = √(c² - a²)",
            "Olvidó multiplicar por 2",
            "10² + 6² no es 136",
            "No cometió ningún error"
          ],
          answer: "Sumó los cuadrados en lugar de restar: b = √(c² - a²)",
          hints: ["Un cateto nunca puede ser mayor que la hipotenusa."],
          explanation: "Al despejar un cateto de a² + b² = c² se debe restar: b = √(10² - 6²) = √(100 - 36) = √64 = 8."
        }
      ]
    },
    "s3-p4": {
      concept: "Todo polígono convexo de n lados puede dividirse desde un vértice en (n - 2) triángulos. De esta propiedad nacen las fórmulas exactas para calcular la suma de ángulos interiores, la medida de cada ángulo en polígonos regulares y el total de diagonales.",
      rules: [
        "Suma de ángulos interiores: S = 180° · (n - 2).",
        "Medida de cada ángulo interior en un polígono regular: α = 180° · (n - 2) / n.",
        "Número total de diagonales: D = n(n - 3) / 2.",
        "Suma de ángulos exteriores de cualquier polígono convexo = 360°."
      ],
      workedExample: {
        problem: "Calcula la suma de ángulos interiores, cada ángulo interior y las diagonales totales de un decágono regular (n = 10).",
        steps: [
          "Suma interior: S = 180° × (10 - 2) = 180° × 8 = 1440°.",
          "Cada ángulo interior (regular): α = 1440° / 10 = 144°.",
          "Diagonales totales: D = 10(10 - 3) / 2 = 70 / 2 = 35."
        ],
        answer: "S = 1440°, α = 144°, D = 35 diagonales"
      },
      exercises: [
        {
          id: "s3-p4-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Calcula la suma de los ángulos interiores de un pentágono (n = 5).",
          answer: "540",
          tolerance: 0,
          hints: ["Aplica S = 180° · (n - 2) con n = 5."],
          explanation: "Procedimiento: S = 180 × (5 - 2) = 180 × 3 = 540°."
        },
        {
          id: "s3-p4-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "¿Cuántas diagonales en total tiene un hexágono (n = 6)?",
          answer: "9",
          tolerance: 0,
          hints: ["Usa D = n(n - 3) / 2 con n = 6."],
          explanation: "Procedimiento: D = 6(6 - 3) / 2 = (6 × 3) / 2 = 18 / 2 = 9 diagonales."
        },
        {
          id: "s3-p4-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "¿Cuánto mide cada ángulo interior de un octágono regular (n = 8)?",
          answer: "135",
          tolerance: 0,
          hints: ["Primero halla S = 180 × (8 - 2) = 1080°.", "Luego divide 1080 entre 8."],
          explanation: "Procedimiento: α = 180 × (8 - 2) / 8 = 1080 / 8 = 135°."
        },
        {
          id: "s3-p4-cur-4",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Si la suma de ángulos interiores de un polígono convexo es 900°, ¿cuántos lados tiene?",
          options: ["7 lados (heptágono)", "6 lados (hexágono)", "8 lados (octágono)", "5 lados (pentágono)"],
          answer: "7 lados (heptágono)",
          hints: ["Resuelve 180(n - 2) = 900."],
          explanation: "Procedimiento: n - 2 = 900 / 180 = 5 ⇒ n = 5 + 2 = 7 lados."
        },
        {
          id: "s3-p4-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Para calcular las diagonales de un cuadrado (n = 4), un estudiante hace 4 × (4 - 3) = 4 diagonales. ¿Qué olvidó en la fórmula?",
          options: [
            "Dividir entre 2 para no contar cada diagonal dos veces",
            "Sumar 180° al resultado",
            "Multiplicar por n²",
            "Restar 2 en lugar de 3"
          ],
          answer: "Dividir entre 2 para no contar cada diagonal dos veces",
          hints: ["Un cuadrado solo tiene 2 diagonales."],
          explanation: "La fórmula correcta es D = n(n - 3) / 2 = 4(1) / 2 = 2 diagonales."
        }
      ]
    },
    "s3-p5": {
      concept: "En la circunferencia, los ángulos se clasifican según la posición de su vértice (central, inscrito, semi-inscrito) y la medida angular puede expresarse en grados sexagesimales o en radianes. El radián conecta el ángulo con la longitud del arco recorrido, siendo la unidad estándar en trigonometría y cálculo.",
      rules: [
        "Equivalencia fundamental: π radianes = 180° (2π rad = 360°).",
        "De grados a radianes: rad = grados × (π / 180°).",
        "De radianes a grados: grados = rad × (180° / π).",
        "Ángulo inscrito: mide exactamente la mitad del ángulo central que subtiende el mismo arco."
      ],
      workedExample: {
        problem: "Convierte 150° a radianes simplificados y determina el ángulo inscrito si el ángulo central mide 150°.",
        steps: [
          "Multiplicamos por el factor π / 180°: 150° × (π / 180°) = (150/180)π.",
          "Simplificamos dividiendo numerador y denominador entre 30: 5π/6 rad.",
          "El ángulo inscrito mide la mitad del central: 150° / 2 = 75°."
        ],
        answer: "5π/6 rad y ángulo inscrito = 75°"
      },
      exercises: [
        {
          id: "s3-p5-cur-1",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Convierte 90° a radianes.",
          options: ["π/2", "π/4", "π/3", "2π"],
          answer: "π/2",
          hints: ["Usa 90 × (π / 180)."],
          explanation: "Procedimiento: 90° × (π / 180°) = (90/180)π = π/2 rad."
        },
        {
          id: "s3-p5-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Convierte π/4 radianes a grados sexagesimales (escribe solo el número).",
          answer: "45",
          tolerance: 0,
          hints: ["Sustituye π = 180°."],
          explanation: "Procedimiento: (π/4) × (180°/π) = 180° / 4 = 45°."
        },
        {
          id: "s3-p5-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Convierte 2π/3 radianes a grados sexagesimales (escribe solo el número).",
          answer: "120",
          tolerance: 0,
          hints: ["Calcula (2 × 180) / 3."],
          explanation: "Procedimiento: (2π/3) × (180°/π) = 360° / 3 = 120°."
        },
        {
          id: "s3-p5-cur-4",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Un ángulo inscrito subtiende el mismo arco que un ángulo central de 80°. ¿Cuánto mide el ángulo inscrito?",
          options: ["40°", "80°", "160°", "20°"],
          answer: "40°",
          hints: ["El ángulo inscrito vale la mitad del ángulo central correspondiente."],
          explanation: "Por teorema de la circunferencia, ángulo inscrito = ángulo central / 2 = 80° / 2 = 40°."
        },
        {
          id: "s3-p5-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Al convertir 30° a radianes, un estudiante multiplica 30° × (180° / π). ¿Cuál es el error?",
          options: [
            "Invirtió el factor: de grados a radianes se multiplica por π / 180°",
            "Debió sumar 180° en lugar de multiplicar",
            "30° equivale a 6π radianes",
            "No hay error, el factor es correcto"
          ],
          answer: "Invirtió el factor: de grados a radianes se multiplica por π / 180°",
          hints: ["Queremos cancelar los grados (°), por eso 180° debe ir en el denominador."],
          explanation: "El factor correcto es π / 180°: 30° × (π / 180°) = π/6 rad."
        }
      ]
    },
    "s3-p6": {
      concept: "La probabilidad clásica cuantifica la posibilidad de ocurrencia de un evento en experimentos aleatorios donde todos los resultados elementales son igualmente probables. Permite tomar decisiones informadas frente a la incertidumbre en ciencia, economía y vida cotidiana.",
      rules: [
        "Regla de Laplace: P(A) = Número de casos favorables / Número total de casos posibles.",
        "Rango válido: 0 ≤ P(A) ≤ 1 (o de 0% a 100%).",
        "Evento imposible: P = 0; Evento seguro: P = 1.",
        "Evento complementario: P(no A) = 1 - P(A)."
      ],
      workedExample: {
        problem: "En una caja hay 3 canicas verdes, 5 rojas y 2 azules. Calcula la probabilidad porcentual de NO sacar una canica roja.",
        steps: [
          "Total de canicas = 3 + 5 + 2 = 10.",
          "Probabilidad de roja: P(R) = 5 / 10 = 0.50 (50%).",
          "Probabilidad del complemento (no roja): P(no R) = 1 - 0.50 = 0.50, es decir 50% (también 5/10)."
        ],
        answer: "50%"
      },
      exercises: [
        {
          id: "s3-p6-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Se lanza un dado equilibrado de 6 caras. ¿Cuál es la probabilidad porcentual de obtener un número menor que 3 ({1, 2})? Redondea a 2 decimales.",
          answer: "33.33",
          tolerance: 0.05,
          hints: ["Casos favorables = 2; casos totales = 6.", "Calcula (2/6) × 100."],
          explanation: "Procedimiento: P = (2 / 6) × 100 = 33.33%."
        },
        {
          id: "s3-p6-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "En una urna hay 4 esferas rojas, 5 azules y 1 verde. ¿Cuál es la probabilidad porcentual de extraer una esfera azul?",
          answer: "50",
          tolerance: 0,
          hints: ["Suma el total de esferas: 4 + 5 + 1 = 10.", "Calcula (5/10) × 100."],
          explanation: "Procedimiento: Hay 5 azules de 10 totales ⇒ (5 / 10) × 100 = 50%."
        },
        {
          id: "s3-p6-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Si la probabilidad de que llueva hoy es 0.35, ¿cuál es la probabilidad decimal de que NO llueva?",
          answer: "0.65",
          tolerance: 0.001,
          hints: ["Usa la regla del complemento: P(no A) = 1 - P(A)."],
          explanation: "Procedimiento: P(no llueva) = 1 - 0.35 = 0.65."
        },
        {
          id: "s3-p6-cur-4",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Al lanzar dos monedas simultáneamente, ¿cuál es el espacio muestral completo?",
          options: [
            "4 resultados: {AA, AS, SA, SS}",
            "2 resultados: {A, S}",
            "3 resultados: {AA, AS, SS}",
            "6 resultados posibles"
          ],
          answer: "4 resultados: {AA, AS, SA, SS}",
          hints: ["Cada moneda tiene 2 opciones: 2 × 2 = 4 combinaciones ordenadas."],
          explanation: "El orden importa en el lanzamiento de dos monedas distintas (AS es distinto de SA), por lo que hay 4 resultados igualmente probables."
        },
        {
          id: "s3-p6-cur-5",
          type: "error_detection",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático III",
          prompt: "Al calcular una probabilidad clásica, un alumno obtiene P(A) = 1.25. ¿Por qué es incorrecto su resultado?",
          options: [
            "Toda probabilidad debe cumplir 0 ≤ P(A) ≤ 1",
            "La probabilidad siempre debe ser negativa",
            "Faltó multiplicar por 10",
            "Es correcto si hay muchos casos"
          ],
          answer: "Toda probabilidad debe cumplir 0 ≤ P(A) ≤ 1",
          hints: ["Los casos favorables nunca pueden superar a los casos totales."],
          explanation: "Como los casos favorables son a lo sumo iguales al total de casos posibles, 0 ≤ P(A) ≤ 1 siempre."
        }
      ]
    }
  },
  sem4: {
    "s4-p1": {
      concept: "La geometría analítica traduce figuras geométricas en ecuaciones algebraicas sobre el plano cartesiano. La pendiente mide la inclinación constante de una recta, mientras la circunferencia describe todos los puntos que equidistan una distancia r de un centro C(h, k).",
      exercises: [
        {
          id: "s4-p1-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Calcula la pendiente m de la recta que pasa por los puntos A(1, 2) y B(5, 10).",
          answer: "2",
          tolerance: 0,
          hints: ["Usa m = (y₂ - y₁) / (x₂ - x₁)."],
          explanation: "Procedimiento: m = (10 - 2) / (5 - 1) = 8 / 4 = 2."
        },
        {
          id: "s4-p1-cur-2",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "¿Cuál es el centro y el radio de la circunferencia (x + 4)² + (y - 1)² = 36?",
          options: [
            "Centro (-4, 1) y radio r = 6",
            "Centro (4, -1) y radio r = 6",
            "Centro (-4, 1) y radio r = 36",
            "Centro (4, 1) y radio r = 18"
          ],
          answer: "Centro (-4, 1) y radio r = 6",
          hints: ["Compara con (x - h)² + (y - k)² = r²; recuerda invertir los signos para h y k."],
          explanation: "De x + 4 = x - (-4) se obtiene h = -4; de y - 1 se obtiene k = 1; y r = √36 = 6."
        },
        {
          id: "s4-p1-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Calcula el área de un círculo cuyo diámetro mide 10 unidades (usa π = 3.1416).",
          answer: "78.54",
          tolerance: 0.1,
          hints: ["El radio es la mitad del diámetro: r = 5.", "Calcula A = π · r² = 3.1416 × 25."],
          explanation: "Procedimiento: r = 10 / 2 = 5 ⇒ A = 3.1416 × 5² = 3.1416 × 25 = 78.54."
        }
      ]
    },
    "s4-p2": {
      concept: "Las razones trigonométricas permiten calcular distancias y ángulos inaccesibles a partir de triángulos rectángulos, y se generalizan al círculo unitario mediante identidades fundamentales como la identidad pitagórica.",
      exercises: [
        {
          id: "s4-p2-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En un triángulo rectángulo, sen θ = 0.6 y la hipotenusa mide 10. ¿Cuánto mide el cateto opuesto?",
          answer: "6",
          tolerance: 0,
          hints: ["sen θ = Cateto Opuesto / Hipotenusa ⇒ Cateto Opuesto = sen θ × Hipotenusa."],
          explanation: "Procedimiento: Cateto Opuesto = 0.6 × 10 = 6."
        },
        {
          id: "s4-p2-cur-2",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Si en un triángulo rectángulo agudo sen θ = 5/13, ¿cuál es el valor exacto de cos θ?",
          options: ["12/13", "8/13", "5/12", "13/12"],
          answer: "12/13",
          hints: ["Calcula el cateto adyacente con √(13² - 5²)."],
          explanation: "Adyacente = √(169 - 25) = √144 = 12, por lo tanto cos θ = 12/13."
        },
        {
          id: "s4-p2-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Sin usar calculadora, ¿cuál es el valor exacto de sen²(37°) + cos²(37°)?",
          answer: "1",
          tolerance: 0,
          hints: ["Aplica la identidad pitagórica fundamental sen²θ + cos²θ = 1."],
          explanation: "Para cualquier ángulo θ, se cumple la identidad pitagórica sen²θ + cos²θ = 1."
        }
      ]
    },
    "s4-p3": {
      concept: "Estudiar las intersecciones, simetrías y extensión (dominio y rango) de una ecuación F(x, y) = 0 revela la forma y los límites reales de la curva antes de graficarla.",
      exercises: [
        {
          id: "s4-p3-cur-1",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "¿Qué simetría presenta la curva y = x²?",
          options: [
            "Simetría respecto al eje y",
            "Simetría únicamente respecto al eje x",
            "No tiene ninguna simetría",
            "Simetría respecto a la recta y = 5"
          ],
          answer: "Simetría respecto al eje y",
          hints: ["Sustituye x por -x: (-x)² = x², la ecuación no cambia."],
          explanation: "Como F(-x, y) = F(x, y), la parábola y = x² es simétrica respecto al eje y."
        },
        {
          id: "s4-p3-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En la circunferencia x² + y² = 49, ¿cuál es el valor máximo positivo de x en su dominio?",
          answer: "7",
          tolerance: 0,
          hints: ["Despeja y = ±√(49 - x²) y exige 49 - x² ≥ 0."],
          explanation: "El dominio es [-7, 7], por lo que el máximo valor positivo de x es 7."
        },
        {
          id: "s4-p3-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "¿En qué punto corta al eje x la recta y = 2x - 6?",
          options: ["(3, 0)", "(0, -6)", "(-3, 0)", "(6, 0)"],
          answer: "(3, 0)",
          hints: ["Para hallar el corte con el eje x, haz y = 0 y despeja x."],
          explanation: "Hacemos 0 = 2x - 6 ⇒ 2x = 6 ⇒ x = 3. El punto de intersección es (3, 0)."
        }
      ]
    },
    "s4-p4": {
      concept: "La proporcionalidad directa modela fenómenos de razón constante (velocidad uniforme, costos unitarios, leyes de escala) mediante rectas y = kx, mientras y = mx + b incorpora una condición inicial b.",
      exercises: [
        {
          id: "s4-p4-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Si y es directamente proporcional a x, y y = 18 cuando x = 3, ¿cuál es la constante de proporcionalidad k?",
          answer: "6",
          tolerance: 0,
          hints: ["Usa k = y / x."],
          explanation: "Procedimiento: k = 18 / 3 = 6."
        },
        {
          id: "s4-p4-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En la ecuación de la recta y = -3x + 7, ¿cuál es el valor de la ordenada al origen b?",
          answer: "7",
          tolerance: 0,
          hints: ["Evalúa y cuando x = 0 en y = mx + b."],
          explanation: "En y = mx + b, el término independiente b = 7 indica que la recta cruza al eje y en (0, 7)."
        },
        {
          id: "s4-p4-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Si una recta tiene pendiente m = 0, ¿cómo es su gráfica en el plano?",
          options: [
            "Horizontal paralela al eje x",
            "Vertical paralela al eje y",
            "Creciente a 45°",
            "Decreciente a -45°"
          ],
          answer: "Horizontal paralela al eje x",
          hints: ["Pendiente cero significa que y no cambia aunque x aumente."],
          explanation: "Una pendiente m = 0 produce y = b, una función constante representada por una recta horizontal."
        }
      ]
    },
    "s4-p5": {
      concept: "La parábola surge tanto al graficar funciones cuadráticas como en óptica y antenas parabólicas debido a su propiedad reflectora hacia el foco. Su vértice V(h, k) y el parámetro focal p determinan su orientación y abertura.",
      exercises: [
        {
          id: "s4-p5-cur-1",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En la parábola (x - 2)² = 12(y + 3), ¿cuál es su vértice y hacia dónde abre?",
          options: [
            "V(2, -3), abre hacia arriba",
            "V(-2, 3), abre hacia abajo",
            "V(2, -3), abre hacia la derecha",
            "V(2, 3), abre hacia arriba"
          ],
          answer: "V(2, -3), abre hacia arriba",
          hints: ["Es de la forma (x - h)² = 4p(y - k) con 4p = 12 > 0."],
          explanation: "h = 2, k = -3 y p = 12/4 = 3 > 0; al estar x al cuadrado y p > 0, la parábola abre hacia arriba."
        },
        {
          id: "s4-p5-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Calcula la longitud del lado recto LR = |4p| de la parábola (y - 1)² = -16(x - 4).",
          answer: "16",
          tolerance: 0,
          hints: ["El coeficiente que multiplica al paréntesis lineal es 4p = -16."],
          explanation: "Procedimiento: LR = |4p| = |-16| = 16 unidades."
        },
        {
          id: "s4-p5-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Para la función cuadrática f(x) = x² - 4x + 3, ¿cuál es la coordenada x del vértice?",
          answer: "2",
          tolerance: 0,
          hints: ["Usa x_v = -b / (2a) con a = 1 y b = -4."],
          explanation: "Procedimiento: x_v = -(-4) / (2 · 1) = 4 / 2 = 2."
        }
      ]
    },
    "s4-p6": {
      concept: "La elipse describe trayectorias cerradas cuya excentricidad e = c/a mide qué tan alargada es la órbita (0 < e < 1). Las Leyes de Kepler demostraron que los planetas describen órbitas elípticas alrededor del Sol.",
      exercises: [
        {
          id: "s4-p6-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En la elipse x²/100 + y²/64 = 1, calcula la distancia focal c = √(a² - b²).",
          answer: "6",
          tolerance: 0,
          hints: ["Identifica a² = 100 y b² = 64."],
          explanation: "Procedimiento: c = √(100 - 64) = √36 = 6."
        },
        {
          id: "s4-p6-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "Si una elipse tiene semieje mayor a = 10 y distancia focal c = 6, ¿cuál es su excentricidad e = c/a?",
          answer: "0.6",
          tolerance: 0.01,
          hints: ["Divide c entre a: 6 / 10."],
          explanation: "Procedimiento: e = 6 / 10 = 0.6 (< 1, característico de una elipse)."
        },
        {
          id: "s4-p6-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "De acuerdo con la 1.ª Ley de Kepler, ¿qué posición ocupa el Sol en la órbita elíptica de cada planeta?",
          options: [
            "Uno de los dos focos de la elipse",
            "Exactamente el centro geométrico",
            "Uno de los vértices del eje menor",
            "Fuera de la elipse"
          ],
          answer: "Uno de los dos focos de la elipse",
          hints: ["Las órbitas planetarias son elipses con el Sol en un foco."],
          explanation: "La Primera Ley de Kepler establece que los planetas se mueven en órbitas elípticas con el Sol situado en uno de sus focos."
        }
      ]
    },
    "s4-p7": {
      concept: "La hipérbola tiene dos ramas simétricas guiadas por rectas asíntotas y se utiliza en sistemas de navegación hiperbólica, acústica y trayectorias espaciales de escape.",
      exercises: [
        {
          id: "s4-p7-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "En la hipérbola x²/36 - y²/64 = 1, calcula la distancia focal c = √(a² + b²).",
          answer: "10",
          tolerance: 0,
          hints: ["En la hipérbola c² = a² + b²; aquí a² = 36 y b² = 64."],
          explanation: "Procedimiento: c = √(36 + 64) = √100 = 10."
        },
        {
          id: "s4-p7-cur-2",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "¿Cuáles son las ecuaciones de las asíntotas de la hipérbola x²/16 - y²/9 = 1?",
          options: ["y = ±(3/4)x", "y = ±(4/3)x", "y = ±(9/16)x", "y = ±4x"],
          answer: "y = ±(3/4)x",
          hints: ["Para hipérbola horizontal, asíntotas: y = ±(b/a)x con a = 4 y b = 3."],
          explanation: "Como a² = 16 (a = 4) y b² = 9 (b = 3), las asíntotas son y = ±(3/4)x."
        },
        {
          id: "s4-p7-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Pensamiento Matemático IV",
          prompt: "¿Qué rasgo distingue algebraicamente a la hipérbola frente a la elipse centrada en el origen?",
          options: [
            "Una resta entre los términos cuadráticos y la relación c² = a² + b²",
            "Una suma entre los términos cuadráticos y c² = a² - b²",
            "Solo una variable aparece al cuadrado",
            "Su excentricidad siempre es menor que 1"
          ],
          answer: "Una resta entre los términos cuadráticos y la relación c² = a² + b²",
          hints: ["Observa el signo entre x²/a² y y²/b²."],
          explanation: "En la hipérbola los términos cuadráticos tienen signos opuestos y la distancia focal cumple c² = a² + b² (e > 1)."
        }
      ]
    }
  },
  sem6: {
    "s6-p1": {
      concept: "Una sucesión numérica asigna a cada número natural n un término aₙ. Las sucesiones aritméticas crecen sumando una diferencia constante d, mientras las geométricas multiplican por una razón constante r y permiten analizar convergencia cuando |r| < 1.",
      exercises: [
        {
          id: "s6-p1-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "En la sucesión aritmética 5, 9, 13, 17, ..., calcula el décimo término a₁₀.",
          answer: "41",
          tolerance: 0,
          hints: ["Usa aₙ = a₁ + (n - 1)d con a₁ = 5, d = 4 y n = 10."],
          explanation: "Procedimiento: a₁₀ = 5 + (10 - 1)(4) = 5 + 36 = 41."
        },
        {
          id: "s6-p1-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "En la sucesión geométrica 2, 6, 18, ..., calcula el cuarto término a₄.",
          answer: "54",
          tolerance: 0,
          hints: ["La razón es r = 6 / 2 = 3; calcula a₄ = 2 · 3³."],
          explanation: "Procedimiento: a₄ = 2 × 3³ = 2 × 27 = 54."
        },
        {
          id: "s6-p1-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Bajo qué condición una sucesión geométrica aₙ = a₁ · rⁿ⁻¹ converge a 0 cuando n → ∞?",
          options: ["Cuando |r| < 1", "Cuando r > 1", "Cuando r = 1", "Cuando d > 0"],
          answer: "Cuando |r| < 1",
          hints: ["Piensa en qué pasa al elevar un número como 0.5 a potencias cada vez más grandes."],
          explanation: "Si |r| < 1, las potencias rⁿ⁻¹ se aproximan cada vez más a cero conforme n crece."
        }
      ]
    },
    "s6-p2": {
      concept: "El límite analiza el comportamiento de f(x) cerca de un punto x = a. Cuando la sustitución directa produce la forma indeterminada 0/0, significa que existe un factor común oculto que puede cancelarse algebraicamente o resolverse mediante la Regla de L'Hôpital.",
      exercises: [
        {
          id: "s6-p2-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Calcula el límite: lim(x→5) (x² - 25) / (x - 5).",
          answer: "10",
          tolerance: 0,
          hints: ["Factoriza el numerador como (x - 5)(x + 5) y cancela (x - 5)."],
          explanation: "Procedimiento: (x - 5)(x + 5)/(x - 5) = x + 5; al evaluar en x = 5 se obtiene 5 + 5 = 10."
        },
        {
          id: "s6-p2-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Evalúa directamente lim(x→2) (3x² - 2x + 1).",
          answer: "9",
          tolerance: 0,
          hints: ["Al ser un polinomio, sustituye x = 2 directamente."],
          explanation: "Procedimiento: 3(2²) - 2(2) + 1 = 12 - 4 + 1 = 9."
        },
        {
          id: "s6-p2-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Si al sustituir x = a en un cociente f(x)/g(x) se obtiene 0/0, ¿qué debemos concluir?",
          options: [
            "Es una indeterminación que requiere factorizar, racionalizar o aplicar L'Hôpital",
            "El límite siempre vale 0",
            "El límite siempre vale 1",
            "La función vale infinito automáticamente"
          ],
          answer: "Es una indeterminación que requiere factorizar, racionalizar o aplicar L'Hôpital",
          hints: ["0/0 no define un número único sin analizar la expresión."],
          explanation: "La forma 0/0 es indeterminada; el valor real del límite depende de la tasa a la que numerador y denominador tienden a cero."
        }
      ]
    },
    "s6-p3": {
      concept: "La continuidad formaliza la idea intuitiva de trazar una gráfica sin levantar el lápiz. Identificar si una discontinuidad es removible (un hueco reparable) o esencial permite modelar procesos físicos sin saltos inesperados.",
      exercises: [
        {
          id: "s6-p3-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Halla el valor de k para que f(x) = (x² - 4)/(x - 2) (si x ≠ 2) y f(2) = k sea continua en x = 2.",
          answer: "4",
          tolerance: 0,
          hints: ["Calcula lim(x→2) (x + 2)."],
          explanation: "Procedimiento: lim(x→2) (x - 2)(x + 2)/(x - 2) = 2 + 2 = 4, por lo que k = 4."
        },
        {
          id: "s6-p3-cur-2",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Cuál de las siguientes NO es una de las tres condiciones de continuidad de f en x = c?",
          options: [
            "Que la derivada f'(c) sea igual a cero",
            "Que f(c) esté definida",
            "Que exista lim(x→c) f(x)",
            "Que lim(x→c) f(x) = f(c)"
          ],
          answer: "Que la derivada f'(c) sea igual a cero",
          hints: ["La continuidad solo compara el límite con el valor de la función."],
          explanation: "Una función puede ser perfectamente continua en x = c sin tener derivada nula (por ejemplo, f(x) = x)."
        },
        {
          id: "s6-p3-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Qué tipo de discontinuidad presenta f(x) = (x² - 1)/(x - 1) en x = 1?",
          options: [
            "Discontinuidad removible o evitable",
            "Discontinuidad infinita por asíntota vertical",
            "Es continua en x = 1",
            "Discontinuidad de salto infinito"
          ],
          answer: "Discontinuidad removible o evitable",
          hints: ["El límite existe (vale 2), pero f(1) no está definida."],
          explanation: "Como lim(x→1) (x + 1) = 2 existe, basta definir f(1) = 2 para reparar el hueco."
        }
      ]
    },
    "s6-p4": {
      concept: "La derivada f'(x) mide la razón de cambio instantánea de una magnitud respecto a otra y equivale geométricamente a la pendiente de la recta tangente a la curva en cada punto.",
      exercises: [
        {
          id: "s6-p4-cur-1",
          type: "algebraic",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Calcula la derivada f'(x) de la función polinomial f(x) = 5x³ - 4x + 7.",
          answer: "15x^2 - 4",
          acceptedAnswers: ["15x² - 4", "15x^2-4", "15x²-4"],
          hints: ["Aplica la regla de la potencia (xⁿ)' = n·xⁿ⁻¹ a cada término.", "La derivada de una constante (7) es 0."],
          explanation: "Procedimiento: f'(x) = 5(3x²) - 4(1) + 0 = 15x² - 4."
        },
        {
          id: "s6-p4-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Si la posición de un móvil es s(t) = 3t² + 2t, ¿cuál es su velocidad instantánea v(t) = s'(t) en t = 4?",
          answer: "26",
          tolerance: 0,
          hints: ["Primero deriva s'(t) = 6t + 2.", "Luego evalúa en t = 4."],
          explanation: "Procedimiento: v(t) = s'(t) = 6t + 2 ⇒ v(4) = 6(4) + 2 = 26."
        },
        {
          id: "s6-p4-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Calcula la pendiente de la recta tangente a la curva f(x) = x² + 3x en x = 2.",
          answer: "7",
          tolerance: 0,
          hints: ["Deriva f'(x) = 2x + 3 y evalúa en x = 2."],
          explanation: "Procedimiento: f'(x) = 2x + 3 ⇒ m = f'(2) = 2(2) + 3 = 7."
        }
      ]
    },
    "s6-p5": {
      concept: "La optimización mediante derivadas permite encontrar valores máximos (utilidades, volúmenes) y mínimos (costos, materiales). El criterio de la primera derivada ubica puntos críticos y la segunda derivada determina su concavidad.",
      exercises: [
        {
          id: "s6-p5-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Halla la coordenada x del punto crítico de f(x) = x² - 8x + 15.",
          answer: "4",
          tolerance: 0,
          hints: ["Iguala la derivada f'(x) = 2x - 8 a 0."],
          explanation: "Procedimiento: f'(x) = 2x - 8 = 0 ⇒ 2x = 8 ⇒ x = 4."
        },
        {
          id: "s6-p5-cur-2",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Si en un punto crítico c se cumple f'(c) = 0 y f''(c) = -6 < 0, ¿qué representa x = c?",
          options: [
            "Un máximo relativo (concavidad hacia abajo)",
            "Un mínimo relativo (concavidad hacia arriba)",
            "Un punto de inflexión obligatorio",
            "Una discontinuidad"
          ],
          answer: "Un máximo relativo (concavidad hacia abajo)",
          hints: ["Segunda derivada negativa indica concavidad hacia abajo (forma de campana)."],
          explanation: "Cuando f'(c) = 0 y f''(c) < 0, la gráfica es cóncava hacia abajo en c, formando un máximo relativo."
        },
        {
          id: "s6-p5-cur-3",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Cuál es el valor mínimo de f(x) = x² - 8x + 15 (evaluado en su punto crítico x = 4)?",
          answer: "-1",
          tolerance: 0,
          hints: ["Sustituye x = 4 en x² - 8x + 15."],
          explanation: "Procedimiento: f(4) = 4² - 8(4) + 15 = 16 - 32 + 15 = -1."
        }
      ]
    },
    "s6-p6": {
      concept: "Las Sumas de Riemann aproximan el área bajo una curva dividiendo el intervalo [a, b] en n subintervalos iguales de ancho Δx = (b - a)/n y sumando las áreas de rectángulos. Al hacer n tender a infinito, se obtiene la integral definida exacta.",
      exercises: [
        {
          id: "s6-p6-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Calcula el ancho Δx = (b - a)/n al dividir el intervalo [2, 14] en n = 6 rectángulos.",
          answer: "2",
          tolerance: 0,
          hints: ["Usa Δx = (14 - 2) / 6."],
          explanation: "Procedimiento: Δx = (14 - 2) / 6 = 12 / 6 = 2."
        },
        {
          id: "s6-p6-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Calcula la suma de áreas de 4 rectángulos de ancho Δx = 1 bajo la función constante f(x) = 3 en [1, 5].",
          answer: "12",
          tolerance: 0,
          hints: ["Cada rectángulo tiene base 1 y altura 3."],
          explanation: "Procedimiento: 4 × (1 × 3) = 12 unidades cuadradas."
        },
        {
          id: "s6-p6-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Qué ocurre con la Suma de Riemann de una función continua cuando n → ∞ (Δx → 0)?",
          options: [
            "Converge al valor exacto de la integral definida",
            "Se vuelve siempre cero",
            "Crece hasta infinito",
            "Pierde precisión respecto a usar 2 rectángulos"
          ],
          answer: "Converge al valor exacto de la integral definida",
          hints: ["Entre más delgados son los rectángulos, menor es el error respecto a la curva."],
          explanation: "Por definición de integral de Riemann, el límite cuando n → ∞ de las sumas rectangulares es la integral definida."
        }
      ]
    },
    "s6-p7": {
      concept: "El Teorema Fundamental del Cálculo une el cálculo diferencial y el integral: para hallar el área neta bajo una curva continua f(x) en [a, b], basta encontrar una antiderivada F(x) y calcular F(b) - F(a).",
      exercises: [
        {
          id: "s6-p7-cur-1",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Evalúa la integral definida ∫₀² 3x² dx.",
          answer: "8",
          tolerance: 0,
          hints: ["La antiderivada de 3x² es F(x) = x³.", "Calcula F(2) - F(0)."],
          explanation: "Procedimiento: F(x) = x³ ⇒ F(2) - F(0) = 2³ - 0³ = 8."
        },
        {
          id: "s6-p7-cur-2",
          type: "numeric",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "Evalúa la integral definida ∫₁⁴ 2x dx.",
          answer: "15",
          tolerance: 0,
          hints: ["La antiderivada de 2x es F(x) = x².", "Calcula F(4) - F(1)."],
          explanation: "Procedimiento: F(x) = x² ⇒ F(4) - F(1) = 4² - 1² = 16 - 1 = 15."
        },
        {
          id: "s6-p7-cur-3",
          type: "multiple_choice",
          curated: true,
          origin: "Banco Curado NUMIA · Temas Selectos de Matemáticas III",
          prompt: "¿Qué establece el Teorema Fundamental del Cálculo?",
          options: [
            "Que ∫ₐᵇ f(x)dx = F(b) - F(a), donde F'(x) = f(x)",
            "Que toda integral es igual a la derivada evaluada en cero",
            "Que las integrales solo sirven para rectas horizontales",
            "Que F(a) - F(b) siempre es positivo"
          ],
          answer: "Que ∫ₐᵇ f(x)dx = F(b) - F(a), donde F'(x) = f(x)",
          hints: ["Conecta antiderivación con evaluación en los límites a y b."],
          explanation: "El Teorema Fundamental del Cálculo demuestra que la derivación y la integración son operaciones inversas."
        }
      ]
    }
  }
};
