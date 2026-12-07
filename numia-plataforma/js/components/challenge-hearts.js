class ChallengeHearts {
  constructor(maxHearts = 3) {
    this.maxHearts = maxHearts;
    this.currentHearts = maxHearts;
    this.audioCtx = null;

    this.fullHeartSVG = `
      <svg viewBox="0 0 16 16" class="ut-heart-svg">
        <path fill="#ff0000" d="M2 2h4v1h1v1h2V3h1V2h4v1h1v5h-1v2h-2v2h-2v2H9v1H7v-1H6v-2H4v-2H2V8H1V3h1V2z"/>
        <rect fill="#ff7b7b" x="3" y="3" width="2" height="2"/>
      </svg>`;

    this.leftHalfSVG = `
      <svg viewBox="0 0 16 16" class="ut-heart-half ut-half-left">
        <path fill="#ff0000" d="M2 2h4v1h1v1h1v11H7v-1H6v-2H4v-2H2V8H1V3h1V2z"/>
        <rect fill="#ff7b7b" x="3" y="3" width="2" height="2"/>
      </svg>`;

    this.rightHalfSVG = `
      <svg viewBox="0 0 16 16" class="ut-heart-half ut-half-right">
        <path fill="#ff0000" d="M8 4h1V3h1V2h4v1h1v5h-1v2h-2v2h-2v2H9v1H8V4z"/>
      </svg>`;
      ['gameover-0.png', 'gameover-1.png', 'gameover-3.png'].forEach((file) => {
      const img = new Image();
      img.src = `./assets/mascot/${file}`;
    });
  }

  renderBar(current = this.currentHearts, max = this.maxHearts) {
    this.maxHearts = max;
    this.currentHearts = current;
    let html = '<div class="ut-hearts-bar" id="ut-hearts-bar">';
    for (let i = 0; i < max; i++) {
      const stateClass = i < current ? 'is-full' : 'is-empty';
      html += `<div class="ut-heart-slot ${stateClass}" data-heart-idx="${i}">${this.fullHeartSVG}</div>`;
    }
    html += '</div>';
    return html;
  }

 
  loseHeart(newCount) {
    const targetIdx = Math.max(0, newCount);
    this.currentHearts = targetIdx;

    const slot = document.querySelector(`.ut-heart-slot[data-heart-idx="${targetIdx}"]`);
    if (!slot) return;

   
    slot.classList.add('is-cracking');
    this._playBreakSound('crack');

   
    setTimeout(() => {
      slot.classList.remove('is-cracking', 'is-full');
      slot.classList.add('is-shattering');
      slot.innerHTML = this.leftHalfSVG + this.rightHalfSVG;
      this._playBreakSound('shatter');

   
      setTimeout(() => {
        slot.classList.remove('is-shattering');
        slot.classList.add('is-empty');
        slot.innerHTML = this.fullHeartSVG;
      }, 750);
    }, 350);
  }

  _playBreakSound(phase) {
    if (typeof appSession !== 'undefined' && appSession.state && appSession.state.soundEnabled === false) {
      return;
    }

    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      if (phase === 'crack') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else {
       
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.45);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now);
        osc.stop(now + 0.48);
      }
    } catch (e) {}
  }
  showGameOver(score, bestScore, onRetry, onExit) {
    const existing = document.getElementById('ut-gameover-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'ut-gameover-overlay';
    overlay.className = 'ut-gameover-overlay';
    overlay.innerHTML = `
      <div class="ut-gameover-title">GAME OVER</div>
      <img src="./assets/mascot/gameover-0.png" alt="Zero Game Over" class="ut-gameover-zero" id="ut-zero-go-sprite" />
      <div class="ut-gameover-quote">* ¡No puedes rendirte ahora!<br>* Zero... ¡mantén tu determinación!</div>
      <div class="ut-gameover-stats">
        <div>ACIERTOS EN ESTA PARTIDA: <strong>${score}</strong></div>
        <div>RÉCORD HISTÓRICO: <strong>${bestScore}</strong></div>
      </div>
      <div class="ut-gameover-actions">
        <button type="button" class="ut-btn" id="ut-retry-btn">❤ REINTENTAR</button>
        <button type="button" class="ut-btn" id="ut-exit-btn">SALIR</button>
      </div>
    `;

    document.body.appendChild(overlay);

    const holdTimer = setTimeout(() => {
      const zeroSprite = document.getElementById('ut-zero-go-sprite');
      if (zeroSprite) zeroSprite.src = './assets/mascot/gameover-1.png';
    }, 400);

    const snapTimer = setTimeout(() => {
      const zeroSprite = document.getElementById('ut-zero-go-sprite');
      if (zeroSprite) {
        zeroSprite.src = './assets/mascot/gameover-3.png';
        zeroSprite.classList.add('is-broken');
        this._playBreakSound('crack');
      }
    }, 1050);

    document.getElementById('ut-retry-btn').onclick = () => {
      clearTimeout(holdTimer);
      clearTimeout(snapTimer);
      overlay.remove();
      if (onRetry) onRetry();
    };

    document.getElementById('ut-exit-btn').onclick = () => {
      clearTimeout(holdTimer);
      clearTimeout(snapTimer);
      overlay.remove();
      if (onExit) onExit();
    };
  }
}