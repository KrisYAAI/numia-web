/**
 * NUMIA — Servicio de Persistencia y Estadísticas Reales (localStorage seguro)
 * Ninguna estadística mostrada al usuario es ficticia: todas provienen de su actividad real.
 */
const STORAGE_KEY = 'numia_state_v1';

function getDefaultState() {
  return {
    studentName: 'Estudiante NUMIA',
    selectedSemester: 1,
    darkMode: false,
    soundEnabled: true,
    customLogoDataUrl: null,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    completedTopics: {}, // { topicId: { score, attempts, bestAccuracy, completedAt } }
    exerciseHistory: [], // [{ exId, topicId, semester, correct, timestamp, prompt, expected, userAns }]
    mistakeQueue: [],    // [{ exId, topicId, semester, prompt, hint, explanation, failedCount }]
    diagnosticResult: null, // { score, total, recommendedSemester, completedAt, breakdown }
    labExplored: false,
    challengeHigh: 0,
    unlockedBadges: []
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return { ...getDefaultState(), ...parsed };
  } catch (err) {
    return getDefaultState();
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Fallback silencioso en modo privado/iframe restringido
  }
}

function computeLevelInfo(xp) {
  // Progresión gradual: Nivel 1 (0 XP), Nivel 2 (150 XP), Nivel 3 (350 XP), Nivel 4 (600 XP)...
  const thresholds = [
    { level: 1, minXp: 0, title: 'Iniciado Numérico' },
    { level: 2, minXp: 150, title: 'Explorador Lógico' },
    { level: 3, minXp: 350, title: 'Analista Algebraico' },
    { level: 4, minXp: 650, title: 'Modelador de Ecuaciones' },
    { level: 5, minXp: 1000, title: 'Estratega Cartesiano' },
    { level: 6, minXp: 1450, title: 'Arquitecto Vectorial' },
    { level: 7, minXp: 2000, title: 'Maestro de Distrito NUMIA' }
  ];
  let current = thresholds[0];
  let next = thresholds[1];
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i].minXp) {
      current = thresholds[i];
      next = thresholds[i + 1] || { level: thresholds[i].level + 1, minXp: thresholds[i].minXp + 600, title: 'Leyenda Matemática' };
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.round(((xp - current.minXp) / span) * 100));
  return {
    level: current.level,
    title: current.title,
    xp,
    nextLevelXp: next.minXp,
    progressPct
  };
}
