// ─── NAVBAR ───────────────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle) navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar') || document.querySelector('.navbar');
  if (nb) nb.style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
});

// ─── SMOOTH SCROLL ────────────────────────────────────────────────
window.scrollTo = function(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  document.querySelectorAll('.topic-nav-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
};

// ─── HERO PARTICLES ───────────────────────────────────────────────
const heroParticles = document.getElementById('heroParticles');
if (heroParticles) {
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute;
      width:${Math.random()*4+2}px;
      height:${Math.random()*4+2}px;
      background:rgba(139,92,246,${Math.random()*0.4+0.1});
      border-radius:50%;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: particleFloat ${Math.random()*10+8}s ease-in-out infinite;
      animation-delay:${Math.random()*5}s;
    `;
    heroParticles.appendChild(p);
  }
}

const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    0%,100% { transform: translateY(0) translateX(0); opacity:0.3; }
    50% { transform: translateY(-60px) translateX(20px); opacity:1; }
  }
`;
document.head.appendChild(particleStyle);

// ─── INTERSECTION OBSERVER (fade-in) ─────────────────────────────
const observerCfg = { threshold: 0.1 };
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; } });
}, observerCfg);

document.querySelectorAll('.chapter-card,.feature-card,.equation-card,.topic-section').forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});

