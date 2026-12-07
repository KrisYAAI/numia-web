class NumiMascot {
  constructor(basePath = './assets/mascot/') {
    this.basePath = basePath;
    this.states = {
      idle: 'idle.png',
      happy: 'happy.png',
      confused: 'confused.png',
      alert: 'alert.png',
      sleep: 'sleep.png',
      sad: 'sad.png',
    };

    this.currentState = 'idle';
    this.revertTimer = null;
    this.idleSleepTimer = null;
    this.sleepTimeoutMs = 20000;
    this.audioCtx = null;

    this._preloadImages();
    this._createDOM();
    this._bindEvents();
    this.resetSleepTimer();
  }

  _preloadImages() {
    Object.values(this.states).forEach((file) => {
      const img = new Image();
      img.src = `${this.basePath}${file}`;
    });
  }

  _createDOM() {
    this.container = document.createElement('div');
    this.container.className = 'numi-mascot-container numi-state-idle';
    this.container.setAttribute('title', '¡Hola! Soy Zero');

    this.img = document.createElement('img');
    this.img.className = 'numi-sprite';
    this.img.src = `${this.basePath}${this.states.idle}`;
    this.img.alt = 'Mascota Zero';

    this.container.appendChild(this.img);
    this.bubble = document.createElement('div');
    this.bubble.className = 'zero-speech-bubble';
    this.container.appendChild(this.bubble);
    document.body.appendChild(this.container);
  }

  _bindEvents() {
    this.container.addEventListener('click', () => {
      if (this.currentState === 'sleep') {
        this.setState('alert', 1200);
      } else {
        this.setState('happy', 1500);
      }
    });

    ['mousemove', 'keydown', 'click'].forEach((evt) => {
      window.addEventListener(evt, () => {
        if (this.currentState === 'sleep') {
          this.setState('alert', 1000);
        }
        this.resetSleepTimer();
      }, { passive: true });
    });
  }

  // Sintetizador de efectos de sonido 8-bit para Zero
  _playSound(state) {
    // Respeta si el usuario desactivó el sonido en Numia
    if (typeof appSession !== 'undefined' && appSession.state && appSession.state.soundEnabled === false) {
      return;
    }

    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      if (state === 'happy') {
        // Arpegio alegre tipo slime saltando
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);        // Do5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // Mi5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // Sol5
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (state === 'sad') {
        // Tono descendente triste
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(180, now + 0.35);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.38);
      } else if (state === 'confused') {
        // Doble tono ascendente de duda ("¿hmm?")
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.setValueAtTime(540, now + 0.12);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (state === 'alert') {
        // "¡Boing!" agudo de sorpresa
        osc.type = 'square';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch (e) {
      // Ignora si el navegador bloquea audio antes de la primera interacción
    }
  }

  setState(state, durationMs = null) {
    if (!this.states[state]) return;

    clearTimeout(this.revertTimer);
    this.currentState = state;

    this.img.src = `${this.basePath}${this.states[state]}`;
    this.container.className = `numi-mascot-container numi-state-${state}`;

    void this.img.offsetWidth;

    
    this._playSound(state);
    
    const lines = {
      happy: ['Muy bien', 'Sabia que podias', 'A este paso dominaras todo', 'Eres un tipo increible'],
      sad: ['No te rindas usuario... Manten tu DETERMINACION', 'Ouch, ese dolio', 'Respira y revisa bien'],
      confused: ['Hmm, ¿por donde empezamos?', 'Veamos que nos da esta pista', 'Analizando Variables...'],
      alert: ['Veo un nuevo reto', 'Despierta, los retos no paran', 'Siempre atento y alerta']
    };
    
    if (lines[state]) {
      const msg = lines[state][Math.floor(Math.random() * lines[state].length)];
      this.say(msg, durationMs || 2500);
    }

    if (durationMs) {
      this.revertTimer = setTimeout(() => {
        this.setState('idle');
      }, durationMs);
    }
  }

 say(text, durationMs = 2600) {
  if (!this.bubble) return;
  clearTimeout(this.bubbleTimer);
  this.bubble.textContent = text;
  this.bubble.classList.add('is-visible');
  this.bubbleTimer = setTimeout(() => {
    this.bubble.classList.remove('is-visible');
  
  }, durationMs);
 }

  resetSleepTimer() {
    clearTimeout(this.idleSleepTimer);
    this.idleSleepTimer = setTimeout(() => {
      if (this.currentState === 'idle') {
        this.setState('sleep');
      }
    }, this.sleepTimeoutMs);
  }
}