/**
 * NUMIA — Laboratorio Matemático Interactivo en Canvas 2D
 * Modo 1: Simulador de Vectores 2D y Suma Vectorial (Progresión 1 de DOC-05: P1-E1, P1-E2, P1-A2)
 * Modo 2: Explorador de Funciones Algebraicas y Trayectorias Parabólicas (Semestres 2, 4 y 5)
 */
function renderVectorLabCanvas(canvas, state) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rect = canvas.parentElement.getBoundingClientRect();
  const width = Math.max(260, Math.floor(rect.width));
  const height = width < 480 ? Math.max(270, Math.min(330, Math.floor(width * 0.88))) : 360;
  canvas.width = width;
  canvas.height = height;

  const isDark = document.documentElement.classList.contains('dark');
  ctx.fillStyle = isDark ? '#120a24' : '#faf8ff';
  ctx.fillRect(0, 0, width, height);

  const cx = Math.floor(width / 2);
  const cy = Math.floor(height / 2);
  const scale = Math.min(width, height) / 24; // Rango de -12 a +12

  // Cuadrícula cartesiana
  ctx.lineWidth = 1;
  ctx.strokeStyle = isDark ? 'rgba(167, 139, 250, 0.12)' : 'rgba(124, 58, 237, 0.12)';
  for (let i = -15; i <= 15; i++) {
    const x = cx + i * scale;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();

    const y = cy - i * scale;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Ejes X e Y
  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? 'rgba(196, 181, 253, 0.45)' : 'rgba(91, 33, 182, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(width, cy);
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, height);
  ctx.stroke();

  // Etiquetas de cuadrantes adaptadas al ancho disponible
  ctx.fillStyle = isDark ? 'rgba(196, 181, 253, 0.55)' : 'rgba(91, 33, 182, 0.55)';
  ctx.font = width < 420 ? '600 10px Plus Jakarta Sans, sans-serif' : '600 11px Plus Jakarta Sans, sans-serif';
  if (width < 420) {
    ctx.fillText('I (+,+)', width - 46, 18);
    ctx.fillText('II (−,+)', 10, 18);
    ctx.fillText('III (−,−)', 10, height - 10);
    ctx.fillText('IV (+,−)', width - 50, height - 10);
  } else {
    ctx.fillText('Cuadrante I (+,+)', width - 115, 22);
    ctx.fillText('Cuadrante II (−,+)', 14, 22);
    ctx.fillText('Cuadrante III (−,−)', 14, height - 12);
    ctx.fillText('Cuadrante IV (+,−)', width - 118, height - 12);
  }

  function drawArrow(x0, y0, vx, vy, color, label) {
    const x1 = x0 + vx * scale;
    const y1 = y0 - vy * scale;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    const angle = Math.atan2(y1 - y0, x1 - x0);
    const headLen = 10;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - headLen * Math.cos(angle - Math.PI / 6), y1 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x1 - headLen * Math.cos(angle + Math.PI / 6), y1 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = width < 420 ? '700 11px JetBrains Mono, monospace' : '700 12px JetBrains Mono, monospace';
      const labelWidth = ctx.measureText(label).width;
      let lx = x1 + (vx >= 0 ? 8 : -labelWidth - 8);
      let ly = y1 + (vy >= 0 ? -8 : 16);
      lx = Math.max(8, Math.min(width - labelWidth - 8, lx));
      ly = Math.max(16, Math.min(height - 10, ly));
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  const vx = Number(state.vx) || 0;
  const vy = Number(state.vy) || 0;

  // Proyecciones punteadas de vx y vy
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = isDark ? '#a78bfa' : '#7c3aed';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx + vx * scale, cy);
  ctx.lineTo(cx + vx * scale, cy - vy * scale);
  ctx.lineTo(cx, cy - vy * scale);
  ctx.stroke();
  ctx.restore();

  // Arco del ángulo θ desde el eje X positivo
  const mag = Math.hypot(vx, vy);
  if (mag > 0.1) {
    let deg = (Math.atan2(vy, vx) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    ctx.save();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(26, scale * 2.2), 0, -(deg * Math.PI) / 180, true);
    ctx.stroke();
    ctx.restore();
  }

  // Vector principal v
  drawArrow(cx, cy, vx, vy, '#7c3aed', `v(${vx},${vy})`);

  // Si está activo el segundo vector u para Suma Vectorial (P1-A2)
  if (state.showSecondVector) {
    const ux = Number(state.ux) || 0;
    const uy = Number(state.uy) || 0;
    drawArrow(cx, cy, ux, uy, '#0ea5e9', `u(${ux},${uy})`);
    // Paralelogramo / punta a cola
    drawArrow(cx + vx * scale, cy - vy * scale, ux, uy, 'rgba(14, 165, 233, 0.45)', '');
    const rx = vx + ux;
    const ry = vy + uy;
    drawArrow(cx, cy, rx, ry, '#f59e0b', `R(${rx},${ry})`);
  }

  // Interacción táctil y con puntero para arrastrar el vector v directamente
  if (!canvas.dataset.pointerBound) {
    canvas.dataset.pointerBound = '1';
    let dragging = false;

    const updateVectorFromPointer = (ev) => {
      const bounds = canvas.getBoundingClientRect();
      const px = ev.clientX - bounds.left;
      const py = ev.clientY - bounds.top;
      const curCx = canvas.width / 2;
      const curCy = canvas.height / 2;
      const curScale = Math.min(canvas.width, canvas.height) / 24;
      const nx = Math.max(-10, Math.min(10, Math.round((px - curCx) / curScale)));
      const ny = Math.max(-10, Math.min(10, Math.round((curCy - py) / curScale)));
      if (typeof appSession !== 'undefined' && (appSession.vx !== nx || appSession.vy !== ny)) {
        appSession.vx = nx;
        appSession.vy = ny;
        if (typeof renderApp === 'function') renderApp();
      }
    };

    canvas.addEventListener('pointerdown', (ev) => {
      dragging = true;
      canvas.setPointerCapture(ev.pointerId);
      updateVectorFromPointer(ev);
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (dragging) updateVectorFromPointer(ev);
    });
    canvas.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('pointercancel', () => { dragging = false; });
  }
}