// ─── QUIZ DATA ────────────────────────────────────────────────────
const allQuestions = [
  // ── LIFE PROCESSES ──
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Which of the following is the correct equation for photosynthesis?',
    options: [
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      '6O₂ + 6H₂O → C₆H₁₂O₆ + 6CO₂',
      'CO₂ + H₂O → C₆H₁₂O₆ + O₂'
    ],
    answer: 1,
    explanation: 'Photosynthesis uses CO₂ and H₂O with sunlight and chlorophyll to produce glucose (C₆H₁₂O₆) and O₂.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'The process of breakdown of glucose without oxygen is called:',
    options: ['Aerobic respiration','Fermentation','Anaerobic respiration','Glycolysis'],
    answer: 2,
    explanation: 'Anaerobic respiration occurs without oxygen. In yeast, it produces ethanol and CO₂; in muscles, it produces lactic acid.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'The functional unit of the kidney is called the:',
    options: ['Alveolus','Nephron','Neuron','Villus'],
    answer: 1,
    explanation: 'The nephron is the structural and functional unit of the kidney. Each kidney contains approximately 1 million nephrons.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Which enzyme in saliva begins the digestion of starch?',
    options: ['Pepsin','Trypsin','Salivary amylase','Lipase'],
    answer: 2,
    explanation: 'Salivary amylase (ptyalin) in saliva breaks down starch into maltose in the mouth.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Blood from the right ventricle goes to the:',
    options: ['Aorta','Lungs via pulmonary artery','Body via systemic artery','Left atrium directly'],
    answer: 1,
    explanation: 'The right ventricle pumps deoxygenated blood to the lungs via the pulmonary artery for oxygenation — this is pulmonary circulation.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Transpiration in plants helps in:',
    options: ['Photosynthesis only','Absorption of minerals','Upward movement of water (transpiration pull)','Production of food'],
    answer: 2,
    explanation: 'Transpiration creates a suction force (transpiration pull) that draws water upward through xylem from roots to leaves.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Lactic acid is produced during anaerobic respiration in:',
    options: ['Yeast cells','Liver cells','Muscle cells','Kidney cells'],
    answer: 2,
    explanation: 'During intense exercise, muscle cells respire anaerobically producing lactic acid, which accumulates and causes muscle cramps.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Which blood cells carry oxygen to body tissues?',
    options: ['WBC (White Blood Cells)','Platelets','RBC (Red Blood Cells)','Lymphocytes'],
    answer: 2,
    explanation: 'Red Blood Cells (RBCs) contain haemoglobin — a protein that binds to oxygen and transports it to all body tissues.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Bile is produced by which organ?',
    options: ['Pancreas','Stomach','Liver','Small intestine'],
    answer: 2,
    explanation: 'Bile is produced by the liver and stored in the gall bladder. It emulsifies fats (breaks large fat globules into smaller ones) for easier digestion.'
  },
  {
    chapter: 'life', tag: '🧬 Life Processes',
    question: 'Double circulation means blood passes through the heart:',
    options: ['Only once per cycle','Twice per cycle','Three times per cycle','It varies with activity'],
    answer: 1,
    explanation: 'In double circulation, blood passes through the heart twice per complete cycle — once for pulmonary (lung) circuit and once for systemic (body) circuit.'
  },

  // ── CHEMICAL REACTIONS ──
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Which of the following is a combination reaction?',
    options: [
      'CaCO₃ → CaO + CO₂',
      'Zn + CuSO₄ → ZnSO₄ + Cu',
      '2Mg + O₂ → 2MgO',
      'NaOH + HCl → NaCl + H₂O'
    ],
    answer: 2,
    explanation: '2Mg + O₂ → 2MgO is a combination reaction where two substances (Mg and O₂) combine to form a single product (MgO).'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Why are chips packets flushed with nitrogen gas?',
    options: [
      'To keep chips fresh with moisture',
      'To prevent rancidity by avoiding oxidation of oil',
      'To make the packet puff up for protection',
      'Nitrogen makes chips crispy'
    ],
    answer: 1,
    explanation: 'Nitrogen is an inert gas. It prevents the oxidation of oil in chips (rancidity), keeping them fresh for longer.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'In the reaction CuO + H₂ → Cu + H₂O, which substance is oxidized?',
    options: ['CuO','Cu','H₂','H₂O'],
    answer: 2,
    explanation: 'H₂ is oxidized (gains oxygen → becomes H₂O). CuO is reduced (loses oxygen → becomes Cu). H₂ is the reducing agent.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'The decomposition of AgCl by sunlight is an example of:',
    options: ['Thermal decomposition','Electrolytic decomposition','Photo decomposition','Chemical weathering'],
    answer: 2,
    explanation: '2AgCl(s) → 2Ag(s) + Cl₂(g) occurs in the presence of sunlight (hν), making it a photo decomposition reaction. Used in black-and-white photography.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Which is the correct balanced equation for the electrolysis of water?',
    options: [
      'H₂O → H₂ + O',
      '2H₂O → 2H₂ + O₂',
      'H₂O → 2H + O₂',
      '4H₂O → 4H₂ + 2O₂'
    ],
    answer: 1,
    explanation: '2H₂O → 2H₂ + O₂ is the balanced equation. Electric current decomposes water into hydrogen and oxygen gases.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'The chemical formula of rust is:',
    options: ['FeO','Fe₂O₃','Fe₂O₃·xH₂O','FeCl₃'],
    answer: 2,
    explanation: 'Rust is hydrated ferric oxide with the formula Fe₂O₃·xH₂O. It forms when iron reacts with oxygen in the presence of water/moisture.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Zn + CuSO₄ → ZnSO₄ + Cu. This is an example of:',
    options: ['Combination reaction','Decomposition reaction','Displacement reaction','Double displacement reaction'],
    answer: 2,
    explanation: 'This is a displacement reaction. Zinc (more reactive) displaces copper from copper sulphate solution. The solution turns colourless and copper is deposited.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Which reaction releases energy to the surroundings?',
    options: ['Endothermic reaction','Photosynthesis','Decomposition of CaCO₃','Exothermic reaction'],
    answer: 3,
    explanation: 'Exothermic reactions release heat energy to surroundings (e.g., burning, respiration, CaO + H₂O). Endothermic reactions absorb energy.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'What is the law on which balancing of equations is based?',
    options: [
      'Law of constant proportions',
      'Law of conservation of mass',
      'Law of multiple proportions',
      'Avogadro\'s law'
    ],
    answer: 1,
    explanation: 'Balancing chemical equations is based on the Law of Conservation of Mass — matter is neither created nor destroyed, so atoms on both sides must be equal.'
  },
  {
    chapter: 'chem', tag: '⚗️ Chemical Reactions',
    question: 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl. The ↓ symbol indicates:',
    options: ['A gas is evolved','A precipitate is formed','The reaction needs heat','The reaction is reversible'],
    answer: 1,
    explanation: '↓ indicates a precipitate — an insoluble solid that forms from a solution. BaSO₄ is a white insoluble precipitate formed in this double displacement reaction.'
  }
];

