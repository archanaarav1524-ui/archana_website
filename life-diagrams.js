// Inject diagrams into Life Processes page
(function(){
if(!document.getElementById('nutrition'))return;

// Add diagrams.css
const l=document.createElement('link');
l.rel='stylesheet';l.href='diagrams.css';
document.head.appendChild(l);

const stomataSVG=`
<div class="diagram-section">
<h4>🍃 Structure of Stomata</h4>
<div class="diagram-panel">
<svg viewBox="0 0 300 200" width="300" height="200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
  <rect width="300" height="200" fill="#0a0a0f" rx="12"/>
  <!-- Epidermal cells (background) -->
  <path d="M20 20 L 100 10 L 150 40 L 250 20 L 280 80 L 250 180 L 150 160 L 50 180 Z" fill="#064e3b" opacity="0.3" stroke="#10b981" stroke-width="1"/>
  <!-- Guard cells -->
  <path d="M 120 40 C 60 40, 60 160, 120 160 C 140 160, 140 120, 120 100 C 100 80, 100 60, 120 40 Z" fill="#10b981" stroke="#047857" stroke-width="2"/>
  <path d="M 180 40 C 240 40, 240 160, 180 160 C 160 160, 160 120, 180 100 C 200 80, 200 60, 180 40 Z" fill="#10b981" stroke="#047857" stroke-width="2"/>
  <!-- Stomatal pore -->
  <ellipse cx="150" cy="100" rx="15" ry="40" fill="#022c22"/>
  <!-- Chloroplasts -->
  <circle cx="95" cy="70" r="4" fill="#065f46"/><circle cx="85" cy="100" r="4" fill="#065f46"/><circle cx="100" cy="130" r="4" fill="#065f46"/>
  <circle cx="205" cy="70" r="4" fill="#065f46"/><circle cx="215" cy="100" r="4" fill="#065f46"/><circle cx="200" cy="130" r="4" fill="#065f46"/>
  <!-- Nucleus -->
  <ellipse cx="105" cy="100" rx="6" ry="10" fill="#fbbf24"/><ellipse cx="195" cy="100" rx="6" ry="10" fill="#fbbf24"/>
  <!-- Labels -->
  <line x1="150" y1="100" x2="150" y2="180" stroke="#94a3b8" stroke-dasharray="2,2"/><text x="150" y="195" text-anchor="middle" fill="#94a3b8" font-size="10">Stomatal Pore</text>
  <line x1="85" y1="100" x2="40" y2="100" stroke="#94a3b8" stroke-dasharray="2,2"/><text x="35" y="103" text-anchor="end" fill="#94a3b8" font-size="10">Chloroplast</text>
  <line x1="120" y1="40" x2="120" y2="20" stroke="#94a3b8" stroke-dasharray="2,2"/><text x="120" y="15" text-anchor="middle" fill="#94a3b8" font-size="10">Guard Cell</text>
  <line x1="250" y1="50" x2="270" y2="50" stroke="#94a3b8" stroke-dasharray="2,2"/><text x="275" y="53" text-anchor="start" fill="#94a3b8" font-size="10">Epidermal Cell</text>
</svg>
<div class="diagram-caption">Fig: Open Stomata — Guard cells swell to open the pore</div>
</div></div>`;

const photosynthesisSVG=`
<div class="diagram-section">
<h4>☀️ Photosynthesis Diagram</h4>
<div class="diagram-panel">
<svg viewBox="0 0 350 250" width="350" height="250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
  <rect width="350" height="250" fill="#0a0a0f" rx="12"/>
  <!-- Sun -->
  <circle cx="50" cy="50" r="25" fill="#fcd34d" filter="drop-shadow(0 0 10px #fcd34d)"/>
  <text x="50" y="54" text-anchor="middle" fill="#b45309" font-size="12" font-weight="bold">SUN</text>
  <!-- Light rays -->
  <path d="M 70 70 L 130 110" fill="none" stroke="#fcd34d" stroke-width="2" stroke-dasharray="4,4"/>
  <text x="90" y="80" fill="#fcd34d" font-size="10" transform="rotate(30 90,80)">Light Energy</text>
  <!-- Leaf -->
  <path d="M 150 200 C 120 160, 120 100, 200 120 C 280 140, 280 200, 150 200 Z" fill="#10b981" stroke="#047857" stroke-width="3"/>
  <path d="M 150 200 C 160 160, 180 140, 200 120" fill="none" stroke="#064e3b" stroke-width="2"/>
  <!-- Stem -->
  <path d="M 150 200 L 130 250" fill="none" stroke="#047857" stroke-width="4"/>
  <!-- CO2 Arrow in -->
  <path d="M 280 80 Q 250 100 230 130" fill="none" stroke="#60a5fa" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="260" y="75" fill="#60a5fa" font-size="12" font-weight="bold">CO₂ (Air)</text>
  <!-- O2 Arrow out -->
  <path d="M 170 140 Q 150 90 180 50" fill="none" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="180" y="45" fill="#ef4444" font-size="12" font-weight="bold">O₂ (Oxygen)</text>
  <!-- H2O Arrow in -->
  <path d="M 100 220 Q 130 210 145 190" fill="none" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="60" y="225" fill="#3b82f6" font-size="12" font-weight="bold">H₂O (Roots)</text>
  <!-- Glucose text inside leaf -->
  <text x="210" y="170" fill="#022c22" font-size="12" font-weight="bold">Glucose</text>
  <text x="210" y="185" fill="#022c22" font-size="9">C₆H₁₂O₆</text>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/>
    </marker>
  </defs>
</svg>
<div class="diagram-caption">Fig: Photosynthesis Requirements and Products</div>
</div></div>`;

// Photosynthesis Flowchart
const photoFlow=`
<div class="diagram-section">
<h4>🌿 Photosynthesis — Process Flowchart</h4>
<div class="flowchart">
<div class="flow-node start">Sunlight hits Leaf</div>
<div class="flow-arrow">↓</div>
<div class="flow-node green">Chlorophyll absorbs light energy</div>
<div class="flow-arrow">↓</div>
<div class="flow-branch">
  <div class="flow-branch-col">
    <div class="flow-label">From air</div>
    <div class="flow-node blue">CO₂ enters via Stomata</div>
  </div>
  <div class="flow-branch-col">
    <div class="flow-label">From soil</div>
    <div class="flow-node blue">H₂O absorbed by Roots</div>
  </div>
</div>
<div class="flow-arrow">↓</div>
<div class="flow-node gold">Light Reaction (Thylakoid)<br><small>Water splits → O₂ released + ATP formed</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node cyan">Dark Reaction (Stroma)<br><small>CO₂ fixed → Glucose (C₆H₁₂O₆) made</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node end">Products: Glucose + Oxygen ✅</div>
</div>
</div>`;

// Human Digestive System SVG
const digestSVG=`
<div class="diagram-section">
<h4>🫁 Human Digestive System — Diagram</h4>
<div class="diagram-panel">
<svg viewBox="0 0 400 520" width="400" height="520" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
  <defs>
    <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1a2e"/>
      <stop offset="100%" stop-color="#0a0a0f"/>
    </linearGradient>
  </defs>
  <rect width="400" height="520" fill="url(#bgG)" rx="12"/>
  <!-- Title -->
  <text x="200" y="30" text-anchor="middle" fill="#e2e8f0" font-size="14" font-weight="700">Human Digestive System</text>
  <!-- Mouth -->
  <ellipse cx="200" cy="65" rx="35" ry="18" fill="#374151" stroke="#10b981" stroke-width="2"/>
  <text x="200" y="69" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">Mouth</text>
  <text x="250" y="69" text-anchor="start" fill="#94a3b8" font-size="9">Salivary amylase</text>
  <!-- Oesophagus -->
  <line x1="200" y1="83" x2="200" y2="120" stroke="#6b7280" stroke-width="8" stroke-linecap="round"/>
  <text x="215" y="105" fill="#94a3b8" font-size="9">Oesophagus</text>
  <!-- Stomach -->
  <ellipse cx="195" cy="150" rx="45" ry="32" fill="#374151" stroke="#f59e0b" stroke-width="2"/>
  <text x="195" y="148" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="600">Stomach</text>
  <text x="195" y="160" text-anchor="middle" fill="#94a3b8" font-size="8">HCl + Pepsin</text>
  <!-- Liver -->
  <ellipse cx="115" cy="155" rx="32" ry="20" fill="#1e3a2e" stroke="#10b981" stroke-width="1.5"/>
  <text x="115" y="159" text-anchor="middle" fill="#10b981" font-size="10">Liver</text>
  <line x1="147" y1="160" x2="158" y2="162" stroke="#6b7280" stroke-width="1.5" stroke-dasharray="3,2"/>
  <!-- Pancreas -->
  <ellipse cx="280" cy="165" rx="28" ry="14" fill="#1e2a45" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="280" y="169" text-anchor="middle" fill="#3b82f6" font-size="9">Pancreas</text>
  <line x1="252" y1="168" x2="240" y2="168" stroke="#6b7280" stroke-width="1.5" stroke-dasharray="3,2"/>
  <!-- Small Intestine coils -->
  <path d="M190 182 Q160 200 175 230 Q190 260 165 285 Q140 310 165 335 Q185 355 205 345" fill="none" stroke="#8b5cf6" stroke-width="10" stroke-linecap="round"/>
  <path d="M205 345 Q230 335 215 310 Q200 285 225 265 Q245 248 230 225 Q215 205 205 182" fill="none" stroke="#7c3aed" stroke-width="10" stroke-linecap="round"/>
  <text x="190" y="270" text-anchor="middle" fill="#c4b5fd" font-size="10" font-weight="600">Small</text>
  <text x="190" y="282" text-anchor="middle" fill="#c4b5fd" font-size="10" font-weight="600">Intestine</text>
  <text x="190" y="294" text-anchor="middle" fill="#94a3b8" font-size="8">Villi absorb nutrients</text>
  <!-- Large Intestine -->
  <path d="M205 345 Q230 370 230 395 Q230 420 205 430 Q175 440 155 420 Q135 400 140 370 Q145 350 165 335" fill="none" stroke="#06b6d4" stroke-width="10" stroke-linecap="round"/>
  <text x="290" y="395" text-anchor="middle" fill="#06b6d4" font-size="10" font-weight="600">Large</text>
  <text x="290" y="407" text-anchor="middle" fill="#06b6d4" font-size="10" font-weight="600">Intestine</text>
  <text x="290" y="419" text-anchor="middle" fill="#94a3b8" font-size="8">Water absorbed</text>
  <line x1="255" y1="405" x2="220" y2="405" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Anus -->
  <ellipse cx="185" cy="460" rx="20" ry="10" fill="#374151" stroke="#ef4444" stroke-width="1.5"/>
  <text x="185" y="464" text-anchor="middle" fill="#ef4444" font-size="9">Anus</text>
  <line x1="185" y1="430" x2="185" y2="450" stroke="#6b7280" stroke-width="4"/>
  <!-- Legend -->
  <rect x="10" y="480" width="380" height="32" fill="rgba(255,255,255,0.03)" rx="6"/>
  <text x="20" y="499" fill="#10b981" font-size="8">● Mouth</text>
  <text x="70" y="499" fill="#f59e0b" font-size="8">● Stomach</text>
  <text x="130" y="499" fill="#8b5cf6" font-size="8">● Small Intestine</text>
  <text x="220" y="499" fill="#06b6d4" font-size="8">● Large Intestine</text>
  <text x="310" y="499" fill="#ef4444" font-size="8">● Anus</text>
</svg>
<div class="diagram-caption">Fig 1: Human Digestive System — Organs and their functions</div>
</div></div>`;

// Respiration Flowchart
const respFlow=`
<div class="diagram-section">
<h4>💨 Aerobic vs Anaerobic Respiration — Flowchart</h4>
<div class="flowchart">
<div class="flow-node start">Glucose (C₆H₁₂O₆)</div>
<div class="flow-arrow">↓ Glycolysis (Cytoplasm)</div>
<div class="flow-node gold">Pyruvate (C₃H₄O₃) × 2</div>
<div class="flow-arrow">↓</div>
<div class="flow-branch">
  <div class="flow-branch-col">
    <div class="flow-label">With O₂</div>
    <div class="flow-node green">AEROBIC<br><small>Mitochondria</small></div>
    <div class="flow-arrow">↓</div>
    <div class="flow-node green">CO₂ + H₂O<br>+ 36–38 ATP</div>
  </div>
  <div class="flow-branch-col">
    <div class="flow-label">Without O₂</div>
    <div class="flow-node red">ANAEROBIC<br><small>Cytoplasm</small></div>
    <div class="flow-arrow">↓</div>
    <div class="flow-branch">
      <div class="flow-branch-col">
        <div class="flow-label">In Yeast</div>
        <div class="flow-node cyan">Ethanol + CO₂<br>+ 2 ATP</div>
      </div>
      <div class="flow-branch-col">
        <div class="flow-label">In Muscles</div>
        <div class="flow-node red">Lactic Acid<br>+ 2 ATP</div>
      </div>
    </div>
  </div>
</div>
</div></div>`;

// Heart Diagram SVG
const heartSVG=`
<div class="diagram-section">
<h4>❤️ Human Heart — Double Circulation Diagram</h4>
<div class="diagram-panel">
<svg viewBox="0 0 420 340" width="420" height="340" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
  <rect width="420" height="340" fill="#0a0a0f" rx="12"/>
  <text x="210" y="25" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Human Heart — Double Circulation</text>
  <!-- Heart body -->
  <path d="M145 80 Q145 60 165 60 Q185 60 190 80 Q195 60 215 60 Q235 60 235 80 Q260 80 260 110 Q260 160 190 200 Q120 160 120 110 Q120 80 145 80Z" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
  <!-- Chambers -->
  <line x1="190" y1="68" x2="190" y2="190" stroke="#991b1b" stroke-width="2" stroke-dasharray="4,2"/>
  <line x1="145" y1="130" x2="235" y2="130" stroke="#991b1b" stroke-width="2" stroke-dasharray="4,2"/>
  <!-- Labels -->
  <text x="155" y="105" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="600">Right</text>
  <text x="155" y="116" text-anchor="middle" fill="#fca5a5" font-size="9">Atrium</text>
  <text x="225" y="105" text-anchor="middle" fill="#fda4af" font-size="9" font-weight="600">Left</text>
  <text x="225" y="116" text-anchor="middle" fill="#fda4af" font-size="9">Atrium</text>
  <text x="155" y="155" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="600">Right</text>
  <text x="155" y="166" text-anchor="middle" fill="#fca5a5" font-size="9">Ventricle</text>
  <text x="222" y="155" text-anchor="middle" fill="#86efac" font-size="9" font-weight="600">Left</text>
  <text x="222" y="166" text-anchor="middle" fill="#86efac" font-size="9">Ventricle</text>
  <!-- Pulmonary Artery -->
  <path d="M155 82 Q130 50 80 50" fill="none" stroke="#60a5fa" stroke-width="3"/>
  <text x="55" y="45" fill="#60a5fa" font-size="9">Lungs</text>
  <text x="50" y="56" fill="#60a5fa" font-size="8">(Oxygenation)</text>
  <!-- Pulmonary Vein -->
  <path d="M80 70 Q130 70 220 95" fill="none" stroke="#ef4444" stroke-width="3"/>
  <!-- Aorta -->
  <path d="M225 95 Q270 60 330 55" fill="none" stroke="#ef4444" stroke-width="3"/>
  <text x="330" y="50" fill="#ef4444" font-size="9">Body</text>
  <!-- Vena Cava -->
  <path d="M330 75 Q280 100 160 105" fill="none" stroke="#60a5fa" stroke-width="3"/>
  <!-- Arrows -->
  <polygon points="82,46 76,52 88,52" fill="#60a5fa"/>
  <polygon points="328,51 334,57 322,57" fill="#ef4444"/>
  <!-- Pulmonary Circulation label -->
  <text x="85" y="30" fill="#60a5fa" font-size="8" font-weight="700">Pulmonary Circulation</text>
  <!-- Systemic Circulation label -->
  <text x="260" y="30" fill="#ef4444" font-size="8" font-weight="700">Systemic Circulation</text>
  <!-- Legend -->
  <rect x="10" y="280" width="400" height="50" fill="rgba(255,255,255,0.03)" rx="8"/>
  <circle cx="25" cy="300" r="5" fill="#60a5fa"/><text x="33" y="304" fill="#94a3b8" font-size="9">Deoxygenated blood (to lungs)</text>
  <circle cx="25" cy="318" r="5" fill="#ef4444"/><text x="33" y="322" fill="#94a3b8" font-size="9">Oxygenated blood (to body)</text>
  <text x="200" y="300" fill="#94a3b8" font-size="8">RA=Right Atrium  LA=Left Atrium</text>
  <text x="200" y="312" fill="#94a3b8" font-size="8">RV=Right Ventricle  LV=Left Ventricle</text>
  <text x="200" y="324" fill="#f59e0b" font-size="8">★ LV wall is thicker — pumps to whole body</text>
</svg>
<div class="diagram-caption">Fig 2: Double Circulation in Humans</div>
</div></div>`;

// Nephron Flowchart
const nephronFlow=`
<div class="diagram-section">
<h4>🔵 Urine Formation in Nephron — Flowchart</h4>
<div class="flowchart">
<div class="flow-node start">Blood enters Glomerulus (via afferent arteriole)</div>
<div class="flow-arrow">↓ Step 1: Filtration</div>
<div class="flow-node blue">Bowman's Capsule collects filtrate<br><small>Water, glucose, urea, salts filtered out</small></div>
<div class="flow-arrow">↓ Step 2: Reabsorption</div>
<div class="flow-node green">Proximal Convoluted Tubule (PCT)<br><small>Glucose, amino acids, water reabsorbed into blood</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node cyan">Loop of Henle<br><small>Further water and salt reabsorption</small></div>
<div class="flow-arrow">↓ Step 3: Secretion</div>
<div class="flow-node gold">Distal Convoluted Tubule (DCT)<br><small>Extra waste (H⁺, K⁺) secreted into filtrate</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node red">Collecting Duct → Renal Pelvis<br><small>Final concentration of urine</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node end">Urine → Ureter → Urinary Bladder → Urethra</div>
</div></div>`;

// Activities
const activities=`
<div class="diagram-section">
<h4>🔬 CBSE Lab Activities</h4>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge">ACTIVITY 1</span>
  <span class="activity-title">Testing for Starch with Iodine (Photosynthesis)</span>
</div>
<ol class="activity-steps">
  <li>Take a potted plant and cover one leaf with black paper for 24–48 hours (to block light).</li>
  <li>Boil the leaf in water for a few minutes to soften it.</li>
  <li>Place the leaf in a beaker with alcohol and heat gently (removes chlorophyll — leaf turns pale).</li>
  <li>Wash the leaf with water and place it in a Petri dish.</li>
  <li>Add a few drops of iodine solution to the leaf.</li>
</ol>
<div class="activity-result">
  <strong>Observation:</strong> The uncovered part of the leaf turns <strong>blue-black</strong> (starch present — photosynthesis occurred). The covered part remains brown (no starch — no photosynthesis without light).
</div>
</div>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge">ACTIVITY 2</span>
  <span class="activity-title">Demonstrating CO₂ is produced in Respiration</span>
</div>
<ol class="activity-steps">
  <li>Take fresh germinating seeds (e.g., moong/gram) in a conical flask.</li>
  <li>Connect the flask with a glass tube leading into lime water [Ca(OH)₂ solution].</li>
  <li>Leave the setup for 30–60 minutes.</li>
  <li>Observe the lime water.</li>
</ol>
<div class="activity-result">
  <strong>Observation:</strong> Lime water turns <strong>milky</strong> due to formation of CaCO₃. This proves that CO₂ is released during respiration.<br>
  <strong>Equation:</strong> Ca(OH)₂ + CO₂ → CaCO₃↓ (milky) + H₂O
</div>
</div>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge">ACTIVITY 3</span>
  <span class="activity-title">Observing Transpiration in Plants</span>
</div>
<ol class="activity-steps">
  <li>Place a healthy potted plant inside a polythene bag and seal it tightly.</li>
  <li>Keep the plant in sunlight for 2–3 hours.</li>
  <li>Observe the inside of the bag.</li>
</ol>
<div class="activity-result">
  <strong>Observation:</strong> Water droplets appear on the inner surface of the polythene bag. This proves that plants lose water as water vapour through stomata — <strong>transpiration</strong>.
</div>
</div>
</div>`;

// Inject into nutrition section
const nutBody = document.querySelector('#nutrition .topic-body');
if(nutBody){ nutBody.insertAdjacentHTML('beforeend', stomataSVG + photosynthesisSVG + photoFlow + digestSVG); }

// Inject into respiration section
const respBody = document.querySelector('#respiration .topic-body');
if(respBody){ respBody.insertAdjacentHTML('beforeend', respFlow); }

// Inject into transportation section
const transBody = document.querySelector('#transportation .topic-body');
if(transBody){ transBody.insertAdjacentHTML('beforeend', heartSVG); }

// Inject into excretion section
const excBody = document.querySelector('#excretion .topic-body');
if(excBody){ excBody.insertAdjacentHTML('beforeend', nephronFlow + activities); }

})();