function renderFunctionLabCanvas(canvas, state) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rect = canvas.parentElement.getBoundingClientRect();
  const width = Math.max(260, Math.floor(rect.width));
  const height = width < 480 ? Math.max(270, Math.min(330, Math.floor(width * 0.88))) : 360;
  canvas.width = width;
  canvas.height = height;

  const isDark = document.documentElement.classList.contains('dark');
  ctx.fillStyle = isDark ? '#120a24' : '#faf8ff';
  ctx.fillRect(0, 0, width, height);

  const cx = Math.floor(width / 2);
  const cy = Math.floor(height / 2);
  const scale = Math.min(width, height) / 20;

  ctx.lineWidth = 1;
  ctx.strokeStyle = isDark ? 'rgba(167, 139, 250, 0.12)' : 'rgba(124, 58, 237, 0.12)';
  for (let i = -15; i <= 15; i++) {
    const x = cx + i * scale;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    const y = cy - i * scale;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }

  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? 'rgba(196, 181, 253, 0.45)' : 'rgba(91, 33, 182, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, cy); ctx.lineTo(width, cy);
  ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
  ctx.stroke();

  const a = Number(state.fnA) || 0;
  const b = Number(state.fnB) || 0;
  const c = Number(state.fnC) || 0;

  // Dibujar parábola o recta f(x) = ax² + bx + c
  ctx.save();
  ctx.strokeStyle = '#8b5cf6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  let first = true;
  for (let px = 0; px <= width; px += 2) {
    const x = (px - cx) / scale;
    const y = a * x * x + b * x + c;
    const py = cy - y * scale;
    if (py >= -100 && py <= height + 100) {
      if (first) {
        ctx.moveTo(px, py);
        first = false;
      } else {
        ctx.lineTo(px, py);
      }
    } else {
      first = true;
    }
  }
  ctx.stroke();
  ctx.restore();

  // Marcar vértice si a != 0, u ordenada al origen si a == 0
  if (Math.abs(a) > 0.001) {
    const xv = -b / (2 * a);
    const yv = a * xv * xv + b * xv + c;
    const vxPx = cx + xv * scale;
    const vyPx = cy - yv * scale;
    if (vxPx >= 0 && vxPx <= width && vyPx >= 0 && vyPx <= height) {
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(vxPx, vyPx, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 11px JetBrains Mono, monospace';
      const label = `V(${xv.toFixed(1)}, ${yv.toFixed(1)})`;
      const lw = ctx.measureText(label).width;
      const lx = Math.max(8, Math.min(width - lw - 8, vxPx + 8));
      const ly = Math.max(16, Math.min(height - 10, vyPx - 8));
      ctx.fillText(label, lx, ly);
    }
  } else {
    const y0Px = cy - c * scale;
    if (y0Px >= 0 && y0Px <= height) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx, y0Px, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.fillText(`(0, ${c})`, cx + 8, Math.max(16, Math.min(height - 10, y0Px - 8)));
    }
  }
}
