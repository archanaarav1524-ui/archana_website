// ─── INTERACTIVE SIMULATORS ───────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // 1. Digestion Simulator
  const simDigestion = document.getElementById('sim-digestion');
  if (simDigestion) {
    simDigestion.innerHTML = `
      <div class="sim-header">
        <div class="sim-title">🍏 Interactive Digestion Simulator</div>
      </div>
      <div class="sim-content">
        <div class="sim-visual" id="digestion-visual">
          <svg viewBox="0 0 400 520" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <path d="M190 182 Q160 200 175 230 Q190 260 165 285 Q140 310 165 335 Q185 355 205 345" fill="none" stroke="#374151" stroke-width="10" stroke-linecap="round"/>
            <path d="M205 345 Q230 335 215 310 Q200 285 225 265 Q245 248 230 225 Q215 205 205 182" fill="none" stroke="#374151" stroke-width="10" stroke-linecap="round"/>
            <path d="M205 345 Q230 370 230 395 Q230 420 205 430 Q175 440 155 420 Q135 400 140 370 Q145 350 165 335" fill="none" stroke="#4b5563" stroke-width="14" stroke-linecap="round"/>
            <ellipse cx="200" cy="65" rx="35" ry="18" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/>
            <line x1="200" y1="83" x2="200" y2="120" stroke="#6b7280" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="195" cy="150" rx="45" ry="32" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/>
            <ellipse cx="115" cy="155" rx="32" ry="20" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/>
            <ellipse cx="185" cy="460" rx="20" ry="10" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.5"/>
            <!-- Labels -->
            <text x="250" y="69" fill="#10b981" font-size="10">Mouth</text>
            <text x="215" y="105" fill="#94a3b8" font-size="10">Oesophagus</text>
            <text x="250" y="150" fill="#f59e0b" font-size="10">Stomach</text>
            <text x="115" y="159" text-anchor="middle" fill="#10b981" font-size="10">Liver</text>
            <text x="135" y="270" fill="#8b5cf6" font-size="10">Small Intestine</text>
            <text x="250" y="400" fill="#06b6d4" font-size="10">Large Intestine</text>
          </svg>
          <div class="bolus" id="food-bolus"></div>
        </div>
        <div class="sim-controls">
          <button class="sim-btn" id="btn-eat">Eat Food 🍔</button>
        </div>
        <div id="digestion-status" style="font-size:0.9rem; color:var(--text-muted); text-align:center; min-height: 20px;"></div>
      </div>
    `;

    const btnEat = document.getElementById('btn-eat');
    const bolus = document.getElementById('food-bolus');
    const status = document.getElementById('digestion-status');

    btnEat.addEventListener('click', () => {
      bolus.classList.remove('animating');
      void bolus.offsetWidth; // Trigger reflow
      bolus.classList.add('animating');
      
      status.textContent = "Chewing in mouth (Amylase working)...";
      setTimeout(() => status.textContent = "Traveling down Oesophagus (Peristalsis)...", 1000);
      setTimeout(() => status.textContent = "In Stomach (HCl & Pepsin digesting proteins)...", 2000);
      setTimeout(() => status.textContent = "In Small Intestine (Absorption via Villi)...", 3000);
      setTimeout(() => status.textContent = "In Large Intestine (Water absorption)...", 4000);
      setTimeout(() => status.textContent = "Excretion through Anus.", 4800);
      setTimeout(() => status.textContent = "Ready for next meal!", 5500);
    });
  }

  // 2. Respiration Simulator
  const simRespiration = document.getElementById('sim-respiration');
  if (simRespiration) {
    simRespiration.innerHTML = `
      <div class="sim-header">
        <div class="sim-title">💨 Breathing Mechanism Simulator</div>
      </div>
      <div class="sim-content">
        <div class="sim-visual">
          <svg viewBox="0 0 300 300" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <line x1="150" y1="20" x2="150" y2="80" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/>
            <line x1="150" y1="80" x2="110" y2="110" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
            <line x1="150" y1="80" x2="190" y2="110" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
            <g class="lung-breathing" id="lung-left" style="transform-origin: 110px 110px;">
              <path d="M110 110 C 60 110, 50 200, 110 230 C 130 230, 140 180, 110 110" fill="rgba(6,182,212,0.3)" stroke="#06b6d4" stroke-width="2"/>
            </g>
            <g class="lung-breathing" id="lung-right" style="transform-origin: 190px 110px;">
              <path d="M190 110 C 240 110, 250 200, 190 230 C 170 230, 160 180, 190 110" fill="rgba(6,182,212,0.3)" stroke="#06b6d4" stroke-width="2"/>
            </g>
            <path id="diaphragm" class="diaphragm-moving" d="M 50 240 Q 150 210 250 240" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
            <text x="150" y="270" text-anchor="middle" fill="#f59e0b" font-size="12">Diaphragm</text>
          </svg>
        </div>
        <div class="sim-controls" style="flex-direction:column; align-items:center;">
          <label style="font-size:0.9rem; color:var(--text-muted);">Breathing Rate (BPM: <span id="bpm-val">12</span>)</label>
          <input type="range" id="rate-slider" min="1" max="3" step="0.1" value="1" style="width:200px;">
        </div>
      </div>
    `;

    const slider = document.getElementById('rate-slider');
    const lungs = document.querySelectorAll('.lung-breathing');
    const diaphragm = document.getElementById('diaphragm');
    const bpmVal = document.getElementById('bpm-val');

    slider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      const duration = 3 / val; // Base 3s, divide by multiplier
      const bpm = Math.round(12 * val);
      bpmVal.textContent = bpm;
      
      lungs.forEach(l => l.style.animationDuration = duration + 's');
      diaphragm.style.animationDuration = duration + 's';
    });
  }

  // 3. Heart Simulator
  const simHeart = document.getElementById('sim-heart');
  if (simHeart) {
    simHeart.innerHTML = `
      <div class="sim-header">
        <div class="sim-title">❤️ Human Heart Beating Simulator</div>
      </div>
      <div class="sim-content">
        <div class="sim-visual">
          <svg class="heart-beating" id="heart-svg" viewBox="0 0 200 200" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 170 C 50 120, 20 80, 50 40 C 70 20, 100 40, 100 60 C 100 40, 130 20, 150 40 C 180 80, 150 120, 100 170 Z" fill="rgba(239,68,68,0.8)" stroke="#ef4444" stroke-width="4"/>
            <!-- Veins/Arteries indicators -->
            <line x1="70" y1="40" x2="70" y2="10" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>
            <line x1="130" y1="40" x2="130" y2="10" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="sim-controls">
          <button class="sim-btn active" id="btn-rest">Resting (72 BPM)</button>
          <button class="sim-btn" id="btn-exercise">Exercising (120 BPM)</button>
        </div>
      </div>
    `;

    const btnRest = document.getElementById('btn-rest');
    const btnExercise = document.getElementById('btn-exercise');
    const heartSvg = document.getElementById('heart-svg');

    btnRest.addEventListener('click', () => {
      btnRest.classList.add('active');
      btnExercise.classList.remove('active');
      heartSvg.style.animationDuration = '0.83s'; // 60/72
    });

    btnExercise.addEventListener('click', () => {
      btnExercise.classList.add('active');
      btnRest.classList.remove('active');
      heartSvg.style.animationDuration = '0.5s'; // 60/120
    });
  }

  // 4. Excretion Simulator
  const simExcretion = document.getElementById('sim-excretion');
  if (simExcretion) {
    simExcretion.innerHTML = `
      <div class="sim-header">
        <div class="sim-title">🔵 Kidney Filtration Simulator</div>
      </div>
      <div class="sim-content">
        <div class="sim-visual">
          <svg viewBox="0 0 300 300" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 100 C 60 80, 60 160, 100 140 C 120 130, 120 110, 100 100 Z" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="3"/>
            <path d="M200 100 C 240 80, 240 160, 200 140 C 180 130, 180 110, 200 100 Z" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="3"/>
            <line x1="110" y1="130" x2="140" y2="220" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
            <line x1="190" y1="130" x2="160" y2="220" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
            <ellipse cx="150" cy="240" rx="30" ry="20" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="2"/>
            <text x="150" y="245" text-anchor="middle" fill="#f59e0b" font-size="10">Bladder</text>
            
            <line x1="150" y1="30" x2="150" y2="110" stroke="#ef4444" stroke-width="6"/>
            <line x1="150" y1="110" x2="110" y2="110" stroke="#ef4444" stroke-width="4"/>
            <line x1="150" y1="110" x2="190" y2="110" stroke="#ef4444" stroke-width="4"/>
            
            <!-- Urine drop animation -->
            <circle cx="140" cy="130" r="3" fill="#fcd34d" id="drop-left" opacity="0"/>
            <circle cx="160" cy="130" r="3" fill="#fcd34d" id="drop-right" opacity="0"/>
          </svg>
        </div>
        <div class="sim-controls">
          <button class="sim-btn" id="btn-filter">Simulate Filtration 💧</button>
        </div>
      </div>
    `;

    const btnFilter = document.getElementById('btn-filter');
    const dl = document.getElementById('drop-left');
    const dr = document.getElementById('drop-right');

    btnFilter.addEventListener('click', () => {
      let cy = 130;
      let cxL = 110;
      let cxR = 190;
      dl.setAttribute('opacity', '1');
      dr.setAttribute('opacity', '1');

      const fall = setInterval(() => {
        cy += 2;
        cxL += 0.66;
        cxR -= 0.66;
        dl.setAttribute('cy', cy);
        dl.setAttribute('cx', cxL);
        dr.setAttribute('cy', cy);
        dr.setAttribute('cx', cxR);

        if (cy >= 220) {
          clearInterval(fall);
          dl.setAttribute('opacity', '0');
          dr.setAttribute('opacity', '0');
        }
      }, 20);
    });
  }

  // 5. Chemical Reaction Simulator (Precipitation)
  const simReaction = document.getElementById('sim-reaction');
  if (simReaction) {
    simReaction.innerHTML = `
      <div class="sim-header">
        <div class="sim-title">⚗️ Precipitation Reaction Simulator</div>
      </div>
      <div class="sim-content">
        <div class="sim-visual" style="height: 250px;">
          <svg viewBox="0 0 300 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <!-- Flask Base -->
            <path d="M 120 180 L 140 100 L 160 100 L 180 180 Q 190 220 150 220 Q 110 220 120 180 Z" fill="none" stroke="#94a3b8" stroke-width="4"/>
            <!-- Liquid inside flask -->
            <path id="flask-liquid" class="flask-liquid" d="M 125 200 L 175 200 Q 180 215 150 215 Q 120 215 125 200 Z" fill="rgba(255,255,255,0.1)"/>
            <!-- Precipitate Particles -->
            <g id="precipitate" class="precipitate">
              <circle cx="140" cy="210" r="2" fill="#fcd34d"/>
              <circle cx="150" cy="212" r="3" fill="#fcd34d"/>
              <circle cx="160" cy="208" r="2.5" fill="#fcd34d"/>
              <circle cx="145" cy="205" r="2" fill="#fcd34d"/>
              <circle cx="155" cy="206" r="1.5" fill="#fcd34d"/>
            </g>
            
            <!-- Beaker 1 (Pb(NO3)2) -->
            <g transform="translate(60, 40)">
              <rect x="0" y="0" width="40" height="50" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <rect x="2" y="20" width="36" height="28" rx="2" fill="rgba(255,255,255,0.2)"/>
              <text x="20" y="-5" text-anchor="middle" fill="#e2e8f0" font-size="10">Pb(NO₃)₂</text>
            </g>
            <!-- Pour line 1 -->
            <path id="pour-1" class="pouring-liquid" d="M 100 40 Q 130 40 145 100" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-dasharray="100" stroke-dashoffset="100"/>

            <!-- Beaker 2 (KI) -->
            <g transform="translate(200, 40)">
              <rect x="0" y="0" width="40" height="50" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <rect x="2" y="20" width="36" height="28" rx="2" fill="rgba(255,255,255,0.2)"/>
              <text x="20" y="-5" text-anchor="middle" fill="#e2e8f0" font-size="10">KI</text>
            </g>
            <!-- Pour line 2 -->
            <path id="pour-2" class="pouring-liquid" d="M 200 40 Q 170 40 155 100" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-dasharray="100" stroke-dashoffset="100"/>
          </svg>
        </div>
        <div class="sim-controls">
          <button class="sim-btn" id="btn-mix">Mix Chemicals 🧪</button>
        </div>
        <div id="reaction-status" style="font-size:0.9rem; color:var(--text-muted); text-align:center; min-height: 20px;"></div>
      </div>
    `;

    const btnMix = document.getElementById('btn-mix');
    const pour1 = document.getElementById('pour-1');
    const pour2 = document.getElementById('pour-2');
    const flaskLiquid = document.getElementById('flask-liquid');
    const precipitate = document.getElementById('precipitate');
    const status = document.getElementById('reaction-status');

    btnMix.addEventListener('click', () => {
      // Reset
      pour1.classList.remove('animating');
      pour2.classList.remove('animating');
      flaskLiquid.setAttribute('fill', 'rgba(255,255,255,0.1)');
      flaskLiquid.setAttribute('d', 'M 125 200 L 175 200 Q 180 215 150 215 Q 120 215 125 200 Z');
      precipitate.style.opacity = '0';
      
      void pour1.offsetWidth; // Trigger reflow
      
      // Start Anim
      pour1.classList.add('animating');
      pour2.classList.add('animating');
      status.textContent = "Pouring Colourless Pb(NO₃)₂ and KI...";

      setTimeout(() => {
        // Liquid rises
        flaskLiquid.setAttribute('d', 'M 122 170 L 178 170 Q 185 220 150 220 Q 115 220 122 170 Z');
        flaskLiquid.setAttribute('fill', 'rgba(252, 211, 77, 0.5)'); // turns yellow
        status.textContent = "Reaction: Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃";
      }, 1000);

      setTimeout(() => {
        precipitate.style.opacity = '1';
        status.innerHTML = "Yellow precipitate of <strong>Lead Iodide (PbI₂)</strong> formed! ✨";
      }, 2000);
    });
  }

});
