/**
 * NUMIA — Motor de Evaluación Matemática Real y Diagnóstico de Errores
 * Verifica expresiones algebraicas, fracciones, números con tolerancia, pasos y relaciones.
 */
function normalizeAlgebra(str) {
  if (typeof str !== 'string') return '';
  return str
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4')
    .replace(/⁵/g, '^5')
    .replace(/⁶/g, '^6')
    .replace(/⁷/g, '^7');
}

function evaluateExerciseResponse(exercise, userPayload) {
  if (exercise.type === 'multiple_choice' || exercise.type === 'error_detection') {
    const isCorrect = String(userPayload).trim() === String(exercise.answer).trim();
    return {
      correct: isCorrect,
      feedbackTitle: isCorrect ? '¡Razonamiento exacto!' : 'Revisa el criterio matemático',
      diagnostic: isCorrect
        ? exercise.explanation
        : `Seleccionaste «${userPayload}». ${exercise.explanation}`
    };
  }

  if (exercise.type === 'numeric') {
    const cleaned = String(userPayload).replace(/[^0-9.-]/g, '');
    const val = parseFloat(cleaned);
    const target = parseFloat(exercise.answer);
    const tol = typeof exercise.tolerance === 'number' ? exercise.tolerance : 0.01;
    if (Number.isNaN(val)) {
      return {
        correct: false,
        feedbackTitle: 'Valor numérico requerido',
        diagnostic: 'Ingresa un número válido (puedes usar signo negativo o punto decimal).'
      };
    }
    const diff = Math.abs(val - target);
    const isCorrect = diff <= tol;
    let specificErrorHint = '';
    if (!isCorrect) {
      if (Math.abs(val + target) <= tol) {
        specificErrorHint = '¡Atención al signo! Obtuviste el valor absoluto correcto pero con signo opuesto. ';
      } else if (Math.abs(val - (target - 180)) <= 1) {
        specificErrorHint = 'Calculaste el ángulo de referencia, pero faltó sumar 180° por estar en el segundo cuadrante. ';
      }
    }
    return {
      correct: isCorrect,
      feedbackTitle: isCorrect ? '¡Cálculo verificado!' : 'El resultado numérico no coincide',
      diagnostic: isCorrect
        ? exercise.explanation
        : `${specificErrorHint}Tu respuesta fue ${val} y el resultado correcto es ${exercise.answer}. ${exercise.explanation}`
    };
  }

  if (exercise.type === 'algebraic') {
    const normUser = normalizeAlgebra(String(userPayload));
    const candidates = [exercise.answer, ...(exercise.acceptedAnswers || [])].map(normalizeAlgebra);
    const isCorrect = candidates.includes(normUser);
    let algFeedback = '';
    if (!isCorrect) {
      if (normUser.includes('2x^3') && candidates.includes('8x^3')) {
        algFeedback = 'Olvidaste elevar también el coeficiente numérico al cubo: 2³ = 8, no 2. ';
      } else if (!normUser.includes('(') && exercise.answer.includes('(')) {
        algFeedback = 'Recuerda expresar la factorización usando paréntesis para ambos factores binomios. ';
      }
    }
    return {
      correct: isCorrect,
      feedbackTitle: isCorrect ? '¡Expresión algebraica correcta!' : 'Revisa la estructura algebraica',
      diagnostic: isCorrect
        ? exercise.explanation
        : `${algFeedback}Escribiste «${userPayload}» y se esperaba «${exercise.answer}». ${exercise.explanation}`
    };
  }

  if (exercise.type === 'step_completion') {
    // userPayload es un arreglo de respuestas para cada blank
    const expected = exercise.blanks || [];
    const isCorrect = Array.isArray(userPayload) &&
      userPayload.length === expected.length &&
      userPayload.every((v, idx) => normalizeAlgebra(v) === normalizeAlgebra(expected[idx]));
    return {
      correct: isCorrect,
      feedbackTitle: isCorrect ? '¡Procedimiento paso a paso completado!' : 'Uno o más pasos contienen errores',
      diagnostic: isCorrect
        ? exercise.explanation
        : `La secuencia correcta de pasos es: ${expected.join(' → ')}. ${exercise.explanation}`
    };
  }

  if (exercise.type === 'matching') {
    // userPayload es un arreglo de strings seleccionados en el orden de pairs
    const pairs = exercise.pairs || [];
    const isCorrect = Array.isArray(userPayload) &&
      userPayload.length === pairs.length &&
      pairs.every((p, idx) => String(userPayload[idx]).trim() === String(p.right).trim());
    return {
      correct: isCorrect,
      feedbackTitle: isCorrect ? '¡Relación de conceptos perfecta!' : 'Algunas parejas no coinciden',
      diagnostic: isCorrect
        ? exercise.explanation
        : `Revisa las correspondencias exactas. ${exercise.explanation}`
    };
  }

  return { correct: false, feedbackTitle: 'Formato no reconocido', diagnostic: '' };
}
