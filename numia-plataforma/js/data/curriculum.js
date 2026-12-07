/**
 * NUMIA — Base de Datos Curricular Trazable (Semestres 1 a 6)
 * Fuentes documentales integradas: DOC-01, DOC-02, DOC-03, DOC-04 y DOC-05.
 */
const NUMIA_CURRICULUM = {
  "documentInventory": [
    {
      "id": "DOC-01",
      "filename": "Matematicas_1_contenido_para_aplicacion.docx",
      "title": "Matemáticas 1 — Contenido para aplicación móvil",
      "type": "Teoría, reglas, ejemplos resueltos y banco sugerido",
      "semester": 1,
      "course": "Matemáticas I / Pensamiento Matemático I",
      "topicsCount": 14,
      "status": "100% Legible e Integrado",
      "notes": "Cubre 14 temas desde Lógica Matemática y Operaciones Lógicas hasta Sistemas de Medición y Operaciones Combinadas."
    },
    {
      "id": "DOC-02",
      "filename": "Matematicas_1_banco_de_ejercicios.docx",
      "title": "Matemáticas 1 — Banco de ejercicios",
      "type": "Banco de 140 reactivos (10 por tema) con clave de respuestas oficial",
      "semester": 1,
      "course": "Matemáticas I / Pensamiento Matemático I",
      "topicsCount": 14,
      "status": "100% Legible, Auditado e Integrado",
      "notes": "Incluye 10 ejercicios por cada uno de los 14 temas y su clave oficial verificada."
    },
    {
      "id": "DOC-03",
      "filename": "Pensamiento Matemático 2 investigación.docx",
      "title": "Pensamiento Matemático II — Investigación teórica y formulario",
      "type": "Teoría estructurada en 3 Parciales (34 temas + Formulario + Reglas + 10 Pasos)",
      "semester": 2,
      "course": "Pensamiento Matemático II",
      "topicsCount": 34,
      "status": "100% Legible e Integrado",
      "notes": "Cubre Álgebra desde lenguaje algebraico, monomios, polinomios, factorización y productos notables hasta presupuesto, proporciones e identidades."
    },
    {
      "id": "DOC-04",
      "filename": "Pensamiento Matemático 2 ejercicios (1).docx",
      "title": "Pensamiento Matemático II — Ejercicios por parcial y formulario",
      "type": "Banco de ~185 ejercicios prácticos divididos en 3 parciales (34 temas)",
      "semester": 2,
      "course": "Pensamiento Matemático II",
      "topicsCount": 34,
      "status": "100% Legible, Resuelto y Verificado",
      "notes": "Contiene procedimientos '¿Cómo resolverlos?' y reactivos para los 34 temas. Soluciones calculadas y validadas algorítmicamente."
    },
    {
      "id": "DOC-05",
      "filename": "NUMIA_reconstruccion_documental.pdf",
      "title": "NUMIA · Programa de aprendizaje matemático (Reconstrucción documental preliminar)",
      "type": "Reconstrucción curricular de Temas Selectos de Matemáticas II (Ed. 2023)",
      "semester": 5,
      "course": "Temas Selectos de Matemáticas II (Bachillerato Tecnológico - NEM)",
      "topicsCount": 10,
      "status": "Parcialmente recuperable (según diagnóstico documental)",
      "notes": "Recupera el mapa de 10 progresiones en 3 parciales y el desarrollo teórico/práctico completo de la Progresión 1 (Vectores 2D: P1-E1, P1-E2, P1-A1, P1-A2) e inicio de Progresión 2."
    }
  ],
  "logoAuditNote": "Nota de Auditoría de Archivos: Se recibieron 5 documentos académicos (.docx y .pdf). El archivo de imagen del logotipo de NUMIA mencionado en las instrucciones no venía adjunto como archivo independiente ni incrustado dentro de los DOCX/PDF. Para honrar la identidad visual solicitada (tonos morado #5B21B6, violeta #7C3AED, lila #C084FC y neutros limpios), se diseñó un emblema vectorial SVG original para NUMIA que permite además cargar cualquier archivo PNG/SVG personalizado desde la barra superior en cualquier momento.",
  "semesters": [
    {
      "id": "sem-1",
      "number": 1,
      "title": "Primer Semestre",
      "courseName": "Matemáticas I · Pensamiento Numérico y Lógico",
      "status": "complete",
      "statusBadge": "Documentación Completa (14 Temas)",
      "sourceDocs": [
        "DOC-01",
        "DOC-02"
      ],
      "description": "Fundamentos del razonamiento lógico-matemático, principios de conteo, clasificación de los números reales, operaciones racionales, potencias, radicales, sistemas internacionales de unidades y jerarquía de operaciones.",
      "units": [
        {
          "id": "s1-u1",
          "title": "Unidad 1: Lógica Matemática y Conteo Social",
          "partial": "Parcial 1",
          "topics": [
            {
              "id": "m1-t1",
              "code": "M1-01",
              "title": "Lógica matemática y proposiciones",
              "source": "DOC-01 / DOC-02 (Tema 1)",
              "difficulty": "Básico",
              "xpReward": 120,
              "objective": "Distinguir proposiciones lógicas de expresiones sin valor de verdad y determinar su valor verdadero (V) o falso (F), así como construir su negación.",
              "concept": "La lógica matemática estudia formas de razonamiento que permiten determinar si una afirmación es verdadera o falsa y analizar relaciones entre enunciados.",
              "rules": [
                "Una proposición es un enunciado que puede ser verdadero (V) o falso (F), pero no ambos al mismo tiempo.",
                "Las preguntas (¿Qué hora es?), órdenes (¡Cierra la puerta!) y expresiones con variables sin valor asignado (x + 3 = 8) no son proposiciones completas.",
                "Una proposición simple contiene una sola idea; una compuesta combina dos o más proposiciones mediante conectivos.",
                "Se representan con letras minúsculas: p, q, r."
              ],
              "workedExample": {
                "problem": "Analiza los enunciados: a) '8 es un número par', b) '¿Qué hora es?', c) Escribe la negación de '5 > 12'.",
                "steps": [
                  "Enunciado a): '8 es un número par' afirma un hecho verificable (8 ÷ 2 = 4). Es una proposición Verdadera (V).",
                  "Enunciado b): '¿Qué hora es?' es una interrogación; no puede calificarse como verdadera ni falsa. No es proposición.",
                  "Enunciado c): La proposición original es '5 > 12' (Falsa). Su negación exacta invierte la desigualdad estricta: '5 ≤ 12' (o '5 no es mayor que 12'), que resulta Verdadera."
                ],
                "answer": "a) Proposición V | b) No es proposición | c) 5 ≤ 12"
              },
              "exercises": [
                {
                  "id": "m1-t1-e1",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-02, Ej. 1.3)",
                  "prompt": "¿Cuál de las siguientes expresiones SÍ es una proposición lógica?",
                  "options": [
                    "¿Qué hora es?",
                    "9 + 4 = 13",
                    "¡Cierra la puerta!",
                    "x + 3 = 8 (sin conocer x)"
                  ],
                  "answer": "9 + 4 = 13",
                  "hints": [
                    "Recuerda que las preguntas y órdenes no tienen valor de verdad (V o F).",
                    "Busca el único enunciado que afirma una igualdad numérica verificable."
                  ],
                  "explanation": "'9 + 4 = 13' es un enunciado declarativo cuyo valor de verdad es Verdadero (V). Las preguntas, exclamaciones o ecuaciones abiertas sin valor asignado a x no son proposiciones."
                },
                {
                  "id": "m1-t1-e2",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-02, Ej. 1.5)",
                  "prompt": "¿Cuál es la negación matemática rigurosa de la proposición falsa «5 > 12»?",
                  "options": [
                    "5 ≤ 12",
                    "5 < 12",
                    "5 = 12",
                    "5 ≥ 12"
                  ],
                  "answer": "5 ≤ 12",
                  "hints": [
                    "Negar 'mayor que' (>) incluye tanto la posibilidad de que sea menor como de que sea igual.",
                    "El símbolo que combina menor o igual es ≤."
                  ],
                  "explanation": "Según la clave oficial de Matemáticas 1 (DOC-02, 1.5), la negación de '5 > 12' es '5 ≤ 12' (5 es menor o igual que 12)."
                },
                {
                  "id": "m1-t1-e3",
                  "type": "error_detection",
                  "origin": "Documento fuente (DOC-02, Ej. 1.7 y 1.10)",
                  "prompt": "Un estudiante analizó tres enunciados. Identifica cuál de sus afirmaciones contiene un ERROR conceptual:",
                  "options": [
                    "Paso 1: «Todos los cuadrados tienen cuatro lados» es una proposición Verdadera.",
                    "Paso 2: «21 es divisible entre 4» es una proposición Falsa porque 21 ÷ 4 deja residuo 1.",
                    "Paso 3: «x + 3 = 8» es una proposición Verdadera siempre, aunque no conozcamos el valor de x.",
                    "Paso 4: «10 no es un número par» es la negación de «10 es un número par»."
                  ],
                  "answer": "Paso 3: «x + 3 = 8» es una proposición Verdadera siempre, aunque no conozcamos el valor de x.",
                  "hints": [
                    "¿Qué ocurre en 'x + 3 = 8' si x vale 2? ¿Y si x vale 5?",
                    "Revisa el criterio sobre enunciados abiertos con incógnitas."
                  ],
                  "explanation": "El error está en el Paso 3: 'x + 3 = 8' es un enunciado abierto o predicado. Como indica la clave de DOC-02 (1.10), no es una proposición completa sin asignar un valor específico a x."
                }
              ]
            },
            {
              "id": "m1-t2",
              "code": "M1-02",
              "title": "Operaciones lógicas y tablas de verdad",
              "source": "DOC-01 / DOC-02 (Tema 2)",
              "difficulty": "Intermedio",
              "xpReward": 140,
              "objective": "Evaluar proposiciones compuestas utilizando los conectivos lógicos de negación (¬), conjunción (∧), disyunción (∨), implicación (→) y bicondicional (↔).",
              "concept": "Las operaciones lógicas permiten combinar proposiciones simples (p, q) para formar proposiciones compuestas y determinar su valor de verdad resultante.",
              "rules": [
                "Negación (¬p): Invierte el valor de verdad. Si p = V, ¬p = F; si p = F, ¬p = V.",
                "Conjunción (p ∧ q, 'p y q'): Solo es Verdadera (V) cuando AMBAS proposiciones son verdaderas.",
                "Disyunción (p ∨ q, 'p o q'): Es Verdadera (V) cuando AL MENOS UNA de las proposiciones es verdadera (solo es F si ambas son F).",
                "Implicación (p → q, 'si p, entonces q'): Solo es Falsa (F) cuando el antecedente p es Verdadero (V) y el consecuente q es Falso (F).",
                "Bicondicional (p ↔ q, 'p si y solo si q'): Es Verdadera (V) cuando ambas proposiciones tienen exactamente el mismo valor de verdad."
              ],
              "workedExample": {
                "problem": "Si sabemos que p = V y q = F, determina el valor de verdad de: 1) p ∧ q, 2) p ∨ q, 3) p → q, 4) p ↔ q.",
                "steps": [
                  "1) Conjunción (p ∧ q): Como q es F, no se cumplen ambas. Resultado: F.",
                  "2) Disyunción (p ∨ q): Como p es V, basta con que una sea verdadera. Resultado: V.",
                  "3) Implicación (p → q): Una verdad (p = V) no puede implicar una falsedad (q = F). Resultado: F.",
                  "4) Bicondicional (p ↔ q): Tienen valores distintos (V y F). Resultado: F."
                ],
                "answer": "p ∧ q = F | p ∨ q = V | p → q = F | p ↔ q = F"
              },
              "exercises": [
                {
                  "id": "m1-t2-e1",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-02, Ej. 2.7 y 2.8)",
                  "prompt": "En la implicación lógica p → q («si p, entonces q»), ¿en qué único caso el resultado es FALSO (F)?",
                  "options": [
                    "Cuando p = V y q = F",
                    "Cuando p = F y q = V",
                    "Cuando p = F y q = F",
                    "Cuando p = V y q = V"
                  ],
                  "answer": "Cuando p = V y q = F",
                  "hints": [
                    "Piensa en una promesa: 'Si apruebas el examen (p), te presto el auto (q)'.",
                    "¿Cuándo se rompe la promesa? Cuando sí apruebas (p=V) y no te lo prestan (q=F)."
                  ],
                  "explanation": "La implicación p → q únicamente es Falsa cuando el antecedente p es Verdadero (V) y el consecuente q es Falso (F). Si p = F y q = V (DOC-02, 2.8), la implicación es Verdadera (V)."
                },
                {
                  "id": "m1-t2-e2",
                  "type": "matching",
                  "origin": "Documento fuente (DOC-02, Ej. 2.1 a 2.10)",
                  "prompt": "Relaciona cada operación lógica con su valor de verdad correcto cuando p = V y q = F:",
                  "pairs": [
                    {
                      "left": "Conjunción: p ∧ q",
                      "right": "Falso (requiere ambas V)"
                    },
                    {
                      "left": "Disyunción: p ∨ q",
                      "right": "Verdadero (basta una V)"
                    },
                    {
                      "left": "Negación del consecuente: ¬q",
                      "right": "Verdadero (invierte F a V)"
                    },
                    {
                      "left": "Bicondicional: p ↔ q",
                      "right": "Falso (valores distintos)"
                    }
                  ],
                  "hints": [
                    "Sustituye p por V y q por F en cada expresión.",
                    "Recuerda que ¬F = V y que p ∨ q es verdadera si al menos una es V."
                  ],
                  "explanation": "Con p=V y q=F: p ∧ q = F; p ∨ q = V; ¬q = ¬F = V; y p ↔ q = F porque p y q no coinciden en su valor de verdad."
                },
                {
                  "id": "m1-t2-e3",
                  "type": "step_completion",
                  "origin": "Documento fuente (DOC-01 / DOC-02, Tema 2)",
                  "prompt": "Completa el análisis paso a paso para evaluar la expresión compuesta (p ∧ q) → ¬p cuando p = V y q = V:",
                  "steps": [
                    "Paso 1: Evaluamos el paréntesis (p ∧ q) con V ∧ V = [BLANK_1]",
                    "Paso 2: Evaluamos la negación ¬p con ¬(V) = [BLANK_2]",
                    "Paso 3: Evaluamos la implicación final (V → F), cuyo resultado es [BLANK_3]"
                  ],
                  "blanks": [
                    "V",
                    "F",
                    "F"
                  ],
                  "optionsPool": [
                    "V",
                    "F"
                  ],
                  "answer": "V, F, F",
                  "hints": [
                    "En el Paso 1, V ∧ V es Verdadero (V).",
                    "En el Paso 2, negar V da Falso (F). En el Paso 3, V → F da Falso (F)."
                  ],
                  "explanation": "Primero V ∧ V = V. Luego ¬p = F. Finalmente nos queda la implicación V → F, que por definición de implicación es Falsa (F)."
                }
              ]
            },
            {
              "id": "m1-t3",
              "code": "M1-03",
              "title": "Conteo en las sociedades y sus aplicaciones",
              "source": "DOC-01 / DOC-02 (Temas 3 y 4)",
              "difficulty": "Intermedio",
              "xpReward": 150,
              "objective": "Resolver problemas de conteo en contextos sociales y cotidianos aplicando el principio aditivo, el principio multiplicativo, factoriales (n!), permutaciones y combinaciones.",
              "concept": "El conteo permite determinar cuántos elementos o posibilidades existen sin enumerar cada caso uno por uno, organizando recursos, grupos y decisiones.",
              "rules": [
                "Principio aditivo (m + n): Se usa cuando se elige una opción entre grupos mutuamente excluyentes (no ocurren al mismo tiempo).",
                "Principio multiplicativo (m × n): Se usa cuando un proceso ocurre en etapas sucesivas independientes.",
                "Factorial (n!): Producto de todos los enteros positivos desde 1 hasta n: n! = n × (n−1) × ... × 1, con 0! = 1.",
                "Permutación vs. Combinación: En la permutación SÍ importa el orden; en la combinación NO importa el orden de elección."
              ],
              "workedExample": {
                "problem": "Una contraseña tiene 2 letras seguidas de 3 dígitos (26 letras disponibles y 10 dígitos del 0 al 9). ¿Cuántas contraseñas posibles existen? (DOC-02, Ej. 4.9)",
                "steps": [
                  "Identificamos 5 etapas sucesivas: Letra 1, Letra 2, Dígito 1, Dígito 2 y Dígito 3.",
                  "Para cada letra hay 26 opciones: 26 × 26 = 26² = 676 combinaciones de letras.",
                  "Para cada dígito hay 10 opciones: 10 × 10 × 10 = 10³ = 1,000 combinaciones de dígitos.",
                  "Por el principio multiplicativo: 676 × 1,000 = 676,000 contraseñas posibles."
                ],
                "answer": "676,000 contraseñas"
              },
              "exercises": [
                {
                  "id": "m1-t3-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 4.3)",
                  "prompt": "Un menú ofrece 3 entradas, 4 platos fuertes y 2 bebidas. ¿Cuántos menús diferentes se pueden formar eligiendo uno de cada categoría?",
                  "answer": "24",
                  "tolerance": 0,
                  "hints": [
                    "Elegir entrada, plato fuerte y bebida son etapas sucesivas.",
                    "Aplica el principio multiplicativo: 3 × 4 × 2."
                  ],
                  "explanation": "Por el principio multiplicativo, multiplicamos las opciones de cada etapa: 3 × 4 × 2 = 24 menús diferentes."
                },
                {
                  "id": "m1-t3-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 4.4 y 4.5)",
                  "prompt": "Calcula el valor numérico de 6! (seis factorial):",
                  "answer": "720",
                  "tolerance": 0,
                  "hints": [
                    "Recuerda que 5! = 5 × 4 × 3 × 2 × 1 = 120.",
                    "Multiplica 6 × 5! = 6 × 120."
                  ],
                  "explanation": "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720 (DOC-02, Ej. 4.5)."
                },
                {
                  "id": "m1-t3-e3",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 4.8)",
                  "prompt": "De un grupo de 6 estudiantes se desea formar una pareja (2 representantes) sin que importe el orden en que sean nombrados. ¿Cuántas parejas diferentes se pueden formar?",
                  "answer": "15",
                  "tolerance": 0,
                  "hints": [
                    "Como no importa el orden (la pareja Ana-Luis es la misma que Luis-Ana), usamos una combinación.",
                    "Calcula (6 × 5) ÷ 2."
                  ],
                  "explanation": "Usamos combinaciones C(6,2) = (6 × 5) / 2! = 30 / 2 = 15 parejas diferentes (DOC-02, Clave 4.8)."
                }
              ]
            }
          ]
        },
        {
          "id": "s1-u2",
          "title": "Unidad 2: Números Reales, Racionales y Proporcionalidad",
          "partial": "Parcial 2",
          "topics": [
            {
              "id": "m1-t4",
              "code": "M1-05",
              "title": "Clasificación de los números reales y propiedades aritméticas",
              "source": "DOC-01 / DOC-02 (Temas 5 y 6)",
              "difficulty": "Básico",
              "xpReward": 130,
              "objective": "Clasificar cualquier número dentro de los subconjuntos de los números reales (N, Z, Q, I, R) e identificar las propiedades de las operaciones aritméticas.",
              "concept": "Los números reales (R) comprenden a todos los números que pueden ubicarse en la recta numérica continua, integrando racionales (Q) e irracionales (I).",
              "rules": [
                "Naturales (N): Números de conteo (1, 2, 3... y 0 según convención). Todo natural es entero.",
                "Enteros (Z): ..., −3, −2, −1, 0, 1, 2, 3... Todo entero es racional (pues a = a/1).",
                "Racionales (Q): Fracciones a/b con a, b ∈ Z y b ≠ 0 (incluye decimales exactos como 0.75 y periódicos).",
                "Irracionales (I): Decimales infinitos no periódicos (√2, √3, π). No pueden escribirse como fracción de enteros.",
                "Propiedades: Conmutativa (a+b = b+a), Asociativa ((a+b)+c = a+(b+c)), Distributiva (a(b+c) = ab+ac), Neutro aditivo (0), Neutro multiplicativo (1), Inverso aditivo (−a) e Inverso multiplicativo (1/a, a≠0)."
              ],
              "workedExample": {
                "problem": "Clasifica los números −12, √49 y √2, y ordena de menor a mayor: −3, 1/2, 0, −1, 4 (DOC-02, Tema 5).",
                "steps": [
                  "−12 es negativo sin parte fraccionaria: pertenece a Enteros (Z), Racionales (Q) y Reales (R).",
                  "√49 = 7 exacto: por lo tanto es Racional (Q) (y también Natural, Entero y Real).",
                  "√2 ≈ 1.4142135... tiene expansión decimal infinita no periódica: es Irracional y Real.",
                  "Ordenando en la recta numérica de izquierda (más negativos) a derecha: −3 < −1 < 0 < 1/2 < 4."
                ],
                "answer": "−12 ∈ Z,Q,R | √49 ∈ Q,R | √2 ∈ I,R | Orden: −3, −1, 0, 1/2, 4"
              },
              "exercises": [
                {
                  "id": "m1-t4-e1",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-02, Ej. 5.4 y 5.7)",
                  "prompt": "Analiza los números √2 y √49. ¿Cuál es su clasificación correcta respecto a los números racionales (Q) e irracionales?",
                  "options": [
                    "√2 es irracional y √49 es racional (porque √49 = 7)",
                    "Ambos son irracionales porque tienen símbolo de raíz",
                    "Ambos son racionales",
                    "√2 es racional y √49 es irracional"
                  ],
                  "answer": "√2 es irracional y √49 es racional (porque √49 = 7)",
                  "hints": [
                    "Un número con radical solo es irracional si su raíz no es exacta.",
                    "Calcula cuánto vale √49 antes de clasificarlo."
                  ],
                  "explanation": "√49 = 7 = 7/1, por lo que es un número racional (DOC-02, 5.7). En cambio, √2 no es un cuadrado perfecto y su decimal es infinito no periódico, por lo que es irracional (DOC-02, 5.4)."
                },
                {
                  "id": "m1-t4-e2",
                  "type": "matching",
                  "origin": "Documento fuente (DOC-02, Ej. 6.1 a 6.10)",
                  "prompt": "Relaciona cada expresión con la propiedad aritmética que ejemplifica:",
                  "pairs": [
                    {
                      "left": "3 × 8 = 8 × 3",
                      "right": "Conmutativa de la multiplicación"
                    },
                    {
                      "left": "(2 + 3) + 4 = 2 + (3 + 4)",
                      "right": "Asociativa de la suma"
                    },
                    {
                      "left": "4(5 + 3) = 20 + 12 = 32",
                      "right": "Propiedad distributiva"
                    },
                    {
                      "left": "Inverso aditivo de −9 e inverso multiplicativo de 5",
                      "right": "9 y 1/5 respectivamente"
                    }
                  ],
                  "hints": [
                    "Conmutar significa cambiar el orden de los factores o sumandos.",
                    "Asociar significa agrupar con paréntesis de distinta manera sin alterar el resultado."
                  ],
                  "explanation": "La conmutativa cambia el orden (3×8 = 8×3), la asociativa reagrupa paréntesis, la distributiva reparte el factor sobre la suma, el inverso aditivo de −9 es +9 (suman 0) y el recíproco de 5 es 1/5 (multiplican 1)."
                }
              ]
            },
            {
              "id": "m1-t5",
              "code": "M1-07",
              "title": "Operaciones con números racionales y porcentajes",
              "source": "DOC-01 / DOC-02 (Temas 7 y 8)",
              "difficulty": "Intermedio",
              "xpReward": 150,
              "objective": "Realizar sumas, restas, multiplicaciones y divisiones de fracciones, conversiones decimal-fracción y cálculos de porcentajes, descuentos y aumentos.",
              "concept": "Un número racional se expresa como a/b (b ≠ 0), y un porcentaje representa una razón o fracción con denominador 100 (x% = x/100).",
              "rules": [
                "Suma/resta con distinto denominador: buscar común denominador: a/b ± c/d = (ad ± bc)/(bd).",
                "Multiplicación de fracciones: directa numerador por numerador y denominador por denominador: (a/b)×(c/d) = (ac)/(bd).",
                "División de fracciones: multiplicar por el recíproco de la segunda fracción: (a/b)÷(c/d) = (ad)/(bc).",
                "Descuento porcentual: Precio final = Precio × (1 − %/100). Aumento porcentual: Precio final = Precio × (1 + %/100)."
              ],
              "workedExample": {
                "problem": "1) Calcula 3/4 ÷ 2/5. 2) Un examen tiene 50 preguntas y un estudiante respondió correctamente el 84%. ¿Cuántas obtuvo? (DOC-02, 7.7 y 8.10)",
                "steps": [
                  "1) Para dividir 3/4 ÷ 2/5, multiplicamos 3/4 por el recíproco de 2/5 (que es 5/2): (3 × 5) / (4 × 2) = 15/8.",
                  "2) Para hallar el 84% de 50: multiplicamos 50 × (84/100) = 50 × 0.84 = 42 respuestas correctas."
                ],
                "answer": "1) 15/8 | 2) 42 respuestas correctas"
              },
              "exercises": [
                {
                  "id": "m1-t5-e1",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-02, Ej. 7.3)",
                  "prompt": "Calcula y escribe como fracción simplificada (ejemplo: a/b): 7/8 − 1/4",
                  "answer": "5/8",
                  "acceptedAnswers": [
                    "5/8",
                    "0.625"
                  ],
                  "hints": [
                    "Convierte 1/4 a octavos multiplicando numerador y denominador por 2: 1/4 = 2/8.",
                    "Ahora resta los numeradores: 7/8 − 2/8."
                  ],
                  "explanation": "Como 1/4 equivale a 2/8, tenemos 7/8 − 2/8 = 5/8 (DOC-02, Clave 7.3)."
                },
                {
                  "id": "m1-t5-e2",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-02, Ej. 7.8)",
                  "prompt": "Resuelve y simplifica al máximo la división de fracciones: (5/6) ÷ (10/3)",
                  "answer": "1/4",
                  "acceptedAnswers": [
                    "1/4",
                    "0.25"
                  ],
                  "hints": [
                    "Multiplica 5/6 por el recíproco de 10/3, que es 3/10.",
                    "Obtendrás 15/60; divide numerador y denominador entre 15."
                  ],
                  "explanation": "(5/6) ÷ (10/3) = (5 × 3) / (6 × 10) = 15/60. Al dividir numerador y denominador entre 15, se simplifica a 1/4 (DOC-02, Clave 7.8)."
                },
                {
                  "id": "m1-t5-e3",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 8.7)",
                  "prompt": "Una mochila cuesta $800 y su precio aumenta un 15%. ¿Cuál es el nuevo precio en pesos?",
                  "answer": "920",
                  "tolerance": 0,
                  "hints": [
                    "Calcula el 15% de 800: 800 × 0.15 = 120.",
                    "Suma el aumento al precio original: 800 + 120."
                  ],
                  "explanation": "El aumento es 800 × 0.15 = $120. El nuevo precio es $800 + $120 = $920 (DOC-02, Clave 8.7)."
                }
              ]
            }
          ]
        },
        {
          "id": "s1-u3",
          "title": "Unidad 3: Potencias, Radicales, Medición y Jerarquía",
          "partial": "Parcial 3",
          "topics": [
            {
              "id": "m1-t6",
              "code": "M1-09",
              "title": "Potencias y raíces de índice distinto de 2",
              "source": "DOC-01 / DOC-02 (Temas 9 y 10)",
              "difficulty": "Intermedio",
              "xpReward": 140,
              "objective": "Identificar base, exponente, índice y radicando, aplicando leyes de exponentes y calculando raíces cúbicas, cuartas y quintas.",
              "concept": "La potencia aⁿ representa una multiplicación repetida de la base a, mientras que la raíz enésima ⁿ√a es su operación inversa (buscar qué número elevado a la n produce a).",
              "rules": [
                "Leyes de potencias: aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐⁿ | a⁰ = 1 (a ≠ 0).",
                "Elementos de un radical ⁿ√a: n es el índice, a es el radicando y el resultado es la raíz.",
                "Raíces de índice impar de números negativos SÍ existen en los reales: ∛(−27) = −3 porque (−3)³ = −27.",
                "Raíces de índice par de números negativos NO existen en los números reales."
              ],
              "workedExample": {
                "problem": "Calcula: a) (3²)³, b) ⁴√81, c) ∛(−27), d) Identifica índice y radicando en ⁴√625 (DOC-02, Temas 9 y 10).",
                "steps": [
                  "a) En potencia de potencia multiplicamos los exponentes: (3²)³ = 3^(2×3) = 3⁶ = 729.",
                  "b) Buscamos un número positivo que elevado a la 4 dé 81: 3⁴ = 3×3×3×3 = 81, así que ⁴√81 = 3.",
                  "c) Como el índice 3 es impar y (−3)³ = −27, tenemos ∛(−27) = −3.",
                  "d) En ⁴√625, el número pequeño superior (4) es el índice y el número interior (625) es el radicando."
                ],
                "answer": "a) 729 | b) 3 | c) −3 | d) Índice: 4, Radicando: 625"
              },
              "exercises": [
                {
                  "id": "m1-t6-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 9.9)",
                  "prompt": "Calcula el valor numérico de la potencia de potencia: (3²)³",
                  "answer": "729",
                  "tolerance": 0,
                  "hints": [
                    "Multiplica los exponentes: 2 × 3 = 6.",
                    "Eleva 3 a la sexta potencia: 3⁶ = 3 × 3 × 3 × 3 × 3 × 3."
                  ],
                  "explanation": "(3²)³ = 3⁶ = 729 (DOC-02, Clave 9.9)."
                },
                {
                  "id": "m1-t6-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 10.9)",
                  "prompt": "Calcula la raíz cúbica de un número negativo: ∛(−27)",
                  "answer": "-3",
                  "tolerance": 0,
                  "hints": [
                    "El índice es 3 (impar), por lo que el resultado conserva el signo negativo.",
                    "¿Qué número multiplicado por sí mismo tres veces da −27?"
                  ],
                  "explanation": "∛(−27) = −3 porque (−3) × (−3) × (−3) = 9 × (−3) = −27 (DOC-02, Clave 10.9)."
                },
                {
                  "id": "m1-t6-e3",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-02, Ej. 10.8 y 10.10)",
                  "prompt": "En la expresión ⁵√243, ¿cuáles son el índice, el radicando y el valor de la raíz?",
                  "options": [
                    "Índice = 5, Radicando = 243, Raíz = 3",
                    "Índice = 243, Radicando = 5, Raíz = 3",
                    "Índice = 5, Radicando = 243, Raíz = 9",
                    "Índice = 3, Radicando = 243, Raíz = 5"
                  ],
                  "answer": "Índice = 5, Radicando = 243, Raíz = 3",
                  "hints": [
                    "El índice indica el grado de la raíz (5) y el radicando está dentro del símbolo radical (243).",
                    "Comprueba cuánto es 3⁵ = 3 × 3 × 3 × 3 × 3."
                  ],
                  "explanation": "El índice es 5, el radicando es 243 y la raíz quinta es 3 porque 3⁵ = 243 (DOC-02, Clave 10.8)."
                }
              ]
            },
            {
              "id": "m1-t7",
              "code": "M1-11",
              "title": "Sistemas de medición, unidades SI y jerarquía de operaciones",
              "source": "DOC-01 / DOC-02 (Temas 11, 12, 13 y 14)",
              "difficulty": "Avanzado",
              "xpReward": 160,
              "objective": "Realizar conversiones exactas en el Sistema Internacional de Unidades (SI) y resolver operaciones combinadas con paréntesis, corchetes, llaves, potencias y raíces.",
              "concept": "El Sistema Internacional (SI) estandariza la medición de magnitudes físicas mediante prefijos de base 10, mientras que la jerarquía de operaciones garantiza un resultado único y sin ambigüedad en cálculos complejos.",
              "rules": [
                "Unidades SI base: Longitud → metro (m), Masa → kilogramo (kg), Tiempo → segundo (s), Temperatura → kelvin (K). Área en m² y Volumen en m³ o litros (L).",
                "Equivalencias clave: 1 km = 1000 m | 1 m = 100 cm = 1000 mm | 1 L = 1000 mL | 1 kg = 1000 g.",
                "Jerarquía de operaciones: 1.º Agrupadores (), [], {} desde adentro hacia afuera; 2.º Potencias y raíces; 3.º Multiplicaciones y divisiones (de izquierda a derecha); 4.º Sumas y restas (de izquierda a derecha)."
              ],
              "workedExample": {
                "problem": "Resuelve paso a paso: 40 − 2[5 + (3² − 4)] (DOC-02, Ej. 14.10).",
                "steps": [
                  "1.º Paréntesis interno y potencia: dentro de (3² − 4), calculamos 3² = 9 y luego 9 − 4 = 5.",
                  "2.º Corchete: sustituimos en 40 − 2[5 + 5] = 40 − 2[10].",
                  "3.º Multiplicación antes que resta: 2 × 10 = 20.",
                  "4.º Resta final: 40 − 20 = 20."
                ],
                "answer": "20"
              },
              "exercises": [
                {
                  "id": "m1-t7-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 12.8)",
                  "prompt": "Convierte 0.75 metros (m) a milímetros (mm). Escribe únicamente el número:",
                  "answer": "750",
                  "tolerance": 0,
                  "hints": [
                    "Recuerda que 1 metro equivale a 1000 milímetros.",
                    "Multiplica 0.75 × 1000."
                  ],
                  "explanation": "Como 1 m = 1000 mm, multiplicamos 0.75 × 1000 = 750 mm (DOC-02, Clave 12.8)."
                },
                {
                  "id": "m1-t7-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 13.8 y 14.5)",
                  "prompt": "Resuelve respetando el orden de izquierda a derecha en operaciones del mismo nivel: 12 + 6 ÷ 3 × 2",
                  "answer": "16",
                  "tolerance": 0,
                  "hints": [
                    "División y multiplicación tienen el mismo nivel jerárquico, por lo que se resuelven de izquierda a derecha.",
                    "Primero divide 6 ÷ 3 = 2, luego multiplica 2 × 2 = 4, y al final suma 12 + 4."
                  ],
                  "explanation": "Siguiendo el ejemplo resuelto de DOC-01 (Tema 14, Ej. 1): 12 + 6 ÷ 3 × 2 = 12 + 2 × 2 = 12 + 4 = 16."
                },
                {
                  "id": "m1-t7-e3",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-02, Ej. 14.9)",
                  "prompt": "Resuelve la operación combinada con llaves, corchetes y potencias: {24 ÷ [3 + 1]} + 5²",
                  "answer": "31",
                  "tolerance": 0,
                  "hints": [
                    "Resuelve primero el corchete [3 + 1] = 4, y luego la llave {24 ÷ 4} = 6.",
                    "Calcula la potencia 5² = 25 y suma ambos resultados: 6 + 25."
                  ],
                  "explanation": "{24 ÷ [3 + 1]} + 5² = {24 ÷ 4} + 25 = 6 + 25 = 31 (DOC-02, Clave 14.9)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "sem-2",
      "number": 2,
      "title": "Segundo Semestre",
      "courseName": "Pensamiento Matemático II · Álgebra y Modelación",
      "status": "complete",
      "statusBadge": "Documentación Completa (34 Temas · 3 Parciales)",
      "sourceDocs": [
        "DOC-03",
        "DOC-04"
      ],
      "description": "Transición de la aritmética al lenguaje algebraico, ecuaciones lineales, anatomía de términos y polinomios, leyes de exponentes y signos, productos notables, factorización y modelación financiera/proporcional.",
      "units": [
        {
          "id": "s2-u1",
          "title": "Parcial 1: Del Lenguaje Común a la Modelación Algebraica (Temas 1 al 9)",
          "partial": "Parcial 1",
          "topics": [
            {
              "id": "pm2-t1",
              "code": "PM2-P1A",
              "title": "Operaciones, Símbolos, la Incógnita y Expresiones Algebraicas",
              "source": "DOC-03 / DOC-04 (Parcial 1, Temas 1, 2, 3 y 4)",
              "difficulty": "Básico",
              "xpReward": 130,
              "objective": "Dominar los símbolos de relación, distinguir entre expresión algebraica y ecuación, y despejar la incógnita mediante operaciones inversas.",
              "concept": "En álgebra, las letras (variables o incógnitas como x, y, z) representan cantidades desconocidas, las constantes son números fijos y las ecuaciones establecen igualdades que deben conservar su equilibrio.",
              "rules": [
                "Jerarquía aritmética: 1.º Paréntesis, 2.º Potencias/raíces, 3.º Multiplicación/división, 4.º Suma/resta (ej. 2⁴ + √36 = 16 + 6 = 22).",
                "Símbolos clave: = (igual), ≠ (diferente), > (mayor que), < (menor que), ≥ (mayor o igual), ≤ (menor o igual).",
                "Expresión vs. Ecuación: '5x + 2' es una expresión algebraica (no tiene signo igual); '5x + 2 = 17' es una ecuación.",
                "Despeje de la incógnita: aplica la operación contraria en ambos lados de la igualdad (suma ↔ resta, multiplicación ↔ división)."
              ],
              "workedExample": {
                "problem": "Resuelve la ecuación 3x + 4 = 19 (DOC-04, Tema 3, Ej. 5) e identifica las constantes de 3x + 8y + 6 (Tema 4, Ej. 3).",
                "steps": [
                  "En 3x + 4 = 19, restamos 4 en ambos lados para aislar el término con x: 3x = 19 − 4 → 3x = 15.",
                  "Dividimos ambos lados entre 3: x = 15 ÷ 3 → x = 5. Comprobación: 3(5) + 4 = 15 + 4 = 19.",
                  "En la expresión 3x + 8y + 6, las variables son x, y; los coeficientes son 3 y 8; y el término constante (sin variable) es 6."
                ],
                "answer": "x = 5 | Constante independiente: 6"
              },
              "exercises": [
                {
                  "id": "pm2-t1-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-04, Tema 1, Ej. 5)",
                  "prompt": "Resuelve respetando la jerarquía de operaciones: 2⁴ + √36 =",
                  "answer": "22",
                  "tolerance": 0,
                  "hints": [
                    "Calcula primero la potencia 2⁴ = 2 × 2 × 2 × 2 y la raíz cuadrada √36.",
                    "Suma 16 + 6."
                  ],
                  "explanation": "Primero resolvemos potencia y raíz: 2⁴ = 16 y √36 = 6. Luego sumamos: 16 + 6 = 22."
                },
                {
                  "id": "pm2-t1-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-04, Tema 3, Ej. 5)",
                  "prompt": "Encuentra el valor numérico de la incógnita x en la ecuación: 3x + 4 = 19",
                  "answer": "5",
                  "tolerance": 0,
                  "hints": [
                    "Resta 4 en ambos lados de la igualdad: 3x = 19 − 4.",
                    "Divide el resultado entre 3."
                  ],
                  "explanation": "Restamos 4 en ambos lados: 3x = 15. Dividimos entre 3: x = 15/3 = 5."
                },
                {
                  "id": "pm2-t1-e3",
                  "type": "multiple_choice",
                  "origin": "Documento fuente (DOC-03 / DOC-04, Temas 2 y 4)",
                  "prompt": "¿Cómo se representa simbólicamente «a es menor o igual que 10 y x es diferente de 5», y cuántos términos tiene 5x² − 3x + 9?",
                  "options": [
                    "a ≤ 10, x ≠ 5, y el polinomio tiene 3 términos (trinomio)",
                    "a < 10, x = 5, y el polinomio tiene 2 términos",
                    "a ≥ 10, x ≠ 5, y el polinomio tiene 4 términos",
                    "a ≤ 10, x ≈ 5, y el polinomio tiene 1 término"
                  ],
                  "answer": "a ≤ 10, x ≠ 5, y el polinomio tiene 3 términos (trinomio)",
                  "hints": [
                    "Menor o igual se escribe ≤, y diferente se escribe ≠.",
                    "Los términos se separan por signos + y −: (5x²), (−3x) y (+9)."
                  ],
                  "explanation": "Según DOC-04 (Tema 2, Ej. 4-5 y Tema 4, Ej. 4): 'menor o igual' es ≤, 'diferente' es ≠, y 5x² − 3x + 9 consta de 3 términos separados por signos de suma/resta."
                }
              ]
            },
            {
              "id": "pm2-t2",
              "code": "PM2-P1B",
              "title": "Términos, Lenguaje Algebraico, Clasificación, Grado y Modelación",
              "source": "DOC-03 / DOC-04 (Parcial 1, Temas 5, 6, 7, 8 y 9)",
              "difficulty": "Intermedio",
              "xpReward": 150,
              "objective": "Traducir entre lenguaje común y algebraico respetando el uso de paréntesis, determinar el grado absoluto de un monomio y modelar problemas reales.",
              "concept": "Cada término algebraico posee 4 elementos (signo, coeficiente, variable y exponente). Traducir situaciones reales al álgebra permite generalizar cálculos para cualquier cantidad x.",
              "rules": [
                "Partes de −5x³: Signo (−), Coeficiente (5), Variable (x), Exponente (3). En x², el coeficiente implícito es 1.",
                "Importancia del paréntesis (DOC-03, Tema 6): 'El doble de un número más 7' es 2x + 7; pero 'El doble de la suma de un número y 7' es 2(x + 7).",
                "Clasificación por número de términos: 1 término = Monomio (7x), 2 = Binomio (x+5), 3 = Trinomio (x²+3x+2), 4 o más = Polinomio.",
                "Grado de un monomio con varias variables: se suman todos los exponentes de sus literales (ej. en 6x³y²z¹, grado = 3 + 2 + 1 = 6)."
              ],
              "workedExample": {
                "problem": "1) Encuentra el grado del monomio 9a²b⁴c³ (DOC-04, Tema 8, Ej. 5). 2) Un taxi cobra $30 de inicio y $12 por kilómetro. Modela el costo de x kilómetros (Tema 9, Ej. 3).",
                "steps": [
                  "1) Sumamos los exponentes de todas las variables del monomio 9a²b⁴c³: 2 + 4 + 3 = 9. Su grado absoluto es 9.",
                  "2) El cobro fijo inicial es constante ($30) y el cobro variable multiplica $12 por cada kilómetro x ($12x). La expresión es 12x + 30 (o 30 + 12x)."
                ],
                "answer": "1) Grado = 9 | 2) Costo = 12x + 30"
              },
              "exercises": [
                {
                  "id": "pm2-t2-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-04, Tema 8, Ej. 4)",
                  "prompt": "Encuentra el grado absoluto del monomio 6x³y²z (recuerda qué exponente tiene z cuando no aparece escrito):",
                  "answer": "6",
                  "tolerance": 0,
                  "hints": [
                    "Cuando una letra como z no tiene exponente escrito, su exponente es 1 (z¹).",
                    "Suma los tres exponentes: 3 + 2 + 1."
                  ],
                  "explanation": "En 6x³y²z¹, los exponentes de las variables son 3, 2 y 1. La suma es 3 + 2 + 1 = 6."
                },
                {
                  "id": "pm2-t2-e2",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 9, Ej. 3)",
                  "prompt": "Un taxi cobra $30 de banderazo inicial y $12 por cada kilómetro recorrido. Escribe la expresión algebraica que representa el costo de recorrer x kilómetros:",
                  "answer": "12x + 30",
                  "acceptedAnswers": [
                    "12x+30",
                    "30+12x"
                  ],
                  "hints": [
                    "Multiplica el costo por kilómetro (12) por la cantidad de kilómetros (x).",
                    "Súmale el costo fijo inicial de 30."
                  ],
                  "explanation": "El costo variable es 12x y el cargo fijo es 30, resultando en la expresión 12x + 30 (o 30 + 12x)."
                },
                {
                  "id": "pm2-t2-e3",
                  "type": "matching",
                  "origin": "Documento fuente (DOC-04, Tema 6, Ej. 1-10)",
                  "prompt": "Relaciona cada enunciado en lenguaje común con su traducción exacta en lenguaje algebraico:",
                  "pairs": [
                    {
                      "left": "El triple de un número menos 4",
                      "right": "3x − 4"
                    },
                    {
                      "left": "El doble de la suma de un número y 5",
                      "right": "2(x + 5)"
                    },
                    {
                      "left": "La mitad de un número más 7",
                      "right": "x/2 + 7"
                    },
                    {
                      "left": "El cuadrado de un número más 3",
                      "right": "x² + 3"
                    }
                  ],
                  "hints": [
                    "Observa cómo 'el doble de la suma' requiere paréntesis: 2(x + 5).",
                    "La mitad es dividir entre 2 (x/2) y el cuadrado es elevar a la potencia 2 (x²)."
                  ],
                  "explanation": "Los paréntesis en 2(x + 5) indican que primero se suma x + 5 y luego se duplica, a diferencia de 3x − 4 donde el triple solo afecta a x."
                }
              ]
            }
          ]
        },
        {
          "id": "s2-u2",
          "title": "Parcial 2: Operaciones Polinomiales, Exponentes y Factorización (Temas 10 al 24)",
          "partial": "Parcial 2",
          "topics": [
            {
              "id": "pm2-t3",
              "code": "PM2-P2A",
              "title": "Operaciones con Monomios, Leyes de Exponentes y Signos",
              "source": "DOC-03 / DOC-04 (Parcial 2, Temas 10, 11, 12, 13, 14 y 15)",
              "difficulty": "Intermedio",
              "xpReward": 150,
              "objective": "Simplificar expresiones con monomios y fracciones algebraicas aplicando rigurosamente las leyes de los signos y de los exponentes.",
              "concept": "Solo los términos semejantes (misma base y mismo exponente) pueden sumarse o restarse; en cambio, al multiplicar o dividir monomios se operan los coeficientes y se suman o restan los exponentes de bases iguales.",
              "rules": [
                "Suma/Resta de monomios: 6a² − 2a + 5a² + 7a = (6+5)a² + (−2+7)a = 11a² + 5a.",
                "Multiplicación de monomios: (−3x²y)(−2xy³) = (−3)(−2) x²⁺¹ y¹⁺³ = 6x³y⁴.",
                "División de monomios: 24x⁷y⁴ ÷ 8x³y² = (24÷8) x⁷⁻³ y⁴⁻² = 3x⁴y².",
                "Potencia de un producto: (2x)³ = 2³x³ = 8x³ | (a²b³)² = a⁴b⁶."
              ],
              "workedExample": {
                "problem": "Resuelve: 1) (−3x²y)(−2xy³) (DOC-04, Tema 11, Ej. 5) y 2) Simplifica (x² + 5x)/x (Tema 15, Ej. 5).",
                "steps": [
                  "1) Multiplicamos coeficientes con ley de signos: (−3)(−2) = +6. Sumamos exponentes de x: 2 + 1 = 3. Sumamos exponentes de y: 1 + 3 = 4. Resultado: 6x³y⁴.",
                  "2) En (x² + 5x)/x, NO se puede cancelar x directamente de la suma sin factorizar. Extraemos factor común x en el numerador: x(x + 5)/x = x + 5 (con x ≠ 0)."
                ],
                "answer": "1) 6x³y⁴ | 2) x + 5"
              },
              "exercises": [
                {
                  "id": "pm2-t3-e1",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 10, Ej. 6)",
                  "prompt": "Reduce los términos semejantes de la expresión: 6a² − 2a + 5a² + 7a (usa ^2 o ² para el cuadrado):",
                  "answer": "11a^2 + 5a",
                  "acceptedAnswers": [
                    "11a^2+5a",
                    "11a²+5a",
                    "5a+11a^2",
                    "5a+11a²"
                  ],
                  "hints": [
                    "Agrupa por separado los términos con a² (6a² + 5a²) y los términos con a (−2a + 7a).",
                    "6 + 5 = 11 para a², y −2 + 7 = +5 para a."
                  ],
                  "explanation": "Agrupamos términos semejantes: (6a² + 5a²) + (−2a + 7a) = 11a² + 5a."
                },
                {
                  "id": "pm2-t3-e2",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 13, Ej. 4)",
                  "prompt": "Aplica la ley de potencia de un producto para desarrollar completamente: (2x)³",
                  "answer": "8x^3",
                  "acceptedAnswers": [
                    "8x^3",
                    "8x³"
                  ],
                  "hints": [
                    "Tanto el coeficiente 2 como la variable x deben elevarse al cubo: 2³ · x³.",
                    "Calcula cuánto es 2³ = 2 × 2 × 2."
                  ],
                  "explanation": "Por la ley (ab)ⁿ = aⁿbⁿ, elevamos cada factor al cubo: (2x)³ = 2³x³ = 8x³."
                },
                {
                  "id": "pm2-t3-e3",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 12, Ej. 5)",
                  "prompt": "Divide los siguientes monomios: 24x⁷y⁴ ÷ 8x³y²",
                  "answer": "3x^4y^2",
                  "acceptedAnswers": [
                    "3x^4y^2",
                    "3x⁴y²"
                  ],
                  "hints": [
                    "Divide los coeficientes: 24 ÷ 8 = 3.",
                    "Resta los exponentes de x (7 − 3) y los de y (4 − 2)."
                  ],
                  "explanation": "24 ÷ 8 = 3; x⁷ ÷ x³ = x⁷⁻³ = x⁴; y⁴ ÷ y² = y⁴⁻² = y². Resultado final: 3x⁴y²."
                }
              ]
            },
            {
              "id": "pm2-t4",
              "code": "PM2-P2B",
              "title": "Operaciones con Binomios, Polinomios y Factorización Clásica",
              "source": "DOC-03 / DOC-04 (Parcial 2, Temas 16 al 24)",
              "difficulty": "Avanzado",
              "xpReward": 170,
              "objective": "Sumar, restar y multiplicar binomios y polinomios, y factorizar expresiones mediante factor común, trinomios x²+bx+c y diferencia de cuadrados.",
              "concept": "Multiplicar polinomios distribuye cada término, mientras que factorizar realiza el proceso inverso: descomponer una suma algebraica en el producto de sus factores primos.",
              "rules": [
                "Resta de polinomios (DOC-03, Tema 18): Un signo menos delante de un paréntesis cambia el signo de TODOS los términos dentro de él: (8x + 2y) − (3x + 5y) = 8x + 2y − 3x − 5y = 5x − 3y.",
                "Factor común (Tema 16): En 8x² + 12x, el MCD de 8 y 12 es 4 y la variable común es x → 4x(2x + 3).",
                "Trinomio x² + bx + c (Tema 23): Buscar dos números m y n tales que m·n = c y m+n = b → (x + m)(x + n).",
                "Diferencia de cuadrados (Tema 24): a² − b² = (a − b)(a + b). Ejemplo: 4x² − 9 = (2x − 3)(2x + 3)."
              ],
              "workedExample": {
                "problem": "1) Multiplica (x − 2)(x² + 4x + 1) (DOC-04, Tema 21, Ej. 4). 2) Factoriza x² + x − 12 (Tema 23, Ej. 5) y Simplifica (x² − 9)/(x − 3) (Tema 22, Ej. 2).",
                "steps": [
                  "1) Distribuimos x y −2: x(x² + 4x + 1) − 2(x² + 4x + 1) = x³ + 4x² + x − 2x² − 8x − 2. Reduciendo semejantes: x³ + 2x² − 7x − 2.",
                  "2) Para x² + x − 12, buscamos dos números que multiplicados den −12 y sumados den +1: son +4 y −3. Factorización: (x + 4)(x − 3).",
                  "3) En (x² − 9)/(x − 3), factorizamos la diferencia de cuadrados en el numerador: (x − 3)(x + 3)/(x − 3) = x + 3 (para x ≠ 3)."
                ],
                "answer": "1) x³ + 2x² − 7x − 2 | 2) (x + 4)(x − 3) | 3) x + 3"
              },
              "exercises": [
                {
                  "id": "pm2-t4-e1",
                  "type": "error_detection",
                  "origin": "Documento fuente (DOC-04, Tema 18, Ej. 4)",
                  "prompt": "Un alumno resolvió la resta de binomios (8x + 2y) − (3x + 5y) en 4 pasos y obtuvo un resultado incorrecto. ¿En qué paso cometió el error?",
                  "options": [
                    "Paso 1: Escribió la expresión original (8x + 2y) − (3x + 5y)",
                    "Paso 2: Quitó los paréntesis escribiendo 8x + 2y − 3x + 5y",
                    "Paso 3: Agrupó las x: 8x − 3x = 5x",
                    "Paso 4: Sumó los coeficientes agrupados"
                  ],
                  "answer": "Paso 2: Quitó los paréntesis escribiendo 8x + 2y − 3x + 5y",
                  "hints": [
                    "Revisa la regla importante del Tema 18 en DOC-03 sobre el signo menos delante de un paréntesis.",
                    "El signo menos debe afectar también a +5y, convirtiéndolo en −5y."
                  ],
                  "explanation": "En el Paso 2 olvidó cambiar el signo de +5y. Al quitar el paréntesis precedido por signo menos, debía quedar 8x + 2y − 3x − 5y, dando como resultado correcto 5x − 3y."
                },
                {
                  "id": "pm2-t4-e2",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 23, Ej. 4)",
                  "prompt": "Factoriza el siguiente trinomio cuadrático en dos binomios: x² − 5x + 6",
                  "answer": "(x - 2)(x - 3)",
                  "acceptedAnswers": [
                    "(x-2)(x-3)",
                    "(x-3)(x-2)"
                  ],
                  "hints": [
                    "Busca dos números que multiplicados den +6 positivo y sumados den −5 negativo.",
                    "Como el producto es positivo y la suma es negativa, ambos números deben ser negativos: (−2) y (−3)."
                  ],
                  "explanation": "(−2) × (−3) = +6 y (−2) + (−3) = −5. Por lo tanto, x² − 5x + 6 = (x − 2)(x − 3)."
                },
                {
                  "id": "pm2-t4-e3",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 24, Ej. 4)",
                  "prompt": "Factoriza la diferencia de cuadrados: 4x² − 9",
                  "answer": "(2x - 3)(2x + 3)",
                  "acceptedAnswers": [
                    "(2x-3)(2x+3)",
                    "(2x+3)(2x-3)"
                  ],
                  "hints": [
                    "Obtén la raíz cuadrada de cada término: √(4x²) = 2x y √9 = 3.",
                    "Aplica a² − b² = (a − b)(a + b)."
                  ],
                  "explanation": "4x² es el cuadrado de 2x y 9 es el cuadrado de 3. Aplicando diferencia de cuadrados: 4x² − 9 = (2x − 3)(2x + 3)."
                }
              ]
            }
          ]
        },
        {
          "id": "s2-u3",
          "title": "Parcial 3: Matemática Financiera, Proporciones, Igualdad y Productos Notables (Temas 25 al 34)",
          "partial": "Parcial 3",
          "topics": [
            {
              "id": "pm2-t5",
              "code": "PM2-P3A",
              "title": "Álgebra en Presupuesto, Proporciones, Regla de Tres y Porcentajes",
              "source": "DOC-03 / DOC-04 (Parcial 3, Temas 25, 26, 27, 28, 29 y 30)",
              "difficulty": "Intermedio",
              "xpReward": 150,
              "objective": "Modelar presupuestos y planes de ahorro, resolver problemas de proporcionalidad directa e inversa y calcular descuentos y aumentos sucesivos.",
              "concept": "El álgebra financiera y proporcional traduce relaciones entre ingresos, gastos, porciones y tasas porcentuales en ecuaciones lineales precisas.",
              "rules": [
                "Presupuesto y ahorro lineal (Tema 25): Saldo = Capital inicial + (Ahorro semanal × x semanas). Ejemplo: 500 + 80x.",
                "Proporción directa (Temas 26 y 27): Si aumentan las unidades, aumenta proporcionalmente el costo o ingrediente: a/b = c/x → x = bc/a.",
                "Proporción inversa (DOC-04, Tema 27, Ej. 4): Si el número de trabajadores se duplica al mismo ritmo, el tiempo requerido se reduce a la mitad.",
                "Porcentaje que representa una parte (Tema 28): Porcentaje = (Parte / Total) × 100."
              ],
              "workedExample": {
                "problem": "1) Tienes $500 y ahorras $80 cada semana. Representa cuánto tendrás tras x semanas (DOC-04, Tema 25, Ej. 5). 2) 6 trabajadores terminan una tarea en 8 días. ¿Cuánto tardarían 12 trabajadores al mismo ritmo? (Tema 27, Ej. 4).",
                "steps": [
                  "1) Al monto fijo inicial ($500) le sumamos $80 multiplicado por el número de semanas x: Total = 500 + 80x (o 80x + 500).",
                  "2) Atención: Más trabajadores tardan MENOS días (proporcionalidad inversa). El trabajo total requiere 6 × 8 = 48 días-trabajador. Con 12 trabajadores: 48 ÷ 12 = 4 días."
                ],
                "answer": "1) 80x + 500 | 2) 4 días"
              },
              "exercises": [
                {
                  "id": "pm2-t5-e1",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 25, Ej. 5)",
                  "prompt": "Tienes $500 ahorrados inicialmente y agregas $80 cada semana. Escribe la expresión algebraica para el total acumulado después de x semanas:",
                  "answer": "80x + 500",
                  "acceptedAnswers": [
                    "80x+500",
                    "500+80x"
                  ],
                  "hints": [
                    "El ahorro acumulado en x semanas es 80 por x (80x).",
                    "Súmale el capital inicial de 500."
                  ],
                  "explanation": "El modelo lineal combina el monto inicial constante ($500) con el ahorro periódico ($80 por semana x): 80x + 500."
                },
                {
                  "id": "pm2-t5-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-04, Tema 27, Ej. 4)",
                  "prompt": "Seis trabajadores terminan una tarea en 8 días trabajando al mismo ritmo. ¿Cuántos días tardarían 12 trabajadores en realizar la misma tarea?",
                  "answer": "4",
                  "tolerance": 0,
                  "hints": [
                    "¡Cuidado! No uses regla de tres directa sin analizar: si hay el DOBLE de trabajadores (de 6 a 12), ¿tardan el doble o la mitad de tiempo?",
                    "Es proporcionalidad inversa: (6 × 8) ÷ 12."
                  ],
                  "explanation": "Al duplicarse la cantidad de trabajadores de 6 a 12, el tiempo se reduce a la mitad: (6 × 8) / 12 = 48 / 12 = 4 días."
                },
                {
                  "id": "pm2-t5-e3",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-04, Tema 28, Ej. 5)",
                  "prompt": "¿Qué porcentaje (%) representa 30 de un total de 150? Escribe únicamente el número:",
                  "answer": "20",
                  "tolerance": 0,
                  "hints": [
                    "Usa la fórmula del formulario de DOC-03: Porcentaje = (parte / total) × 100.",
                    "Calcula (30 / 150) × 100."
                  ],
                  "explanation": "Porcentaje = (30 ÷ 150) × 100 = 0.20 × 100 = 20%."
                }
              ]
            },
            {
              "id": "pm2-t6",
              "code": "PM2-P3B",
              "title": "Propiedades de la Igualdad, Identidades y Productos Notables",
              "source": "DOC-03 / DOC-04 (Parcial 3, Temas 31, 32, 33 y 34)",
              "difficulty": "Avanzado",
              "xpReward": 170,
              "objective": "Reconocer las propiedades formales de la igualdad, verificar identidades algebraicas y desarrollar productos notables sin necesidad de multiplicar término a término.",
              "concept": "Una identidad algebraica es una igualdad verdadera para cualquier valor de sus variables. Los productos notables son identidades fundamentales que agilizan el desarrollo y la factorización.",
              "rules": [
                "Propiedades de la igualdad (Tema 32): Reflexiva (a = a), Simétrica (si a = b → b = a), Transitiva (si a = b y b = c → a = c), Uniforme (sumar, restar, multiplicar o dividir por c ≠ 0 en ambos lados).",
                "Cuadrado de un binomio suma: (a + b)² = a² + 2ab + b².",
                "Cuadrado de un binomio diferencia: (a − b)² = a² − 2ab + b².",
                "Binomios conjugados (suma por diferencia): (a + b)(a − b) = a² − b²."
              ],
              "workedExample": {
                "problem": "Desarrolla usando productos notables: 1) (2x + 3)² (DOC-04, Tema 34, Ej. 6) y 2) (2x + 5)(2x − 5) (Tema 34, Ej. 8).",
                "steps": [
                  "1) En (2x + 3)², identificamos a = 2x y b = 3. Aplicamos a² + 2ab + b²: (2x)² + 2(2x)(3) + 3² = 4x² + 12x + 9.",
                  "2) En (2x + 5)(2x − 5), son binomios conjugados (a + b)(a − b) = a² − b²: (2x)² − 5² = 4x² − 25."
                ],
                "answer": "1) 4x² + 12x + 9 | 2) 4x² − 25"
              },
              "exercises": [
                {
                  "id": "pm2-t6-e1",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 34, Ej. 6)",
                  "prompt": "Desarrolla el cuadrado del binomio aplicando productos notables: (2x + 3)²",
                  "answer": "4x^2 + 12x + 9",
                  "acceptedAnswers": [
                    "4x^2+12x+9",
                    "4x²+12x+9"
                  ],
                  "hints": [
                    "Usa la fórmula (a + b)² = a² + 2ab + b² con a = 2x y b = 3.",
                    "Recuerda que (2x)² = 4x² y que el doble producto es 2(2x)(3) = 12x."
                  ],
                  "explanation": "(2x + 3)² = (2x)² + 2(2x)(3) + 3² = 4x² + 12x + 9."
                },
                {
                  "id": "pm2-t6-e2",
                  "type": "algebraic",
                  "origin": "Documento fuente (DOC-04, Tema 34, Ej. 7)",
                  "prompt": "Desarrolla el cuadrado de la diferencia: (3x − 2)²",
                  "answer": "9x^2 - 12x + 4",
                  "acceptedAnswers": [
                    "9x^2-12x+4",
                    "9x²-12x+4"
                  ],
                  "hints": [
                    "Aplica (a − b)² = a² − 2ab + b² con a = 3x y b = 2.",
                    "El primer término es (3x)² = 9x², el central es −2(3x)(2) = −12x y el tercero es (−2)² = +4."
                  ],
                  "explanation": "(3x − 2)² = (3x)² − 2(3x)(2) + 2² = 9x² − 12x + 4."
                },
                {
                  "id": "pm2-t6-e3",
                  "type": "matching",
                  "origin": "Documento fuente (DOC-04, Temas 32, 33 y 34)",
                  "prompt": "Relaciona cada enunciado con la propiedad o identidad algebraica correspondiente:",
                  "pairs": [
                    {
                      "left": "Si a = b y b = c, entonces a = c",
                      "right": "Propiedad transitiva de la igualdad"
                    },
                    {
                      "left": "Si a = b, entonces b = a",
                      "right": "Propiedad simétrica de la igualdad"
                    },
                    {
                      "left": "(2x + 5)(2x − 5)",
                      "right": "4x² − 25 (Suma por diferencia)"
                    },
                    {
                      "left": "4(x + 2) = 4x + 8",
                      "right": "Identidad algebraica (válida para todo x)"
                    }
                  ],
                  "hints": [
                    "Encadenar dos igualdades (a=b y b=c → a=c) es transitividad; intercambiar lados es simetría.",
                    "(2x + 5)(2x − 5) es un producto de binomios conjugados."
                  ],
                  "explanation": "La propiedad transitiva encadena igualdades, la simétrica invierte los miembros, (2x+5)(2x−5) = 4x²−25 y 4(x+2)=4x+8 se cumple para cualquier número real x."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "sem-3",
      "number": 3,
      "title": "Tercer Semestre",
      "courseName": "Pensamiento Matemático III · Geometría Plana, Trigonometría y Estadística",
      "status": "scaffolded",
      "statusBadge": "Estructura Preparada · Módulo Complementario Activo",
      "sourceDocs": [],
      "description": "Nota de Honestidad Documental: No se recibieron archivos fuente para 3.º semestre. Se deja la estructura curricular oficial preparada y un módulo interactivo complementario (claramente diferenciado) que conecta Álgebra de 2.º semestre con Geometría Analítica y Vectores de los semestres avanzados.",
      "units": [
        {
          "id": "s3-u1",
          "title": "Puente Curricular Complementario: Razones Trigonométricas para Vectores",
          "partial": "Módulo Complementario NUMIA",
          "topics": [
            {
              "id": "pm3-t1",
              "code": "COMP-S3",
              "title": "Teorema de Pitágoras y Tangente en el Triángulo Rectángulo [Complementario]",
              "source": "Contenido Complementario Original NUMIA (No proveniente de archivos adjuntos)",
              "difficulty": "Intermedio",
              "xpReward": 130,
              "objective": "Comprender el fundamento geométrico de hipotenusa y arco tangente como prerrequisito directo para el cálculo de vectores en Temas Selectos de Matemáticas.",
              "concept": "[MÓDULO COMPLEMENTARIO ORIGINAL] En todo triángulo rectángulo con catetos a y b e hipotenusa c, se cumple c = √(a² + b²) y tan(θ) = cateto opuesto / cateto adyacente.",
              "rules": [
                "Teorema de Pitágoras: c² = a² + b² → c = √(a² + b²).",
                "Razón tangente: tan(θ) = b / a, por lo que el ángulo agudo es θ = arctan(b / a).",
                "Ternas pitagóricas clásicas: (3, 4, 5), (5, 12, 13), (6, 8, 10) y (8, 15, 17)."
              ],
              "workedExample": {
                "problem": "[Complementario] Un triángulo rectángulo tiene cateto horizontal a = 3 y cateto vertical b = 4. Calcula su hipotenusa c.",
                "steps": [
                  "Sustituimos en el Teorema de Pitágoras: c = √(3² + 4²) = √(9 + 16) = √25 = 5."
                ],
                "answer": "c = 5"
              },
              "exercises": [
                {
                  "id": "pm3-t1-e1",
                  "type": "numeric",
                  "origin": "Ejercicio Complementario Original NUMIA (Diferenciado de los documentos)",
                  "prompt": "[Complementario NUMIA] Calcula la hipotenusa c de un triángulo rectángulo cuyos catetos miden a = 6 y b = 8:",
                  "answer": "10",
                  "tolerance": 0,
                  "hints": [
                    "Eleva ambos catetos al cuadrado: 6² = 36 y 8² = 64.",
                    "Suma 36 + 64 y calcula su raíz cuadrada."
                  ],
                  "explanation": "Por el Teorema de Pitágoras: c = √(6² + 8²) = √(36 + 64) = √100 = 10."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "sem-4",
      "number": 4,
      "title": "Cuarto Semestre",
      "courseName": "Funciones, Precálculo y Variación Matemática",
      "status": "scaffolded",
      "statusBadge": "Estructura Preparada · Módulo Complementario Activo",
      "sourceDocs": [],
      "description": "Nota de Honestidad Documental: No se adjuntaron documentos para 4.º semestre. Su arquitectura queda lista para recibir material futuro y cuenta con una lección complementaria verificada sobre funciones cuadráticas y modelación de variación.",
      "units": [
        {
          "id": "s4-u1",
          "title": "Puente Curricular Complementario: Introducción al Análisis de Funciones",
          "partial": "Módulo Complementario NUMIA",
          "topics": [
            {
              "id": "pm4-t1",
              "code": "COMP-S4",
              "title": "Evaluación de funciones f(x) y vértice de la parábola [Complementario]",
              "source": "Contenido Complementario Original NUMIA (No proveniente de archivos adjuntos)",
              "difficulty": "Intermedio",
              "xpReward": 140,
              "objective": "Evaluar funciones polinomiales f(x) para un valor dado del dominio e identificar su comportamiento gráfico en el Laboratorio Matemático.",
              "concept": "[MÓDULO COMPLEMENTARIO ORIGINAL] Una función f(x) asigna a cada valor de entrada x exactamente un valor de salida y = f(x), permitiendo modelar trayectorias y fenómenos de cambio.",
              "rules": [
                "Evaluación funcional: Para calcular f(a), se sustituye cada aparición de x por el valor numérico a respetando signos y jerarquía.",
                "Función lineal: f(x) = mx + b tiene pendiente constante m y ordenada al origen b.",
                "Función cuadrática: f(x) = ax² + bx + c describe una parábola cuyo vértice está en x_v = −b / (2a)."
              ],
              "workedExample": {
                "problem": "[Complementario] Dada la función cuadrática f(x) = x² − 4x + 7, calcula f(3).",
                "steps": [
                  "Sustituimos x = 3: f(3) = (3)² − 4(3) + 7 = 9 − 12 + 7 = 4."
                ],
                "answer": "f(3) = 4"
              },
              "exercises": [
                {
                  "id": "pm4-t1-e1",
                  "type": "numeric",
                  "origin": "Ejercicio Complementario Original NUMIA (Diferenciado de los documentos)",
                  "prompt": "[Complementario NUMIA] Si la altura de un objeto está dada por la función h(t) = 20t − 5t², ¿cuál es su altura cuando t = 2 segundos?",
                  "answer": "20",
                  "tolerance": 0,
                  "hints": [
                    "Sustituye t = 2 en la expresión: 20(2) − 5(2²).",
                    "Calcula primero 2² = 4, luego 5 × 4 = 20, y finalmente 40 − 20."
                  ],
                  "explanation": "Sustituyendo t = 2: h(2) = 20(2) − 5(2)² = 40 − 5(4) = 40 − 20 = 20 unidades."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "sem-5",
      "number": 5,
      "title": "Quinto Semestre",
      "courseName": "Temas Selectos de Matemáticas II · Vectores, Trayectorias y Secciones Cónicas",
      "status": "partial",
      "statusBadge": "Reconstrucción Documental (10 Progresiones · Progresión 1 Completa)",
      "sourceDocs": [
        "DOC-05"
      ],
      "description": "Basado en la Reconstrucción Documental Preliminar (DOC-05) del libro «Temas Selectos de Matemáticas II» (Eva Patricia García Núñez y Juan Carlos Torres Espinosa, Ed. 2023, NEM). Incluye el mapa curricular íntegro de 10 progresiones en 3 parciales y el desarrollo teórico-práctico recuperado de la Progresión 1.",
      "units": [
        {
          "id": "s5-u1",
          "title": "Primer Parcial: Progresiones 1 a 3 (Vectores, Trayectorias y Curvas Planas)",
          "partial": "Parcial 1",
          "topics": [
            {
              "id": "tsm2-p1",
              "code": "TSM2-P01",
              "title": "Progresión 1: Sistemas coordenados cartesianos, vectores 2D y trayectorias",
              "source": "DOC-05 (Págs. 3 a 7 · Ejemplos impresos P1-E1, P1-E2 y Actividades P1-A1, P1-A2)",
              "difficulty": "Avanzado",
              "xpReward": 200,
              "objective": "Intuir la trayectoria de objetos que se mueven en dos dimensiones, describir vectores por componentes (vx, vy) y calcular su magnitud |v| y dirección angular θ con ajuste por cuadrante.",
              "concept": "Un vector en el plano cartesiano es una entidad matemática con magnitud, dirección y sentido, representada mediante un segmento dirigido desde un origen hasta un extremo con componentes (vx, vy). Permite modelar desplazamientos, fuerzas y trayectorias en dos dimensiones (con apoyo de herramientas como GeoGebra o Tracker).",
              "rules": [
                "Notación por componentes: v = (vx, vy), donde vx es la componente horizontal y vy la componente vertical.",
                "Magnitud del vector (norma): |v| = √(vx² + vy²).",
                "Dirección (ángulo θ medido desde el eje X positivo en grados): Se calcula con θ_ref = arctan(vy / vx) aplicando el ajuste por cuadrante impreso en el libro:",
                "• Cuadrante I (vx > 0, vy > 0): θ = arctan(vy / vx).",
                "• Cuadrantes II y III (vx < 0): se suma 180° → θ = arctan(vy / vx) + 180°.",
                "• Cuadrante IV (vx > 0, vy < 0): se suma 360° al ángulo negativo → θ = arctan(vy / vx) + 360°."
              ],
              "workedExample": {
                "problem": "Resuelve los dos ejemplos impresos recuperados en DOC-05 (Sección 6.2 y Sección 9): P1-E1: vector v = (5, 8) y P1-E2: vector v = (−4, 6).",
                "steps": [
                  "Ejemplo P1-E1 · v = (5, 8): Paso 1. Componentes vx = 5, vy = 8. Magnitud: |v| = √(5² + 8²) = √(25 + 64) = √89 ≈ 9.43.",
                  "Ejemplo P1-E1 · Dirección: Como ambas componentes son positivas (Cuadrante I), θ = arctan(8/5) ≈ 57.99°.",
                  "Ejemplo P1-E2 · v = (−4, 6): Paso 1. Componentes vx = −4, vy = 6. Magnitud: |v| = √((−4)² + 6²) = √(16 + 36) = √52 ≈ 7.21.",
                  "Ejemplo P1-E2 · Dirección: Como vx < 0 y vy > 0, el vector está en el Cuadrante II. Se ajusta sumando 180°: θ = arctan(6/(−4)) + 180° ≈ −56.31° + 180° = 123.69°."
                ],
                "answer": "P1-E1: |v| ≈ 9.43, θ ≈ 57.99° | P1-E2: |v| ≈ 7.21, θ ≈ 123.69°"
              },
              "exercises": [
                {
                  "id": "tsm2-p1-e1",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-05, Ejemplo impreso P1-E1, pág. 6)",
                  "prompt": "[ID Documental P1-E1] Para el vector v = (5, 8), calcula su magnitud |v| = √(5² + 8²) redondeada a dos decimales:",
                  "answer": "9.43",
                  "tolerance": 0.02,
                  "hints": [
                    "Eleva al cuadrado ambas componentes: 5² = 25 y 8² = 64.",
                    "Suma 25 + 64 = 89 y calcula √89 ≈ 9.43."
                  ],
                  "explanation": "Según el solucionario explicado de DOC-05 (pág. 6, P1-E1): |v| = √(5² + 8²) = √(25 + 64) = √89 ≈ 9.43."
                },
                {
                  "id": "tsm2-p1-e2",
                  "type": "numeric",
                  "origin": "Documento fuente (DOC-05, Ejemplo impreso P1-E2, pág. 6)",
                  "prompt": "[ID Documental P1-E2] Para el vector v = (−4, 6) ubicado en el segundo cuadrante, ¿cuál es su dirección angular θ en grados (redondeada a dos decimales) respecto al eje X positivo?",
                  "answer": "123.69",
                  "tolerance": 0.05,
                  "hints": [
                    "Calcula arctan(6 / −4) ≈ −56.31°.",
                    "Como el vector está en el Cuadrante II (vx < 0, vy > 0), aplica la regla del libro: suma 180° al ángulo (−56.31° + 180°)."
                  ],
                  "explanation": "Según DOC-05 (pág. 6, P1-E2): El vector está en el segundo cuadrante, por lo que se ajusta sumando 180°: θ = arctan(6/(−4)) + 180° ≈ 123.69°."
                },
                {
                  "id": "tsm2-p1-e3",
                  "type": "step_completion",
                  "origin": "Documento fuente (DOC-05, Progresión 1, págs. 5-6 y Complemento P1-A2)",
                  "prompt": "Completa el procedimiento de suma vectorial por componentes (Actividad P1-A2) para sumar u = (5, 8) y w = (−4, 6):",
                  "steps": [
                    "Paso 1: Sumamos las componentes horizontales rx = 5 + (−4) = [BLANK_1]",
                    "Paso 2: Sumamos las componentes verticales ry = 8 + 6 = [BLANK_2]",
                    "Paso 3: Para un vector en el Cuadrante IV (vx > 0, vy < 0), el ajuste angular del libro suma [BLANK_3] grados"
                  ],
                  "blanks": [
                    "1",
                    "14",
                    "360"
                  ],
                  "optionsPool": [
                    "1",
                    "9",
                    "14",
                    "180",
                    "360"
                  ],
                  "answer": "1, 14, 360",
                  "hints": [
                    "En suma de vectores por componentes, se suma x con x (5 − 4) y y con y (8 + 6).",
                    "Revisa la regla de ajuste angular de la página 5 de DOC-05 para el Cuadrante IV."
                  ],
                  "explanation": "La suma por componentes de (5, 8) + (−4, 6) es (5−4, 8+6) = (1, 14). Además, DOC-05 (pág. 5) especifica que en los cuadrantes II y III se suma 180° y en el cuadrante IV se suma 360°."
                }
              ]
            },
            {
              "id": "tsm2-mapa",
              "code": "TSM2-P02-10",
              "title": "Progresiones 2 a 10: Mapa Curricular Recuperado y Laboratorio de Trayectorias",
              "source": "DOC-05 (Sección 4 y 5, pág. 4 · Índice general recuperado del libro)",
              "difficulty": "Avanzado",
              "xpReward": 160,
              "objective": "Conocer la estructura curricular completa de las Progresiones 2 a 10 de Temas Selectos de Matemáticas II y practicar conceptos de distancia entre puntos y ecuaciones de trayectorias.",
              "concept": "El documento DOC-05 recupera con precisión el índice impreso de las 10 progresiones distribuidas en 3 parciales (págs. 7 a 136 del libro original), manteniendo la frontera documental honesta donde las páginas escaneadas posteriores no fueron legibles.",
              "rules": [
                "Parcial 1: Progresión 1 (Vectores y trayectorias 2D, p. 7), Progresión 2 (Descripción algebraica de trayectorias, distancia entre dos puntos y ángulo entre rectas, p. 21), Progresión 3 (Propiedades geométricas de las curvas, simetría, extensión y solución gráfica de polinomios de dos variables, p. 33).",
                "Parcial 2: Progresión 4 (Ecuación de la recta que pasa por el origen y caso general, p. 53), Progresión 5 (Funciones cuadráticas, caída libre y tiro parabólico, p. 64), Progresión 6 (Movimiento circular, circunferencia y momento angular, p. 76), Progresión 7 (Movimiento planetario, elipse y leyes de Kepler, p. 89).",
                "Parcial 3: Progresión 8 (Esferas de Dandelin y secciones cónicas, p. 104), Progresión 9 (Cambios de coordenadas, traslación y rotación en el plano, p. 112), Progresión 10 (Coordenadas polares, espirales y cardioides, p. 119)."
              ],
              "workedExample": {
                "problem": "[Complementario vinculado a Progresión 2, p. 21] Calcula la distancia entre el origen A(0, 0) y el punto B(3, 4) en el plano cartesiano.",
                "steps": [
                  "La distancia entre dos puntos A(x₁, y₁) y B(x₂, y₂) equivale a la magnitud del vector desplazamiento AB = (x₂ − x₁, y₂ − y₁).",
                  "Sustituyendo: d = √((3 − 0)² + (4 − 0)²) = √(9 + 16) = √25 = 5."
                ],
                "answer": "d = 5 unidades"
              },
              "exercises": [
                {
                  "id": "tsm2-mapa-e1",
                  "type": "matching",
                  "origin": "Documento fuente (DOC-05, Tabla de Mapa Curricular Recuperado, pág. 4)",
                  "prompt": "Relaciona cada Progresión del mapa curricular recuperado en DOC-05 (pág. 4) con su tema central e ubicación en el libro:",
                  "pairs": [
                    {
                      "left": "Progresión 2 (Parcial 1, pág. 21)",
                      "right": "Distancia entre dos puntos y ángulo entre rectas"
                    },
                    {
                      "left": "Progresión 5 (Parcial 2, pág. 64)",
                      "right": "Funciones cuadráticas, caída libre y tiro parabólico"
                    },
                    {
                      "left": "Progresión 7 (Parcial 2, pág. 89)",
                      "right": "Movimiento planetario, elipse y leyes de Kepler"
                    },
                    {
                      "left": "Progresión 10 (Parcial 3, pág. 119)",
                      "right": "Coordenadas polares, espirales y cardioides"
                    }
                  ],
                  "hints": [
                    "Consulta la tabla del Mapa Curricular Recuperado de la página 4 de DOC-05.",
                    "Las cónicas y órbitas planetarias están en la Progresión 7; coordenadas polares cierra el curso en la Progresión 10."
                  ],
                  "explanation": "El índice recuperado en DOC-05 (pág. 4) ubica Distancia entre puntos en Progresión 2 (p. 21), Tiro parabólico en Progresión 5 (p. 64), Leyes de Kepler/Elipse en Progresión 7 (p. 89) y Coordenadas polares/cardioides en Progresión 10 (p. 119)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "sem-6",
      "number": 6,
      "title": "Sexto Semestre",
      "courseName": "Cálculo Integral, Probabilidad Avanzada y Modelación de Sistemas",
      "status": "scaffolded",
      "statusBadge": "Estructura Preparada · Módulo Complementario Activo",
      "sourceDocs": [],
      "description": "Nota de Honestidad Documental: No se adjuntaron documentos exclusivos para un segundo curso de 6.º semestre adicional a Temas Selectos de Matemáticas II. Se deja la estructura preparada con un módulo interactivo complementario de síntesis preuniversitaria.",
      "units": [
        {
          "id": "s6-u1",
          "title": "Síntesis Preuniversitaria Complementaria: Coordenadas Polares y Área bajo la Curva",
          "partial": "Módulo Complementario NUMIA",
          "topics": [
            {
              "id": "pm6-t1",
              "code": "COMP-S6",
              "title": "Conversión entre Coordenadas Polares (r, θ) y Cartesianas (x, y) [Complementario]",
              "source": "Contenido Complementario Original NUMIA (Conectado con Progresión 10 de DOC-05)",
              "difficulty": "Avanzado",
              "xpReward": 180,
              "objective": "Transformar coordenadas polares (r, θ) a coordenadas cartesianas (x, y) como extensión natural de los vectores estudiados en la Progresión 1 y la Progresión 10.",
              "concept": "[MÓDULO COMPLEMENTARIO ORIGINAL] Mientras el plano cartesiano localiza un punto mediante (x, y), el sistema polar (Progresión 10, pág. 119 de DOC-05) utiliza la distancia radial r al origen y el ángulo θ respecto al eje polar.",
              "rules": [
                "De polar (r, θ) a cartesiana (x, y): x = r · cos(θ) y y = r · sen(θ).",
                "De cartesiana (x, y) a polar (r, θ): r = √(x² + y²) y θ = arctan(y / x) con ajuste de cuadrante.",
                "Para θ = 0°, cos(0°) = 1 y sen(0°) = 0; para θ = 90°, cos(90°) = 0 y sen(90°) = 1."
              ],
              "workedExample": {
                "problem": "[Complementario] Convierte el punto polar P(r = 10, θ = 0°) a coordenadas cartesianas (x, y).",
                "steps": [
                  "Calculamos x = 10 · cos(0°) = 10 × 1 = 10.",
                  "Calculamos y = 10 · sen(0°) = 10 × 0 = 0. El punto cartesiano es (10, 0)."
                ],
                "answer": "(10, 0)"
              },
              "exercises": [
                {
                  "id": "pm6-t1-e1",
                  "type": "numeric",
                  "origin": "Ejercicio Complementario Original NUMIA (Diferenciado de los documentos)",
                  "prompt": "[Complementario NUMIA] Si un punto tiene coordenadas cartesianas (3, 4), ¿cuál es el valor de su radio polar r = √(x² + y²)?",
                  "answer": "5",
                  "tolerance": 0,
                  "hints": [
                    "El radio polar r se calcula igual que la magnitud de un vector: r = √(3² + 4²).",
                    "Calcula √(9 + 16)."
                  ],
                  "explanation": "El radio polar coincide con la magnitud del vector posición: r = √(3² + 4²) = √25 = 5."
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "glossary": [
    {
      "term": "Proposición lógica",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 1)",
      "definition": "Enunciado declarativo que puede ser verdadero (V) o falso (F), pero no ambos al mismo tiempo."
    },
    {
      "term": "Conjunción (p ∧ q)",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 2)",
      "definition": "Operación lógica 'p y q' que solo es verdadera cuando ambas proposiciones son verdaderas."
    },
    {
      "term": "Implicación (p → q)",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 2)",
      "definition": "Conectivo 'si p, entonces q'; únicamente es falso cuando p es verdadera y q es falsa."
    },
    {
      "term": "Principio multiplicativo",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 4)",
      "definition": "Si una actividad consta de etapas sucesivas con m y n opciones, existen m × n combinaciones posibles."
    },
    {
      "term": "Número racional (Q)",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 5 y 7)",
      "definition": "Número que puede expresarse como fracción a/b con a y b enteros y b diferente de cero."
    },
    {
      "term": "Número irracional",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 5)",
      "definition": "Número real cuya expansión decimal es infinita y no periódica, como √2 o π."
    },
    {
      "term": "Radicando e Índice",
      "category": "Matemáticas I",
      "source": "DOC-01 (Tema 10)",
      "definition": "En ⁿ√a, n es el índice que indica el grado de la raíz y a es el radicando interior."
    },
    {
      "term": "Término algebraico",
      "category": "Pensamiento Matemático II",
      "source": "DOC-03 (Tema 5)",
      "definition": "Parte de una expresión separada por signos + o −; consta de signo, coeficiente, variable y exponente."
    },
    {
      "term": "Grado de un monomio",
      "category": "Pensamiento Matemático II",
      "source": "DOC-03 (Tema 8)",
      "definition": "Suma de los exponentes de todas las variables que integran el monomio (ej. en 4x²y³ el grado es 5)."
    },
    {
      "term": "Términos semejantes",
      "category": "Pensamiento Matemático II",
      "source": "DOC-03 (Tema 10)",
      "definition": "Términos que poseen exactamente las mismas variables elevadas a los mismos exponentes."
    },
    {
      "term": "Identidad algebraica",
      "category": "Pensamiento Matemático II",
      "source": "DOC-03 (Tema 33)",
      "definition": "Igualdad algebraica que resulta verdadera para todos los valores permitidos de sus variables, como 2(x+3) = 2x+6."
    },
    {
      "term": "Productos notables",
      "category": "Pensamiento Matemático II",
      "source": "DOC-03 (Tema 34)",
      "definition": "Multiplicaciones algebraicas cuyo desarrollo sigue una regla directa: (a±b)² = a² ± 2ab + b² y (a+b)(a−b) = a² − b²."
    },
    {
      "term": "Vector",
      "category": "Temas Selectos de Matemáticas II",
      "source": "DOC-05 (Glosario, pág. 7)",
      "definition": "Entidad matemática con magnitud, dirección y sentido; se representa en el plano como un segmento dirigido con componentes (vx, vy)."
    },
    {
      "term": "Magnitud vectorial |v|",
      "category": "Temas Selectos de Matemáticas II",
      "source": "DOC-05 (Glosario, pág. 7)",
      "definition": "Longitud del vector calculada mediante la raíz cuadrada de la suma de los cuadrados de sus componentes: |v| = √(vx² + vy²)."
    },
    {
      "term": "Dirección del vector (θ)",
      "category": "Temas Selectos de Matemáticas II",
      "source": "DOC-05 (Glosario, pág. 7)",
      "definition": "Ángulo que forma el vector respecto del eje X positivo, calculado con arctan(vy/vx) y ajuste según el cuadrante."
    },
    {
      "term": "Trayectoria",
      "category": "Temas Selectos de Matemáticas II",
      "source": "DOC-05 (Glosario, pág. 7)",
      "definition": "Recorrido geométrico de un objeto en movimiento en dos dimensiones modelado mediante vectores en el plano cartesiano."
    }
  ],
  "formulary": [
    {
      "category": "Leyes de los Exponentes",
      "source": "DOC-03 / DOC-04",
      "formulas": [
        {
          "name": "Producto de bases iguales",
          "expression": "aᵐ × aⁿ = aᵐ⁺ⁿ",
          "note": "Los exponentes se suman"
        },
        {
          "name": "Cociente de bases iguales",
          "expression": "aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)",
          "note": "Los exponentes se restan"
        },
        {
          "name": "Potencia de una potencia",
          "expression": "(aᵐ)ⁿ = aᵐⁿ",
          "note": "Los exponentes se multiplican"
        },
        {
          "name": "Potencia de un producto",
          "expression": "(ab)ⁿ = aⁿbⁿ",
          "note": "Cada factor se eleva al exponente"
        },
        {
          "name": "Exponente cero",
          "expression": "a⁰ = 1 (a ≠ 0)",
          "note": "Toda base no nula a la cero vale 1"
        }
      ]
    },
    {
      "category": "Productos Notables y Factorización",
      "source": "DOC-03 / DOC-04",
      "formulas": [
        {
          "name": "Cuadrado de una suma",
          "expression": "(a + b)² = a² + 2ab + b²",
          "note": "Trinomio cuadrado perfecto"
        },
        {
          "name": "Cuadrado de una diferencia",
          "expression": "(a − b)² = a² − 2ab + b²",
          "note": "El doble producto lleva signo menos"
        },
        {
          "name": "Suma por diferencia (Conjugados)",
          "expression": "(a + b)(a − b) = a² − b²",
          "note": "Diferencia de cuadrados"
        },
        {
          "name": "Trinomio de la forma x² + bx + c",
          "expression": "x² + bx + c = (x + m)(x + n)",
          "note": "Donde m + n = b y m · n = c"
        }
      ]
    },
    {
      "category": "Porcentajes y Proporciones",
      "source": "DOC-01 / DOC-03 / DOC-04",
      "formulas": [
        {
          "name": "Porcentaje de una cantidad",
          "expression": "Parte = Total × (Porcentaje / 100)",
          "note": "Equivale a multiplicar por el decimal"
        },
        {
          "name": "Precio con descuento",
          "expression": "P_final = P_original × (1 − d/100)",
          "note": "Resta directa del porcentaje"
        },
        {
          "name": "Precio con aumento",
          "expression": "P_final = P_original × (1 + a/100)",
          "note": "Suma directa del porcentaje"
        },
        {
          "name": "Proporción / Regla de tres",
          "expression": "a / b = c / x  ⇒  x = (b · c) / a",
          "note": "Para magnitudes directamente proporcionales"
        }
      ]
    },
    {
      "category": "Vectores en el Plano (Progresión 1)",
      "source": "DOC-05 (Págs. 5 y 6)",
      "formulas": [
        {
          "name": "Magnitud del vector v = (vx, vy)",
          "expression": "|v| = √(vx² + vy²)",
          "note": "basado en el Teorema de Pitágoras"
        },
        {
          "name": "Dirección en Cuadrante I",
          "expression": "θ = arctan(vy / vx)",
          "note": "vx > 0 y vy > 0"
        },
        {
          "name": "Dirección en Cuadrantes II y III",
          "expression": "θ = arctan(vy / vx) + 180°",
          "note": "Cuando la componente vx < 0"
        },
        {
          "name": "Dirección en Cuadrante IV",
          "expression": "θ = arctan(vy / vx) + 360°",
          "note": "Cuando vx > 0 y vy < 0"
        }
      ]
    }
  ],
  "diagnosticQuestions": [
    {
      "id": "diag-1",
      "semester": 1,
      "topicTitle": "Lógica y Operaciones Lógicas",
      "source": "DOC-02 (Tema 2, Ej. 7)",
      "prompt": "Si la proposición p es Verdadera (V) y la proposición q es Falsa (F), ¿cuál es el valor de verdad de la implicación p → q?",
      "options": [
        "Falsa (F)",
        "Verdadera (V)",
        "Indeterminada",
        "Ambas son falsas"
      ],
      "answer": "Falsa (F)",
      "explanation": "En lógica matemática, la implicación p → q es Falsa únicamente cuando el antecedente p es Verdadero y el consecuente q es Falso."
    },
    {
      "id": "diag-2",
      "semester": 1,
      "topicTitle": "Jerarquía de Operaciones",
      "source": "DOC-02 (Tema 14, Ej. 4)",
      "prompt": "Resuelve respetando la jerarquía de agrupadores y multiplicación: 30 − [4 + 2(5)]",
      "options": [
        "16",
        "46",
        "0",
        "21"
      ],
      "answer": "16",
      "explanation": "Dentro del corchete primero multiplicamos 2(5) = 10, luego sumamos 4 + 10 = 14, y finalmente restamos 30 − 14 = 16."
    },
    {
      "id": "diag-3",
      "semester": 2,
      "topicTitle": "Grado de un Monomio",
      "source": "DOC-04 (Tema 8, Ej. 2)",
      "prompt": "¿Cuál es el grado absoluto del monomio de varias variables 3a²b³?",
      "options": [
        "5",
        "6",
        "3",
        "9"
      ],
      "answer": "5",
      "explanation": "El grado de un monomio con varias variables se obtiene sumando los exponentes de sus literales: 2 + 3 = 5."
    },
    {
      "id": "diag-4",
      "semester": 2,
      "topicTitle": "Productos Notables y Factorización",
      "source": "DOC-04 (Tema 23, Ej. 1 y Tema 34, Ej. 5)",
      "prompt": "¿Cuál es la factorización correcta del trinomio x² + 5x + 6?",
      "options": [
        "(x + 2)(x + 3)",
        "(x + 6)(x − 1)",
        "(x − 2)(x − 3)",
        "(x + 5)(x + 1)"
      ],
      "answer": "(x + 2)(x + 3)",
      "explanation": "Buscamos dos números que multiplicados den 6 y sumados den 5: 2 × 3 = 6 y 2 + 3 = 5, por lo que x² + 5x + 6 = (x + 2)(x + 3)."
    },
    {
      "id": "diag-5",
      "semester": 5,
      "topicTitle": "Vectores en el Plano Cartesiano (Progresión 1)",
      "source": "DOC-05 (Ejemplo P1-E2, pág. 6)",
      "prompt": "Para el vector v = (−4, 6) situado en el Cuadrante II, ¿cuál es su magnitud exacta expresada como radical y qué ajuste se aplica a su ángulo arctan(6/−4)?",
      "options": [
        "|v| = √52 ≈ 7.21 y se suma 180° al ángulo",
        "|v| = √20 ≈ 4.47 y se suma 360° al ángulo",
        "|v| = √52 ≈ 7.21 y no requiere ajuste angular",
        "|v| = 10 y se resta 90° al ángulo"
      ],
      "answer": "|v| = √52 ≈ 7.21 y se suma 180° al ángulo",
      "explanation": "|v| = √((−4)² + 6²) = √(16 + 36) = √52 ≈ 7.21. Por estar en el segundo cuadrante (vx < 0, vy > 0), se suma 180°: θ ≈ 123.69°."
    }
  ],
  "badges": [
    {
      "id": "badge-first-step",
      "title": "Iniciación Lógica",
      "icon": "sparkles",
      "description": "Completar tu primera lección verificada en NUMIA.",
      "condition": "completedTopics >= 1"
    },
    {
      "id": "badge-sem1",
      "title": "Arquitecto de los Reales",
      "icon": "cpu",
      "description": "Dominar al menos 3 temas de Matemáticas I (Primer Semestre).",
      "condition": "sem1Completed >= 3"
    },
    {
      "id": "badge-sem2",
      "title": "Alquimista Algebraico",
      "icon": "function-square",
      "description": "Dominar al menos 3 temas de Pensamiento Matemático II (Segundo Semestre).",
      "condition": "sem2Completed >= 3"
    },
    {
      "id": "badge-vectors",
      "title": "Navegante Cartesiano",
      "icon": "compass",
      "description": "Completar la Progresión 1 de Vectores y Trayectorias 2D (Quinto Semestre).",
      "condition": "vectorsCompleted"
    },
    {
      "id": "badge-diagnostic",
      "title": "Calibración Precisa",
      "icon": "target",
      "description": "Realizar la Evaluación Diagnóstica de ubicación curricular.",
      "condition": "diagnosticDone"
    },
    {
      "id": "badge-lab",
      "title": "Científico de Laboratorio",
      "icon": "flask-conical",
      "description": "Experimentar con vectores o funciones en el Laboratorio Matemático Interactivo.",
      "condition": "labExplored"
    },
    {
      "id": "badge-streak",
      "title": "Precisión Implacable",
      "icon": "flame",
      "description": "Lograr una racha de 5 respuestas correctas consecutivas sin fallos.",
      "condition": "bestStreak >= 5"
    },
    {
      "id": "badge-challenge",
      "title": "Retador de Distrito",
      "icon": "trophy",
      "description": "Superar una partida del Modo Desafío con al menos 4 aciertos.",
      "condition": "challengeHigh >= 4"
    }
  ]
};
