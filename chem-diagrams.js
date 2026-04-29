// Inject diagrams into Chemical Reactions page
(function(){
if(!document.getElementById('chemical-equation'))return;

const l=document.createElement('link');
l.rel='stylesheet';l.href='diagrams.css';
document.head.appendChild(l);

// Balancing Steps Flowchart
const balancingFlow=`
<div class="diagram-section">
<h4>⚖️ How to Balance a Chemical Equation — Steps</h4>
<div class="flowchart">
<div class="flow-node start">Write the Skeletal Equation</div>
<div class="flow-arrow">↓</div>
<div class="flow-node blue">List atoms on each side<br><small>Count reactant atoms vs product atoms</small></div>
<div class="flow-arrow">↓</div>
<div class="flow-node gold">Are atoms equal on both sides?</div>
<div class="flow-branch">
  <div class="flow-branch-col">
    <div class="flow-label">YES ✅</div>
    <div class="flow-node end">Equation is Balanced!</div>
  </div>
  <div class="flow-branch-col">
    <div class="flow-label">NO ❌</div>
    <div class="flow-node red">Add coefficients<br><small>(never change subscripts)</small></div>
    <div class="flow-arrow">↓</div>
    <div class="flow-node cyan">Recount atoms on both sides</div>
    <div class="flow-arrow">↑ Repeat until balanced</div>
  </div>
</div>
<div class="flow-arrow">↓</div>
<div class="flow-node green">Add state symbols: (s) (l) (g) (aq)<br>Add conditions: Δ, hν, catalyst</div>
</div>

<div class="activity-box" style="margin-top:1.5rem">
<div class="activity-header">
  <span class="activity-badge">EXAMPLE</span>
  <span class="activity-title">Balance: H₂ + O₂ → H₂O</span>
</div>
<ol class="activity-steps">
  <li><strong>Skeletal:</strong> H₂ + O₂ → H₂O</li>
  <li><strong>Count atoms:</strong> H: 2=2 ✅ | O: 2≠1 ❌</li>
  <li><strong>Balance O:</strong> H₂ + O₂ → 2H₂O (now O: 2=2 ✅ but H: 2≠4 ❌)</li>
  <li><strong>Balance H:</strong> 2H₂ + O₂ → 2H₂O (now H: 4=4 ✅ O: 2=2 ✅)</li>
  <li><strong>Add states:</strong> 2H₂(g) + O₂(g) → 2H₂O(l)</li>
</ol>
<div class="activity-result"><strong>Balanced:</strong> 2H₂(g) + O₂(g) → 2H₂O(l) 🎉</div>
</div>
</div>`;

// Types of Reactions Diagram
const reactionTypesSVG=`
<div class="diagram-section">
<h4>🔬 Types of Chemical Reactions — Visual Summary</h4>
<div class="diagram-panel">
<svg viewBox="0 0 520 400" width="520" height="400" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
<rect width="520" height="400" fill="#0a0a0f" rx="12"/>
<text x="260" y="28" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Types of Chemical Reactions</text>

<!-- Combination -->
<rect x="20" y="45" width="220" height="90" rx="10" fill="#1e2a1e" stroke="#10b981" stroke-width="1.5"/>
<text x="130" y="65" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">1. Combination</text>
<text x="130" y="82" text-anchor="middle" fill="#94a3b8" font-size="9">A + B → AB</text>
<text x="130" y="96" text-anchor="middle" fill="#6ee7b7" font-size="9">2Mg + O₂ → 2MgO</text>
<text x="130" y="110" text-anchor="middle" fill="#6b7280" font-size="8">Two substances → One product</text>
<text x="130" y="125" text-anchor="middle" fill="#6b7280" font-size="8">🔥 Usually exothermic</text>

<!-- Decomposition -->
<rect x="280" y="45" width="220" height="90" rx="10" fill="#2a1e1e" stroke="#ef4444" stroke-width="1.5"/>
<text x="390" y="65" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">2. Decomposition</text>
<text x="390" y="82" text-anchor="middle" fill="#94a3b8" font-size="9">AB → A + B</text>
<text x="390" y="96" text-anchor="middle" fill="#fca5a5" font-size="9">CaCO₃ → CaO + CO₂↑</text>
<text x="390" y="110" text-anchor="middle" fill="#6b7280" font-size="8">One compound → Two products</text>
<text x="390" y="125" text-anchor="middle" fill="#6b7280" font-size="8">⚡ Needs energy (heat/light/electricity)</text>

<!-- Displacement -->
<rect x="20" y="155" width="220" height="90" rx="10" fill="#1e1e2a" stroke="#8b5cf6" stroke-width="1.5"/>
<text x="130" y="175" text-anchor="middle" fill="#8b5cf6" font-size="11" font-weight="700">3. Displacement</text>
<text x="130" y="192" text-anchor="middle" fill="#94a3b8" font-size="9">A + BC → AC + B</text>
<text x="130" y="206" text-anchor="middle" fill="#c4b5fd" font-size="9">Zn + CuSO₄ → ZnSO₄ + Cu</text>
<text x="130" y="220" text-anchor="middle" fill="#6b7280" font-size="8">More reactive displaces less reactive</text>
<text x="130" y="235" text-anchor="middle" fill="#6b7280" font-size="8">🔵 Blue → colourless (CuSO₄ → ZnSO₄)</text>

<!-- Double Displacement -->
<rect x="280" y="155" width="220" height="90" rx="10" fill="#2a1e0e" stroke="#f59e0b" stroke-width="1.5"/>
<text x="390" y="175" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">4. Double Displacement</text>
<text x="390" y="192" text-anchor="middle" fill="#94a3b8" font-size="9">AB + CD → AD + CB</text>
<text x="390" y="206" text-anchor="middle" fill="#fde68a" font-size="9">NaOH + HCl → NaCl + H₂O</text>
<text x="390" y="220" text-anchor="middle" fill="#6b7280" font-size="8">Ions exchange between compounds</text>
<text x="390" y="235" text-anchor="middle" fill="#6b7280" font-size="8">🧪 Often forms precipitate (↓)</text>

<!-- Exothermic -->
<rect x="20" y="265" width="220" height="80" rx="10" fill="#2a1a0a" stroke="#f97316" stroke-width="1.5"/>
<text x="130" y="285" text-anchor="middle" fill="#f97316" font-size="11" font-weight="700">5. Exothermic</text>
<text x="130" y="302" text-anchor="middle" fill="#fdba74" font-size="9">CH₄ + 2O₂ → CO₂ + 2H₂O + Heat</text>
<text x="130" y="316" text-anchor="middle" fill="#6b7280" font-size="8">Releases heat to surroundings</text>
<text x="130" y="330" text-anchor="middle" fill="#6b7280" font-size="8">🌡️ Temperature of surroundings RISES</text>

<!-- Endothermic -->
<rect x="280" y="265" width="220" height="80" rx="10" fill="#0a1a2a" stroke="#06b6d4" stroke-width="1.5"/>
<text x="390" y="285" text-anchor="middle" fill="#06b6d4" font-size="11" font-weight="700">6. Endothermic</text>
<text x="390" y="302" text-anchor="middle" fill="#67e8f9" font-size="9">CaCO₃ + Heat → CaO + CO₂</text>
<text x="390" y="316" text-anchor="middle" fill="#6b7280" font-size="8">Absorbs heat from surroundings</text>
<text x="390" y="330" text-anchor="middle" fill="#6b7280" font-size="8">🌡️ Temperature of surroundings FALLS</text>

<!-- Center connector -->
<text x="260" y="148" text-anchor="middle" fill="#4b5563" font-size="9">────── Types ──────</text>
<text x="260" y="260" text-anchor="middle" fill="#4b5563" font-size="9">────── Energy ──────</text>

<!-- CBSE note -->
<rect x="10" y="360" width="500" height="30" fill="rgba(245,158,11,0.08)" rx="6" stroke="rgba(245,158,11,0.2)" stroke-width="1"/>
<text x="260" y="380" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="600">⭐ CBSE Tip: Decomposition is opposite of Combination | Displacement needs reactivity series knowledge</text>
</svg>
<div class="diagram-caption">Fig 1: All 6 types of chemical reactions at a glance</div>
</div></div>`;

// Redox Flowchart
const redoxFlow=`
<div class="diagram-section">
<h4>⚡ Redox Reaction — Step-by-Step Analysis</h4>
<div class="flowchart">
<div class="flow-node start">Given Reaction: CuO + H₂ → Cu + H₂O</div>
<div class="flow-arrow">↓ Identify what happens to each substance</div>
<div class="flow-branch">
  <div class="flow-branch-col">
    <div class="flow-label">CuO → Cu</div>
    <div class="flow-node green">Loses oxygen<br>= REDUCTION</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-node green">CuO = Oxidizing Agent<br><small>(helps H₂ get oxidized)</small></div>
  </div>
  <div class="flow-branch-col">
    <div class="flow-label">H₂ → H₂O</div>
    <div class="flow-node red">Gains oxygen<br>= OXIDATION</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-node red">H₂ = Reducing Agent<br><small>(helps CuO get reduced)</small></div>
  </div>
</div>
<div class="flow-arrow">↓</div>
<div class="flow-node gold">Both occur simultaneously → REDOX Reaction</div>
<div class="flow-node cyan" style="margin-top:0.5rem">Memory: OIL RIG — Oxidation Is Loss, Reduction Is Gain (of electrons)</div>
</div></div>`;

// Lab Activities for Chemistry
const chemActivities=`
<div class="diagram-section">
<h4>🔬 CBSE Lab Activities — Chemical Reactions</h4>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">ACTIVITY 1</span>
  <span class="activity-title">Burning Magnesium Ribbon (Combination Reaction)</span>
</div>
<ol class="activity-steps">
  <li>Clean a magnesium ribbon (about 2cm) with sandpaper to remove the oxide layer.</li>
  <li>Hold the ribbon with tongs and bring it near a flame.</li>
  <li>Observe carefully (do NOT look directly — use dark glass).</li>
  <li>Collect the white ash formed on a watch glass.</li>
  <li>Add a few drops of water to the white ash and test with red litmus paper.</li>
</ol>
<svg viewBox="0 0 200 120" width="100%" height="120" style="background:#0a0a0f; border-radius:8px; margin: 10px 0;">
  <path d="M20 90 L80 90" stroke="#94a3b8" stroke-width="4"/> <!-- Tongs -->
  <path d="M80 90 L120 70" stroke="#cbd5e1" stroke-width="6"/> <!-- Ribbon -->
  <circle cx="120" cy="70" r="15" fill="#fff" filter="drop-shadow(0 0 15px #fff)"/> <!-- Flame -->
  <path d="M90 110 Q120 120 150 110" fill="none" stroke="#475569" stroke-width="2"/> <!-- Watch glass -->
  <circle cx="120" cy="108" r="4" fill="#e2e8f0"/> <!-- White powder -->
  <text x="160" y="115" fill="#94a3b8" font-size="10">White MgO powder</text>
</svg>
<div class="activity-result">
  <strong>Observation:</strong> Magnesium burns with a <strong>dazzling white flame</strong>. White powder (MgO) formed. MgO + H₂O → Mg(OH)₂ turns red litmus <strong>blue</strong> (basic).<br>
  <strong>Equation:</strong> 2Mg + O₂ → 2MgO (Combination + Exothermic)
</div>
</div>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">ACTIVITY 2</span>
  <span class="activity-title">Iron Nail in CuSO₄ Solution (Displacement Reaction)</span>
</div>
<ol class="activity-steps">
  <li>Take a clean iron nail and note its colour (grey/silver).</li>
  <li>Prepare a blue copper sulphate (CuSO₄) solution in a beaker.</li>
  <li>Dip the iron nail in the CuSO₄ solution and leave for 20–30 minutes.</li>
  <li>Observe the colour change of both the nail and the solution.</li>
</ol>
<svg viewBox="0 0 200 120" width="100%" height="120" style="background:#0a0a0f; border-radius:8px; margin: 10px 0;">
  <!-- Test tube 1 -->
  <rect x="50" y="20" width="30" height="80" rx="15" fill="none" stroke="#64748b" stroke-width="2"/>
  <rect x="52" y="50" width="26" height="48" rx="13" fill="rgba(59, 130, 246, 0.4)"/> <!-- Blue CuSO4 -->
  <line x1="65" y1="30" x2="65" y2="80" stroke="#94a3b8" stroke-width="4"/> <!-- Iron nail -->
  <text x="65" y="115" text-anchor="middle" fill="#3b82f6" font-size="10">Before: Blue</text>
  <!-- Arrow -->
  <text x="100" y="70" text-anchor="middle" fill="#fff" font-size="16">→</text>
  <!-- Test tube 2 -->
  <rect x="120" y="20" width="30" height="80" rx="15" fill="none" stroke="#64748b" stroke-width="2"/>
  <rect x="122" y="50" width="26" height="48" rx="13" fill="rgba(16, 185, 129, 0.4)"/> <!-- Green FeSO4 -->
  <line x1="135" y1="30" x2="135" y2="80" stroke="#b45309" stroke-width="4"/> <!-- Brown nail -->
  <text x="135" y="115" text-anchor="middle" fill="#10b981" font-size="10">After: Green</text>
</svg>
<div class="activity-result">
  <strong>Observation:</strong> The iron nail turns <strong>brown/copper-coloured</strong> (copper deposited). The blue CuSO₄ solution becomes <strong>pale green</strong> (FeSO₄ formed).<br>
  <strong>Equation:</strong> Fe + CuSO₄ → FeSO₄ + Cu (Displacement: Fe more reactive than Cu)
</div>
</div>

<div class="activity-box">
<div class="activity-header">
  <span class="activity-badge" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">ACTIVITY 3</span>
  <span class="activity-title">Silver Chloride in Sunlight (Photo Decomposition)</span>
</div>
<ol class="activity-steps">
  <li>Take a small amount of silver chloride (AgCl) powder on a watch glass.</li>
  <li>Note its colour (white/off-white).</li>
  <li>Place the watch glass in direct sunlight for 5–10 minutes.</li>
  <li>Observe the colour change.</li>
</ol>
<svg viewBox="0 0 200 120" width="100%" height="120" style="background:#0a0a0f; border-radius:8px; margin: 10px 0;">
  <!-- Sunlight -->
  <circle cx="20" cy="20" r="15" fill="#fcd34d" filter="drop-shadow(0 0 10px #fcd34d)"/>
  <path d="M 35 35 L 70 70" fill="none" stroke="#fcd34d" stroke-width="2" stroke-dasharray="4,4"/>
  <!-- Watch glass -->
  <path d="M60 90 Q100 100 140 90" fill="none" stroke="#475569" stroke-width="2"/>
  <circle cx="90" cy="88" r="4" fill="#94a3b8"/> <!-- Grey silver -->
  <circle cx="100" cy="89" r="3" fill="#94a3b8"/>
  <circle cx="110" cy="88" r="4" fill="#94a3b8"/>
  <text x="100" y="115" text-anchor="middle" fill="#94a3b8" font-size="10">AgCl turns Grey (Ag)</text>
</svg>
<div class="activity-result">
  <strong>Observation:</strong> AgCl turns <strong>grey</strong> in sunlight as silver metal (Ag) is deposited.<br>
  <strong>Equation:</strong> 2AgCl(s) → 2Ag(s) + Cl₂(g)↑ [Sunlight hν]<br>
  <strong>Application:</strong> This reaction is used in <strong>black-and-white photography</strong>.
</div>
</div>
</div>`;

// Corrosion SVG
const corrosionSVG=`
<div class="diagram-section">
<h4>🔧 Corrosion vs Rancidity — Comparison</h4>
<div class="diagram-panel">
<svg viewBox="0 0 480 220" width="480" height="220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
<rect width="480" height="220" fill="#0a0a0f" rx="12"/>
<text x="240" y="25" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Corrosion vs Rancidity</text>
<!-- Corrosion -->
<rect x="15" y="40" width="210" height="165" rx="10" fill="#1a1010" stroke="#ef4444" stroke-width="1.5"/>
<text x="120" y="62" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="700">🦀 Corrosion</text>
<text x="120" y="80" text-anchor="middle" fill="#94a3b8" font-size="9">Affects: Metals</text>
<text x="120" y="96" text-anchor="middle" fill="#94a3b8" font-size="9">Cause: O₂ + moisture + acids</text>
<text x="120" y="112" text-anchor="middle" fill="#fca5a5" font-size="9">Iron → Fe₂O₃·xH₂O (rust)</text>
<text x="120" y="128" text-anchor="middle" fill="#fca5a5" font-size="9">Silver → Ag₂S (black tarnish)</text>
<text x="120" y="144" text-anchor="middle" fill="#fca5a5" font-size="9">Copper → CuCO₃ (green)</text>
<text x="120" y="163" text-anchor="middle" fill="#6b7280" font-size="8.5" font-weight="600">Prevention:</text>
<text x="120" y="177" text-anchor="middle" fill="#6b7280" font-size="8">Paint • Galvanise • Alloy • Electroplate</text>
<text x="120" y="193" text-anchor="middle" fill="#6b7280" font-size="8">Galvanising = coating Fe with Zinc</text>
<!-- Rancidity -->
<rect x="255" y="40" width="210" height="165" rx="10" fill="#1a1a0a" stroke="#f59e0b" stroke-width="1.5"/>
<text x="360" y="62" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">🥫 Rancidity</text>
<text x="360" y="80" text-anchor="middle" fill="#94a3b8" font-size="9">Affects: Fats &amp; Oils in food</text>
<text x="360" y="96" text-anchor="middle" fill="#94a3b8" font-size="9">Cause: Oxidation by O₂ in air</text>
<text x="360" y="112" text-anchor="middle" fill="#fde68a" font-size="9">Result: Bad smell &amp; taste</text>
<text x="360" y="128" text-anchor="middle" fill="#fde68a" font-size="9">Aldehydes &amp; ketones formed</text>
<text x="360" y="147" text-anchor="middle" fill="#6b7280" font-size="8.5" font-weight="600">Prevention:</text>
<text x="360" y="163" text-anchor="middle" fill="#6b7280" font-size="8">Antioxidants • N₂ flushing</text>
<text x="360" y="177" text-anchor="middle" fill="#6b7280" font-size="8">Refrigeration • Airtight containers</text>
<text x="360" y="193" text-anchor="middle" fill="#f59e0b" font-size="8">★ Chips bags: N₂ gas prevents rancidity</text>
</svg>
<div class="diagram-caption">Fig 2: Corrosion affects metals; Rancidity affects food fats/oils</div>
</div></div>`;

// Inject into sections
const eqBody = document.querySelector('#chemical-equation .topic-body');
if(eqBody) eqBody.insertAdjacentHTML('beforeend', balancingFlow);

const typesBody = document.querySelector('#types .topic-body');
if(typesBody) typesBody.insertAdjacentHTML('beforeend', reactionTypesSVG + chemActivities);

const redoxBody = document.querySelector('#redox .topic-body');
if(redoxBody) redoxBody.insertAdjacentHTML('beforeend', redoxFlow);

const corrBody = document.querySelector('#corrosion .topic-body');
if(corrBody) corrBody.insertAdjacentHTML('beforeend', corrosionSVG);

})();
