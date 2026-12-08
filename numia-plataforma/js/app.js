const DEFAULT_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" class="w-full h-full" fill="none" role="img" aria-label="Logotipo de NUMIA">
  <defs>
    <linearGradient id="numiaGradIn" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4C1D95"/>
      <stop offset="52%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#C084FC"/>
    </linearGradient>
    <linearGradient id="numiaAccentIn" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#DDD6FE"/>
      <stop offset="100%" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#numiaGradIn)"/>
  <circle cx="60" cy="60" r="42" stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M35 82V38L62 72V38" stroke="url(#numiaAccentIn)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M62 72L86 40" stroke="#DDD6FE" stroke-width="7.5" stroke-linecap="round"/>
  <path d="M74 38H87V51" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="35" cy="38" r="5" fill="#FFFFFF"/>
  <circle cx="62" cy="72" r="5" fill="#E9D5FF"/>
  <circle cx="84" cy="78" r="4.5" fill="#C4B5FD"/>
</svg>`;

const numi = new NumiMascot('./assets/mascot/');
const challengeHearts = new ChallengeHearts(3);

const appSession = {
  state: loadState(),
  currentView: 'welcome', // welcome | dashboard | curriculum | lesson | lab | diagnostic | challenge | glossary | profile | docs
  activeSemesterNum: 1,
  activeTopicId: 'm1-t1',
  lessonTab: 'theory', // theory | practice
  activeExerciseIdx: 0,
  hintLevelShown: 0,
  lastFeedback: null,
  exerciseSubmitted: false,
  selectedOption: null,
  numericInput: '',
  stepBlanks: [],
  matchingSelections: [],

  // Estado del Laboratorio Matemático
  labMode: 'vectors', // vectors | functions
  vx: 5,
  vy: 8,
  ux: -4,
  uy: 6,
  showSecondVector: false,
  fnA: 1,
  fnB: -4,
  fnC: 3,

  // Estado de Evaluación Diagnóstica Calibrada
  diagSemester: 1,
  mobileMenuOpen: false,
  diagGroup: '',
  diagQuestions: [],
  diagStarted: false,
  diagIdx: 0,
  diagNumericInput: '',
  diagAnswers: [],

  // Estado de Modo Desafío
  challengeActive: false,
  challengeScore: 0,
  challengeLives: 3,
  challengePool: [],
  challengeCurrent: null,
  challengeFeedback: null,

  // Filtros de Glosario
  glossarySearch: '',
  glossaryCategory: 'Todos',

  // Toast message
  toastMessage: null,
  toastType: 'info'
};

function getAllTopicsFlat() {
  const list = [];
  for (const sem of NUMIA_CURRICULUM.semesters) {
    for (const unit of sem.units) {
      for (const topic of unit.topics) {
        list.push({ ...topic, semesterNumber: sem.number, semesterTitle: sem.title, unitTitle: unit.title });
      }
    }
  }
  return list;
}

function getTopicById(topicId) {
  return getAllTopicsFlat().find(t => t.id === topicId) || getAllTopicsFlat()[0];
}

function showToast(msg, type = 'info') {
  appSession.toastMessage = msg;
  appSession.toastType = type;
  renderToast();
  setTimeout(() => {
    if (appSession.toastMessage === msg) {
      appSession.toastMessage = null;
      renderToast();
    }
  }, 3600);
}

function renderToast() {
  const container = document.getElementById('numia-toast-container');
  if (!container) return;
  if (!appSession.toastMessage) {
    container.innerHTML = '';
    return;
  }
  const bg = appSession.toastType === 'success'
    ? 'bg-emerald-600 text-white'
    : appSession.toastType === 'warning'
      ? 'bg-amber-500 text-white'
      : 'bg-purple-800 text-white';
  container.innerHTML = `
    <div class="fixed top-20 right-4 left-4 sm:left-auto z-50 pointer-events-none flex justify-end">
      <div class="pointer-events-auto max-w-sm px-4 py-3 rounded-xl shadow-xl ${bg} text-xs sm:text-sm font-semibold flex items-center gap-2.5 view-animate">
        <span>✦</span>
        <span>${appSession.toastMessage}</span>
      </div>
    </div>
  `;
}

function checkAndUnlockBadges() {
  const st = appSession.state;
  const allTopics = getAllTopicsFlat();
  const completedIds = Object.keys(st.completedTopics || {});
  const sem1Completed = allTopics.filter(t => t.semesterNumber === 1 && completedIds.includes(t.id)).length;
  const sem2Completed = allTopics.filter(t => t.semesterNumber === 2 && completedIds.includes(t.id)).length;
  const vectorsCompleted = completedIds.includes('tsm2-p1');
  const diagnosticDone = Boolean(st.diagnosticResult);

  const checks = {
    'badge-first-step': completedIds.length >= 1,
    'badge-sem1': sem1Completed >= 3,
    'badge-sem2': sem2Completed >= 3,
    'badge-vectors': vectorsCompleted,
    'badge-diagnostic': diagnosticDone,
    'badge-lab': Boolean(st.labExplored),
    'badge-streak': (st.bestStreak || 0) >= 5,
    'badge-challenge': (st.challengeHigh || 0) >= 4
  };

  let newlyUnlocked = null;
  for (const badge of NUMIA_CURRICULUM.badges) {
    if (checks[badge.id] && !st.unlockedBadges.includes(badge.id)) {
      st.unlockedBadges.push(badge.id);
      newlyUnlocked = badge;
    }
  }
  if (newlyUnlocked) {
    playTone('levelup', st.soundEnabled);
    showToast(`Insignia desbloqueada: ${newlyUnlocked.title}`, 'success');
  }
  saveState(st);
}

function getLogoHtml(sizeClass = 'w-10 h-10') {
  if (appSession.state.customLogoDataUrl) {
    return `<img src="${appSession.state.customLogoDataUrl}" alt="Logotipo NUMIA" class="${sizeClass} rounded-xl object-contain bg-white/10 p-0.5 flex-shrink-0" />`;
  }
  return `<img src="./assets/icons/icon-192x192.png" alt="Logotipo oficial de NUMIA" class="${sizeClass} rounded-xl object-cover shadow-sm flex-shrink-0" onerror="this.outerHTML=DEFAULT_LOGO_SVG" />`;
}

function applyThemeMode() {
  if (appSession.state.darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function resetExerciseInputs(exercise) {
  appSession.hintLevelShown = 0;
  appSession.lastFeedback = null;
  appSession.exerciseSubmitted = false;
  appSession.selectedOption = null;
  appSession.numericInput = '';
  if (exercise && exercise.type === 'step_completion') {
    appSession.stepBlanks = (exercise.blanks || []).map(() => '');
  } else {
    appSession.stepBlanks = [];
  }
  if (exercise && exercise.type === 'matching') {
    appSession.matchingSelections = (exercise.pairs || []).map(() => '');
  } else {
    appSession.matchingSelections = [];
  }
}

function renderTopHeader() {
  const lvl = computeLevelInfo(appSession.state.xp);
  const navItems = [
    { id: 'welcome', label: 'Inicio' },
    { id: 'dashboard', label: 'Panel' },
    { id: 'curriculum', label: 'Semestres (1–6)' },
    { id: 'lab', label: 'Laboratorio 2D' },
    { id: 'diagnostic', label: 'Diagnóstico' },
    { id: 'challenge', label: 'Desafío' },
    { id: 'glossary', label: 'Glosario y Fórmulas' },
    { id: 'docs', label: 'Auditoría y Docs' },
    { id: 'profile', label: 'Perfil' }
  ];

  return `
    <header class="sticky top-0 z-40 numia-surface border-b backdrop-blur-md bg-opacity-95">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <button type="button" data-action="nav" data-view="welcome" class="flex items-center gap-3 text-left focus:outline-none group">
            ${getLogoHtml('w-10 h-10')}
            <div>
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-xl tracking-tight numia-gradient-text">NUMIA</span>
                <span class="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">Preparatoria 1°–6°</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-purple-300/70 hidden sm:block">Plataforma Interactiva de Aprendizaje Matemático</p>
            </div>
          </button>
        </div>

        <!-- Indicadores reales de gamificación y controles -->
        <div class="flex items-center gap-2 sm:gap-3">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold" title="Nivel actual y puntos de experiencia reales">
            <span class="text-purple-600 dark:text-purple-300">Nv. ${lvl.level}</span>
            <span class="text-slate-300 dark:text-purple-800">|</span>
            <span class="text-violet-700 dark:text-violet-200">${appSession.state.xp} XP</span>
          </div>
          <div class="flex items-center gap-1 px-2.5 py-1.5 rounded-xl numia-elevated text-xs font-bold text-amber-600 dark:text-amber-400" title="Racha de respuestas correctas consecutivas">
            <span>🔥</span>
            <span>${appSession.state.streak}</span>
          </div>
          <button type="button" data-action="toggle-sound" class="p-2 rounded-xl numia-elevated text-xs font-semibold hover:border-purple-500 min-w-[36px] min-h-[36px] flex items-center justify-center" title="Activar o silenciar efectos de sonido" aria-label="Activar o silenciar sonido">
            ${appSession.state.soundEnabled ? '🔊' : '🔇'}
          </button>
          <button type="button" data-action="toggle-theme" class="p-2 rounded-xl numia-elevated text-xs font-semibold hover:border-purple-500 min-w-[36px] min-h-[36px] flex items-center justify-center" title="Cambiar entre modo claro y oscuro" aria-label="Cambiar tema claro u oscuro">
            ${appSession.state.darkMode ? '☀️' : '🌙'}
          </button>
          <button type="button" data-action="toggle-mobile-menu"
            aria-expanded="${appSession.mobileMenuOpen ? 'true' : 'false'}"
            aria-controls="numia-mobile-nav"
            aria-label="${appSession.mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}"
            class="lg:hidden p-2 rounded-xl numia-elevated text-sm font-bold hover:border-purple-500 min-w-[40px] min-h-[40px] flex items-center justify-center">
            ${appSession.mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <!-- Barra de navegación principal en escritorio -->
      <nav aria-label="Navegación principal de NUMIA" class="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 pb-2.5 overflow-x-auto">
        <div class="flex items-center gap-1.5 min-w-max">
          ${navItems.map(item => {
            const active = appSession.currentView === item.id || (appSession.currentView === 'lesson' && item.id === 'curriculum');
            return `
              <button type="button" data-action="nav" data-view="${item.id}"
                class="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'numia-btn-primary text-white'
                    : 'text-slate-600 dark:text-purple-200/80 hover:bg-purple-100/60 dark:hover:bg-purple-900/40'
                }">
                ${item.label}
              </button>
            `;
          }).join('')}
        </div>
      </nav>

      <!-- Menú hamburguesa desplegable para móviles y tablets -->
      ${appSession.mobileMenuOpen ? `
        <nav id="numia-mobile-nav" aria-label="Navegación móvil de NUMIA" class="lg:hidden border-t border-purple-100 dark:border-purple-900/50 px-4 py-3 bg-white/95 dark:bg-[#160d29]/95">
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${navItems.map(item => {
              const active = appSession.currentView === item.id || (appSession.currentView === 'lesson' && item.id === 'curriculum');
              return `
                <button type="button" data-action="nav" data-view="${item.id}"
                  class="px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-bold text-left transition flex items-center justify-between ${
                    active
                      ? 'numia-btn-primary text-white'
                      : 'numia-elevated text-slate-700 dark:text-purple-100 hover:border-purple-500'
                  }">
                  <span>${item.label}</span>
                  ${active ? '<span>●</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </nav>
      ` : ''}
    </header>
  `;
}

function renderWelcomeView() {
  const allTopics = getAllTopicsFlat();
  const totalExercises = allTopics.reduce((acc, t) => acc + (t.exercises ? t.exercises.length : 0), 0);
  const curatedExercises = allTopics.reduce((acc, t) => {
    const exs = t.exercises || [];
    return acc + exs.filter(e => e.curated !== false && !(e.origin || '').toLowerCase().includes('procedural')).length;
  }, 0);
  const proceduralTopics = allTopics.filter(t => typeof NUMIA_ADVANCED_GENERATORS !== 'undefined' && Boolean(NUMIA_ADVANCED_GENERATORS[t.id])).length;

  return `
    <section class="view-animate space-y-8">
      <!-- Hero Banner Principal -->
      <div class="relative overflow-hidden rounded-3xl numia-gradient-bg text-white p-6 sm:p-10 lg:p-12 shadow-2xl">
        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold tracking-wide uppercase">
              <span>✦ Arquitectura Educativa de Alto Nivel</span>
              <span>·</span>
              <span>1.º a 6.º Semestre</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Domina las matemáticas de preparatoria con rigor, visualizaciones y práctica real.
            </h1>
            <p class="text-purple-100 text-sm sm:text-base leading-relaxed max-w-2xl">
              <strong>NUMIA</strong> transforma los programas académicos de <em>Matemáticas I</em>, <em>Pensamiento Matemático II</em> y <em>Temas Selectos de Matemáticas II</em> en un entorno interactivo con motor de evaluación algebraica, laboratorio vectorial en 2D y retroalimentación paso a paso.
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button type="button" data-action="nav" data-view="dashboard" class="px-6 py-3 rounded-xl bg-white text-purple-900 font-extrabold text-sm shadow-lg hover:bg-purple-50 transition">
                Entrar al Panel de Estudio →
              </button>
              <button type="button" data-action="nav" data-view="diagnostic" class="px-5 py-3 rounded-xl bg-purple-900/50 border border-white/30 text-white font-bold text-sm hover:bg-purple-900/70 transition">
                Realizar Evaluación Diagnóstica
              </button>
              <button type="button" data-action="nav" data-view="lab" class="px-5 py-3 rounded-xl bg-purple-900/50 border border-white/30 text-white font-bold text-sm hover:bg-purple-900/70 transition">
                Abrir Laboratorio 2D
              </button>
            </div>
          </div>

          <!-- Tarjeta emblema derecha -->
          <div class="lg:col-span-5">
            <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 space-y-4">
              <div class="flex items-center gap-4">
                ${getLogoHtml('w-16 h-16')}
                <div>
                  <div class="text-xs uppercase tracking-wider text-purple-200 font-bold">Identidad & Motor</div>
                  <div class="text-xl font-extrabold">Sistema NUMIA 2.0</div>
                  <div class="text-xs text-purple-200">Trazabilidad 100% Documental</div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3 pt-2">
                <div class="rounded-xl bg-black/20 p-3">
                  <div class="text-2xl font-extrabold">${NUMIA_CURRICULUM.documentInventory.length}</div>
                  <div class="text-xs text-purple-200">Documentos académicos auditados</div>
                </div>
                <div class="rounded-xl bg-black/20 p-3">
                  <div class="text-2xl font-extrabold">58</div>
                  <div class="text-xs text-purple-200">Temas y progresiones mapeados</div>
                </div>
                <div class="rounded-xl bg-black/20 p-3">
                  <div class="text-2xl font-extrabold">${curatedExercises}</div>
                  <div class="text-xs text-purple-200">Reactivos curados y auditados</div>
                </div>
                <div class="rounded-xl bg-black/20 p-3">
                  <div class="text-2xl font-extrabold">${proceduralTopics}</div>
                  <div class="text-xs text-purple-200">Temas con generador procedural</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pilares de Ingeniería y Pedagogía -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div class="numia-surface rounded-2xl p-6 space-y-2.5 numia-card-hover">
          <div class="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-lg">01</div>
          <h2 class="font-bold text-lg">Rigor Académico Verificado</h2>
          <p class="text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Cada lección integra objetivo, teoría estructurada, fórmulas oficiales, ejemplo resuelto paso a paso y ejercicios extraídos directamente de los documentos adjuntos con clave auditada.
          </p>
        </div>
        <div class="numia-surface rounded-2xl p-6 space-y-2.5 numia-card-hover">
          <div class="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-lg">02</div>
          <h2 class="font-bold text-lg">Motor Multi-Formato con Diagnóstico</h2>
          <p class="text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Más allá de opción múltiple: resuelve ecuaciones algebraicas, detecta el paso erróneo, completa procedimientos, relaciona conceptos y utiliza pistas progresivas.
          </p>
        </div>
        <div class="numia-surface rounded-2xl p-6 space-y-2.5 numia-card-hover">
          <div class="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-lg">03</div>
          <h2 class="font-bold text-lg">Laboratorio Cartesiano Interactivo</h2>
          <p class="text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
            Experimenta en vivo con los vectores de la Progresión 1 (<span class="math-formula">v = (5, 8)</span> y <span class="math-formula">v = (−4, 6)</span>), suma vectorial por componentes y gráficas de parábolas.
          </p>
        </div>
      </div>

      <!-- Resumen del Inventario Documental -->
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-extrabold">Inventario de Fuentes Académicas Integradas</h2>
            <p class="text-xs text-slate-500 dark:text-purple-300/75">Auditoría transparente de los 5 archivos recibidos para la construcción de NUMIA</p>
          </div>
          <button type="button" data-action="nav" data-view="docs" class="px-3.5 py-2 rounded-xl numia-elevated text-xs font-bold text-purple-700 dark:text-purple-300 hover:border-purple-500">
            Ver Documentación Técnica Completa →
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-purple-200/60 dark:border-purple-800/60 text-slate-500 dark:text-purple-300">
                <th class="py-2.5 px-3 font-bold">ID</th>
                <th class="py-2.5 px-3 font-bold">Archivo Fuente</th>
                <th class="py-2.5 px-3 font-bold">Semestre / Curso</th>
                <th class="py-2.5 px-3 font-bold">Alcance</th>
                <th class="py-2.5 px-3 font-bold">Estado</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-purple-100 dark:divide-purple-900/40">
              ${NUMIA_CURRICULUM.documentInventory.map(doc => `
                <tr>
                  <td class="py-2.5 px-3 font-mono font-bold text-purple-700 dark:text-purple-300">${doc.id}</td>
                  <td class="py-2.5 px-3 font-semibold">${doc.filename}</td>
                  <td class="py-2.5 px-3">Semestre ${doc.semester} · ${doc.course}</td>
                  <td class="py-2.5 px-3 text-slate-600 dark:text-purple-200/80">${doc.type}</td>
                  <td class="py-2.5 px-3"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300">${doc.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Transparencia Académica: Banco Curado vs. Generación Procedural -->
      <div class="numia-surface rounded-2xl p-6 space-y-3 border-l-4 border-violet-600">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-extrabold">Transparencia Académica: Contenido Curado vs. Generado</h2>
          <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">Auditoría Abierta</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-emerald-700 dark:text-emerald-300">✓ Banco de Ejercicios Curados (${curatedExercises} reactivos)</div>
            <p class="text-slate-600 dark:text-purple-200/80 leading-relaxed">
              Reactivos revisados manualmente con enunciado claro, respuesta comprobada, procedimiento paso a paso y retroalimentación específica (1.º, 2.º, 3.º, 4.º, 5.º y 6.º semestre).
            </p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">⚡ Ejercicios Generados Automáticamente (${proceduralTopics} temas)</div>
            <p class="text-slate-600 dark:text-purple-200/80 leading-relaxed">
              Cada ejercicio generado por algoritmo se etiqueta explícitamente como <em>Generador Procedural</em> para ofrecer práctica ilimitada sin confundirse con el banco revisado manualmente.
            </p>
          </div>
        </div>
      </div>

      <!-- Nueva Sección: Próximas versiones de NUMIA -->
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">Hoja de Ruta · Funciones Futuras</span>
            <h2 class="text-xl font-extrabold">Próximas versiones de NUMIA</h2>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
            Próximamente (En planeación)
          </span>
        </div>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">
          Actualmente tu progreso vive de forma local y privada en este navegador. Las siguientes capacidades están planificadas para futuras versiones de la plataforma:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs sm:text-sm">
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">🎬 Biblioteca de videos educativos</div>
            <p class="text-slate-600 dark:text-purple-200/75">Cápsulas visuales paso a paso integradas por semestre y progresión.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">👤 Sistema de cuentas de usuario</div>
            <p class="text-slate-600 dark:text-purple-200/75">Registro e inicio de sesión individual para estudiantes.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">☁️ Sincronización entre dispositivos</div>
            <p class="text-slate-600 dark:text-purple-200/75">Respaldo en la nube de XP, rachas, insignias y lecciones completadas.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">👩‍🏫 Área para docentes</div>
            <p class="text-slate-600 dark:text-purple-200/75">Panel para grupos escolares, asignación de prácticas y revisión.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">📊 Herramientas de seguimiento académico</div>
            <p class="text-slate-600 dark:text-purple-200/75">Reportes diagnósticos comparativos por grupo y parcial.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-extrabold text-purple-700 dark:text-purple-300">🧪 Nuevos recursos interactivos</div>
            <p class="text-slate-600 dark:text-purple-200/75">Simuladores geométricos 3D, graficador de cónicas y estadística en vivo.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderDashboardView() {
  const st = appSession.state;
  const lvl = computeLevelInfo(st.xp);
  const allTopics = getAllTopicsFlat();
  const completedCount = Object.keys(st.completedTopics || {}).length;
  const accuracy = st.totalAnswered > 0 ? Math.round((st.totalCorrect / st.totalAnswered) * 100) : 0;

  const nextTopic = allTopics.find(t => !st.completedTopics[t.id]) || allTopics[0];
  const mistakes = st.mistakeQueue || [];

  return `
    <section class="view-animate space-y-6">
      <!-- Encabezado personalizado del estudiante -->
      <div class="numia-surface rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div class="space-y-1.5">
          <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">
            <span>Panel Principal de Aprendizaje</span>
            <span>·</span>
            <span>Datos 100% reales en localStorage</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold">Hola, ${st.studentName}</h1>
          <p class="text-sm text-slate-600 dark:text-purple-200/75">
            Rango actual: <strong>Nivel ${lvl.level} — ${lvl.title}</strong> (${st.xp} / ${lvl.nextLevelXp} XP para el siguiente nivel).
          </p>
          <div class="w-full max-w-md h-2.5 bg-purple-100 dark:bg-purple-950 rounded-full overflow-hidden mt-2">
            <div class="h-full numia-gradient-bg transition-all duration-300" style="width: ${lvl.progressPct}%"></div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" data-action="open-topic" data-topic="${nextTopic.id}" class="numia-btn-primary px-5 py-3 rounded-xl text-sm font-bold">
            Continuar: ${nextTopic.code} · ${nextTopic.title} →
          </button>
          <button type="button" data-action="nav" data-view="curriculum" class="px-4 py-3 rounded-xl numia-elevated text-sm font-bold hover:border-purple-500">
            Explorar los 6 Semestres
          </button>
        </div>
      </div>

      <!-- Métricas Reales del Estudiante -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="numia-surface rounded-2xl p-5">
          <div class="text-xs font-bold uppercase text-slate-500 dark:text-purple-300/70">Módulos Dominados</div>
          <div class="text-3xl font-extrabold mt-1 text-purple-700 dark:text-purple-300">${completedCount} <span class="text-base font-medium text-slate-400">/ ${allTopics.length}</span></div>
          <div class="text-xs text-slate-500 dark:text-purple-300/70 mt-1">Lecciones interactivas verificadas</div>
        </div>
        <div class="numia-surface rounded-2xl p-5">
          <div class="text-xs font-bold uppercase text-slate-500 dark:text-purple-300/70">Precisión Histórica</div>
          <div class="text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400">${st.totalAnswered > 0 ? `${accuracy}%` : 'Sin intentos'}</div>
          <div class="text-xs text-slate-500 dark:text-purple-300/70 mt-1">${st.totalCorrect} aciertos de ${st.totalAnswered} reactivos</div>
        </div>
        <div class="numia-surface rounded-2xl p-5">
          <div class="text-xs font-bold uppercase text-slate-500 dark:text-purple-300/70">Racha Actual / Récord</div>
          <div class="text-3xl font-extrabold mt-1 text-amber-500">${st.streak} <span class="text-base font-medium text-slate-400">(Máx: ${st.bestStreak})</span></div>
          <div class="text-xs text-slate-500 dark:text-purple-300/70 mt-1">Respuestas correctas seguidas</div>
        </div>
        <div class="numia-surface rounded-2xl p-5">
          <div class="text-xs font-bold uppercase text-slate-500 dark:text-purple-300/70">Insignias Obtenidas</div>
          <div class="text-3xl font-extrabold mt-1 text-violet-600 dark:text-violet-300">${st.unlockedBadges.length} <span class="text-base font-medium text-slate-400">/ ${NUMIA_CURRICULUM.badges.length}</span></div>
          <div class="text-xs text-slate-500 dark:text-purple-300/70 mt-1">Logros por mérito académico</div>
        </div>
      </div>

      <!-- Progreso por Semestre y Repaso Inteligente -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 numia-surface rounded-2xl p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-extrabold">Mapa de Avance por Semestre (1.º a 6.º)</h2>
            <span class="text-xs font-semibold text-purple-600 dark:text-purple-300">Haz clic en un semestre para abrirlo</span>
          </div>
          <div class="space-y-3">
            ${NUMIA_CURRICULUM.semesters.map(sem => {
              const semTopics = allTopics.filter(t => t.semesterNumber === sem.number);
              const done = semTopics.filter(t => st.completedTopics[t.id]).length;
              const pct = semTopics.length > 0 ? Math.round((done / semTopics.length) * 100) : 0;
              return `
                <div class="p-3.5 rounded-xl numia-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded-md bg-purple-600 text-white text-xs font-bold">${sem.number}.º Sem</span>
                      <span class="font-bold text-sm">${sem.courseName}</span>
                    </div>
                    <div class="text-xs text-slate-500 dark:text-purple-300/70">${sem.statusBadge} · ${done}/${semTopics.length} módulos completados (${pct}%)</div>
                  </div>
                  <button type="button" data-action="select-semester" data-sem="${sem.number}" class="px-3.5 py-2 rounded-xl numia-btn-primary text-xs font-bold self-start sm:self-center">
                    Abrir Semestre →
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Columna Derecha: Repaso Inteligente y Accesos Especiales -->
        <div class="lg:col-span-5 space-y-5">
          <div class="numia-surface rounded-2xl p-6 space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-lg font-extrabold">🧠 Repaso Inteligente Adaptativo</h2>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${mistakes.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
                ${mistakes.length} pendientes
              </span>
            </div>
            ${mistakes.length === 0 ? `
              <p class="text-xs sm:text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
                Actualmente no tienes errores acumulados en tu cola de repaso. Cuando falles algún ejercicio en cualquier semestre, NUMIA registrará aquí el reactivo y su diagnóstico para que puedas reforzarlo.
              </p>
            ` : `
              <p class="text-xs text-slate-600 dark:text-purple-200/75">
                Basado en tus respuestas anteriores, te recomendamos reforzar estos temas:
              </p>
              <div class="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                ${mistakes.slice(0, 4).map(m => `
                  <div class="p-3 rounded-xl numia-elevated text-xs space-y-1.5 border-l-4 border-amber-500">
                    <div class="font-bold text-purple-700 dark:text-purple-300">Semestre ${m.semester} · Fallado ${m.failedCount} vez/veces</div>
                    <div class="font-medium">${m.prompt}</div>
                    <button type="button" data-action="open-topic" data-topic="${m.topicId}" class="text-purple-600 dark:text-purple-300 font-bold underline pt-1">
                      Practicar este tema ahora →
                    </button>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <div class="numia-surface rounded-2xl p-6 space-y-3">
            <h2 class="text-lg font-extrabold">⚡ Experiencias Especiales NUMIA</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" data-action="nav" data-view="lab" class="p-3.5 rounded-xl numia-elevated text-left hover:border-purple-500 transition space-y-1">
                <div class="text-base font-bold text-purple-700 dark:text-purple-300">📐 Laboratorio 2D</div>
                <div class="text-xs text-slate-500 dark:text-purple-300/70">Vectores (P1-E1, P1-E2) y Parábolas en vivo.</div>
              </button>
              <button type="button" data-action="nav" data-view="challenge" class="p-3.5 rounded-xl numia-elevated text-left hover:border-purple-500 transition space-y-1">
                <div class="text-base font-bold text-purple-700 dark:text-purple-300">🏆 Modo Desafío</div>
                <div class="text-xs text-slate-500 dark:text-purple-300/70">Supervivencia con 3 vidas. Récord: ${st.challengeHigh}.</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCurriculumView() {
  const semNum = appSession.activeSemesterNum || 1;
  const sem = NUMIA_CURRICULUM.semesters.find(s => s.number === semNum) || NUMIA_CURRICULUM.semesters[0];
  const st = appSession.state;

  return `
    <section class="view-animate space-y-6">
      <!-- Selector de los 6 Semestres -->
      <div class="numia-surface rounded-2xl p-4 sm:p-5">
        <div class="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 mb-3">
          Sistema Curricular de Preparatoria (1.º a 6.º Semestre)
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          ${NUMIA_CURRICULUM.semesters.map(s => {
            const active = s.number === sem.number;
            return `
              <button type="button" data-action="select-semester" data-sem="${s.number}"
                class="p-3 rounded-xl text-left border transition ${
                  active
                    ? 'numia-btn-primary text-white border-transparent'
                    : 'numia-elevated hover:border-purple-500'
                }">
                <div class="text-xs font-bold opacity-85">${s.title}</div>
                <div class="text-xs font-extrabold truncate mt-0.5">${s.status === 'complete' ? '● Completo' : s.status === 'partial' ? '◐ Reconstruido' : '○ Preparado'}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Cabecera del Semestre Seleccionado -->
      <div class="numia-surface rounded-2xl p-6 space-y-3 border-l-4 border-purple-600">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
            ${sem.title} · ${sem.statusBadge}
          </span>
          <span class="text-xs font-mono text-slate-500 dark:text-purple-300/70">
            Fuentes: ${sem.sourceDocs.length > 0 ? sem.sourceDocs.join(', ') : 'Estructura preparada + Módulo Complementario'}
          </span>
        </div>
        <h1 class="text-2xl font-extrabold">${sem.courseName}</h1>
        <p class="text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">${sem.description}</p>
        ${sem.number === 1 ? `
          <div class="p-3 rounded-xl numia-elevated text-xs text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-800/60">
            <strong>ℹ️ Nota sobre la numeración (M1-01 → M1-03 → M1-05):</strong> La numeración de las lecciones agrupa dos temas por unidad. Por eso, los identificadores avanzan de dos en dos.
          </div>
        ` : ''}
      </div>

      <!-- Unidades y Temas del Semestre -->
      <div class="space-y-6">
        ${sem.units.map(unit => `
          <div class="numia-surface rounded-2xl p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 dark:border-purple-900/50 pb-3">
              <h2 class="text-lg font-extrabold">${unit.title}</h2>
              <span class="px-2.5 py-1 rounded-lg numia-elevated text-xs font-bold text-purple-700 dark:text-purple-300">${unit.partial}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${unit.topics.map(topic => {
                const doneInfo = st.completedTopics[topic.id];
                return `
                  <div class="p-5 rounded-2xl numia-elevated numia-card-hover flex flex-col justify-between gap-4">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-purple-600/15 text-purple-700 dark:text-purple-300 font-mono text-xs font-bold">${topic.code}</span>
                        <div class="flex items-center gap-2">
                          <span class="text-xs font-bold px-2 py-0.5 rounded bg-slate-200/70 dark:bg-purple-950 text-slate-700 dark:text-purple-200">${topic.difficulty}</span>
                          <span class="text-xs font-bold text-violet-600 dark:text-violet-300">+${topic.xpReward} XP</span>
                        </div>
                      </div>
                      <h3 class="font-extrabold text-base leading-snug">${topic.title}</h3>
                      <p class="text-xs text-slate-600 dark:text-purple-200/75 leading-relaxed">${topic.objective}</p>
                      <div class="text-[11px] font-mono text-slate-500 dark:text-purple-300/60 pt-1">
                        📄 Fuente: ${topic.source}
                      </div>
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-purple-100/80 dark:border-purple-900/40">
                      <span class="text-xs font-bold ${doneInfo ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}">
                        ${doneInfo ? `✓ Completado (${doneInfo.bestAccuracy}% precisión)` : `${topic.exercises.length} ${topic.exercises.length === 1 ? 'ejercicio interactivo' : 'ejercicios interactivos'}`}
                      </span>
                      <button type="button" data-action="open-topic" data-topic="${topic.id}" class="numia-btn-primary px-4 py-2 rounded-xl text-xs font-bold">
                        ${doneInfo ? 'Repasar Lección' : 'Iniciar Lección →'}
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderLessonView() {
  const topic = getTopicById(appSession.activeTopicId);
  const exercises = topic.exercises || [];
  const exIdx = Math.min(appSession.activeExerciseIdx, Math.max(0, exercises.length - 1));
  const ex = exercises[exIdx];

  return `
    <section class="view-animate space-y-6">
      <!-- Barra superior de regreso y metadatos -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button type="button" data-action="select-semester" data-sem="${topic.semesterNumber}" class="px-3.5 py-2 rounded-xl numia-surface text-xs font-bold hover:border-purple-500 flex items-center gap-1.5">
          <span>← Volver a ${topic.semesterTitle}</span>
        </button>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">${topic.code} · ${topic.difficulty}</span>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 dark:bg-violet-900/60 text-violet-800 dark:text-violet-200">+${topic.xpReward} XP</span>
        </div>
      </div>

      <!-- Encabezado de la Lección -->
      <div class="numia-surface rounded-2xl p-6 space-y-3">
        <div class="text-xs font-mono text-purple-600 dark:text-purple-300 font-semibold">
          Trazabilidad Académica: ${topic.source}
        </div>
        <h1 class="text-2xl sm:text-3xl font-extrabold">${topic.title}</h1>
        <p class="text-sm text-slate-600 dark:text-purple-200/80">
          <strong>Objetivo de aprendizaje:</strong> ${topic.objective}
        </p>

        <!-- Pestañas Teoría vs. Práctica Interactiva -->
        <div class="flex items-center gap-2 pt-3 border-t border-purple-100 dark:border-purple-900/40">
          <button type="button" data-action="set-lesson-tab" data-tab="theory"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              appSession.lessonTab === 'theory' ? 'numia-btn-primary text-white' : 'numia-elevated'
            }">
            📖 1. Explicación Teórica y Ejemplo Resuelto
          </button>
          <button type="button" data-action="set-lesson-tab" data-tab="practice"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              appSession.lessonTab === 'practice' ? 'numia-btn-primary text-white' : 'numia-elevated'
            }">
            🎯 2. Práctica Interactiva (${exercises.length} Ejercicios)
          </button>
        </div>
      </div>

      ${appSession.lessonTab === 'theory' ? `
        <!-- Panel de Teoría, Reglas y Ejemplo Resuelto -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 numia-surface rounded-2xl p-6 space-y-4">
            <h2 class="text-lg font-extrabold text-purple-700 dark:text-purple-300">Concepto Fundamental</h2>
            <p class="text-sm sm:text-base leading-relaxed">${topic.concept}</p>

            <h3 class="text-base font-extrabold pt-2">Reglas, Propiedades y Fórmulas</h3>
            <ul class="space-y-2.5 text-sm">
              ${topic.rules.map(r => `
                <li class="p-3 rounded-xl numia-elevated flex items-start gap-2.5">
                  <span class="text-purple-600 dark:text-purple-300 font-bold">▸</span>
                  <span class="leading-relaxed">${r}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="lg:col-span-5 numia-surface rounded-2xl p-6 space-y-4 border-t-4 border-violet-600">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-100 dark:bg-violet-900/50 text-violet-800 dark:text-violet-200 text-xs font-bold">
              ✓ Ejemplo Resuelto Paso a Paso
            </div>
            <h3 class="font-bold text-base">${topic.workedExample.problem}</h3>
            <div class="space-y-2.5 text-xs sm:text-sm">
              ${topic.workedExample.steps.map((st, idx) => `
                <div class="p-3 rounded-xl numia-elevated">
                  <span class="font-bold text-purple-600 dark:text-purple-300">Paso ${idx + 1}:</span> ${st}
                </div>
              `).join('')}
            </div>
            <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300/60 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm font-bold math-formula">
              Resultado: ${topic.workedExample.answer}
            </div>
            <button type="button" data-action="set-lesson-tab" data-tab="practice" class="w-full numia-btn-primary py-3 rounded-xl text-sm font-bold">
              Pasar a los Ejercicios Interactivos →
            </button>
          </div>
        </div>
      ` : `
        <!-- Motor de Ejercicios Interactivos -->
        ${renderInteractiveExerciseCard(topic, ex, exIdx, exercises.length)}
      `}
    </section>
  `;
}

function renderInteractiveExerciseCard(topic, ex, exIdx, totalEx) {
  if (!ex) return `<div class="numia-surface rounded-2xl p-6">No hay ejercicios disponibles.</div>`;

  const typeBadgeMap = {
    'multiple_choice': 'Opción Múltiple',
    'numeric': 'Respuesta Numérica Exacta',
    'algebraic': 'Expresión Algebraica / Fracción',
    'error_detection': 'Detectar el Error en el Procedimiento',
    'step_completion': 'Completar Procedimiento Paso a Paso',
    'matching': 'Relacionar Conceptos y Propiedades'
  };

  let inputAreaHtml = '';
  if (ex.type === 'multiple_choice' || ex.type === 'error_detection') {
    inputAreaHtml = `
      <div class="grid grid-cols-1 gap-2.5">
        ${ex.options.map(opt => {
          const selected = appSession.selectedOption === opt;
          return `
            <button type="button" data-action="select-mc-option" data-opt="${ opt.replace(/"/g, '&quot;') }"
              ${appSession.exerciseSubmitted ? 'disabled' : ''}
              class="p-4 rounded-xl text-left text-sm font-semibold border transition flex items-center justify-between ${
                selected
                  ? 'border-purple-600 bg-purple-100/80 dark:bg-purple-900/60 text-purple-950 dark:text-white ring-2 ring-purple-500'
                  : 'numia-elevated hover:border-purple-400'
              }">
              <span>${opt}</span>
              <span class="w-5 h-5 rounded-full border flex items-center justify-center text-xs ${selected ? 'bg-purple-600 text-white border-purple-600' : 'border-slate-400'}">
                ${selected ? '✓' : ''}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (ex.type === 'numeric' || ex.type === 'algebraic') {
    inputAreaHtml = `
      <div class="space-y-2">
        <label for="numia-ex-input" class="block text-xs font-bold uppercase text-slate-500 dark:text-purple-300">
          ${ex.type === 'numeric' ? 'Escribe tu resultado numérico:' : 'Escribe la expresión algebraica o fracción simplificada:'}
        </label>
        <input id="numia-ex-input" type="text" value="${appSession.numericInput.replace(/"/g, '&quot;')}"
          ${appSession.exerciseSubmitted ? 'disabled' : ''}
          placeholder="${ex.type === 'numeric' ? 'Ej: 24 o -3 o 123.69' : 'Ej: 12x + 30 o (x - 2)(x - 3)'}"
          class="w-full max-w-md px-4 py-3 rounded-xl numia-elevated math-formula text-base font-bold focus:outline-none focus:ring-2 focus:ring-purple-500" />
        ${ex.type === 'algebraic' ? `
          <div class="flex flex-wrap gap-1.5 pt-1">
            <span class="text-xs text-slate-500 mr-1 self-center">Insertar símbolo:</span>
            ${['^2', '^3', 'x', 'y', 'a', 'b', '(', ')', '+', '-', '/'].map(sym => `
              <button type="button" data-action="insert-symbol" data-sym="${sym}" ${appSession.exerciseSubmitted ? 'disabled' : ''}
                class="px-2.5 py-1 rounded-lg numia-elevated text-xs font-mono font-bold hover:border-purple-500">${sym}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  } else if (ex.type === 'step_completion') {
    inputAreaHtml = `
      <div class="space-y-3">
        ${ex.steps.map((stText, sIdx) => {
          const currentVal = appSession.stepBlanks[sIdx] || '';
          const parts = stText.split(`[BLANK_${sIdx + 1}]`);
          return `
            <div class="p-3.5 rounded-xl numia-elevated text-sm flex flex-wrap items-center gap-2">
              <span>${parts[0]}</span>
              <select data-action="step-blank-select" data-idx="${sIdx}" ${appSession.exerciseSubmitted ? 'disabled' : ''}
                class="px-3 py-1.5 rounded-lg bg-white dark:bg-purple-950 border border-purple-400 font-mono font-bold text-purple-700 dark:text-purple-200">
                <option value="">-- Selecciona --</option>
                ${(ex.optionsPool || []).map(p => `
                  <option value="${p}" ${currentVal === p ? 'selected' : ''}>${p}</option>
                `).join('')}
              </select>
              <span>${parts[1] || ''}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (ex.type === 'matching') {
    const rightOptions = (ex.pairs || []).map(p => p.right);
    inputAreaHtml = `
      <div class="space-y-3">
        ${(ex.pairs || []).map((pair, pIdx) => {
          const currentVal = appSession.matchingSelections[pIdx] || '';
          return `
            <div class="p-3.5 rounded-xl numia-elevated grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div class="sm:col-span-6 text-sm font-bold">${pair.left}</div>
              <div class="sm:col-span-6">
                <select data-action="matching-select" data-idx="${pIdx}" ${appSession.exerciseSubmitted ? 'disabled' : ''}
                  class="w-full px-3 py-2 rounded-lg bg-white dark:bg-purple-950 border border-purple-300 dark:border-purple-700 text-xs sm:text-sm font-semibold">
                  <option value="">-- Relacionar con... --</option>
                  ${rightOptions.map(ro => `
                    <option value="${ro.replace(/"/g, '&quot;')}" ${currentVal === ro ? 'selected' : ''}>${ro}</option>
                  `).join('')}
                </select>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const hints = ex.hints || [];
  const shownHints = hints.slice(0, appSession.hintLevelShown);

  return `
    <div class="numia-surface rounded-2xl p-6 space-y-5">
      <!-- Indicador de progreso de ejercicios -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 dark:border-purple-900/40 pb-3">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-lg bg-purple-600 text-white text-xs font-extrabold">
            Ejercicio ${exIdx + 1} de ${totalEx}
          </span>
          <span class="px-2.5 py-1 rounded-lg numia-elevated text-xs font-bold text-purple-700 dark:text-purple-300">
            Formato: ${typeBadgeMap[ex.type] || ex.type}
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
            ex.curated !== false && !(ex.origin || '').toLowerCase().includes('procedural')
              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
          }">
            ${ex.curated !== false && !(ex.origin || '').toLowerCase().includes('procedural') ? '✓ Curado y Revisado' : '⚡ Generado Proceduralmente'}
          </span>
          <span class="text-xs font-mono text-slate-500 dark:text-purple-300/70">${ex.origin}</span>
        </div>
      </div>

      <!-- Enunciado del Reactivo -->
      <div class="text-base sm:text-lg font-extrabold leading-snug">
        ${ex.prompt}
      </div>

      <!-- Área Interactiva según el tipo de ejercicio -->
      ${inputAreaHtml}

      <!-- Pistas Progresivas -->
      ${shownHints.length > 0 ? `
        <div class="space-y-2">
          ${shownHints.map((h, i) => `
            <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/70 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs sm:text-sm">
              <strong>💡 Pista ${i + 1}:</strong> ${h}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Retroalimentación Pedagógica Detallada -->
      ${appSession.lastFeedback ? `
        <div class="p-4 rounded-2xl border ${
          appSession.lastFeedback.correct
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-950 dark:text-emerald-100'
            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-950 dark:text-rose-100'
        } space-y-1.5">
          <div class="font-extrabold text-sm sm:text-base flex items-center gap-2">
            <span>${appSession.lastFeedback.correct ? '✓' : '✕'}</span>
            <span>${appSession.lastFeedback.feedbackTitle}</span>
          </div>
          <p class="text-xs sm:text-sm leading-relaxed">${appSession.lastFeedback.diagnostic}</p>
        </div>
      ` : ''}

      <!-- Botonera de Acción -->
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div class="flex items-center gap-2">
          ${!appSession.exerciseSubmitted && appSession.hintLevelShown < hints.length ? `
            <button type="button" data-action="request-hint" class="px-3.5 py-2.5 rounded-xl numia-elevated text-xs font-bold text-amber-700 dark:text-amber-300 hover:border-amber-500">
              💡 Solicitar Pista (${appSession.hintLevelShown}/${hints.length})
            </button>
          ` : ''}
          ${typeof NUMIA_ADVANCED_GENERATORS !== 'undefined' && NUMIA_ADVANCED_GENERATORS[topic.id] ? `
            <button type="button" data-action="generate-procedural-ex" class="px-3 py-2 rounded-xl numia-elevated text-xs font-bold text-purple-700 dark:text-purple-300 hover:border-purple-500">
              ⚡ Nuevo ejercicio procedural
            </button>
          ` : ''}
        </div>

        <div class="flex items-center gap-3">
          ${!appSession.exerciseSubmitted ? `
            <button type="button" data-action="submit-exercise" class="numia-btn-primary px-6 py-3 rounded-xl text-sm font-extrabold">
              Verificar Respuesta
            </button>
          ` : `
            ${!appSession.lastFeedback?.correct ? `
              <button type="button" data-action="retry-exercise" class="px-4 py-2.5 rounded-xl numia-elevated text-xs sm:text-sm font-bold hover:border-purple-500">
                Intentar de Nuevo
              </button>
            ` : ''}
            ${exIdx + 1 < totalEx ? `
              <button type="button" data-action="next-exercise" class="numia-btn-primary px-6 py-3 rounded-xl text-sm font-extrabold">
                Siguiente Ejercicio →
              </button>
            ` : `
              <button type="button" data-action="finish-topic" class="numia-btn-primary px-6 py-3 rounded-xl text-sm font-extrabold">
                Concluir Lección y Reclamar +${topic.xpReward} XP ★
              </button>
            `}
          `}
        </div>
      </div>
    </div>
  `;
}

function renderLabView() {
  const vx = Number(appSession.vx) || 0;
  const vy = Number(appSession.vy) || 0;
  const mag = Math.hypot(vx, vy);
  const rawAtan = (Math.atan(vy / (vx === 0 ? 0.0001 : vx)) * 180) / Math.PI;
  let adjustedDeg = (Math.atan2(vy, vx) * 180) / Math.PI;
  if (adjustedDeg < 0) adjustedDeg += 360;

  let quadrantRule = 'Cuadrante I (vx > 0, vy > 0): θ = arctan(vy/vx)';
  if (vx < 0 && vy >= 0) quadrantRule = 'Cuadrante II (vx < 0, vy ≥ 0): se suma 180° → θ = arctan(vy/vx) + 180°';
  else if (vx < 0 && vy < 0) quadrantRule = 'Cuadrante III (vx < 0, vy < 0): se suma 180° → θ = arctan(vy/vx) + 180°';
  else if (vx >= 0 && vy < 0) quadrantRule = 'Cuadrante IV (vx ≥ 0, vy < 0): se suma 360° → θ = arctan(vy/vx) + 360°';

  const ux = Number(appSession.ux) || 0;
  const uy = Number(appSession.uy) || 0;
  const rx = vx + ux;
  const ry = vy + uy;

  return `
    <section class="view-animate space-y-6">
      <div class="numia-surface rounded-2xl p-6 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">Experiencia Especial NUMIA · Visualización Dinámica</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold">Laboratorio Matemático Interactivo 2D</h1>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" data-action="set-lab-mode" data-mode="vectors"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold ${appSession.labMode === 'vectors' ? 'numia-btn-primary text-white' : 'numia-elevated'}">
              🧭 Simulador Vectorial (Progresión 1 · DOC-05)
            </button>
            <button type="button" data-action="set-lab-mode" data-mode="functions"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold ${appSession.labMode === 'functions' ? 'numia-btn-primary text-white' : 'numia-elevated'}">
              📈 Explorador de Funciones f(x) = ax² + bx + c
            </button>
          </div>
        </div>
      </div>

      ${appSession.labMode === 'vectors' ? `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Controles del Vector -->
          <div class="lg:col-span-5 numia-surface rounded-2xl p-6 space-y-4">
            <h2 class="text-lg font-extrabold">Casos Documentales de Progresión 1 (DOC-05)</h2>
            <p class="text-xs text-slate-500 dark:text-purple-300/75">
              Carga con un clic los vectores impresos en la página 6 de <em>NUMIA_reconstruccion_documental.pdf</em> o experimenta con cualquier componente:
            </p>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-action="preset-vector" data-vx="5" data-vy="8" data-second="0"
                class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold hover:border-purple-500">
                P1-E1: v = (5, 8)
              </button>
              <button type="button" data-action="preset-vector" data-vx="-4" data-vy="6" data-second="0"
                class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold hover:border-purple-500">
                P1-E2: v = (−4, 6)
              </button>
              <button type="button" data-action="preset-vector" data-vx="5" data-vy="8" data-second="1"
                class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold hover:border-purple-500">
                P1-A2: Suma (5,8) + (−4,6)
              </button>
            </div>

            <div class="space-y-3 pt-2">
              <div>
                <div class="flex justify-between text-xs font-bold mb-1">
                  <span>Componente horizontal vₓ:</span>
                  <span class="math-formula text-purple-600 dark:text-purple-300">${vx}</span>
                </div>
                <input type="range" min="-10" max="10" step="1" value="${vx}" data-action="lab-slider" data-field="vx" class="w-full accent-purple-600" />
              </div>
              <div>
                <div class="flex justify-between text-xs font-bold mb-1">
                  <span>Componente vertical vᵧ:</span>
                  <span class="math-formula text-purple-600 dark:text-purple-300">${vy}</span>
                </div>
                <input type="range" min="-10" max="10" step="1" value="${vy}" data-action="lab-slider" data-field="vy" class="w-full accent-purple-600" />
              </div>
            </div>

            <div class="pt-2 border-t border-purple-100 dark:border-purple-900/40">
              <label class="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input type="checkbox" data-action="toggle-second-vector" ${appSession.showSecondVector ? 'checked' : ''} class="accent-purple-600 w-4 h-4" />
                <span>Activar segundo vector u = (uₓ, uᵧ) para Suma Vectorial (P1-A2)</span>
              </label>
              ${appSession.showSecondVector ? `
                <div class="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <label class="text-xs font-bold block">uₓ (${ux}):</label>
                    <input type="range" min="-10" max="10" step="1" value="${ux}" data-action="lab-slider" data-field="ux" class="w-full accent-sky-500" />
                  </div>
                  <div>
                    <label class="text-xs font-bold block">uᵧ (${uy}):</label>
                    <input type="range" min="-10" max="10" step="1" value="${uy}" data-action="lab-slider" data-field="uy" class="w-full accent-sky-500" />
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Cálculos Matemáticos en Vivo -->
            <div class="p-4 rounded-2xl numia-elevated space-y-2 text-xs math-formula">
              <div class="font-bold text-purple-700 dark:text-purple-300">Cálculo Analítico en Tiempo Real:</div>
              <div>|v| = √((${vx})² + (${vy})²) = √(${vx*vx} + ${vy*vy}) = <strong>√${vx*vx + vy*vy} ≈ ${mag.toFixed(2)}</strong></div>
              <div>arctan(${vy}/${vx}) base ≈ ${rawAtan.toFixed(2)}°</div>
              <div class="text-emerald-700 dark:text-emerald-300 font-bold">Dirección ajustada θ ≈ ${adjustedDeg.toFixed(2)}°</div>
              <div class="text-[11px] font-sans text-slate-500 dark:text-purple-300/75">${quadrantRule}</div>
              ${appSession.showSecondVector ? `
                <div class="pt-2 border-t border-purple-200/50 text-amber-600 dark:text-amber-300 font-bold">
                  Resultante R = v + u = (${vx} + ${ux}, ${vy} + ${uy}) = (${rx}, ${ry}) | |R| ≈ ${Math.hypot(rx, ry).toFixed(2)}
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Lienzo Cartesiano 2D -->
          <div class="lg:col-span-7 numia-surface rounded-2xl p-6 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-extrabold text-base">Plano Cartesiano 2D Interactivo</h3>
              <span class="text-xs text-slate-500">Escala automática · Ángulo medido desde +X</span>
            </div>
            <div class="w-full rounded-2xl overflow-hidden border border-purple-200 dark:border-purple-800">
              <canvas id="numia-vector-canvas" class="w-full block"></canvas>
            </div>
          </div>
        </div>
      ` : `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 numia-surface rounded-2xl p-6 space-y-4">
            <h2 class="text-lg font-extrabold">Parámetros de f(x) = ax² + bx + c</h2>
            <p class="text-xs text-slate-500 dark:text-purple-300/75">
              Explora trinomios cuadráticos (Semestre 2, Tema 23) y trayectorias parabólicas (Semestre 5, Progresión 5). Si haces <span class="math-formula">a = 0</span>, obtienes la ecuación de la recta (Progresión 4).
            </p>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-action="preset-fn" data-a="1" data-b="5" data-c="6" class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold">
                x² + 5x + 6 (DOC-04 T.23)
              </button>
              <button type="button" data-action="preset-fn" data-a="1" data-b="-5" data-c="6" class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold">
                x² − 5x + 6
              </button>
              <button type="button" data-action="preset-fn" data-a="-1" data-b="4" data-c="0" class="px-3 py-1.5 rounded-xl numia-elevated text-xs font-bold">
                Tiro Parabólico (−x² + 4x)
              </button>
            </div>
            <div class="space-y-3">
              <div>
                <div class="flex justify-between text-xs font-bold"><span>Coeficiente cuadrático (a):</span><span class="math-formula">${appSession.fnA}</span></div>
                <input type="range" min="-4" max="4" step="0.5" value="${appSession.fnA}" data-action="lab-slider" data-field="fnA" class="w-full accent-purple-600" />
              </div>
              <div>
                <div class="flex justify-between text-xs font-bold"><span>Coeficiente lineal (b):</span><span class="math-formula">${appSession.fnB}</span></div>
                <input type="range" min="-8" max="8" step="1" value="${appSession.fnB}" data-action="lab-slider" data-field="fnB" class="w-full accent-purple-600" />
              </div>
              <div>
                <div class="flex justify-between text-xs font-bold"><span>Término independiente (c):</span><span class="math-formula">${appSession.fnC}</span></div>
                <input type="range" min="-8" max="8" step="1" value="${appSession.fnC}" data-action="lab-slider" data-field="fnC" class="w-full accent-purple-600" />
              </div>
            </div>
            <div class="p-4 rounded-2xl numia-elevated space-y-1.5 text-xs math-formula">
              <div class="font-bold text-purple-700 dark:text-purple-300">Análisis de la Curva:</div>
              <div>Función: f(x) = (${appSession.fnA})x² + (${appSession.fnB})x + (${appSession.fnC})</div>
              <div>Tipo: ${Math.abs(appSession.fnA) > 0.001 ? 'Parábola (Grado 2)' : 'Recta Lineal (Grado 1)'}</div>
              ${Math.abs(appSession.fnA) > 0.001 ? `
                <div>Vértice: x_v = −b/(2a) = ${(-appSession.fnB / (2 * appSession.fnA)).toFixed(2)}</div>
                <div>Discriminante Δ = b² − 4ac = ${(appSession.fnB * appSession.fnB - 4 * appSession.fnA * appSession.fnC).toFixed(2)}</div>
              ` : ''}
            </div>
          </div>
          <div class="lg:col-span-7 numia-surface rounded-2xl p-6 space-y-3">
            <h3 class="font-extrabold text-base">Gráfica Dinámica de la Función</h3>
            <div class="w-full rounded-2xl overflow-hidden border border-purple-200 dark:border-purple-800">
              <canvas id="numia-function-canvas" class="w-full block"></canvas>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}

function renderDiagnosticView() {
  const questions = appSession.diagQuestions || [];
  const diagRes = appSession.state.diagnosticResult;

  if (!appSession.diagStarted && !diagRes) {
    return `
      <section class="view-animate max-w-3xl mx-auto numia-surface rounded-3xl p-8 space-y-6 text-center">
        <div class="w-14 h-14 rounded-2xl numia-gradient-bg text-white flex items-center justify-center mx-auto text-2xl font-bold">🎯</div>
        <h1 class="text-2xl sm:text-3xl font-extrabold">Evaluación Diagnóstica Adaptativa por Semestre</h1>
        <p class="text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">
          Selecciona el semestre que cursas actualmente. NUMIA generará un examen único e irrepetible de <strong>10 reactivos calibrados</strong> (70% conocimientos previos de semestres anteriores + 30% diagnóstico del semestre elegido) y exportará los resultados en formato <strong>JSON</strong> para tu expediente metodológico.
        </p>

        <div class="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div class="space-y-1.5">
            <label for="numia-diag-sem-select" class="block text-xs font-bold uppercase text-purple-700 dark:text-purple-300">
              Semestre:
            </label>
            <select id="numia-diag-sem-select" data-action="change-diag-sem"
              class="w-full px-3.5 py-3 rounded-xl numia-elevated font-bold text-sm border border-purple-400">
              ${[1, 2, 3, 4, 5, 6].map(s => `
                <option value="${s}" ${appSession.diagSemester === s ? 'selected' : ''}>${s}.º Semestre</option>
              `).join('')}
            </select>
          </div>
          <div class="space-y-1.5">
            <label for="numia-diag-group-input" class="block text-xs font-bold uppercase text-purple-700 dark:text-purple-300">
              Grupo (Opcional):
            </label>
            <input id="numia-diag-group-input" type="text" value="${(appSession.diagGroup || '').replace(/"/g, '&quot;')}"
              placeholder="Ej: 3-A PROG"
              class="w-full px-3.5 py-3 rounded-xl numia-elevated font-bold text-sm border border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
        </div>

        <button type="button" data-action="start-diagnostic" class="numia-btn-primary px-6 py-3.5 rounded-xl text-sm font-extrabold">
          Iniciar Diagnóstico de ${appSession.diagSemester}.º Semestre (10 Reactivos) →
        </button>
      </section>
    `;
  }

  if (appSession.diagStarted && questions.length > 0) {
    const q = questions[appSession.diagIdx];
    const esNumerica = q.type === 'numeric';
    return `
      <section class="view-animate max-w-3xl mx-auto numia-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-purple-600 dark:text-purple-300">
          <span>Reactivo Diagnóstico ${appSession.diagIdx + 1} de ${questions.length}</span>
          <span>Base: Semestre ${q.semester} · ${q.topicTitle}</span>
        </div>
        <h2 class="text-lg sm:text-xl font-extrabold">${q.prompt}</h2>

        ${esNumerica ? `
          <div class="space-y-3">
            <input id="numia-diag-num-input" type="text" value="${(appSession.diagNumericInput || '').replace(/"/g, '&quot;')}"
              placeholder="Escribe tu respuesta numérica exacta..."
              class="w-full max-w-md px-4 py-3 rounded-xl numia-elevated math-formula text-base font-bold focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <div>
              <button type="button" data-action="answer-diagnostic-num" class="numia-btn-primary px-6 py-3 rounded-xl text-sm font-extrabold">
                Confirmar Respuesta →
              </button>
            </div>
          </div>
        ` : `
          <div class="grid grid-cols-1 gap-3">
            ${(q.options || []).map(opt => `
              <button type="button" data-action="answer-diagnostic" data-opt="${opt.replace(/"/g, '&quot;')}"
                class="p-4 rounded-xl numia-elevated text-left text-sm font-semibold hover:border-purple-500 transition">
                ${opt}
              </button>
            `).join('')}
          </div>
        `}
      </section>
    `;
  }

  return `
    <section class="view-animate max-w-3xl mx-auto numia-surface rounded-3xl p-6 sm:p-8 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400">
            Diagnóstico Completado · ${diagRes.targetSemester || appSession.diagSemester}.º Semestre ${diagRes.group ? `(${diagRes.group})` : ''}
          </span>
          <h1 class="text-2xl font-extrabold">Resultado: ${diagRes.score} / ${diagRes.total} aciertos (${Math.round((diagRes.score / diagRes.total) * 100)}%)</h1>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" data-action="export-diagnostic-json" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition">
            ⬇ Descargar Resultados (.JSON)
          </button>
          <button type="button" data-action="reset-diagnostic-form" class="px-4 py-2 rounded-xl numia-elevated text-xs font-bold">
            Nueva Evaluación
          </button>
        </div>
      </div>
      <div class="p-4 rounded-2xl numia-elevated border-l-4 border-purple-600 space-y-1">
        <div class="font-bold text-sm">Dictamen y Ruta Recomendada por NUMIA:</div>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-purple-200/80">${diagRes.recommendationText}</p>
      </div>
      <div class="space-y-3">
        <h3 class="font-bold text-sm uppercase tracking-wider text-slate-500">Desglose por Progresión Evaluada</h3>
        ${diagRes.breakdown.map((b, i) => `
          <div class="p-3.5 rounded-xl numia-elevated text-xs sm:text-sm space-y-1">
            <div class="flex items-center justify-between font-bold">
              <span>${i + 1}. ${b.topicTitle} (Sem. ${b.semester})</span>
              <span class="${b.correct ? 'text-emerald-600' : 'text-rose-600'}">${b.correct ? '✓ Correcto' : '✕ Por reforzar'}</span>
            </div>
            <div class="text-slate-600 dark:text-purple-200/75">${b.explanation}</div>
          </div>
        `).join('')}
      </div>
      <button type="button" data-action="select-semester" data-sem="${diagRes.recommendedSemester}" class="numia-btn-primary px-6 py-3 rounded-xl text-sm font-extrabold">
        Ir al Semestre ${diagRes.recommendedSemester} Recomendado →
      </button>
    </section>
  `;
}

function renderChallengeView() {
  if (!appSession.challengeActive) {
    return `
      <section class="view-animate max-w-3xl mx-auto numia-surface rounded-3xl p-8 text-center space-y-5">
        <div class="w-14 h-14 rounded-2xl numia-gradient-bg text-white flex items-center justify-center mx-auto text-2xl font-bold">⚡</div>
        <h1 class="text-2xl sm:text-3xl font-extrabold">Modo Desafío: Supervivencia Matemática</h1>
        <p class="text-sm text-slate-600 dark:text-purple-200/80 max-w-xl mx-auto leading-relaxed">
          Pon a prueba tu agilidad mental con preguntas seleccionadas de todos los documentos académicos. Cuentas con <strong>3 vidas (❤️❤️❤️)</strong>. Cada acierto suma +25 XP reales a tu perfil.
        </p>
        <div class="inline-block px-4 py-2 rounded-xl numia-elevated text-sm font-bold text-purple-700 dark:text-purple-300">
          Mejor puntuación personal: ${appSession.state.challengeHigh} aciertos
        </div>
        <div>
          <button type="button" data-action="start-challenge" class="numia-btn-primary px-6 py-3.5 rounded-xl text-sm font-extrabold">
            Iniciar Partida de Desafío →
          </button>
        </div>
      </section>
    `;
  }

  const cur = appSession.challengeCurrent;
  return `
    <section class="view-animate max-w-3xl mx-auto numia-surface rounded-3xl p-6 sm:p-8 space-y-5">
      <div class="flex items-center justify-between border-b border-purple-100 dark:border-purple-900/40 pb-3">
        <div class="font-extrabold text-sm text-purple-700 dark:text-purple-300">
          Aciertos en esta partida: ${appSession.challengeScore}
        </div>
        ${challengeHearts.renderBar(appSession.challengeLives, 3)}
      </div>

      <div class="text-xs font-mono text-slate-500">Tema: ${cur.topicTitle} · ${cur.origin}</div>
      <h2 class="text-lg sm:text-xl font-extrabold">${cur.prompt}</h2>

      ${cur.type === 'multiple_choice' || cur.type === 'error_detection' ? `
        <div class="grid grid-cols-1 gap-2.5">
          ${cur.options.map(opt => `
            <button type="button" data-action="challenge-answer-mc" data-opt="${opt.replace(/"/g, '&quot;')}"
              class="p-3.5 rounded-xl numia-elevated text-left text-sm font-semibold hover:border-purple-500">
              ${opt}
            </button>
          `).join('')}
        </div>
      ` : `
        <div class="flex flex-wrap items-center gap-3">
          <input id="numia-challenge-input" type="text" placeholder="Escribe tu respuesta..."
            class="px-4 py-3 rounded-xl numia-elevated math-formula text-base font-bold focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <button type="button" data-action="challenge-answer-input" class="numia-btn-primary px-5 py-3 rounded-xl text-sm font-bold">
            Responder
          </button>
        </div>
      `}

      ${appSession.challengeFeedback ? `
        <div class="p-3.5 rounded-xl text-xs sm:text-sm font-semibold ${appSession.challengeFeedback.correct ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}">
          ${appSession.challengeFeedback.text}
        </div>
      ` : ''}
    </section>
  `;
}

function renderGlossaryView() {
  const q = (appSession.glossarySearch || '').toLowerCase().trim();
  const cat = appSession.glossaryCategory || 'Todos';

  const filteredGlossary = NUMIA_CURRICULUM.glossary.filter(item => {
    const matchCat = cat === 'Todos' || item.category === cat;
    const matchQ = !q ||
      item.term.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q) ||
      (item.category || '').toLowerCase().includes(q) ||
      (item.source || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const filteredFormulary = NUMIA_CURRICULUM.formulary.map(block => {
    const matchBlockCat = cat === 'Todos' || (block.category || '').toLowerCase().includes(cat.toLowerCase()) ||
      (cat === 'Matemáticas I' && (block.source || '').includes('DOC-01')) ||
      (cat === 'Pensamiento Matemático II' && (block.source || '').includes('DOC-03')) ||
      (cat === 'Temas Selectos de Matemáticas II' && (block.source || '').includes('DOC-05'));
    if (!matchBlockCat) return null;
    const matchingFormulas = (block.formulas || []).filter(f => {
      if (!q) return true;
      return (
        (f.name || '').toLowerCase().includes(q) ||
        (f.note || '').toLowerCase().includes(q) ||
        (f.expression || '').toLowerCase().includes(q) ||
        (block.category || '').toLowerCase().includes(q) ||
        (block.source || '').toLowerCase().includes(q)
      );
    });
    if (matchingFormulas.length === 0) return null;
    return { ...block, formulas: matchingFormulas };
  }).filter(Boolean);

  const totalMatchingFormulas = filteredFormulary.reduce((acc, b) => acc + b.formulas.length, 0);

  return `
    <section class="view-animate space-y-6">
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-2xl font-extrabold">Formulario Oficial y Glosario Matemático</h1>
            <p class="text-xs text-slate-500 dark:text-purple-300/75">Extraído de DOC-01, DOC-03, DOC-04 y el Glosario Documental de DOC-05</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <input id="numia-glossary-search" type="search" value="${appSession.glossarySearch.replace(/"/g, '&quot;')}"
              placeholder="Buscar término, definición o fórmula..."
              aria-label="Buscar en glosario y formulario"
              class="w-full sm:w-64 px-3.5 py-2 rounded-xl numia-elevated text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <select id="numia-glossary-cat" aria-label="Filtrar por materia" class="w-full sm:w-auto px-3 py-2 rounded-xl numia-elevated text-xs sm:text-sm font-semibold">
              ${['Todos', 'Matemáticas I', 'Pensamiento Matemático II', 'Temas Selectos de Matemáticas II'].map(c => `
                <option value="${c}" ${cat === c ? 'selected' : ''}>${c}</option>
              `).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Tarjetas del Formulario Oficial (Filtradas dinámicamente) -->
      <div class="space-y-3">
        <h2 class="text-lg font-extrabold px-1">Tarjetas de Fórmulas (${totalMatchingFormulas})</h2>
        ${filteredFormulary.length === 0 ? `
          <div class="numia-surface rounded-2xl p-6 text-xs sm:text-sm text-slate-500 dark:text-purple-300/75">
            No se encontraron fórmulas que coincidan con «${appSession.glossarySearch}».
          </div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${filteredFormulary.map(block => `
              <div class="numia-surface rounded-2xl p-5 space-y-3">
                <div class="flex items-center justify-between border-b border-purple-100 dark:border-purple-900/40 pb-2">
                  <h3 class="font-extrabold text-base text-purple-700 dark:text-purple-300">${block.category}</h3>
                  <span class="text-[11px] font-mono text-slate-400">${block.source}</span>
                </div>
                <div class="space-y-2">
                  ${block.formulas.map(f => `
                    <div class="p-3 rounded-xl numia-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div class="text-xs font-bold">${f.name}</div>
                        <div class="text-[11px] text-slate-500 dark:text-purple-300/70">${f.note}</div>
                      </div>
                      <div class="math-formula text-xs sm:text-sm font-extrabold text-purple-700 dark:text-purple-200 bg-purple-100/60 dark:bg-purple-950 px-2.5 py-1 rounded-lg self-start sm:self-center">
                        ${f.expression}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <!-- Glosario Filtrable -->
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <h2 class="text-lg font-extrabold">Glosario de Términos (${filteredGlossary.length})</h2>
        ${filteredGlossary.length === 0 ? `
          <p class="text-xs sm:text-sm text-slate-500 dark:text-purple-300/75">
            No se encontraron términos que coincidan con «${appSession.glossarySearch}».
          </p>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${filteredGlossary.map(item => `
              <div class="p-4 rounded-xl numia-elevated space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-extrabold text-sm text-purple-700 dark:text-purple-300">${item.term}</span>
                  <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/40">${item.source}</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">${item.definition}</p>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </section>
  `;
}

function renderProfileView() {
  const st = appSession.state;
  const lvl = computeLevelInfo(st.xp);
  const history = st.exerciseHistory || [];

  return `
    <section class="view-animate space-y-6">
      <div class="numia-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-2">
          <span class="text-xs font-bold uppercase text-purple-600 dark:text-purple-300">Perfil Académico y Estadísticas Reales</span>
          <div class="flex flex-wrap items-center gap-2">
            <input id="numia-student-name" type="text" value="${st.studentName.replace(/"/g, '&quot;')}"
              class="px-3.5 py-2 rounded-xl numia-elevated font-extrabold text-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <button type="button" data-action="save-name" class="numia-btn-primary px-4 py-2 rounded-xl text-xs font-bold">
              Guardar Nombre
            </button>
          </div>
          <p class="text-xs text-slate-500 dark:text-purple-300/75">Nivel ${lvl.level}: ${lvl.title} · ${st.xp} XP acumulados</p>
        </div>
        <button type="button" data-action="reset-progress" class="px-4 py-2.5 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-200 transition self-start">
          Reiniciar Progreso Local
        </button>
      </div>

      <!-- Colección de Insignias -->
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <h2 class="text-lg font-extrabold">Insignias y Logros Académicos (${st.unlockedBadges.length}/${NUMIA_CURRICULUM.badges.length})</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          ${NUMIA_CURRICULUM.badges.map(b => {
            const unlocked = st.unlockedBadges.includes(b.id);
            return `
              <div class="p-4 rounded-2xl border transition ${
                unlocked
                  ? 'numia-elevated border-purple-500 shadow-sm'
                  : 'opacity-50 bg-slate-100/50 dark:bg-purple-950/20 border-dashed border-slate-300 dark:border-purple-800'
              }">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-lg">${unlocked ? '🏅' : '🔒'}</span>
                  <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                    ${unlocked ? 'Desbloqueada' : 'Pendiente'}
                  </span>
                </div>
                <div class="font-extrabold text-sm">${b.title}</div>
                <p class="text-xs text-slate-500 dark:text-purple-300/75 mt-1">${b.description}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Historial Reciente de Actividad -->
      <div class="numia-surface rounded-2xl p-6 space-y-4">
        <h2 class="text-lg font-extrabold">Historial Verificable de Respuestas (${history.length})</h2>
        ${history.length === 0 ? `
          <p class="text-xs sm:text-sm text-slate-500">Aún no has respondido ejercicios en esta sesión. Tus resultados aparecerán aquí en tiempo real.</p>
        ` : `
          <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
            ${history.slice().reverse().slice(0, 15).map(item => `
              <div class="p-3 rounded-xl numia-elevated flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span class="font-bold ${item.correct ? 'text-emerald-600' : 'text-rose-600'}">${item.correct ? '✓ Correcto' : '✕ Incorrecto'}</span>
                  <span class="mx-1.5">·</span>
                  <span class="font-semibold">${item.prompt}</span>
                </div>
                <div class="font-mono text-slate-500">Tu resp: ${item.userAns}</div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </section>
  `;
}

function renderDocsView() {
  return `
    <section class="view-animate space-y-6">
      <div class="numia-surface rounded-2xl p-6 space-y-3">
        <span class="text-xs font-bold uppercase text-purple-600 dark:text-purple-300">Documentación para el Estudiante Desarrollador y Auditoría</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold">Arquitectura de NUMIA, Guía de Código y Auditoría Documental</h1>
        <p class="text-sm text-slate-600 dark:text-purple-200/80 leading-relaxed">
          Esta sección está pensada para que puedas estudiar, modificar y defender técnicamente el proyecto en tu presentación escolar de preparatoria.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="numia-surface rounded-2xl p-6 space-y-3">
          <h2 class="text-lg font-extrabold text-purple-700 dark:text-purple-300">1. Estructura Modular del Proyecto</h2>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-purple-200/80">
            El código fuente está organizado en módulos ES6 claros dentro del paquete descargable <span class="math-formula">numia-plataforma-modular.zip</span>:
          </p>
          <ul class="space-y-2 text-xs sm:text-sm font-mono numia-elevated p-4 rounded-xl">
            <li>📁 <strong>/index.html</strong> — Punto de entrada HTML5 semántico.</li>
            <li>📁 <strong>/css/styles.css</strong> — Variables CSS3 (paleta morado/violeta/lila, modo oscuro y accesibilidad).</li>
            <li>📁 <strong>/js/data/curriculum.js</strong> — Base de datos curricular trazable de los 6 semestres, glosario y formulario.</li>
            <li>📁 <strong>/js/data/curriculumAdvanced.js</strong> — Contenidos y generadores procedurales para 3.º a 6.º semestre.</li>
            <li>📁 <strong>/js/engine/evaluator.js</strong> — Motor de validación algebraica, numérica, por pasos y detección de errores.</li>
            <li>📁 <strong>/js/components/lab.js</strong> — Renderizado en Canvas 2D para vectores (Progresión 1) y funciones.</li>
            <li>📁 <strong>/js/services/storage.js</strong> — Persistencia en localStorage y cálculo de niveles/XP.</li>
            <li>📁 <strong>/js/services/audio.js</strong> — Sintetizador Web Audio API sin archivos externos.</li>
            <li>📁 <strong>/js/app.js</strong> — Controlador de vistas, estado reactivo y eventos.</li>
          </ul>
        </div>

        <div class="numia-surface rounded-2xl p-6 space-y-3">
          <h2 class="text-lg font-extrabold text-purple-700 dark:text-purple-300">2. Auditoría de Archivos y Honestidad Académica</h2>
          <div class="space-y-2.5 text-xs sm:text-sm leading-relaxed">
            <div class="p-3 rounded-xl numia-elevated">
              <strong>• Logotipo de NUMIA:</strong> ${NUMIA_CURRICULUM.logoAuditNote}
            </div>
            <div class="p-3 rounded-xl numia-elevated">
              <strong>• Semestres con documentación íntegra (1.º y 2.º):</strong> Se integraron los 14 temas de <em>Matemáticas 1</em> (con sus 140 reactivos de referencia) y los 34 temas de <em>Pensamiento Matemático II</em> divididos en 3 parciales.
            </div>
            <div class="p-3 rounded-xl numia-elevated">
              <strong>• Semestre 5 (Temas Selectos de Matemáticas II):</strong> Se integraron las 10 progresiones del índice y los ejercicios impresos recuperables <span class="math-formula">P1-E1 v=(5,8)</span>, <span class="math-formula">P1-E2 v=(−4,6)</span>, <span class="math-formula">P1-A1</span> y <span class="math-formula">P1-A2</span>, junto con el Manual Oficial DGETI.
            </div>
            <div class="p-3 rounded-xl numia-elevated">
              <strong>• Semestres 3.º, 4.º y 6.º:</strong> Completados bajo el programa oficial MCCEMS / DGETI con generadores procedurales infinitos.
            </div>
          </div>
        </div>
      </div>

      <div class="numia-surface rounded-2xl p-6 space-y-3">
        <h2 class="text-lg font-extrabold text-purple-700 dark:text-purple-300">3. Cómo Ejecutar en VS Code y Desplegar en Netlify</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-bold">Paso 1: Abrir en VS Code</div>
            <p class="text-slate-600 dark:text-purple-200/75">Descomprime <span class="math-formula">numia-plataforma-modular.zip</span>, abre la carpeta en Visual Studio Code e inicia la extensión <strong>Live Server</strong> sobre <span class="math-formula">index.html</span>.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-bold">Paso 2: Cómo agregar más ejercicios</div>
            <p class="text-slate-600 dark:text-purple-200/75">Abre <span class="math-formula">js/data/curriculum.js</span> y añade un objeto al arreglo <span class="math-formula">exercises</span> de cualquier tema indicando <span class="math-formula">type</span>, <span class="math-formula">prompt</span>, <span class="math-formula">answer</span> y <span class="math-formula">explanation</span>.</p>
          </div>
          <div class="p-4 rounded-xl numia-elevated space-y-1">
            <div class="font-bold">Paso 3: Publicación en GitHub Pages</div>
            <p class="text-slate-600 dark:text-purple-200/75">Sube el repositorio a GitHub y activa <strong>GitHub Pages</strong> desde la rama principal. Todas las rutas son relativas y compatibles con despliegue estático.</p>
          </div>
        </div>
      </div>

      <!-- Área Administrativa: Personalización de Identidad Visual (oculta de la barra pública) -->
      <details class="numia-surface rounded-2xl p-6">
        <summary class="cursor-pointer font-extrabold text-sm text-purple-700 dark:text-purple-300">
          ⚙️ Área Administrativa — Personalización del Logotipo de NUMIA
        </summary>
        <div class="mt-4 space-y-3 text-xs sm:text-sm">
          <p class="text-slate-600 dark:text-purple-200/80">
            Por defecto la plataforma utiliza el icono oficial de NUMIA. Este control se mantiene únicamente en el área de auditoría/administración para pruebas locales del equipo desarrollador.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <label class="cursor-pointer px-4 py-2 rounded-xl numia-elevated text-xs font-bold hover:border-purple-500 transition inline-flex items-center gap-2">
              <span>🖼️ Cargar logotipo alternativo (.png, .svg, .jpg)</span>
              <input type="file" id="numia-logo-upload" accept="image/*" class="hidden" />
            </label>
            ${appSession.state.customLogoDataUrl ? `
              <button type="button" data-action="reset-custom-logo" class="px-4 py-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold">
                Restaurar icono oficial de NUMIA
              </button>
            ` : ''}
          </div>
        </div>
      </details>
    </section>
  `;
}

function renderApp() {
  applyThemeMode();
  const root = document.getElementById('numia-app-root');
  if (!root) return;

  let mainContent = '';
  switch (appSession.currentView) {
    case 'welcome': mainContent = renderWelcomeView(); break;
    case 'dashboard': mainContent = renderDashboardView(); break;
    case 'curriculum': mainContent = renderCurriculumView(); break;
    case 'lesson': mainContent = renderLessonView(); break;
    case 'lab': mainContent = renderLabView(); break;
    case 'diagnostic': mainContent = renderDiagnosticView(); break;
    case 'challenge': mainContent = renderChallengeView(); break;
    case 'glossary': mainContent = renderGlossaryView(); break;
    case 'profile': mainContent = renderProfileView(); break;
    case 'docs': mainContent = renderDocsView(); break;
    default: mainContent = renderWelcomeView();
  }

  root.innerHTML = `
    <div class="min-h-screen flex flex-col justify-between">
      ${renderTopHeader()}
      <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        ${mainContent}
      </main>
      <footer class="numia-surface numia-footer border-t py-4 px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-purple-300/70">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 <strong>PROYECTO NUMIA</strong> — Plataforma Educativa de Matemáticas para Preparatoria (1.º a 6.º Semestre)</span>
          <span>HTML5 · CSS3 · JavaScript ES6+ · Trazabilidad Académica Verificada</span>
        </div>
      </footer>
    </div>
    <div id="numia-toast-container"></div>
  `;

  renderToast();
  bindPostRenderCanvasAndInputs();
}

function bindPostRenderCanvasAndInputs() {
  if (appSession.currentView === 'lab') {
    if (appSession.labMode === 'vectors') {
      const c = document.getElementById('numia-vector-canvas');
      if (c) renderVectorLabCanvas(c, appSession);
    } else {
      const c = document.getElementById('numia-function-canvas');
      if (c) renderFunctionLabCanvas(c, appSession);
    }
  }

  const logoInput = document.getElementById('numia-logo-upload');
  if (logoInput) {
    logoInput.addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        appSession.state.customLogoDataUrl = reader.result;
        saveState(appSession.state);
        showToast('Logotipo personalizado de NUMIA aplicado en toda la plataforma.', 'success');
        renderApp();
      };
      reader.readAsDataURL(file);
    });
  }

  const exInput = document.getElementById('numia-ex-input');
  if (exInput) {
    exInput.addEventListener('input', (e) => {
      appSession.numericInput = e.target.value;
    });
    exInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !appSession.exerciseSubmitted) {
        handleExerciseSubmit();
      }
    });
  }

  const diagNumInput = document.getElementById('numia-diag-num-input');
  if (diagNumInput) {
    diagNumInput.addEventListener('input', (e) => {
      appSession.diagNumericInput = e.target.value;
    });
    diagNumInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const confirmBtn = document.querySelector('[data-action="answer-diagnostic-num"]');
        if (confirmBtn) confirmBtn.click();
      }
    });
  }

  const glossarySearch = document.getElementById('numia-glossary-search');
  if (glossarySearch) {
    glossarySearch.addEventListener('input', (e) => {
      appSession.glossarySearch = e.target.value;
      renderApp();
      const restored = document.getElementById('numia-glossary-search');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }

  const glossaryCat = document.getElementById('numia-glossary-cat');
  if (glossaryCat) {
    glossaryCat.addEventListener('change', (e) => {
      appSession.glossaryCategory = e.target.value;
      renderApp();
    });
  }
}

function handleExerciseSubmit() {
  const topic = getTopicById(appSession.activeTopicId);
  const ex = topic.exercises[appSession.activeExerciseIdx];
  if (!ex) return;

  let payload = null;
  if (ex.type === 'multiple_choice' || ex.type === 'error_detection') {
    if (!appSession.selectedOption) {
      showToast('Selecciona una opción antes de verificar.', 'warning');
      return;
    }
    payload = appSession.selectedOption;
  } else if (ex.type === 'numeric' || ex.type === 'algebraic') {
    if (!String(appSession.numericInput).trim()) {
      showToast('Escribe una respuesta antes de verificar.', 'warning');
      return;
    }
    payload = appSession.numericInput;
  } else if (ex.type === 'step_completion') {
    if (appSession.stepBlanks.some(b => !b)) {
      showToast('Completa todos los pasos desplegables antes de verificar.', 'warning');
      return;
    }
    payload = appSession.stepBlanks;
  } else if (ex.type === 'matching') {
    if (appSession.matchingSelections.some(m => !m)) {
      showToast('Relaciona todos los conceptos antes de verificar.', 'warning');
      return;
    }
    payload = appSession.matchingSelections;
  }

  const result = evaluateExerciseResponse(ex, payload);
  appSession.lastFeedback = result;
  appSession.exerciseSubmitted = true;
  if (result.correct) {
    numi.setState('happy', 2000);
  } else {
    numi.setState('sad', 2200);
  }

  const st = appSession.state;
  st.totalAnswered = (st.totalAnswered || 0) + 1;

  if (result.correct) {
    st.totalCorrect = (st.totalCorrect || 0) + 1;
    st.streak = (st.streak || 0) + 1;
    if (st.streak > (st.bestStreak || 0)) st.bestStreak = st.streak;
    st.xp = (st.xp || 0) + 30;
    st.mistakeQueue = (st.mistakeQueue || []).filter(m => m.exId !== ex.id);
    playTone('success', st.soundEnabled);
  } else {
    st.streak = 0;
    playTone('error', st.soundEnabled);
    const existing = (st.mistakeQueue || []).find(m => m.exId === ex.id);
    if (existing) {
      existing.failedCount += 1;
    } else {
      st.mistakeQueue.push({
        exId: ex.id,
        topicId: topic.id,
        semester: topic.semesterNumber,
        prompt: ex.prompt,
        explanation: ex.explanation,
        failedCount: 1
      });
    }
  }

  st.exerciseHistory.push({
    exId: ex.id,
    topicId: topic.id,
    semester: topic.semesterNumber,
    correct: result.correct,
    timestamp: new Date().toISOString(),
    prompt: ex.prompt,
    userAns: Array.isArray(payload) ? payload.join(', ') : String(payload)
  });

  checkAndUnlockBadges();
  saveState(st);
  renderApp();
}

function buildChallengePool() {
  const all = [];
  for (const t of getAllTopicsFlat()) {
    for (const ex of (t.exercises || [])) {
      if (ex.type === 'multiple_choice' || ex.type === 'numeric' || ex.type === 'error_detection') {
        all.push({ ...ex, topicTitle: t.title });
      }
    }
  }
  return all.sort(() => Math.random() - 0.5);
}

function initNumiaEvents() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');

    if (action === 'toggle-mobile-menu') {
      appSession.mobileMenuOpen = !appSession.mobileMenuOpen;
      renderApp();
    } else if (action === 'nav') {
      const targetView = btn.getAttribute('data-view');
      appSession.currentView = targetView;
      appSession.mobileMenuOpen = false;
      if (targetView === 'lab') {
        appSession.state.labExplored = true;
        checkAndUnlockBadges();
      }
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'toggle-theme') {
      appSession.state.darkMode = !appSession.state.darkMode;
      saveState(appSession.state);
      renderApp();
    } else if (action === 'toggle-sound') {
      appSession.state.soundEnabled = !appSession.state.soundEnabled;
      saveState(appSession.state);
      renderApp();
    } else if (action === 'select-semester') {
      appSession.activeSemesterNum = Number(btn.getAttribute('data-sem')) || 1;
      appSession.state.selectedSemester = appSession.activeSemesterNum;
      saveState(appSession.state);
      appSession.currentView = 'curriculum';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'open-topic') {
      const topicId = btn.getAttribute('data-topic');
      const topic = getTopicById(topicId);
      appSession.activeTopicId = topic.id;
      appSession.activeSemesterNum = topic.semesterNumber;
      appSession.lessonTab = 'theory';
      appSession.activeExerciseIdx = 0;
      resetExerciseInputs(topic.exercises[0]);
      appSession.currentView = 'lesson';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'set-lesson-tab') {
      appSession.lessonTab = btn.getAttribute('data-tab');
      const topic = getTopicById(appSession.activeTopicId);
      resetExerciseInputs(topic.exercises[appSession.activeExerciseIdx]);
      renderApp();
    } else if (action === 'select-mc-option') {
      if (appSession.exerciseSubmitted) return;
      appSession.selectedOption = btn.getAttribute('data-opt');
      renderApp();
    } else if (action === 'insert-symbol') {
      if (appSession.exerciseSubmitted) return;
      const sym = btn.getAttribute('data-sym') || '';
      appSession.numericInput = (appSession.numericInput || '') + sym;
      renderApp();
      const input = document.getElementById('numia-ex-input');
      if (input) input.focus();
    } else if (action === 'request-hint') {
      appSession.hintLevelShown += 1;
      numi.setState('confused', 3000);
      renderApp();
    } else if (action === 'generate-procedural-ex') {
      const topic = getTopicById(appSession.activeTopicId);
      if (typeof generateFreshTopicExercise === 'function') {
        const fresh = generateFreshTopicExercise(topic.id);
        if (fresh) {
          topic.exercises.push(fresh);
          appSession.activeExerciseIdx = topic.exercises.length - 1;
          resetExerciseInputs(fresh);
          numi.setState('alert', 1200);
          renderApp();
        }
      }
    } else if (action === 'reset-custom-logo') {
      appSession.state.customLogoDataUrl = null;
      saveState(appSession.state);
      showToast('Icono oficial de NUMIA restaurado.', 'success');
      renderApp();
    } else if (action === 'submit-exercise') {
      handleExerciseSubmit();
    } else if (action === 'retry-exercise') {
      const topic = getTopicById(appSession.activeTopicId);
      resetExerciseInputs(topic.exercises[appSession.activeExerciseIdx]);
      renderApp();
    } else if (action === 'next-exercise') {
      const topic = getTopicById(appSession.activeTopicId);
      appSession.activeExerciseIdx = Math.min(topic.exercises.length - 1, appSession.activeExerciseIdx + 1);
      resetExerciseInputs(topic.exercises[appSession.activeExerciseIdx]);
      numi.setState('alert', 1200);
      renderApp();
    } else if (action === 'finish-topic') {
      const topic = getTopicById(appSession.activeTopicId);
      const st = appSession.state;
      const alreadyDone = Boolean(st.completedTopics[topic.id]);
      if (!alreadyDone) {
        st.xp = (st.xp || 0) + topic.xpReward;
      }
      st.completedTopics[topic.id] = {
        completedAt: new Date().toISOString(),
        bestAccuracy: 100
      };

      numi.setState('happy', 3000);
      playTone('levelup', st.soundEnabled);
      checkAndUnlockBadges();
      saveState(st);
      showToast(`¡Lección ${topic.code} dominada! +${alreadyDone ? 0 : topic.xpReward} XP`, 'success');
      appSession.currentView = 'curriculum';
      renderApp();
    } else if (action === 'set-lab-mode') {
      appSession.labMode = btn.getAttribute('data-mode');
      renderApp();
    } else if (action === 'preset-vector') {
      appSession.vx = Number(btn.getAttribute('data-vx'));
      appSession.vy = Number(btn.getAttribute('data-vy'));
      appSession.showSecondVector = btn.getAttribute('data-second') === '1';
      if (appSession.showSecondVector) {
        appSession.ux = -4;
        appSession.uy = 6;
      }
      renderApp();
    } else if (action === 'preset-fn') {
      appSession.fnA = Number(btn.getAttribute('data-a'));
      appSession.fnB = Number(btn.getAttribute('data-b'));
      appSession.fnC = Number(btn.getAttribute('data-c'));
      renderApp();
    } else if (action === 'reset-diagnostic-form') {
      appSession.state.diagnosticResult = null;
      appSession.diagStarted = false;
      saveState(appSession.state);
      renderApp();
    } else if (action === 'export-diagnostic-json') {
      const payload = {
        plataforma: "NUMIA - Prototipo Didáctico DGETI 2026",
        estudiante: appSession.state.studentName,
        grupo: appSession.state.diagnosticResult?.group || appSession.diagGroup || "No especificado",
        fechaExportacion: new Date().toISOString(),
        diagnostico: appSession.state.diagnosticResult,
        estadisticasGlobales: {
          xp: appSession.state.xp,
          totalRespondidos: appSession.state.totalAnswered,
          totalCorrectos: appSession.state.totalCorrect,
          temasCompletados: Object.keys(appSession.state.completedTopics || {})
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `NUMIA_Diagnostico_Sem${appSession.state.diagnosticResult?.targetSemester || 1}_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Archivo JSON descargado para tu informe metodológico.', 'success');
    } else if (action === 'start-diagnostic') {
      const grpInp = document.getElementById('numia-diag-group-input');
      if (grpInp) appSession.diagGroup = grpInp.value.trim();
      appSession.diagQuestions = typeof buildAdaptiveDiagnosticExam === 'function'
        ? buildAdaptiveDiagnosticExam(appSession.diagSemester)
        : NUMIA_CURRICULUM.diagnosticQuestions;
      appSession.diagStarted = true;
      appSession.diagIdx = 0;
      appSession.diagNumericInput = '';
      appSession.diagAnswers = [];
      numi.setState('alert', 1500);
      renderApp();
    } else if (action === 'answer-diagnostic' || action === 'answer-diagnostic-num') {
      const q = appSession.diagQuestions[appSession.diagIdx];
      let chosen = '';
      let isCorrect = false;
      if (action === 'answer-diagnostic-num') {
        const inp = document.getElementById('numia-diag-num-input');
        chosen = inp ? inp.value.trim() : '';
        if (!chosen) {
          showToast('Escribe tu respuesta numérica antes de continuar.', 'warning');
          return;
        }
        isCorrect = Math.abs(Number(chosen) - Number(q.answer)) <= (q.tolerance || 0.01);
      } else {
        chosen = btn.getAttribute('data-opt');
        isCorrect = chosen === q.answer;
      }

      if (isCorrect) {
        numi.setState('happy', 1400);
        playTone('success', appSession.state.soundEnabled);
      } else {
        numi.setState('sad', 1400);
        playTone('error', appSession.state.soundEnabled);
      }

      appSession.diagAnswers.push({
        semester: q.semester,
        topicTitle: q.topicTitle,
        prompt: q.prompt,
        userAnswer: chosen,
        correctAnswer: q.answer,
        correct: isCorrect,
        explanation: q.explanation
      });

      if (appSession.diagIdx + 1 < appSession.diagQuestions.length) {
        appSession.diagIdx += 1;
        appSession.diagNumericInput = '';
      } else {
        appSession.diagStarted = false;
        const score = appSession.diagAnswers.filter(a => a.correct).length;
        const total = appSession.diagQuestions.length;
        const pct = Math.round((score / total) * 100);
        const targetSem = appSession.diagSemester;
        let recSem = targetSem;
        let recText = `Dominio sólido (${pct}%). Estás listo para avanzar directamente en las progresiones de ${targetSem}.º Semestre.`;
        if (pct < 60 && targetSem > 1) {
          recSem = targetSem - 1;
          recText = `Se detectaron áreas de oportunidad en prerrequisitos (${pct}%). Te recomendamos reforzar primero los temas clave de ${recSem}.º Semestre antes de avanzar al ${targetSem}.º.`;
        }
        appSession.state.diagnosticResult = {
          targetSemester: targetSem,
          group: appSession.diagGroup || '',
          score,
          total,
          percentage: pct,
          recommendedSemester: recSem,
          recommendationText: recText,
          breakdown: appSession.diagAnswers,
          completedAt: new Date().toISOString()
        };
        appSession.state.xp += 100;
        checkAndUnlockBadges();
        saveState(appSession.state);
        showToast('Evaluación Diagnóstica completada (+100 XP)', 'success');
      }
      renderApp();
    } else if (action === 'start-challenge') {
      appSession.challengePool = buildChallengePool();
      appSession.challengeCurrent = appSession.challengePool[0];
      appSession.challengeScore = 0;
      appSession.challengeLives = 3;
      appSession.challengeFeedback = null;
      appSession.challengeActive = true;
      renderApp();
    } else if (action === 'challenge-answer-mc') {
      const opt = btn.getAttribute('data-opt');
      processChallengeTurn(opt);
    } else if (action === 'challenge-answer-input') {
      const inp = document.getElementById('numia-challenge-input');
      if (!inp || !inp.value.trim()) return;
      processChallengeTurn(inp.value.trim());
    } else if (action === 'save-name') {
      const inp = document.getElementById('numia-student-name');
      if (inp && inp.value.trim()) {
        appSession.state.studentName = inp.value.trim();
        saveState(appSession.state);
        showToast('Nombre actualizado correctamente.', 'success');
        renderApp();
      }
    } else if (action === 'reset-progress') {
      const customLogo = appSession.state.customLogoDataUrl;
      appSession.state = getDefaultState();
      appSession.state.customLogoDataUrl = customLogo;
      saveState(appSession.state);
      showToast('Se han reiniciado tus estadísticas locales.', 'info');
      renderApp();
    }
  });

  document.addEventListener('change', (e) => {
    const target = e.target;
    if (target.matches('[data-action="step-blank-select"]')) {
      const idx = Number(target.getAttribute('data-idx'));
      appSession.stepBlanks[idx] = target.value;
    } else if (target.matches('[data-action="matching-select"]')) {
      const idx = Number(target.getAttribute('data-idx'));
      appSession.matchingSelections[idx] = target.value;
    } else if (target.matches('[data-action="toggle-second-vector"]')) {
      appSession.showSecondVector = target.checked;
      renderApp();
    } else if (target.matches('[data-action="change-diag-sem"]')) {
      appSession.diagSemester = Number(target.value) || 1;
    }
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (target.matches('[data-action="lab-slider"]')) {
      const field = target.getAttribute('data-field');
      appSession[field] = Number(target.value);
      renderApp();
    }
  });

  window.addEventListener('resize', () => {
    if (appSession.currentView === 'lab') {
      bindPostRenderCanvasAndInputs();
    }
  });
}

function processChallengeTurn(userVal) {
  const cur = appSession.challengeCurrent;
  const res = evaluateExerciseResponse(cur, userVal);
  if (res.correct) {
    appSession.challengeScore += 1;
    appSession.state.xp += 25;
    if (appSession.challengeScore > (appSession.state.challengeHigh || 0)) {
      appSession.state.challengeHigh = appSession.challengeScore;
    }
    playTone('success', appSession.state.soundEnabled);
    numi.setState('happy', 1800);
    appSession.challengeFeedback = { correct: true, text: `¡Correcto! +25 XP · ${cur.explanation}` };
  } else {
    appSession.challengeLives -= 1;
    playTone('error', appSession.state.soundEnabled);
    numi.setState('sad', 2200);
    challengeHearts.loseHeart(appSession.challengeLives);
    appSession.challengeFeedback = { correct: false, text: `Incorrecto. Respuesta: ${cur.answer}. ${cur.explanation}` };
  }

  checkAndUnlockBadges();
  saveState(appSession.state);

  const continuarDespuesDeAnimacion = () => {
    if (appSession.challengeLives <= 0) {
      appSession.challengeActive = false;
      challengeHearts.showGameOver(
        appSession.challengeScore,
        appSession.state.challengeHigh || appSession.challengeScore,
        () => {
          appSession.challengePool = buildChallengePool();
          appSession.challengeCurrent = appSession.challengePool[0];
          appSession.challengeScore = 0;
          appSession.challengeLives = 3;
          appSession.challengeFeedback = null;
          appSession.challengeActive = true;
          renderApp();
        },
        () => {
          renderApp();
        }
      );
      return;
    } else {
      const nextIdx = (appSession.challengePool.indexOf(cur) + 1) % appSession.challengePool.length;
      appSession.challengeCurrent = appSession.challengePool[nextIdx];
    }
    renderApp();
  };

  if (res.correct) {
    continuarDespuesDeAnimacion();
  } else {
    setTimeout(continuarDespuesDeAnimacion, 1100);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initNumiaEvents();
  renderApp();
});