// ─── QUIZ ENGINE ──────────────────────────────────────────────────
let filteredQuestions = [...allQuestions];
let currentQ = 0;
let score     = 0;
let answered  = [];

function filterQuiz(type) {
  document.querySelectorAll('.topic-nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('filter' + type.charAt(0).toUpperCase() + type.slice(1))?.classList.add('active');
  filteredQuestions = type === 'all' ? [...allQuestions] : allQuestions.filter(q => q.chapter === type);
  restartQuiz();
}

function restartQuiz() {
  currentQ = 0; score = 0; answered = [];
  document.getElementById('quizCard').style.display    = 'block';
  document.getElementById('scoreDisplay2').style.display = 'none';
  document.getElementById('prevBtn').style.opacity     = '0.4';
  document.getElementById('prevBtn').style.pointerEvents = 'none';
  renderQuestion();
}

function renderQuestion() {
  if (!filteredQuestions.length) return;
  const q = filteredQuestions[currentQ];
  document.getElementById('qCurrent').textContent = currentQ + 1;
  document.getElementById('qTotal').textContent   = filteredQuestions.length;
  document.getElementById('progressFill').style.width = ((currentQ + 1) / filteredQuestions.length * 100) + '%';
  document.getElementById('questionChapterTag').textContent = q.tag;
  document.getElementById('questionText').textContent = q.question;

  const optDiv = document.getElementById('questionOptions');
  optDiv.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.id = `opt_${i}`;
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    if (answered[currentQ] !== undefined) {
      btn.onclick = null;
      if (i === q.answer) btn.classList.add('correct');
      else if (i === answered[currentQ]) btn.classList.add('wrong');
    }
    optDiv.appendChild(btn);
  });

  const fb = document.getElementById('quizFeedback');
  if (answered[currentQ] !== undefined) {
    const correct = answered[currentQ] === q.answer;
    fb.className = 'quiz-feedback show ' + (correct ? 'correct-fb' : 'wrong-fb');
    fb.innerHTML = (correct ? '✅ Correct! ' : '❌ Incorrect. ') + q.explanation;
  } else {
    fb.className = 'quiz-feedback';
    fb.innerHTML = '';
  }

  document.getElementById('nextBtn').style.display   = answered[currentQ] !== undefined && currentQ < filteredQuestions.length - 1 ? 'inline-flex' : 'none';
  document.getElementById('submitBtn').style.display = answered[currentQ] !== undefined && currentQ === filteredQuestions.length - 1 ? 'inline-flex' : 'none';
  document.getElementById('prevBtn').style.opacity   = currentQ > 0 ? '1' : '0.4';
  document.getElementById('prevBtn').style.pointerEvents = currentQ > 0 ? 'auto' : 'none';
  document.getElementById('scoreDisplay').textContent = score;
}

function selectAnswer(i) {
  if (answered[currentQ] !== undefined) return;
  const q = filteredQuestions[currentQ];
  answered[currentQ] = i;
  if (i === q.answer) score++;
  renderQuestion();
}

function nextQuestion() {
  if (currentQ < filteredQuestions.length - 1) { currentQ++; renderQuestion(); }
}

function prevQuestion() {
  if (currentQ > 0) { currentQ--; renderQuestion(); }
}

function submitQuiz() {
  document.getElementById('quizCard').style.display = 'none';
  const sd = document.getElementById('scoreDisplay2');
  sd.style.display = 'block';
  const pct = Math.round(score / filteredQuestions.length * 100);
  document.getElementById('finalScore').textContent = `${score}/${filteredQuestions.length}`;
  let msg = pct >= 90 ? '🏆 Outstanding! You are board exam ready!' :
            pct >= 70 ? '🌟 Great job! A little more revision and you\'ll ace it.' :
            pct >= 50 ? '📚 Good effort! Revise the chapter and try again.' :
                        '💪 Keep practising! Review the concepts and retry.';
  document.getElementById('scoreMessage').textContent = msg;
}

// Auto-start quiz on quiz page
if (document.getElementById('quizCard')) renderQuestion();
