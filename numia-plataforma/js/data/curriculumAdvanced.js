/**
 * NUMIA — Extensión Curricular Oficial (4.º, 5.º y 6.º Semestre DGETI / MCCEMS 2025)
 * Generadores Procedurales Infinitos + Motor de Examen Diagnóstico Calibrado
 */

const numiaRandInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const numiaRandNonZero = (min, max) => {
  let n = 0;
  while (n === 0) n = numiaRandInt(min, max);
  return n;
};
const numiaShuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const NUMIA_ADVANCED_GENERATORS = {
  // ================= 4.º SEMESTRE =================
  "s4-p1": () => {
    const h = numiaRandNonZero(-5, 5);
    const k = numiaRandNonZero(-5, 5);
    const r = numiaRandInt(2, 8);
    const hStr = h > 0 ? `(x - ${h})²` : `(x + ${Math.abs(h)})²`;
    const kStr = k > 0 ? `(y - ${k})²` : `(y + ${Math.abs(k)})²`;
    const correcta = `${hStr} + ${kStr} = ${r * r}`;
    return {
      firma: `s4_p1_${h}_${k}_${r}`,
      semester: 4,
      topicTitle: "Punto, recta y circunferencia",
      source: "Manual Pensamiento Matemático IV (Propósito 1)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `Escribe la ecuación ordinaria de la circunferencia con centro C(${h}, ${k}) y radio r = ${r}:`,
      options: numiaShuffle([
        correcta,
        `${hStr} + ${kStr} = ${r}`,
        `(x + ${h})² + (y + ${k})² = ${r * r}`,
        `${hStr} - ${kStr} = ${r * r}`
      ]),
      answer: correcta,
      hints: [
        "La forma ordinaria es (x - h)² + (y - k)² = r².",
        `Recuerda elevar el radio al cuadrado: ${r}² = ${r * r}.`
      ],
      explanation: `Sustituimos h=${h}, k=${k} y r=${r} en (x-h)² + (y-k)² = r², obteniendo ${correcta}.`
    };
  },

  // ================= 3.º SEMESTRE =================
  "s3-p1": () => {
    const tipo = numiaRandInt(0, 1);
    if (tipo === 0) {
      const a = numiaRandInt(25, 65);
      const comp = 90 - a;
      return {
        firma: `s3_p1_comp_${a}`,
        semester: 3,
        topicTitle: "Ángulos, rectas paralelas y sistemas de medición",
        source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
        type: "numeric",
        origin: "Generador Procedural Oficial (3.º Sem.)",
        prompt: `Dos ángulos son complementarios (suman 90°). Si uno mide ${a}°, ¿cuántos grados mide su complemento?`,
        answer: `${comp}`,
        tolerance: 0,
        hints: [
          "Los ángulos complementarios suman exactamente 90°.",
          `Resta 90° - ${a}°.`
        ],
        explanation: `Complemento = 90° - ${a}° = ${comp}°.`
      };
    } else {
      const a = numiaRandInt(40, 135);
      const sup = 180 - a;
      return {
        firma: `s3_p1_sup_${a}`,
        semester: 3,
        topicTitle: "Ángulos, rectas paralelas y sistemas de medición",
        source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
        type: "numeric",
        origin: "Generador Procedural Oficial (3.º Sem.)",
        prompt: `Dos ángulos son suplementarios (suman 180°). Si uno mide ${a}°, ¿cuántos grados mide su suplemento?`,
        answer: `${sup}`,
        tolerance: 0,
        hints: [
          "Los ángulos suplementarios forman un ángulo llano de 180°.",
          `Resta 180° - ${a}°.`
        ],
        explanation: `Suplemento = 180° - ${a}° = ${sup}°.`
      };
    }
  },

  "s3-p2": () => {
    const a1 = numiaRandInt(35, 75);
    const a2 = numiaRandInt(40, 75);
    const a3 = 180 - (a1 + a2);
    return {
      firma: `s3_p2_tri_${a1}_${a2}`,
      semester: 3,
      topicTitle: "Triángulos: congruencia, semejanza y Teorema de Tales",
      source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
      type: "numeric",
      origin: "Generador Procedural Oficial (3.º Sem.)",
      prompt: `En un triángulo cualquiera, dos de sus ángulos interiores miden ${a1}° y ${a2}°. ¿Cuántos grados mide el tercer ángulo interior?`,
      answer: `${a3}`,
      tolerance: 0,
      hints: [
        "La suma de los ángulos interiores de todo triángulo siempre es 180°.",
        `Calcula 180° - (${a1}° + ${a2}°).`
      ],
      explanation: `180° - (${a1}° + ${a2}°) = 180° - ${a1 + a2}° = ${a3}°.`
    };
  },

  "s3-p3": () => {
    const ternas = [
      [3, 4, 5],
      [5, 12, 13],
      [6, 8, 10],
      [8, 15, 17],
      [9, 12, 15]
    ];
    const [a, b, c] = ternas[numiaRandInt(0, ternas.length - 1)];
    return {
      firma: `s3_p3_pit_${a}_${b}`,
      semester: 3,
      topicTitle: "Teorema de Pitágoras y resolución de triángulos rectángulos",
      source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
      type: "numeric",
      origin: "Generador Procedural Oficial (3.º Sem.)",
      prompt: `Una escalera se apoya sobre una pared vertical a una altura de ${b} m, con su base separada ${a} m de la pared. ¿Cuánto mide la escalera (hipotenusa)?`,
      answer: `${c}`,
      tolerance: 0,
      hints: [
        "La pared, el piso y la escalera forman un triángulo rectángulo: c = √(a² + b²).",
        `Calcula √(${a}² + ${b}²).`
      ],
      explanation: `c = √(${a * a} + ${b * b}) = √${c * c} = ${c} m.`
    };
  },

  "s3-p4": () => {
    const lados = [5, 6, 7, 8, 9, 10, 12];
    const nombres = {
      5: "pentágono",
      6: "hexágono",
      7: "heptágono",
      8: "octágono",
      9: "eneágono",
      10: "decágono",
      12: "dodecágono"
    };
    const n = lados[numiaRandInt(0, lados.length - 1)];
    const sumaInt = 180 * (n - 2);
    return {
      firma: `s3_p4_pol_${n}`,
      semester: 3,
      topicTitle: "Polígonos regulares, diagonales y áreas",
      source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
      type: "numeric",
      origin: "Generador Procedural Oficial (3.º Sem.)",
      prompt: `¿Cuánto suman todos los ángulos interiores de un ${nombres[n]} regular (n = ${n} lados)?`,
      answer: `${sumaInt}`,
      tolerance: 0,
      hints: [
        "Usa la fórmula S = 180° · (n - 2).",
        `Multiplica 180° × (${n} - 2).`
      ],
      explanation: `S = 180° × (${n} - 2) = 180° × ${n - 2} = ${sumaInt}°.`
    };
  },

  "s3-p5": () => {
    const casos = [
      { gr: 30, rad: "π/6" },
      { gr: 45, rad: "π/4" },
      { gr: 60, rad: "π/3" },
      { gr: 90, rad: "π/2" },
      { gr: 120, rad: "2π/3" },
      { gr: 180, rad: "π" },
      { gr: 270, rad: "3π/2" }
    ];
    const sel = casos[numiaRandInt(0, casos.length - 1)];
    return {
      firma: `s3_p5_rad_${sel.gr}`,
      semester: 3,
      topicTitle: "Circunferencia, radianes y funciones trigonométricas",
      source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (3.º Sem.)",
      prompt: `Convierte el ángulo de ${sel.gr}° al sistema circular (radianes):`,
      options: numiaShuffle(
        [sel.rad, ...casos.filter(c => c.gr !== sel.gr).map(c => c.rad).slice(0, 3)]
      ),
      answer: sel.rad,
      hints: [
        "Multiplica los grados por el factor π / 180° y simplifica la fracción.",
        `Divide ${sel.gr} / 180.`
      ],
      explanation: `${sel.gr}° × (π / 180°) = ${sel.rad} rad.`
    };
  },

  "s3-p6": () => {
    const rojas = numiaRandInt(2, 6);
    const azules = numiaRandInt(3, 7);
    const verdes = numiaRandInt(1, 5);
    const total = rojas + azules + verdes;
    const pct = Math.round((rojas / total) * 1000) / 10;
    return {
      firma: `s3_p6_prob_${rojas}_${azules}_${verdes}`,
      semester: 3,
      topicTitle: "Probabilidad clásica y estadística descriptiva",
      source: "Programa Pensamiento Matemático III (MCCEMS / DGETI)",
      type: "numeric",
      origin: "Generador Procedural Oficial (3.º Sem.)",
      prompt: `En una urna hay ${rojas} canicas rojas, ${azules} azules y ${verdes} verdes. ¿Cuál es la probabilidad porcentual (%) de extraer una canica roja al azar (redondea a 1 decimal)?`,
      answer: `${pct}`,
      tolerance: 0.2,
      hints: [
        `Suma el total de casos posibles: ${rojas} + ${azules} + ${verdes} = ${total}.`,
        `Divide (${rojas} / ${total}) × 100.`
      ],
      explanation: `P(roja) = ${rojas}/${total} ≈ ${(rojas / total).toFixed(4)} ⇒ ${pct}%.`
    };
  },


  "s4-p2": () => {
    const ternas = [
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [6, 8, 10]
    ];
    const [op, ady, hip] = ternas[numiaRandInt(0, ternas.length - 1)];
    const modo = numiaRandInt(0, 1);
    if (modo === 0) {
      const correcta = `${op}/${hip}`;
      return {
        firma: `s4_p2_sin_${op}_${hip}`,
        semester: 4,
        topicTitle: "Razones trigonométricas e identidades",
        source: "Manual Pensamiento Matemático IV (Propósito 2)",
        type: "multiple_choice",
        origin: "Generador Procedural Oficial (4.º Sem.)",
        prompt: `En un triángulo rectángulo, el cateto opuesto a θ mide ${op} y la hipotenusa ${hip}. ¿Cuánto vale sen θ?`,
        options: numiaShuffle([correcta, `${ady}/${hip}`, `${op}/${ady}`, `${hip}/${op}`]),
        answer: correcta,
        hints: [
          "sen θ = Cateto Opuesto / Hipotenusa.",
          `Divide ${op} entre ${hip}.`
        ],
        explanation: `Por definición trigonométrica, sen θ = Opuesto / Hipotenusa = ${op}/${hip}.`
      };
    } else {
      const correcta = `Ady = ${ady}, cos θ = ${ady}/${hip}`;
      return {
        firma: `s4_p2_cos_${op}_${hip}`,
        semester: 4,
        topicTitle: "Razones trigonométricas e identidades",
        source: "Manual Pensamiento Matemático IV (Propósito 2)",
        type: "multiple_choice",
        origin: "Generador Procedural Oficial (4.º Sem.)",
        prompt: `Si el cateto opuesto mide ${op} y la hipotenusa ${hip}, calcula el cateto adyacente y cos θ:`,
        options: numiaShuffle([
          correcta,
          `Ady = ${ady}, cos θ = ${op}/${hip}`,
          `Ady = ${hip - op}, cos θ = ${op}/${ady}`,
          `Ady = ${ady}, cos θ = ${hip}/${ady}`
        ]),
        answer: correcta,
        hints: [
          `Usa Pitágoras: Adyacente = √(${hip}² - ${op}²).`,
          "Luego calcula cos θ = Adyacente / Hipotenusa."
        ],
        explanation: `Adyacente = √(${hip * hip} - ${op * op}) = ${ady}, por lo que cos θ = ${ady}/${hip}.`
      };
    }
  },

  "s4-p3": () => {
    const r = numiaRandInt(2, 9);
    const r2 = r * r;
    const correcta = `Dominio: [-${r}, ${r}], Rango: [-${r}, ${r}]`;
    return {
      firma: `s4_p3_ext_${r}`,
      semester: 4,
      topicTitle: "Simetría y extensión de curvas",
      source: "Manual Pensamiento Matemático IV (Propósito 3)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `Determina la extensión (dominio y rango) de la circunferencia x² + y² = ${r2}:`,
      options: numiaShuffle([
        correcta,
        `Dominio: [0, ${r}], Rango: [0, ${r}]`,
        `Dominio: (-∞, ∞), Rango: [-${r2}, ${r2}]`,
        `Dominio: [-${r2}, ${r2}], Rango: [-${r2}, ${r2}]`
      ]),
      answer: correcta,
      hints: [
        `El radio de la circunferencia centrada en el origen es r = √${r2}.`,
        "Tanto x como y se extienden desde -r hasta +r."
      ],
      explanation: `Como r = √${r2} = ${r}, x e y toman valores reales en el intervalo cerrado [-${r}, ${r}].`
    };
  },

  "s4-p4": () => {
    const k = numiaRandInt(3, 14);
    const x1 = numiaRandInt(2, 5);
    const y1 = k * x1;
    const x2 = numiaRandInt(6, 11);
    const correcta = `${k * x2}`;
    return {
      firma: `s4_p4_prop_${k}_${x1}_${x2}`,
      semester: 4,
      topicTitle: "Proporcionalidad directa y recta",
      source: "Manual Pensamiento Matemático IV (Propósito 4)",
      type: "numeric",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `Si y es directamente proporcional a x (y = kx), y cuando x = ${x1} se tiene y = ${y1}, ¿cuánto vale y cuando x = ${x2}?`,
      answer: correcta,
      tolerance: 0,
      hints: [
        `Calcula primero la constante de proporcionalidad k = ${y1} / ${x1}.`,
        `Multiplica k por ${x2}.`
      ],
      explanation: `La pendiente/constante es k = ${y1}/${x1} = ${k}. Entonces y = ${k}(${x2}) = ${k * x2}.`
    };
  },

  "s4-p5": () => {
    const h = numiaRandNonZero(-4, 4);
    const k = numiaRandNonZero(-4, 4);
    const p = numiaRandNonZero(-4, 4);
    const cuatroP = 4 * p;
    const dir = p > 0 ? "hacia arriba" : "hacia abajo";
    const hStr = h > 0 ? `(x - ${h})²` : `(x + ${Math.abs(h)})²`;
    const kStr = k > 0 ? `(y - ${k})` : `(y + ${Math.abs(k)})`;
    const correcta = `V(${h}, ${k}), abre ${dir}`;
    return {
      firma: `s4_p5_par_${h}_${k}_${p}`,
      semester: 4,
      topicTitle: "Funciones cuadráticas y parábola",
      source: "Manual Pensamiento Matemático IV (Propósito 5)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `Para la parábola vertical ${hStr} = ${cuatroP}${kStr}, ¿cuál es su vértice y hacia dónde abre?`,
      options: numiaShuffle([
        correcta,
        `V(${-h}, ${-k}), abre ${dir}`,
        `V(${h}, ${k}), abre ${p > 0 ? "hacia abajo" : "hacia arriba"}`,
        `V(${k}, ${h}), abre a la derecha`
      ]),
      answer: correcta,
      hints: [
        "Compara con (x - h)² = 4p(y - k) cuidando los signos de h y k.",
        "Si p > 0 abre hacia arriba; si p < 0 abre hacia abajo."
      ],
      explanation: `El vértice es V(${h}, ${k}) y 4p = ${cuatroP} ⇒ p = ${p}, por lo que abre ${dir}.`
    };
  },

  "s4-p6": () => {
    const ternasElipse = [
      [5, 4, 3],
      [10, 8, 6],
      [13, 12, 5]
    ];
    const [a, b, c] = ternasElipse[numiaRandInt(0, ternasElipse.length - 1)];
    const correcta = `c = ${c}, Focos (±${c}, 0)`;
    return {
      firma: `s4_p6_eli_${a}_${b}`,
      semester: 4,
      topicTitle: "Elipse y Leyes de Kepler",
      source: "Manual Pensamiento Matemático IV (Propósito 6)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `En la elipse horizontal x²/${a * a} + y²/${b * b} = 1, calcula la distancia focal c y las coordenadas de sus focos:`,
      options: numiaShuffle([
        correcta,
        `c = ${a + b}, Focos (±${a + b}, 0)`,
        `c = ${c}, Focos (0, ±${c})`,
        `c = ${a - b}, Focos (±${a - b}, 0)`
      ]),
      answer: correcta,
      hints: [
        "En toda elipse se cumple c² = a² - b².",
        `Calcula √(${a * a} - ${b * b}).`
      ],
      explanation: `Con a²=${a * a} y b²=${b * b}, c = √(${a * a} - ${b * b}) = ${c}, y por ser horizontal los focos están en (±${c}, 0).`
    };
  },

  "s4-p7": () => {
    const ternasHip = [
      [3, 4, 5],
      [4, 3, 5],
      [5, 12, 13],
      [12, 5, 13]
    ];
    const [a, b, c] = ternasHip[numiaRandInt(0, ternasHip.length - 1)];
    const correcta = `c = ${c}, Asíntotas: y = ±(${b}/${a})x`;
    return {
      firma: `s4_p7_hip_${a}_${b}`,
      semester: 4,
      topicTitle: "Hipérbola y cónicas",
      source: "Manual Pensamiento Matemático IV (Propósito 7)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (4.º Sem.)",
      prompt: `Para la hipérbola horizontal x²/${a * a} - y²/${b * b} = 1, halla c y las ecuaciones de sus asíntotas:`,
      options: numiaShuffle([
        correcta,
        `c = ${c}, Asíntotas: y = ±(${a}/${b})x`,
        `c = ${Math.abs(a - b)}, Asíntotas: y = ±(${b}/${a})x`,
        `c = ${a + b}, Asíntotas: y = ±${b}x`
      ]),
      answer: correcta,
      hints: [
        "En la hipérbola se suma: c² = a² + b².",
        "Las asíntotas de x²/a² - y²/b² = 1 son y = ±(b/a)x."
      ],
      explanation: `c = √(${a * a} + ${b * b}) = ${c}, y las asíntotas pasan por el origen con pendiente ±b/a = ±${b}/${a}.`
    };
  },

  // ================= 5.º SEMESTRE =================
  "s5-p1": () => {
    const s0 = numiaRandInt(2, 15);
    const v = numiaRandInt(3, 12);
    const t = numiaRandInt(3, 8);
    const pos = s0 + v * t;
    return {
      firma: `s5_p1_mru_${s0}_${v}_${t}`,
      semester: 5,
      topicTitle: "Plano cartesiano y trayectorias (MRU)",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 1)",
      type: "numeric",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `Un móvil parte de s₀ = ${s0} m y avanza en línea recta a velocidad constante v = ${v} m/s. ¿Cuál será su posición s(${t}) en metros a los ${t} segundos?`,
      answer: `${pos}`,
      tolerance: 0,
      hints: [
        "Usa la ecuación lineal del MRU: s(t) = s₀ + v·t.",
        `Calcula ${s0} + (${v} × ${t}).`
      ],
      explanation: `s(${t}) = ${s0} + (${v})(${t}) = ${s0 + v * t} metros.`
    };
  },

  "s5-p2": () => {
    const ternas = [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13]
    ];
    const [dx, dy, dist] = ternas[numiaRandInt(0, ternas.length - 1)];
    const x1 = numiaRandInt(-4, 4);
    const y1 = numiaRandInt(-4, 4);
    const x2 = x1 + dx;
    const y2 = y1 + dy;
    return {
      firma: `s5_p2_dist_${x1}_${y1}_${x2}_${y2}`,
      semester: 5,
      topicTitle: "Distancia entre puntos y punto medio",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 2)",
      type: "numeric",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `Calcula la distancia exacta entre los puntos A(${x1}, ${y1}) y B(${x2}, ${y2}):`,
      answer: `${dist}`,
      tolerance: 0,
      hints: [
        "Aplica d = √[(x₂ - x₁)² + (y₂ - y₁)²].",
        `Calcula √(${dx}² + ${dy}²).`
      ],
      explanation: `d = √[(${x2}-(${x1}))² + (${y2}-(${y1}))²] = √(${dx * dx} + ${dy * dy}) = ${dist}.`
    };
  },

  "s5-p3": () => {
    const c1 = numiaRandInt(2, 6);
    let c2 = numiaRandInt(2, 6);
    if (c1 === c2) c2 += 1;
    const casos = [
      {
        eq: `${c1}x² + ${c1}y² = ${c1 * 9}`,
        resp: "Circunferencia",
        exp: "Ambos términos cuadráticos tienen el mismo signo y coeficientes iguales."
      },
      {
        eq: `${c1}x² + ${c2}y² = ${c1 * c2}`,
        resp: "Elipse",
        exp: "Ambos términos cuadráticos son positivos pero con coeficientes distintos."
      },
      {
        eq: `${c1}x² - ${c2}y² = ${c1 * c2}`,
        resp: "Hipérbola",
        exp: "Los términos cuadráticos x² e y² tienen signos opuestos."
      },
      {
        eq: `y² - ${c1 * 4}x = 0`,
        resp: "Parábola",
        exp: "Solo una de las variables aparece elevada al cuadrado."
      }
    ];
    const sel = casos[numiaRandInt(0, casos.length - 1)];
    return {
      firma: `s5_p3_con_${sel.resp}_${c1}_${c2}`,
      semester: 5,
      topicTitle: "Reconocimiento de curvas cónicas",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 3)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `¿Qué sección cónica representa la ecuación: ${sel.eq}?`,
      options: numiaShuffle(["Circunferencia", "Elipse", "Parábola", "Hipérbola"]),
      answer: sel.resp,
      hints: [
        "Observa cuántas variables están al cuadrado y qué signos tienen.",
        "Signos opuestos = Hipérbola; misma suma y distinto coeficiente = Elipse."
      ],
      explanation: sel.exp
    };
  },

  "s5-p4": () => {
    const m = numiaRandNonZero(-5, 5);
    const b = numiaRandNonZero(-8, 8);
    const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    const mPerp = m > 0 ? `-1/${m}` : `1/${Math.abs(m)}`;
    return {
      firma: `s5_p4_perp_${m}_${b}`,
      semester: 5,
      topicTitle: "La recta: paralelismo y perpendicularidad",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 4)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `Dada la recta y = ${m}x ${bStr}, ¿cuál es la pendiente de cualquier recta perpendicular a ella?`,
      options: numiaShuffle([mPerp, `${m}`, `${-m}`, `1/${m}`]),
      answer: mPerp,
      hints: [
        "Dos rectas son perpendiculares si m₁ · m₂ = -1.",
        "Invierte la fracción y cambia el signo de la pendiente original."
      ],
      explanation: `El recíproco negativo de ${m} es ${mPerp}, cumpliendo (${m})(${mPerp}) = -1.`
    };
  },

  "s5-p5": () => {
    const p = numiaRandNonZero(2, 6);
    const cuatroP = 4 * p;
    const correcta = `Foco (${p}, 0), Directriz: x = -${p}`;
    return {
      firma: `s5_p5_foco_${p}`,
      semester: 5,
      topicTitle: "Parábola: elementos y completar cuadrados",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 5)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `Para la parábola con vértice en el origen y² = ${cuatroP}x, encuentra su foco y directriz:`,
      options: numiaShuffle([
        correcta,
        `Foco (0, ${p}), Directriz: y = -${p}`,
        `Foco (${cuatroP}, 0), Directriz: x = -${cuatroP}`,
        `Foco (-${p}, 0), Directriz: x = ${p}`
      ]),
      answer: correcta,
      hints: [
        `Compara y² = ${cuatroP}x con y² = 4px para despejar p.`,
        `El foco está en (p, 0) y la directriz en x = -p.`
      ],
      explanation: `4p = ${cuatroP} ⇒ p = ${p}. Por ser horizontal hacia la derecha: F(${p}, 0) y directriz x = -${p}.`
    };
  },

  "s5-p6": () => {
    const h = numiaRandNonZero(-4, 4);
    const k = numiaRandNonZero(-4, 4);
    const r = numiaRandInt(2, 6);
    const D = -2 * h;
    const E = -2 * k;
    const F = h * h + k * k - r * r;
    const dStr = D >= 0 ? `+ ${D}x` : `- ${Math.abs(D)}x`;
    const eStr = E >= 0 ? `+ ${E}y` : `- ${Math.abs(E)}y`;
    const fStr = F >= 0 ? `+ ${F}` : `- ${Math.abs(F)}`;
    const correcta = `Centro (${h}, ${k}), r = ${r}`;
    return {
      firma: `s5_p6_gen_${h}_${k}_${r}`,
      semester: 5,
      topicTitle: "Circunferencia: ecuación general a ordinaria",
      source: "Manual Temas Selectos de Matemáticas II (Progresión 6)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (5.º Sem.)",
      prompt: `Halla el centro y radio de la circunferencia: x² + y² ${dStr} ${eStr} ${fStr} = 0`,
      options: numiaShuffle([
        correcta,
        `Centro (${-h}, ${-k}), r = ${r}`,
        `Centro (${D}, ${E}), r = ${r * r}`,
        `Centro (${h}, ${k}), r = ${r * r}`
      ]),
      answer: correcta,
      hints: [
        "Usa C = (-D/2, -E/2).",
        "Completa cuadrados o usa r = √[(D² + E²)/4 - F]."
      ],
      explanation: `C = (${h}, ${k}) y al pasar a ordinaria queda (x-${h})² + (y-${k})² = ${r * r}, por lo que r = ${r}.`
    };
  },

  // ================= 6.º SEMESTRE =================
  "s6-p1": () => {
    const a1 = numiaRandInt(2, 9);
    const d = numiaRandInt(2, 6);
    const n = numiaRandInt(6, 12);
    const an = a1 + (n - 1) * d;
    return {
      firma: `s6_p1_arit_${a1}_${d}_${n}`,
      semester: 6,
      topicTitle: "Sucesiones numéricas y números reales",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 1)",
      type: "numeric",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Encuentra el término a_${n} de la sucesión aritmética: ${a1}, ${a1 + d}, ${a1 + 2 * d}, ...`,
      answer: `${an}`,
      tolerance: 0,
      hints: [
        "Usa la fórmula aₙ = a₁ + (n - 1)·d.",
        `Sustituye a₁ = ${a1}, d = ${d} y n = ${n}.`
      ],
      explanation: `a_${n} = ${a1} + (${n} - 1)(${d}) = ${a1} + ${(n - 1) * d} = ${an}.`
    };
  },

  "s6-p2": () => {
    const a = numiaRandInt(2, 9);
    return {
      firma: `s6_p2_lim_${a}`,
      semester: 6,
      topicTitle: "Funciones reales y límites indeterminados",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 2)",
      type: "numeric",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Calcula el límite indeterminado: lim (x → ${a}) [ (x² - ${a * a}) / (x - ${a}) ]`,
      answer: `${2 * a}`,
      tolerance: 0,
      hints: [
        `Factoriza la diferencia de cuadrados: x² - ${a * a} = (x - ${a})(x + ${a}).`,
        `Simplifica (x - ${a}) y evalúa en x = ${a}.`
      ],
      explanation: `Al factorizar y simplificar queda lim(x→${a}) (x + ${a}) = ${a} + ${a} = ${2 * a}.`
    };
  },

  "s6-p3": () => {
    const c = numiaRandInt(2, 7);
    const k = numiaRandInt(1, 5);
    const limVal = c + k;
    return {
      firma: `s6_p3_cont_${c}_${k}`,
      semester: 6,
      topicTitle: "Continuidad y tipos de discontinuidad",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 3)",
      type: "numeric",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `¿Qué valor debe tomar w para que f(x) = (x² + ${k - c}x - ${c * k})/(x - ${c}) (para x ≠ ${c}) y f(${c}) = w sea continua en x = ${c}?`,
      answer: `${limVal}`,
      tolerance: 0,
      hints: [
        `Factoriza el numerador como (x - ${c})(x + ${k}).`,
        `Para ser continua, w debe igualar al límite cuando x → ${c}.`
      ],
      explanation: `Simplificando (x - ${c}), el límite en x = ${c} es ${c} + ${k} = ${limVal}.`
    };
  },

  "s6-p4": () => {
    const a = numiaRandInt(2, 6);
    const n = numiaRandInt(3, 5);
    const b = numiaRandNonZero(-7, 7);
    const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    const correcta = `${a * n}x^${n - 1} ${bStr}`;
    return {
      firma: `s6_p4_der_${a}_${n}_${b}`,
      semester: 6,
      topicTitle: "Tasas de variación y derivada",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 4)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Calcula la derivada f'(x) de la función: f(x) = ${a}x^${n} ${bStr}x + 9`,
      options: numiaShuffle([
        correcta,
        `${a}x^${n - 1} ${bStr}`,
        `${a * n}x^${n} ${bStr}x`,
        `${a * n}x^${n - 1} + 9`
      ]),
      answer: correcta,
      hints: [
        "Aplica la regla de la potencia: (xⁿ)' = n·xⁿ⁻¹.",
        "La derivada de una constante (9) es 0."
      ],
      explanation: `Derivando término a término: (${a}x^${n})' = ${a * n}x^${n - 1}, (${b}x)' = ${b} y (9)' = 0.`
    };
  },

  "s6-p5": () => {
    const h = numiaRandNonZero(-6, 6);
    const c = numiaRandInt(-5, 10);
    const dosH = -2 * h;
    const midStr = dosH > 0 ? `+ ${dosH}x` : `- ${Math.abs(dosH)}x`;
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    const minVal = h * h + dosH * h + c;
    const correcta = `(${h}, ${minVal})`;
    return {
      firma: `s6_p5_ext_${h}_${c}`,
      semester: 6,
      topicTitle: "Extremos relativos y concavidad",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 5)",
      type: "multiple_choice",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Encuentra las coordenadas del mínimo relativo de f(x) = x² ${midStr} ${cStr}:`,
      options: numiaShuffle([
        correcta,
        `(${-h}, ${minVal})`,
        `(${h}, ${c})`,
        `(${dosH}, ${minVal})`
      ]),
      answer: correcta,
      hints: [
        "Iguala la primera derivada a cero: f'(x) = 0.",
        "Sustituye la x crítica en f(x) original para obtener la coordenada y."
      ],
      explanation: `f'(x) = 2x ${dosH >= 0 ? '+' + dosH : dosH} = 0 ⇒ x = ${h}. Evaluando f(${h}) = ${minVal}.`
    };
  },

  "s6-p6": () => {
    const a = numiaRandInt(0, 3);
    const n = [2, 4, 5][numiaRandInt(0, 2)];
    const b = a + n * numiaRandInt(1, 3);
    const dx = (b - a) / n;
    return {
      firma: `s6_p6_dx_${a}_${b}_${n}`,
      semester: 6,
      topicTitle: "Sumas de Riemann y aproximación de áreas",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 6)",
      type: "numeric",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Se desea aproximar el área bajo una curva en el intervalo [${a}, ${b}] dividiéndolo en n = ${n} subintervalos iguales. ¿Cuánto mide el ancho Δx?`,
      answer: `${dx}`,
      tolerance: 0,
      hints: [
        "Usa la fórmula Δx = (b - a) / n.",
        `Calcula (${b} - ${a}) / ${n}.`
      ],
      explanation: `Δx = (${b} - ${a}) / ${n} = ${b - a} / ${n} = ${dx}.`
    };
  },

  "s6-p7": () => {
    const k = numiaRandInt(2, 6);
    const b = numiaRandInt(2, 5);
    const coef = 2 * k;
    const res = k * b * b;
    return {
      firma: `s6_p7_int_${coef}_${b}`,
      semester: 6,
      topicTitle: "Teorema Fundamental del Cálculo e integrales",
      source: "Manual Temas Selectos de Matemáticas III (Progresión 7)",
      type: "numeric",
      origin: "Generador Procedural Oficial (6.º Sem.)",
      prompt: `Evalúa la integral definida: ∫₀^${b} ${coef}x dx`,
      answer: `${res}`,
      tolerance: 0,
      hints: [
        `La antiderivada de ${coef}x es F(x) = ${k}x².`,
        `Evalúa F(${b}) - F(0) = ${k}(${b}²) - 0.`
      ],
      explanation: `F(x) = ${k}x². Por el Teorema Fundamental del Cálculo, F(${b}) - F(0) = ${k}(${b * b}) = ${res}.`
    };
  }
};

/**
 * Inyecta los manuales oficiales de 4.º, 5.º y 6.º semestre en NUMIA_CURRICULUM
 * y dota a cada tema de generación infinita de ejercicios.
 */
function hydrateAdvancedCurriculum() {
  if (typeof NUMIA_CURRICULUM === "undefined") return;


  const sem3Data = {
    id: "sem-3",
    number: 3,
    title: "Tercer Semestre",
    courseName: "Pensamiento Matemático III · Geometría Plana, Trigonometría y Probabilidad",
    status: "complete",
    statusBadge: "Programa Oficial Integrado (6 Bloques · Generador Infinito)",
    sourceDocs: ["Programa Pensamiento Matemático III (MCCEMS / DGETI)"],
    description:
      "Programa completo de 3.º semestre: ángulos y rectas paralelas, congruencia y semejanza de triángulos, Teorema de Pitágoras, polígonos regulares, conversión grados-radianes y probabilidad clásica.",
    units: [
      {
        id: "s3-u-oficial",
        title: "Bloque Integral: Geometría Euclidiana, Trigonometría y Azar",
        partial: "Programa DGETI / MCCEMS",
        topics: [
          {
            id: "s3-p1",
            code: "PM3-P01",
            title: "Ángulos, rectas paralelas cortadas por una secante",
            source: "Pensamiento Matemático III (Bloque 1)",
            difficulty: "Básico",
            xpReward: 140,
            objective: "Clasificar ángulos complementarios, suplementarios y alternos entre paralelas.",
            concept: "Los ángulos miden la abertura entre dos semirrectas con vértice común y determinan relaciones exactas al cortar rectas paralelas.",
            rules: [
              "Ángulos complementarios: α + β = 90°.",
              "Ángulos suplementarios: α + β = 180°.",
              "Ángulos opuestos por el vértice y alternos internos entre paralelas son iguales."
            ],
            workedExample: {
              problem: "Calcula el suplemento de un ángulo de 115°.",
              steps: ["Restamos a 180°: 180° - 115° = 65°."],
              answer: "65°"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p1"](),
              NUMIA_ADVANCED_GENERATORS["s3-p1"]()
            ]
          },
          {
            id: "s3-p2",
            code: "PM3-P02",
            title: "Triángulos: ángulos interiores, semejanza y Teorema de Tales",
            source: "Pensamiento Matemático III (Bloque 2)",
            difficulty: "Básico",
            xpReward: 145,
            objective: "Aplicar las propiedades angulares de los triángulos y la proporcionalidad de lados semejantes.",
            concept: "Dos triángulos son semejantes cuando tienen sus ángulos iguales y sus lados homólogos proporcionales.",
            rules: [
              "Suma de ángulos interiores de todo triángulo = 180°.",
              "Teorema de Tales: rectas paralelas determinan segmentos proporcionales sobre dos secantes."
            ],
            workedExample: {
              problem: "Si dos ángulos de un triángulo miden 48° y 62°, ¿cuánto mide el tercero?",
              steps: ["180° - (48° + 62°) = 180° - 110° = 70°."],
              answer: "70°"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p2"](),
              NUMIA_ADVANCED_GENERATORS["s3-p2"]()
            ]
          },
          {
            id: "s3-p3",
            code: "PM3-P03",
            title: "Teorema de Pitágoras y resolución de triángulos rectángulos",
            source: "Pensamiento Matemático III (Bloque 3)",
            difficulty: "Intermedio",
            xpReward: 150,
            objective: "Calcular catetos e hipotenusas en triángulos rectángulos aplicados a problemas geométricos.",
            concept: "En todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.",
            rules: [
              "Hipotenusa: c = √(a² + b²).",
              "Cateto: a = √(c² - b²)."
            ],
            workedExample: {
              problem: "Calcula la hipotenusa si los catetos miden 5 y 12.",
              steps: ["c = √(5² + 12²) = √(25 + 144) = √169 = 13."],
              answer: "13"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p3"](),
              NUMIA_ADVANCED_GENERATORS["s3-p3"]()
            ]
          },
          {
            id: "s3-p4",
            code: "PM3-P04",
            title: "Polígonos regulares, suma angular y diagonales",
            source: "Pensamiento Matemático III (Bloque 4)",
            difficulty: "Intermedio",
            xpReward: 150,
            objective: "Calcular la suma de ángulos interiores y el número total de diagonales de cualquier polígono de n lados.",
            concept: "Todo polígono convexo de n lados puede triangularse en (n - 2) triángulos desde un mismo vértice.",
            rules: [
              "Suma de ángulos interiores: S = 180° · (n - 2).",
              "Total de diagonales: D = n(n - 3) / 2."
            ],
            workedExample: {
              problem: "Halla la suma de ángulos interiores de un hexágono (n = 6).",
              steps: ["S = 180° × (6 - 2) = 180° × 4 = 720°."],
              answer: "720°"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p4"](),
              NUMIA_ADVANCED_GENERATORS["s3-p4"]()
            ]
          },
          {
            id: "s3-p5",
            code: "PM3-P05",
            title: "Circunferencia, ángulos notables y conversión a radianes",
            source: "Pensamiento Matemático III (Bloque 5)",
            difficulty: "Intermedio",
            xpReward: 160,
            objective: "Convertir medidas angulares entre grados sexagesimales y radianes.",
            concept: "Un radián es el ángulo central que subtiende un arco de longitud igual al radio de la circunferencia (π rad = 180°).",
            rules: [
              "De grados a radianes: rad = grados × (π / 180°).",
              "De radianes a grados: grados = rad × (180° / π)."
            ],
            workedExample: {
              problem: "Convierte 60° a radianes.",
              steps: ["60° × (π / 180°) = π/3 rad."],
              answer: "π/3"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p5"](),
              NUMIA_ADVANCED_GENERATORS["s3-p5"]()
            ]
          },
          {
            id: "s3-p6",
            code: "PM3-P06",
            title: "Probabilidad clásica y análisis de eventos aleatorios",
            source: "Pensamiento Matemático III (Bloque 6)",
            difficulty: "Básico",
            xpReward: 150,
            objective: "Calcular la probabilidad frecuencial y clásica de eventos simples mediante la regla de Laplace.",
            concept: "La probabilidad mide la certidumbre de ocurrencia de un evento en una escala de 0 a 1 (o de 0% a 100%).",
            rules: [
              "Regla de Laplace: P(A) = Casos favorables / Casos totales posibles.",
              "Complemento: P(no A) = 1 - P(A)."
            ],
            workedExample: {
              problem: "Al lanzar un dado equilibrado, ¿cuál es la probabilidad porcentual de obtener un número par?",
              steps: ["Casos favorables {2, 4, 6} = 3 de 6 totales ⇒ (3/6) × 100 = 50%."],
              answer: "50%"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s3-p6"](),
              NUMIA_ADVANCED_GENERATORS["s3-p6"]()
            ]
          }
        ]
      }
    ]
  };


  const sem4Data = {
    id: "sem-4",
    number: 4,
    title: "Cuarto Semestre",
    courseName: "Pensamiento Matemático IV · Trigonometría y Geometría Analítica",
    status: "complete",
    statusBadge: "Manual Oficial Integrado (7 Propósitos · Generador Infinito)",
    sourceDocs: ["Manual Integral Pensamiento Matemático IV (DGETI 2025)"],
    description:
      "Programa oficial completo de 4.º semestre: recta, circunferencia, razones e identidades trigonométricas, simetría de polinomios, proporcionalidad, parábola, elipse con Leyes de Kepler e hipérbola.",
    units: [
      {
        id: "s4-u-oficial",
        title: "Bloque Integral: Trigonometría y Geometría Analítica (7 Propósitos)",
        partial: "Programa DGETI 2025",
        topics: [
          {
            id: "s4-p1",
            code: "PM4-P01",
            title: "Punto, recta y circunferencia en el plano",
            source: "Manual Pensamiento Matemático IV (Propósito 1)",
            difficulty: "Intermedio",
            xpReward: 150,
            objective: "Determinar pendientes, rectas tangentes/secantes y la ecuación ordinaria de la circunferencia (x-h)² + (y-k)² = r².",
            concept: "En el plano cartesiano P(x,y), la circunferencia es el lugar geométrico de los puntos que equidistan una distancia constante r de un centro C(h,k).",
            rules: [
              "Pendiente entre dos puntos: m = (y₂ - y₁) / (x₂ - x₁).",
              "Ecuación ordinaria de la circunferencia: (x - h)² + (y - k)² = r².",
              "Perímetro L = 2πr y Área A = πr²."
            ],
            workedExample: {
              problem: "Halla la ecuación ordinaria de la circunferencia con centro C(2, -3) y radio r = 5.",
              steps: [
                "Identificamos h = 2, k = -3 y r = 5.",
                "Sustituimos en (x - h)² + (y - k)² = r²: (x - 2)² + (y - (-3))² = 5².",
                "Simplificamos signos y potencia: (x - 2)² + (y + 3)² = 25."
              ],
              answer: "(x - 2)² + (y + 3)² = 25"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p1"](),
              NUMIA_ADVANCED_GENERATORS["s4-p1"](),
              NUMIA_ADVANCED_GENERATORS["s4-p1"]()
            ]
          },
          {
            id: "s4-p2",
            code: "PM4-P02",
            title: "Razones trigonométricas e identidades fundamentales",
            source: "Manual Pensamiento Matemático IV (Propósito 2)",
            difficulty: "Intermedio",
            xpReward: 150,
            objective: "Calcular seno, coseno y tangente en triángulos rectángulos y aplicar la identidad pitagórica sen²θ + cos²θ = 1.",
            concept: "Las razones trigonométricas relacionan los lados de un triángulo rectángulo con sus ángulos agudos y permiten resolver alturas y distancias inaccesibles.",
            rules: [
              "sen θ = Cateto Opuesto / Hipotenusa.",
              "cos θ = Cateto Adyacente / Hipotenusa.",
              "tan θ = Cateto Opuesto / Cateto Adyacente = sen θ / cos θ.",
              "Identidad Pitagórica: sen²θ + cos²θ = 1."
            ],
            workedExample: {
              problem: "En un triángulo rectángulo con cateto opuesto = 3 e hipotenusa = 5, halla cos θ.",
              steps: [
                "Calculamos el cateto adyacente con Pitágoras: Ady = √(5² - 3²) = √16 = 4.",
                "Aplicamos cos θ = Adyacente / Hipotenusa = 4/5."
              ],
              answer: "cos θ = 4/5"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p2"](),
              NUMIA_ADVANCED_GENERATORS["s4-p2"](),
              NUMIA_ADVANCED_GENERATORS["s4-p2"]()
            ]
          },
          {
            id: "s4-p3",
            code: "PM4-P03",
            title: "Polinomios de dos variables, simetría y extensión",
            source: "Manual Pensamiento Matemático IV (Propósito 3)",
            difficulty: "Intermedio",
            xpReward: 150,
            objective: "Determinar intersecciones con ejes, criterios de simetría y extensión (dominio y rango) de curvas en el plano.",
            concept: "Analizar la extensión F(x,y) = 0 permite acotar exactamente qué valores de x e y generan puntos reales en la gráfica.",
            rules: [
              "Simetría respecto al eje y: F(-x, y) = F(x, y).",
              "Simetría respecto al eje x: F(x, -y) = F(x, y).",
              "Simetría respecto al origen: F(-x, -y) = F(x, y)."
            ],
            workedExample: {
              problem: "Determina dominio y rango de x² + y² = 16.",
              steps: [
                "Despejando y = ±√(16 - x²), exigimos 16 - x² ≥ 0 ⇒ x ∈ [-4, 4].",
                "Por simetría radial r = 4, el rango también es [-4, 4]."
              ],
              answer: "Dominio: [-4, 4], Rango: [-4, 4]"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p3"](),
              NUMIA_ADVANCED_GENERATORS["s4-p3"]()
            ]
          },
          {
            id: "s4-p4",
            code: "PM4-P04",
            title: "Proporcionalidad directa y ecuación de la recta",
            source: "Manual Pensamiento Matemático IV (Propósito 4)",
            difficulty: "Básico",
            xpReward: 140,
            objective: "Modelar fenómenos lineales mediante y = kx y la ecuación pendiente-ordenada al origen y = mx + b.",
            concept: "Cuando dos magnitudes varían en proporción directa, su razón k = y/x es constante y su gráfica es una recta que pasa por el origen.",
            rules: [
              "Proporcionalidad directa: y = kx.",
              "Pendiente-ordenada: y = mx + b.",
              "Forma simétrica: x/a + y/b = 1."
            ],
            workedExample: {
              problem: "Si y = 24 cuando x = 4 en proporción directa, calcula y cuando x = 7.",
              steps: [
                "Constante k = 24 / 4 = 6.",
                "Evaluamos y = 6(7) = 42."
              ],
              answer: "y = 42"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p4"](),
              NUMIA_ADVANCED_GENERATORS["s4-p4"]()
            ]
          },
          {
            id: "s4-p5",
            code: "PM4-P05",
            title: "Funciones cuadráticas y geometría de la parábola",
            source: "Manual Pensamiento Matemático IV (Propósito 5)",
            difficulty: "Avanzado",
            xpReward: 170,
            objective: "Identificar vértice, foco, directriz y dirección de apertura de parábolas verticales y horizontales.",
            concept: "La parábola es el conjunto de puntos equidistantes de un punto fijo (foco) y una recta fija (directriz).",
            rules: [
              "Parábola vertical: (x - h)² = 4p(y - k) (abre arriba si p > 0, abajo si p < 0).",
              "Parábola horizontal: (y - k)² = 4p(x - h) (abre derecha si p > 0, izquierda si p < 0).",
              "Longitud del lado recto: LR = |4p|."
            ],
            workedExample: {
              problem: "Halla vértice y apertura de (x - 3)² = -8(y + 1).",
              steps: [
                "Vértice V(h, k) = (3, -1).",
                "4p = -8 ⇒ p = -2 < 0, por lo tanto abre hacia abajo."
              ],
              answer: "V(3, -1), abre hacia abajo"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p5"](),
              NUMIA_ADVANCED_GENERATORS["s4-p5"]()
            ]
          },
          {
            id: "s4-p6",
            code: "PM4-P06",
            title: "Elipse, excentricidad y Leyes de Kepler",
            source: "Manual Pensamiento Matemático IV (Propósito 6)",
            difficulty: "Avanzado",
            xpReward: 180,
            objective: "Calcular semiejes, focos y excentricidad de la elipse y relacionarlos con el movimiento planetario.",
            concept: "En toda elipse la suma de distancias a los focos es constante (2a), cumpliéndose c² = a² - b² y excentricidad e = c/a < 1.",
            rules: [
              "Elipse horizontal: x²/a² + y²/b² = 1 (a ≥ b).",
              "Relación focal: c² = a² - b².",
              "1.ª Ley de Kepler: Las órbitas planetarias son elipses con el Sol en un foco."
            ],
            workedExample: {
              problem: "Halla c y los focos de x²/25 + y²/9 = 1.",
              steps: [
                "a² = 25, b² = 9 ⇒ c = √(25 - 9) = √16 = 4.",
                "Focos horizontales en (±4, 0)."
              ],
              answer: "c = 4, Focos (±4, 0)"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p6"](),
              NUMIA_ADVANCED_GENERATORS["s4-p6"]()
            ]
          },
          {
            id: "s4-p7",
            code: "PM4-P07",
            title: "Hipérbola, asíntotas y aplicaciones de cónicas",
            source: "Manual Pensamiento Matemático IV (Propósito 7)",
            difficulty: "Avanzado",
            xpReward: 180,
            objective: "Determinar vértices, focos y asíntotas de la hipérbola y clasificar cualquier sección cónica.",
            concept: "La hipérbola tiene diferencia constante de distancias a los focos (2a), con c² = a² + b² y dos rectas asíntotas que guían sus ramas.",
            rules: [
              "Hipérbola horizontal: x²/a² - y²/b² = 1.",
              "Relación focal: c² = a² + b².",
              "Asíntotas: y = ±(b/a)x."
            ],
            workedExample: {
              problem: "Halla c y las asíntotas de x²/9 - y²/16 = 1.",
              steps: [
                "a = 3, b = 4 ⇒ c = √(9 + 16) = 5.",
                "Asíntotas: y = ±(4/3)x."
              ],
              answer: "c = 5, Asíntotas: y = ±(4/3)x"
            },
            exercises: [
              NUMIA_ADVANCED_GENERATORS["s4-p7"](),
              NUMIA_ADVANCED_GENERATORS["s4-p7"]()
            ]
          }
        ]
      }
    ]
  };

  const sem5ManualUnit = {
    id: "s5-u-manual",
    title: "Manual Integral: Geometría Analítica y Cónicas (Progresiones 1 a 6)",
    partial: "Manual DGETI 2025",
    topics: [
      {
        id: "s5-p1",
        code: "TSM2-M01",
        title: "Plano cartesiano y Movimiento Rectilíneo Uniforme (MRU)",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 1)",
        difficulty: "Básico",
        xpReward: 150,
        objective: "Ubicar puntos en los 4 cuadrantes y modelar trayectorias lineales con velocidad constante s(t) = s₀ + vt.",
        concept: "El movimiento rectilíneo uniforme describe desplazamientos iguales en tiempos iguales mediante una función lineal de pendiente v.",
        rules: [
          "Cuadrantes: I(+,+), II(-,+), III(-,-), IV(+,-).",
          "Ecuación de posición MRU: s(t) = s₀ + v·t."
        ],
        workedExample: {
          problem: "Un móvil parte de s₀ = 4 m a v = 5 m/s. Halla s(6).",
          steps: ["Sustituimos en s(t) = 4 + 5(6) = 4 + 30 = 34 m."],
          answer: "34 m"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p1"](), NUMIA_ADVANCED_GENERATORS["s5-p1"]()]
      },
      {
        id: "s5-p2",
        code: "TSM2-M02",
        title: "Distancia entre puntos y punto medio en el plano",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 2)",
        difficulty: "Intermedio",
        xpReward: 160,
        objective: "Calcular distancias exactas entre coordenadas y encontrar puntos medios de segmentos.",
        concept: "La distancia euclidiana aplica el Teorema de Pitágoras sobre los catetos Δx = x₂ - x₁ y Δy = y₂ - y₁.",
        rules: [
          "d = √[(x₂ - x₁)² + (y₂ - y₁)²]",
          "Punto medio M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)"
        ],
        workedExample: {
          problem: "Calcula la distancia entre A(1, 2) y B(4, 6).",
          steps: ["d = √[(4-1)² + (6-2)²] = √(9 + 16) = √25 = 5."],
          answer: "5 unidades"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p2"](), NUMIA_ADVANCED_GENERATORS["s5-p2"]()]
      },
      {
        id: "s5-p3",
        code: "TSM2-M03",
        title: "Simetría y reconocimiento algebraico de curvas cónicas",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 3)",
        difficulty: "Intermedio",
        xpReward: 160,
        objective: "Identificar circunferencia, elipse, parábola e hipérbola a partir de su ecuación cuadrática.",
        concept: "Los signos y coeficientes de x² e y² determinan qué sección cónica genera el corte plano del cono.",
        rules: [
          "Ax² + Ay² = C → Circunferencia.",
          "Ax² + By² = C (A ≠ B, mismo signo) → Elipse.",
          "Ax² - By² = C (signos opuestos) → Hipérbola.",
          "Solo una variable al cuadrado → Parábola."
        ],
        workedExample: {
          problem: "Clasifica 4x² - 9y² = 36.",
          steps: ["x² e y² tienen signos opuestos (+4 y -9), por lo que corresponde a una hipérbola."],
          answer: "Hipérbola"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p3"](), NUMIA_ADVANCED_GENERATORS["s5-p3"]()]
      },
      {
        id: "s5-p4",
        code: "TSM2-M04",
        title: "La recta: pendiente, paralelismo y perpendicularidad",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 4)",
        difficulty: "Intermedio",
        xpReward: 160,
        objective: "Determinar pendientes paralelas (m₁ = m₂) y perpendiculares (m₁ · m₂ = -1).",
        concept: "La inclinación de una recta se controla con su pendiente m; al girar 90°, la pendiente se invierte y cambia de signo.",
        rules: [
          "Rectas paralelas: m₁ = m₂.",
          "Rectas perpendiculares: m₂ = -1 / m₁."
        ],
        workedExample: {
          problem: "Halla la pendiente perpendicular a y = 4x - 7.",
          steps: ["Como m₁ = 4, su recíproco negativo es m₂ = -1/4."],
          answer: "-1/4"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p4"](), NUMIA_ADVANCED_GENERATORS["s5-p4"]()]
      },
      {
        id: "s5-p5",
        code: "TSM2-M05",
        title: "Parábola: elementos focales y forma ordinaria",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 5)",
        difficulty: "Avanzado",
        xpReward: 180,
        objective: "Obtener foco, directriz y lado recto de parábolas centradas en el origen o fuera de él.",
        concept: "El parámetro p mide la distancia dirigida del vértice al foco y del vértice a la directriz.",
        rules: [
          "y² = 4px → Foco (p, 0), Directriz x = -p.",
          "x² = 4py → Foco (0, p), Directriz y = -p."
        ],
        workedExample: {
          problem: "Halla foco y directriz de y² = 12x.",
          steps: ["4p = 12 ⇒ p = 3. Foco (3, 0) y directriz x = -3."],
          answer: "Foco (3, 0), Directriz: x = -3"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p5"](), NUMIA_ADVANCED_GENERATORS["s5-p5"]()]
      },
      {
        id: "s5-p6",
        code: "TSM2-M06",
        title: "Circunferencia: de ecuación general a ordinaria",
        source: "Manual Temas Selectos de Matemáticas II (Progresión 6)",
        difficulty: "Avanzado",
        xpReward: 180,
        objective: "Transformar x² + y² + Dx + Ey + F = 0 completando trinomios cuadrados perfectos.",
        concept: "Completar cuadrados permite extraer directamente el centro C(h,k) y el radio r de cualquier circunferencia.",
        rules: [
          "Centro: C = (-D/2, -E/2).",
          "Radio: r = √[(D² + E²)/4 - F]."
        ],
        workedExample: {
          problem: "Halla centro y radio de x² + y² - 6x + 4y - 3 = 0.",
          steps: [
            "(x² - 6x + 9) + (y² + 4y + 4) = 3 + 9 + 4",
            "(x - 3)² + (y + 2)² = 16 ⇒ Centro (3, -2), r = 4."
          ],
          answer: "Centro (3, -2), r = 4"
        },
        exercises: [NUMIA_ADVANCED_GENERATORS["s5-p6"](), NUMIA_ADVANCED_GENERATORS["s5-p6"]()]
      }
    ]
  };

  const sem6Data = {
    id: "sem-6",
    number: 6,
    title: "Sexto Semestre",
    courseName: "Temas Selectos de Matemáticas III · Cálculo Diferencial e Integral",
    status: "complete",
    statusBadge: "Manual Oficial Integrado (7 Progresiones · Generador Infinito)",
    sourceDocs: ["Manual Integral Temas Selectos de Matemáticas III (DGETI 2025)"],
    description:
      "Programa oficial completo de 6.º semestre: sucesiones aritméticas y geométricas, límites indeterminados y L'Hôpital, continuidad, derivadas, optimización con segunda derivada, sumas de Riemann y Teorema Fundamental del Cálculo.",
    units: [
      {
        id: "s6-u-oficial",
        title: "Bloque Integral: Cálculo Diferencial e Integral (7 Progresiones)",
        partial: "Programa DGETI 2025",
        topics: [
          {
            id: "s6-p1",
            code: "TSM3-P01",
            title: "Sucesiones numéricas aritméticas y geométricas",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 1)",
            difficulty: "Básico",
            xpReward: 150,
            objective: "Calcular el término general aₙ y analizar convergencia en sucesiones aritméticas y geométricas.",
            concept: "Una sucesión es una función definida sobre los números naturales que genera secuencias ordenadas.",
            rules: [
              "Sucesión aritmética: aₙ = a₁ + (n - 1)d.",
              "Sucesión geométrica: aₙ = a₁ · rⁿ⁻¹ (converge a 0 si |r| < 1)."
            ],
            workedExample: {
              problem: "Halla el término a₈ de la sucesión 3, 7, 11, ...",
              steps: ["a₁ = 3, d = 4 ⇒ a₈ = 3 + (8 - 1)(4) = 3 + 28 = 31."],
              answer: "31"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p1"](), NUMIA_ADVANCED_GENERATORS["s6-p1"]()]
          },
          {
            id: "s6-p2",
            code: "TSM3-P02",
            title: "Límites de funciones e indeterminaciones 0/0",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 2)",
            difficulty: "Intermedio",
            xpReward: 170,
            objective: "Resolver límites algebraicos indeterminados mediante factorización o Regla de L'Hôpital.",
            concept: "El límite describe el valor al que se aproxima f(x) cuando x tiende a un punto a, sin importar si f(a) está definida.",
            rules: [
              "Factorizar numerador y denominador para cancelar factores (x - a).",
              "Regla de L'Hôpital: si lim f/g = 0/0, entonces lim f(x)/g(x) = lim f'(x)/g'(x)."
            ],
            workedExample: {
              problem: "Calcula lim(x→4) (x² - 16)/(x - 4).",
              steps: ["Factorizamos (x - 4)(x + 4)/(x - 4) = x + 4. Evaluando en 4: 4 + 4 = 8."],
              answer: "8"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p2"](), NUMIA_ADVANCED_GENERATORS["s6-p2"]()]
          },
          {
            id: "s6-p3",
            code: "TSM3-P03",
            title: "Continuidad puntual y discontinuidades removibles",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 3)",
            difficulty: "Intermedio",
            xpReward: 170,
            objective: "Verificar las tres condiciones de continuidad y reparar discontinuidades evitables.",
            concept: "Una función es continua en x = c cuando su gráfica no presenta saltos, huecos ni asíntotas en ese punto.",
            rules: [
              "1) f(c) existe.",
              "2) lim(x→c) f(x) existe (límites laterales iguales).",
              "3) lim(x→c) f(x) = f(c)."
            ],
            workedExample: {
              problem: "Halla w para que f(x) = (x² - 9)/(x - 3) (x≠3) y f(3) = w sea continua.",
              steps: ["lim(x→3) (x + 3) = 6 ⇒ w = 6."],
              answer: "w = 6"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p3"](), NUMIA_ADVANCED_GENERATORS["s6-p3"]()]
          },
          {
            id: "s6-p4",
            code: "TSM3-P04",
            title: "Tasas de variación y reglas de derivación",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 4)",
            difficulty: "Intermedio",
            xpReward: 180,
            objective: "Derivar funciones polinomiales y aplicar la derivada como razón de cambio instantánea.",
            concept: "La derivada f'(x) representa la pendiente de la recta tangente a la curva en cada punto.",
            rules: [
              "(c)' = 0   |   (xⁿ)' = n·xⁿ⁻¹",
              "Velocidad instantánea: v(t) = s'(t)."
            ],
            workedExample: {
              problem: "Deriva f(x) = 4x³ - 5x + 9.",
              steps: ["f'(x) = 4(3x²) - 5(1) + 0 = 12x² - 5."],
              answer: "12x² - 5"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p4"](), NUMIA_ADVANCED_GENERATORS["s6-p4"]()]
          },
          {
            id: "s6-p5",
            code: "TSM3-P05",
            title: "Máximos, mínimos relativos y criterio de la segunda derivada",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 5)",
            difficulty: "Avanzado",
            xpReward: 190,
            objective: "Hallar puntos críticos con f'(x) = 0 y clasificar extremos relativos mediante f''(x).",
            concept: "La primera derivada localiza puntos estacionarios y la segunda derivada determina la concavidad de la curva.",
            rules: [
              "Punto crítico: f'(c) = 0.",
              "Si f''(c) > 0 → Mínimo relativo; si f''(c) < 0 → Máximo relativo."
            ],
            workedExample: {
              problem: "Halla el mínimo de f(x) = x² - 6x + 11.",
              steps: ["f'(x) = 2x - 6 = 0 ⇒ x = 3. f(3) = 9 - 18 + 11 = 2. Mínimo en (3, 2)."],
              answer: "(3, 2)"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p5"](), NUMIA_ADVANCED_GENERATORS["s6-p5"]()]
          },
          {
            id: "s6-p6",
            code: "TSM3-P06",
            title: "Aproximación de áreas y Sumas de Riemann",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 6)",
            difficulty: "Avanzado",
            xpReward: 190,
            objective: "Calcular el ancho de subintervalo Δx = (b - a)/n y aproximar áreas mediante rectángulos.",
            concept: "El área bajo una curva se aproxima sumando las áreas de n rectángulos de base Δx y altura f(xᵢ).",
            rules: [
              "Δx = (b - a) / n",
              "Cuando n → ∞, la suma de Riemann converge a la integral definida."
            ],
            workedExample: {
              problem: "Halla Δx en [1, 9] con n = 4 subintervalos.",
              steps: ["Δx = (9 - 1) / 4 = 8 / 4 = 2."],
              answer: "Δx = 2"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p6"](), NUMIA_ADVANCED_GENERATORS["s6-p6"]()]
          },
          {
            id: "s6-p7",
            code: "TSM3-P07",
            title: "Teorema Fundamental del Cálculo e integral definida",
            source: "Manual Temas Selectos de Matemáticas III (Progresión 7)",
            difficulty: "Avanzado",
            xpReward: 200,
            objective: "Calcular antiderivadas inmediatas y evaluar integrales definidas mediante F(b) - F(a).",
            concept: "La derivación y la integración son procesos inversos conectados por el Teorema Fundamental del Cálculo.",
            rules: [
              "∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C  (n ≠ -1)",
              "∫ₐᵇ f(x) dx = F(b) - F(a)"
            ],
            workedExample: {
              problem: "Evalúa ∫₀³ 4x dx.",
              steps: ["Antiderivada F(x) = 2x². Evaluamos F(3) - F(0) = 2(9) - 0 = 18."],
              answer: "18"
            },
            exercises: [NUMIA_ADVANCED_GENERATORS["s6-p7"](), NUMIA_ADVANCED_GENERATORS["s6-p7"]()]
          }
        ]
      }
    ]
  };

  // Reemplazar 4.º y 6.º semestre, y enriquecer 5.º semestre con las 6 progresiones del manual
  NUMIA_CURRICULUM.semesters = NUMIA_CURRICULUM.semesters.map((sem) => {
    if (sem.number === 3) return sem3Data;
    if (sem.number === 4) return sem4Data;
    if (sem.number === 6) return sem6Data;
    if (sem.number === 5) {
      return {
        ...sem,
        status: "complete",
        statusBadge: "Manual Oficial + Reconstrucción Documental (Completos)",
        units: [sem5ManualUnit, ...sem.units]
      };
    }
    return sem;
  });
}

/**
 * Genera un nuevo ejercicio procedural irrepetible para cualquier tema de 4.º, 5.º o 6.º
 */
function generateFreshTopicExercise(topicId) {
  const gen = NUMIA_ADVANCED_GENERATORS[topicId];
  if (!gen) return null;
  const ex = gen();
  ex.id = `${topicId}-dyn-${Date.now()}-${numiaRandInt(100, 999)}`;
  return ex;
}

/**
 * Genera el Examen Diagnóstico Adaptativo por Semestre (10 preguntas calibradas, 0% repetidas)
 * @param {number} targetSemester - Semestre elegido por el estudiante (1 a 6)
 */
function buildAdaptiveDiagnosticExam(targetSemester) {
  const sem = Number(targetSemester) || 1;
  const firmasUsadas = new Set();
  const examQuestions = [];

  // Pool estático de 1.º, 2.º y 5.º (vectores) del currículo base
  const staticPoolBySem = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
  if (typeof NUMIA_CURRICULUM !== "undefined") {
    for (const s of NUMIA_CURRICULUM.semesters) {
      for (const u of s.units) {
        for (const t of u.topics) {
          if (!NUMIA_ADVANCED_GENERATORS[t.id]) {
            for (const ex of t.exercises || []) {
              if (ex.type === "multiple_choice" || ex.type === "numeric") {
                staticPoolBySem[s.number].push({
                  ...ex,
                  firma: ex.id,
                  semester: s.number,
                  topicTitle: t.title,
                  source: t.source
                });
              }
            }
          }
        }
      }
    }
  }

  const genKeysBySem = {
    3: ["s3-p1", "s3-p2", "s3-p3", "s3-p4", "s3-p5", "s3-p6"],
    4: ["s4-p1", "s4-p2", "s4-p3", "s4-p4", "s4-p5", "s4-p6", "s4-p7"],
    5: ["s5-p1", "s5-p2", "s5-p3", "s5-p4", "s5-p5", "s5-p6"],
    6: ["s6-p1", "s6-p2", "s6-p3", "s6-p4", "s6-p5", "s6-p6", "s6-p7"]
  };

  function pullUniqueQuestion(semNum) {
    // Si tiene generadores procedurales (4, 5, 6), intentar primero ahí
    if (genKeysBySem[semNum]) {
      const keys = genKeysBySem[semNum];
      for (let intento = 0; intento < 30; intento++) {
        const k = keys[numiaRandInt(0, keys.length - 1)];
        const q = NUMIA_ADVANCED_GENERATORS[k]();
        if (!firmasUsadas.has(q.firma)) {
          firmasUsadas.add(q.firma);
          return q;
        }
      }
    }
    // Fallback a pool estático del semestre o del semestre 1/2
    const pool =
      staticPoolBySem[semNum] && staticPoolBySem[semNum].length > 0
        ? staticPoolBySem[semNum]
        : [...staticPoolBySem[1], ...staticPoolBySem[2]];
    for (const item of numiaShuffle(pool)) {
      if (!firmasUsadas.has(item.firma)) {
        firmasUsadas.add(item.firma);
        return item;
      }
    }
    return null;
  }

  // Regla pedagógica: 70% (7 preguntas) de prerrequisitos y 30% (3 preguntas) del semestre actual
  const prereqSemesters = sem === 1 ? [1] : Array.from({ length: sem - 1 }, (_, i) => i + 1);

  for (let i = 0; i < 7; i++) {
    const reqSem = prereqSemesters[i % prereqSemesters.length];
    const q = pullUniqueQuestion(reqSem) || pullUniqueQuestion(1);
    if (q) examQuestions.push(q);
  }

  for (let i = 0; i < 3; i++) {
    const q = pullUniqueQuestion(sem) || pullUniqueQuestion(1);
    if (q) examQuestions.push(q);
  }

  return numiaShuffle(examQuestions);
}

// Ejecutar hidratación al cargar el script
hydrateAdvancedCurriculum();