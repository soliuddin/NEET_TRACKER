'use strict';

/* 🌸 Fluid, Zero-Lag PWA Splash Controller */
function hidePwaSplash(){
  const splash = document.getElementById('pwa-splash-screen');
  if (splash && !splash.classList.contains('fade-out')) {
    splash.classList.add('fade-out');
    setTimeout(() => { if (splash) splash.remove(); }, 380);
  }
}
if (document.readyState === 'complete') {
  setTimeout(hidePwaSplash, 800);
} else {
  window.addEventListener('load', () => setTimeout(hidePwaSplash, 800));
}
setTimeout(hidePwaSplash, 2200);

/* ============================= SYLLABUS DATA ============================= */
const SYLLABUS = {
  bio11: { label:'Class 11 Biology', icon:'🌱', short:'C11 Bio', units:[
    {title:'Diversity in the Living World', icon:'🌍', chapters:['The Living World','Biological Classification','Plant Kingdom','Animal Kingdom']},
    {title:'Structural Organisation in Animals and Plants', icon:'🌿', chapters:['Morphology of Flowering Plants','Anatomy of Flowering Plants','Structural Organisation in Animals']},
    {title:'Cell: Structure and Function', icon:'🦠', chapters:['Cell: The Unit of Life','Biomolecules','Cell Cycle and Cell Division']},
    {title:'Plant Physiology', icon:'☀️', chapters:['Photosynthesis in Higher Plants','Respiration in Plants','Plant Growth and Development']},
    {title:'Human Physiology', icon:'🫀', chapters:['Breathing and Exchange of Gases','Body Fluids and Circulation','Excretory Products and their Elimination','Locomotion and Movement','Neural Control and Coordination','Chemical Coordination and Integration']}
  ]},
  bio12: { label:'Class 12 Biology', icon:'🌺', short:'C12 Bio', units:[
    {title:'Reproduction', icon:'🌸', chapters:['Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health']},
    {title:'Genetics and Evolution', icon:'🧬', chapters:['Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution']},
    {title:'Biology and Human Welfare', icon:'💉', chapters:['Human Health and Disease','Microbes in Human Welfare']},
    {title:'Biotechnology', icon:'🧫', chapters:['Biotechnology: Principles and Processes','Biotechnology and its Applications']},
    {title:'Ecology', icon:'🦋', chapters:['Organisms and Populations','Ecosystem','Biodiversity and Conservation']}
  ]},
  phy11: { label:'Class 11 Physics', icon:'🌱', short:'C11 Phy', units:[
    {title:'Physical World and Measurement', icon:'📐', chapters:['Units and Measurements']},
    {title:'Kinematics', icon:'🏎️', chapters:['Motion in a Straight Line','Motion in a Plane']},
    {title:'Laws of Motion', icon:'🥊', chapters:['Laws of Motion']},
    {title:'Work, Energy and Power', icon:'⚙️', chapters:['Work, Energy and Power']},
    {title:'Motion of System of Particles and Rigid Body', icon:'🌀', chapters:['System of Particles and Rotational Motion']},
    {title:'Gravitation', icon:'🪐', chapters:['Gravitation']},
    {title:'Properties of Bulk Matter', icon:'🧊', chapters:['Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter']},
    {title:'Thermodynamics', icon:'🔥', chapters:['Thermodynamics']},
    {title:'Behaviour of Perfect Gas and Kinetic Theory', icon:'💨', chapters:['Kinetic Theory']},
    {title:'Oscillations and Waves', icon:'🌊', chapters:['Oscillations','Waves']}
  ]},
  phy12: { label:'Class 12 Physics', icon:'🌺', short:'C12 Phy', units:[
    {title:'Electrostatics', icon:'⚡', chapters:['Electric Charges and Fields','Electrostatic Potential and Capacitance']},
    {title:'Current Electricity', icon:'🔌', chapters:['Current Electricity']},
    {title:'Magnetic Effects of Current and Magnetism', icon:'🧲', chapters:['Moving Charges and Magnetism','Magnetism and Matter']},
    {title:'Electromagnetic Induction and Alternating Currents', icon:'🔄', chapters:['Electromagnetic Induction','Alternating Current']},
    {title:'Electromagnetic Waves', icon:'📡', chapters:['Electromagnetic Waves']},
    {title:'Optics', icon:'🔭', chapters:['Ray Optics and Optical Instruments','Wave Optics']},
    {title:'Dual Nature of Radiation and Matter', icon:'💠', chapters:['Dual Nature of Radiation and Matter']},
    {title:'Atoms and Nuclei', icon:'⚛️', chapters:['Atoms','Nuclei']},
    {title:'Electronic Devices', icon:'💻', chapters:['Semiconductor Electronics']}
  ]},
  chem11: { label:'Class 11 Chemistry', icon:'🌱', short:'C11 Chem', units:[
    {title:'Some Basic Concepts of Chemistry', icon:'⚗️', chapters:['Some Basic Concepts of Chemistry']},
    {title:'Structure of Atom', icon:'⚛️', chapters:['Structure of Atom']},
    {title:'Classification of Elements and Periodicity in Properties', icon:'📊', chapters:['Classification of Elements and Periodicity in Properties']},
    {title:'Chemical Bonding and Molecular Structure', icon:'🔗', chapters:['Chemical Bonding and Molecular Structure']},
    {title:'States of Matter', icon:'💨', chapters:['States of Matter: Gases and Liquids']},
    {title:'Thermodynamics', icon:'🔥', chapters:['Thermodynamics']},
    {title:'Equilibrium', icon:'⚖️', chapters:['Equilibrium']},
    {title:'Redox Reactions', icon:'🔋', chapters:['Redox Reactions']},
    {title:'Organic Chemistry', icon:'🧪', chapters:['Organic Chemistry: Basic Principles and Techniques','Hydrocarbons']}
  ]},
  chem12: { label:'Class 12 Chemistry', icon:'🌺', short:'C12 Chem', units:[
    {title:'Solutions', icon:'💧', chapters:['Solutions']},
    {title:'Electrochemistry', icon:'⚡', chapters:['Electrochemistry']},
    {title:'Chemical Kinetics', icon:'⏱️', chapters:['Chemical Kinetics']},
    {title:'The d- and f-Block Elements', icon:'🧱', chapters:['The d- and f-Block Elements']},
    {title:'Coordination Compounds', icon:'💠', chapters:['Coordination Compounds']},
    {title:'Haloalkanes and Haloareres', icon:'🧪', chapters:['Haloalkanes and Haloarenes']},
    {title:'Alcohols, Phenols and Ethers', icon:'🍷', chapters:['Alcohols, Phenols and Ethers']},
    {title:'Aldehydes, Ketones and Carboxylic Acids', icon:'🍋', chapters:['Aldehydes, Ketones and Carboxylic Acids']},
    {title:'Amines', icon:'🧬', chapters:['Amines']},
    {title:'Biomolecules', icon:'🍬', chapters:['Biomolecules']}
  ]}
};

const CAL_SVG = '<svg class="cal-mini-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>';

function sanitizeInputStatic(str){
  return String(str).replace(/[&<>'"]/g, tag => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[tag] || tag));
}

function chapterCount(subj){ return subj.units.reduce((a,u)=>a+u.chapters.length,0); }
function unitCount(subj){ return subj.units.length; }

function buildTableRows(subjKey, subj){
  let rows = '';
  let chNo = 0;
  subj.units.forEach((unit, uIdx) => {
    rows += `<section class="glass-card">
      <div class="unit-header"><div class="unit-icon">${unit.icon}</div><div><h2 class="unit-title">UNIT ${uIdx+1} : ${unit.title}</h2></div></div>
      <div class="table-responsive"><table>
      <thead><tr><th scope="col">Done</th><th scope="col">Ch.</th><th scope="col">Chapter Name</th><th scope="col">Target Date</th><th scope="col">Rev 1</th><th scope="col">Rev 2</th></tr></thead><tbody>`;
    unit.chapters.forEach(chName => {
      chNo++;
      const base = `${subjKey}-ch${chNo}`;
      const safeName = sanitizeInputStatic(chName);
      rows += `<tr>
        <td><input type="checkbox" id="${base}-status" data-progress="${subjKey}" aria-label="Mark '${safeName}' as completed"></td>
        <td>${chNo}</td>
        <td class="chapter-name" id="${base}-label">${chName}</td>
        <td><button type="button" class="date-badge-btn" id="${base}-date" data-date-btn aria-label="Set target date for ${safeName}">${CAL_SVG}<span class="date-text-val">Set Date</span></button></td>
        <td><input type="checkbox" id="${base}-rev1" aria-label="Mark first revision of '${safeName}' as done"></td>
        <td><input type="checkbox" id="${base}-rev2" aria-label="Mark second revision of '${safeName}' as done"></td>
      </tr>`;
    });
    rows += `</tbody></table></div></section>`;
  });
  return rows;
}

function renderSubjectViews(){
  const host = document.getElementById('subject-views');
  let html = '';
  Object.keys(SYLLABUS).forEach(key => {
    const subj = SYLLABUS[key];
    html += `<div id="view-${key}" class="view-panel">
      <div class="subject-top-nav">
        <h2>${subj.icon==='🌱'?'🌱':'🌺'} ${subj.label} · ${unitCount(subj)} Units (${chapterCount(subj)} Chapters)</h2>
        <div class="subject-progress-wrap"><div class="progress-track"><div class="progress-fill" id="progress-${key}"></div></div><div class="progress-label" id="progress-label-${key}">0% complete</div></div>
        <button class="btn btn-secondary" onclick="showOnlyView('view-home')">🏠 Back to Hub</button>
      </div>
      ${buildTableRows(key, subj)}
    </div>`;
  });
  host.innerHTML = html;
}

function renderHubGrid(){
  const grid = document.getElementById('hub-grid');
  const groups = [
    { title:'Biology', icon:'🧬', desc:'Botany + Zoology (360 Marks)', keys:['bio11','bio12'] },
    { title:'Physics', icon:'⚡', desc:'Mechanics to Modern Physics (180 Marks)', keys:['phy11','phy12'] },
    { title:'Chemistry', icon:'🧪', desc:'Physical, Inorganic &amp; Organic (180 Marks)', keys:['chem11','chem12'] }
  ];
  grid.innerHTML = groups.map(g => `
    <div class="hub-card">
      <div class="hub-card-header">
        <div class="hub-card-icon">${g.icon}</div>
        <div><div class="hub-card-title">${g.title}</div><div class="hub-card-desc">${g.desc}</div></div>
      </div>
      <p style="font-size:.84rem;color:var(--bio-subtext);">${g.keys.map(k=>`${SYLLABUS[k].short}: ${unitCount(SYLLABUS[k])}U / ${chapterCount(SYLLABUS[k])}Ch`).join(' &nbsp;|&nbsp; ')}</p>
      <div class="progress-track"><div class="progress-fill" id="hub-progress-${g.title}"></div></div>
      <div class="hub-card-actions">
        ${g.keys.map(k=>`<button class="btn-hub" onclick="showOnlyView('view-${k}')">${SYLLABUS[k].icon} ${SYLLABUS[k].short}</button>`).join('')}
      </div>
    </div>`).join('');
}

function renderFooterGrid(){
  const host = document.getElementById('footer-main-grid');
  const cols = [
    { title:'🧬 Biology', badge:'360M', links:[['bio11','Class 11 Biology'],['bio12','Class 12 Biology']] },
    { title:'⚡ Physics', badge:'180M', links:[['phy11','Class 11 Physics'],['phy12','Class 12 Physics']] },
    { title:'🧪 Chemistry', badge:'180M', links:[['chem11','Class 11 Chemistry'],['chem12','Class 12 Chemistry']] }
  ];
  let html = cols.map(c => `
    <div class="footer-column">
      <h4>${c.title} <span class="footer-badge">${c.badge}</span></h4>
      <ul>${c.links.map(([k,label])=>`<li><button type="button" class="link-btn" onclick="showOnlyView('view-${k}')">${SYLLABUS[k].icon} ${label}</button></li>`).join('')}</ul>
    </div>`).join('');
  html += `<div class="footer-column">
      <h4>📚 Aspirant Dashboard</h4>
      <ul>
        <li><button type="button" class="link-btn" onclick="showOnlyView('view-home')">🏠 Home Hub</button></li>
        <li><button type="button" class="link-btn" onclick="openNotesModal()">💌 Formula &amp; Mnemonic Notes</button></li>
        <li><button type="button" class="link-btn" onclick="document.getElementById('btn-open-fullscreen-timer').click()">📺 Focus Sprint Fullscreen</button></li>
        <li style="color:#34d399;font-size:.8rem;font-weight:700;margin-top:2px;">● Local Auto-Save: Active (Offline Ready)</li>
      </ul>
    </div>`;
  host.innerHTML = html;
}

renderSubjectViews();
renderHubGrid();
renderFooterGrid();

/* ============================= PROGRESS TRACKING ============================= */
function refreshAllProgress(){
  const groupMap = { Biology:['bio11','bio12'], Physics:['phy11','phy12'], Chemistry:['chem11','chem12'] };
  Object.keys(SYLLABUS).forEach(key => {
    const boxes = document.querySelectorAll(`input[data-progress="${key}"]`);
    const total = boxes.length;
    const done = Array.from(boxes).filter(b=>b.checked).length;
    const pct = total ? Math.round((done/total)*100) : 0;
    const fill = document.getElementById(`progress-${key}`);
    const label = document.getElementById(`progress-label-${key}`);
    if (fill) fill.style.width = pct + '%';
    if (label) label.innerText = `${pct}% complete (${done}/${total} chapters)`;
  });
  Object.keys(groupMap).forEach(title => {
    const keys = groupMap[title];
    let total = 0, done = 0;
    keys.forEach(k => {
      const boxes = document.querySelectorAll(`input[data-progress="${k}"]`);
      total += boxes.length;
      done += Array.from(boxes).filter(b=>b.checked).length;
    });
    const pct = total ? Math.round((done/total)*100) : 0;
    const fill = document.getElementById(`hub-progress-${title}`);
    if (fill) fill.style.width = pct + '%';
  });
}

/* ⬆️ Back-to-top */
const backToTopBtn = document.getElementById('btn-back-to-top');
window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('show', window.scrollY > 280);
}, { passive:true });
function scrollToTop(){ window.scrollTo({ top:0, behavior:'smooth' }); }

/* 🌟 Rotating quotes */
const motivationalQuotes = [
  { text:"Small daily improvements over time lead to stunning results.", author:"Robin Sharma" },
  { text:"The future belongs to those who believe in the beauty of their dreams.", author:"Eleanor Roosevelt" },
  { text:"Success is not final, failure is not fatal: it is the courage to continue that counts.", author:"Winston Churchill" },
  { text:"Discipline is choosing between what you want now and what you want most.", author:"Abraham Lincoln" },
  { text:"The harder you work for something, the greater you will feel when you achieve it.", author:"Unknown" }
];
let currentQuoteIdx = 0;
function rotateMotivationalQuote(){
  const t = document.getElementById('quote-text'), a = document.getElementById('quote-author');
  if (!t || !a) return;
  t.style.opacity = '0';
  setTimeout(() => {
    currentQuoteIdx = (currentQuoteIdx+1) % motivationalQuotes.length;
    t.innerText = `"${motivationalQuotes[currentQuoteIdx].text}"`;
    a.innerText = `— ${motivationalQuotes[currentQuoteIdx].author}`;
    t.style.opacity = '1';
  }, 300);
}
setInterval(rotateMotivationalQuote, 10000);

/* 🌟 Custom Notes Hub */
function openNotesModal(){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Notes are private to the tracker owner.', 'info');
    return;
  }
  renderCustomNotes();
  document.getElementById('custom-notes-modal').classList.add('active');
  document.documentElement.classList.add('no-scroll');
  document.body.classList.add('no-scroll');
}
function closeNotesModal(){
  document.getElementById('custom-notes-modal').classList.remove('active');
  document.documentElement.classList.remove('no-scroll');
  document.body.classList.remove('no-scroll');
}
function saveNewCustomNote(){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Read-only view — only the tracker owner can add notes.', 'info');
    return;
  }
  const noteInput = document.getElementById('new-note-text');
  const text = noteInput.value.trim();
  if (!text){ showCustomMessage('Please enter text for your note.', 'error'); return; }
  const notes = JSON.parse(localStorage.getItem('neet_custom_saved_notes') || '[]');
  const now = new Date();
  const timeStr = `${pad2(now.getDate())}/${pad2(now.getMonth()+1)}/${now.getFullYear()} ${now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
  notes.unshift({ id:'note_'+Date.now(), text:sanitizeInput(text), time:timeStr });
  localStorage.setItem('neet_custom_saved_notes', JSON.stringify(notes));
  noteInput.value = '';
  renderCustomNotes();
  showCustomMessage('Note card saved! 🌸', 'success');
  scheduleCloudPush(true);
}
function deleteCustomNote(noteId){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Read-only view — only the tracker owner can delete notes.', 'info');
    return;
  }
  let notes = JSON.parse(localStorage.getItem('neet_custom_saved_notes') || '[]');
  notes = notes.filter(n => n.id !== noteId);
  localStorage.setItem('neet_custom_saved_notes', JSON.stringify(notes));
  renderCustomNotes();
  showCustomMessage('Note card removed.', 'info');
  scheduleCloudPush(true);
}
function renderCustomNotes(){
  const container = document.getElementById('notes-grid-container');
  const notes = JSON.parse(localStorage.getItem('neet_custom_saved_notes') || '[]');
  if (!notes.length){
    container.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:26px;">No saved notes yet. Write one above! 📝</div>';
    return;
  }
  container.innerHTML = notes.map(note => `
    <div class="note-card">
      <div class="note-card-text">${note.text}</div>
      <div class="note-card-footer">
        <span class="note-card-time">${note.time}</span>
        <button class="note-del-btn" onclick="deleteCustomNote('${note.id}')">🗑️ Delete</button>
      </div>
    </div>`).join('');
}

/* 📊 Mock Test Score Tracker */
function openMockTestModal(){
  renderMockTests();
  document.getElementById('mock-test-modal').classList.add('active');
  document.documentElement.classList.add('no-scroll');
  document.body.classList.add('no-scroll');
}
function closeMockTestModal(){
  document.getElementById('mock-test-modal').classList.remove('active');
  document.documentElement.classList.remove('no-scroll');
  document.body.classList.remove('no-scroll');
}
function getMockTests(){
  try { return JSON.parse(localStorage.getItem('neet_mock_test_scores') || '[]'); }
  catch(e){ return []; }
}
function saveMockTest(){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Read-only view — only the tracker owner can log scores.', 'info');
    return;
  }
  const name = document.getElementById('mt-name').value.trim();
  const date = document.getElementById('mt-date').value.trim();
  const phy = Math.max(0, Math.min(180, parseInt(document.getElementById('mt-phy').value,10) || 0));
  const chem = Math.max(0, Math.min(180, parseInt(document.getElementById('mt-chem').value,10) || 0));
  const bio = Math.max(0, Math.min(360, parseInt(document.getElementById('mt-bio').value,10) || 0));
  if (!name){ showCustomMessage('Please enter a test name.', 'error'); return; }
  const total = phy + chem + bio;
  const tests = getMockTests();
  tests.unshift({
    id: 'mt_' + Date.now(),
    name: sanitizeInput(name),
    date: sanitizeInput(date) || new Date().toLocaleDateString('en-GB'),
    phy, chem, bio, total
  });
  localStorage.setItem('neet_mock_test_scores', JSON.stringify(tests));
  ['mt-name','mt-date','mt-phy','mt-chem','mt-bio'].forEach(id => document.getElementById(id).value = '');
  renderMockTests();
  showCustomMessage('Test score saved! 📊', 'success');
  scheduleCloudPush(true);
}
function deleteMockTest(id){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Read-only view — only the tracker owner can delete entries.', 'info');
    return;
  }
  let tests = getMockTests().filter(t => t.id !== id);
  localStorage.setItem('neet_mock_test_scores', JSON.stringify(tests));
  renderMockTests();
  showCustomMessage('Test entry removed.', 'info');
  scheduleCloudPush(true);
}
function renderMockTests(){
  const container = document.getElementById('mock-test-grid-container');
  const label = document.getElementById('mock-test-avg-label');
  const statsBar = document.getElementById('mock-test-stats-bar');
  const tests = getMockTests();
  if (!tests.length){
    container.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:26px;">No tests logged yet. Add your first score above! 📝</div>';
    label.innerText = 'Log every full-length test to track your NEET trend.';
    if (statsBar) statsBar.style.display = 'none';
    return;
  }
  const avg = Math.round(tests.reduce((a,t)=>a+t.total,0) / tests.length);
  const best = Math.max(...tests.map(t=>t.total));
  const latest = tests[0].total;
  label.innerText = `${tests.length} tests logged · Average ${avg}/720 · Best ${best}/720`;
  if (statsBar){
    statsBar.style.display = 'grid';
    statsBar.innerHTML = `
      <div class="mt-stat-item"><div class="mt-stat-value">${tests.length}</div><div class="mt-stat-label">Tests Logged</div></div>
      <div class="mt-stat-item"><div class="mt-stat-value">${avg}</div><div class="mt-stat-label">Average /720</div></div>
      <div class="mt-stat-item"><div class="mt-stat-value">${best}</div><div class="mt-stat-label">Best /720</div></div>
      <div class="mt-stat-item"><div class="mt-stat-value">${latest}</div><div class="mt-stat-label">Latest /720</div></div>
    `;
  }
  container.innerHTML = tests.map(t => {
    const pct = Math.round((t.total/720)*100);
    let grade = 'grade-low';
    if (pct >= 80) grade = 'grade-great';
    else if (pct >= 65) grade = 'grade-good';
    else if (pct >= 45) grade = 'grade-avg';
    const phyPct = Math.round((t.phy/180)*100);
    const chemPct = Math.round((t.chem/180)*100);
    const bioPct = Math.round((t.bio/360)*100);
    return `
    <div class="mt-score-card">
      <div class="mt-score-card-top">
        <div>
          <div class="mt-score-name">${t.name}</div>
          <div class="mt-score-date">🗓️ ${t.date}</div>
        </div>
        <div class="mt-score-badge ${grade}">${t.total}/720</div>
      </div>
      <div class="mt-subject-rows">
        <div class="mt-subject-row">
          <span class="mt-subject-tag">PHY</span>
          <div class="mt-subject-track"><div class="mt-subject-fill phy" style="width:${phyPct}%;"></div></div>
          <span class="mt-subject-val">${t.phy}/180</span>
        </div>
        <div class="mt-subject-row">
          <span class="mt-subject-tag">CHEM</span>
          <div class="mt-subject-track"><div class="mt-subject-fill chem" style="width:${chemPct}%;"></div></div>
          <span class="mt-subject-val">${t.chem}/180</span>
        </div>
        <div class="mt-subject-row">
          <span class="mt-subject-tag">BIO</span>
          <div class="mt-subject-track"><div class="mt-subject-fill bio" style="width:${bioPct}%;"></div></div>
          <span class="mt-subject-val">${t.bio}/360</span>
        </div>
      </div>
      <div class="note-card-footer">
        <span class="note-card-time">${pct}% score</span>
        <button class="note-del-btn" onclick="deleteMockTest('${t.id}')">🗑️ Delete</button>
      </div>
    </div>`;
  }).join('');
}

/* 🔥 Study Streak Tracker */
function openStreakModal(){
  computeStreakStats();
  document.getElementById('streak-modal').classList.add('active');
  document.documentElement.classList.add('no-scroll');
  document.body.classList.add('no-scroll');
}
function closeStreakModal(){
  document.getElementById('streak-modal').classList.remove('active');
  document.documentElement.classList.remove('no-scroll');
  document.body.classList.remove('no-scroll');
}
function getStreakDates(){
  try { return JSON.parse(localStorage.getItem('neet_streak_dates') || '[]'); }
  catch(e){ return []; }
}
function dateKey(d){ return `${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()}`; }
function markTodayStudied(){
  if (document.body.classList.contains('sync-viewer-mode')){
    showCustomMessage('Read-only view — only the tracker owner can log study days.', 'info');
    return;
  }
  const dates = getStreakDates();
  const today = dateKey(new Date());
  if (!dates.includes(today)){
    dates.push(today);
    localStorage.setItem('neet_streak_dates', JSON.stringify(dates));
    showCustomMessage("Today's study logged! Keep the streak alive 🔥", 'success');
    scheduleCloudPush();
  } else {
    showCustomMessage('Already marked for today ✨', 'info');
  }
  computeStreakStats();
}
function computeStreakStats(){
  const stats = computeStreakStatsInternal();
  const curEl = document.getElementById('streak-current-label');
  const bestEl = document.getElementById('streak-best-label');
  const totEl = document.getElementById('streak-total-label');
  if (curEl) curEl.innerText = `Current streak: ${stats.current} day${stats.current===1?'':'s'} 🔥`;
  if (bestEl) bestEl.innerText = `Best streak: ${stats.best} day${stats.best===1?'':'s'}`;
  if (totEl) totEl.innerText = `Total days logged: ${stats.total}`;
  const dates = new Set(getStreakDates());
  const row = document.getElementById('streak-week-row');
  if (!row) return;
  let cells = '';
  for (let i=6;i>=0;i--){
    const d = new Date();
    d.setDate(d.getDate()-i);
    const done = dates.has(dateKey(d));
    cells += `<div title="${dateKey(d)}" style="width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:.9rem;background:${done?'var(--btn-primary-grad)':'rgba(255,255,255,.06)'};border:1.5px solid ${done?'var(--bio-accent)':'var(--glass-border)'};">${done?'🔥':''}</div>`;
  }
  row.innerHTML = cells;
}
function computeStreakStatsInternal(){
  const dates = new Set(getStreakDates());
  let current = 0;
  const cursor = new Date();
  if (!dates.has(dateKey(cursor))) cursor.setDate(cursor.getDate()-1);
  while (dates.has(dateKey(cursor))){
    current++;
    cursor.setDate(cursor.getDate()-1);
  }
  const sorted = Array.from(dates).map(s => {
    const [d,m,y] = s.split('/').map(Number);
    return new Date(y, m-1, d);
  }).sort((a,b)=>a-b);
  let best = 0, run = 0, prev = null;
  sorted.forEach(d => {
    if (prev && (d - prev) === 86400000) run++;
    else run = 1;
    if (run > best) best = run;
    prev = d;
  });
  return { current, best, total: dates.size };
}

/* 📅 Universal calendar */
let activeDateElementId = null;
let calViewDate = new Date();
const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-date-btn]');
  if (btn) openCustomCalendar(btn.id);
});

function openCustomCalendar(elementId){
  activeDateElementId = elementId;
  const currentVal = localStorage.getItem(elementId) || '';
  if (currentVal && currentVal.length === 10){
    const parts = currentVal.split('/');
    if (parts.length === 3) calViewDate = new Date(parseInt(parts[2],10), parseInt(parts[1],10)-1, parseInt(parts[0],10));
  } else {
    calViewDate = new Date();
  }
  renderCalendarGrid();
  document.getElementById('custom-calendar-modal').classList.add('active');
}
function closeCustomCalendar(){
  document.getElementById('custom-calendar-modal').classList.remove('active');
  activeDateElementId = null;
}
function renderCalendarGrid(){
  const year = calViewDate.getFullYear(), month = calViewDate.getMonth();
  document.getElementById('cal-month-year-label').innerText = `${monthNames[month]} ${year}`;
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month+1, 0).getDate();
  const currentVal = activeDateElementId ? (localStorage.getItem(activeDateElementId) || '') : '';
  const today = new Date();
  const todayStr = `${pad2(today.getDate())}/${pad2(today.getMonth()+1)}/${today.getFullYear()}`;
  const grid = document.getElementById('cal-dates-grid');
  grid.innerHTML = '';
  for (let i=0;i<firstDayIndex;i++){
    const cell = document.createElement('div');
    cell.className = 'cal-date-cell empty';
    grid.appendChild(cell);
  }
  for (let d=1; d<=totalDays; d++){
    const cell = document.createElement('div');
    cell.className = 'cal-date-cell';
    cell.innerText = d;
    const formatted = `${pad2(d)}/${pad2(month+1)}/${year}`;
    if (formatted === currentVal) cell.classList.add('selected');
    if (formatted === todayStr) cell.classList.add('today');
    cell.addEventListener('click', () => selectCalendarDate(formatted));
    grid.appendChild(cell);
  }
}
function selectCalendarDate(formattedDate){
  if (!activeDateElementId) return;
  const btn = document.getElementById(activeDateElementId);
  if (btn){
    const textSpan = btn.querySelector('.date-text-val');
    if (textSpan) textSpan.innerText = formattedDate;
  }
  localStorage.setItem(activeDateElementId, formattedDate);
  showCustomMessage(`Date set to ${formattedDate} 🌸`, 'success');
  closeCustomCalendar();
  persistDateToCloud(activeDateElementId, formattedDate);
}
function setCalendarToday(){
  const today = new Date();
  selectCalendarDate(`${pad2(today.getDate())}/${pad2(today.getMonth()+1)}/${today.getFullYear()}`);
}
function clearActiveDate(){
  if (!activeDateElementId) return;
  const btn = document.getElementById(activeDateElementId);
  if (btn){
    const textSpan = btn.querySelector('.date-text-val');
    if (textSpan) textSpan.innerText = 'Set Date';
  }
  localStorage.removeItem(activeDateElementId);
  showCustomMessage('Date cleared.', 'info');
  closeCustomCalendar();
  persistDateToCloud(activeDateElementId, '');
}
document.getElementById('cal-prev-month').addEventListener('click', () => { calViewDate.setMonth(calViewDate.getMonth()-1); renderCalendarGrid(); });
document.getElementById('cal-next-month').addEventListener('click', () => { calViewDate.setMonth(calViewDate.getMonth()+1); renderCalendarGrid(); });

/* 🎨 Themes */
const globalThemes = [
  { className:'', name:'Sakura Dream' }, { className:'theme-cyber-lilac', name:'Cyber Lilac' },
  { className:'theme-midnight-amethyst', name:'Midnight Amethyst' }, { className:'theme-neon-candy', name:'Neon Candy' },
  { className:'theme-mint-emerald', name:'Mint Emerald' }, { className:'theme-celestial-rose', name:'Celestial Rose' },
  { className:'theme-nordic-twilight', name:'Nordic Twilight' }, { className:'theme-sunset-coral', name:'Sunset Coral' },
  { className:'theme-lavender-velvet', name:'Lavender Velvet' }, { className:'theme-emerald-forest', name:'Emerald Forest' },
  { className:'theme-solar-amber', name:'Solar Amber' }, { className:'theme-electric-berry', name:'Electric Berry' }
];
let currentGlobalThemeIdx = 0;
function cycleGlobalTheme(){
  currentGlobalThemeIdx = (currentGlobalThemeIdx+1) % globalThemes.length;
  applyThemeByIndex(currentGlobalThemeIdx);
  localStorage.setItem('neet_active_theme_idx', currentGlobalThemeIdx);
  showCustomMessage(`Theme set to ${globalThemes[currentGlobalThemeIdx].name} ✨`, 'info');
  scheduleCloudPush(true);
}
function applyThemeByIndex(idx){
  globalThemes.forEach(t => { if (t.className) document.body.classList.remove(t.className); });
  if (globalThemes[idx].className) document.body.classList.add(globalThemes[idx].className);
}

/* ⏰ Live clock + countdown */
const targetNeetDate = new Date('May 2, 2027 14:00:00').getTime();
function updateLiveClockAndCountdown(){
  const now = new Date();
  let hours = now.getHours();
  const minutes = pad2(now.getMinutes()), seconds = pad2(now.getSeconds());
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12; hours = hours ? pad2(hours) : '12';
  const clockEl = document.getElementById('live-clock-time');
  if (clockEl) clockEl.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
  const dateEl = document.getElementById('live-clock-date');
  if (dateEl) dateEl.innerText = now.toLocaleDateString(undefined, { weekday:'short', year:'numeric', month:'short', day:'numeric' });
  const distance = targetNeetDate - now.getTime();

  let months = 0, days = 0, hrs = 0, mins = 0, secs = 0;
  if (distance > 0){
    const target = new Date(targetNeetDate);
    months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
    let cursor = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());
    if (cursor.getTime() > target.getTime()){
      months--;
      cursor = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());
    }
    const remainderMs = target.getTime() - cursor.getTime();
    days = Math.floor(remainderMs / 86400000);
    hrs = Math.floor((remainderMs % 86400000) / 3600000);
    mins = Math.floor((remainderMs % 3600000) / 60000);
    secs = Math.floor((remainderMs % 60000) / 1000);
  }
  document.getElementById('cd-months').innerText = distance > 0 ? months : '00';
  document.getElementById('cd-days').innerText = distance > 0 ? days : '00';
  document.getElementById('cd-hours').innerText = distance > 0 ? pad2(hrs) : '00';
  document.getElementById('cd-mins').innerText = distance > 0 ? pad2(mins) : '00';
  document.getElementById('cd-secs').innerText = distance > 0 ? pad2(secs) : '00';
}
setInterval(updateLiveClockAndCountdown, 1000);
updateLiveClockAndCountdown();

/* 🚀 View switcher */
function showOnlyView(viewId){
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active-view'));
  const target = document.getElementById(viewId);
  if (target){
    target.classList.add('active-view');
    if (viewId === 'view-home') window.scrollTo({ top:0, behavior:'smooth' });
    else {
      const navbar = document.querySelector('.app-top-navbar');
      const navHeight = navbar ? navbar.offsetHeight : 70;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 12;
      window.scrollTo({ top:Math.max(0, targetPos), behavior:'smooth' });
    }
  }
}

function pad2(num){ return String(num).padStart(2,'0'); }
function sanitizeInput(str){
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>'"]/g, tag => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[tag] || tag));
}

/* 🔔 Melodic ringtone */
let audioCtx = null, alarmInterval = null, isAlarmRinging = false, alarmRingCount = 0;
const ALARM_PEAK_VOLUME = 0.35;
const ALARM_FADE_IN_RINGS = 9;
function playMelodicRingtone(){
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const notes = [1046.50, 1318.51, 1567.98, 2093.00];
    alarmRingCount++;
    const rampProgress = Math.min(alarmRingCount / ALARM_FADE_IN_RINGS, 1);
    const ringVolume = ALARM_PEAK_VOLUME * (0.06 + 0.94 * rampProgress);
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx*0.1);
      gain.gain.setValueAtTime(0, now + idx*0.1);
      gain.gain.linearRampToValueAtTime(ringVolume, now + idx*0.1 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx*0.1 + 0.4);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now + idx*0.1); osc.stop(now + idx*0.1 + 0.45);
    });
  } catch(e){}
}
function startAlarmRingtone(){
  if (isAlarmRinging) return;
  isAlarmRinging = true;
  alarmRingCount = 0;
  playMelodicRingtone();
  alarmInterval = setInterval(playMelodicRingtone, 1200);
  document.getElementById('btn-start-target-timer').style.display = 'none';
  document.getElementById('btn-pause-target-timer').style.display = 'none';
  document.getElementById('btn-alarm-stop-target').style.display = 'inline-flex';
  document.getElementById('btn-fs-toggle').style.display = 'none';
  document.getElementById('btn-fs-pause').style.display = 'none';
  document.getElementById('btn-fs-alarm-stop').style.display = 'inline-flex';
}
function stopAlarmRingtone(){
  if (!isAlarmRinging) return;
  clearInterval(alarmInterval); alarmInterval = null; isAlarmRinging = false; alarmRingCount = 0;
  document.getElementById('btn-alarm-stop-target').style.display = 'none';
  document.getElementById('btn-start-target-timer').style.display = 'inline-flex';
  document.getElementById('btn-start-target-timer').innerText = '▶️ Start';
  document.getElementById('btn-fs-alarm-stop').style.display = 'none';
  document.getElementById('btn-fs-toggle').style.display = 'inline-flex';
  document.getElementById('btn-fs-toggle').innerText = '▶️ Start Session';
  document.getElementById('btn-fs-pause').style.display = 'none';
  globalTimeRemaining = savedInitialSeconds > 0 ? savedInitialSeconds : getInputsTotalSeconds();
  syncAllTimerDisplays();
  showCustomMessage('Alarm stopped.', 'info');
}

/* 📱 Fullscreen controls */
let wakeLock = null;
async function requestWakeLock(){
  if ('wakeLock' in navigator){ try { wakeLock = await navigator.wakeLock.request('screen'); } catch(e){} }
}
function releaseWakeLock(){ if (wakeLock){ wakeLock.release().then(()=>{ wakeLock = null; }).catch(()=>{}); } }

async function enterTrueFullscreenAndLandscape(){
  const el = document.documentElement;
  try {
    if (el.requestFullscreen) await el.requestFullscreen();
    else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
  } catch(e){}
  if (screen.orientation && screen.orientation.lock){
    try { await screen.orientation.lock('landscape'); }
    catch(e){ try { await screen.orientation.lock('landscape-primary'); } catch(err){} }
  }
}
function exitTrueFullscreenAndLandscape(){
  if (screen.orientation && screen.orientation.unlock){ try { screen.orientation.unlock(); } catch(e){} }
  try {
    if (document.exitFullscreen && document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    else if (document.webkitExitFullscreen && document.webkitExitFullscreen) document.webkitExitFullscreen();
  } catch(e){}
}

function getFullscreenTimerFitPadding(modal){
  const smallerDim = Math.min(window.innerWidth, window.innerHeight);
  let padPct;
  if (smallerDim <= 480) padPct = 0.07;
  else if (smallerDim <= 1024) padPct = 0.11;
  else padPct = 0.04;
  return Math.round(Math.min(modal.clientWidth, modal.clientHeight) * padPct);
}

function applyFullscreenOverlayGeometry(){
  const modal = document.getElementById('fullscreen-timer-modal');
  if (!modal || !modal.classList.contains('active')) return;

  const vv = window.visualViewport;
  const vw = vv ? vv.width : window.innerWidth;
  const vh = vv ? vv.height : window.innerHeight;
  const isPortrait = vh >= vw;
  const smallerDim = Math.min(vw, vh);
  const trueLandscapeLocked = screen.orientation && /landscape/i.test(screen.orientation.type || '');

  const needsRotateTrick = isPortrait && smallerDim <= 900 && !trueLandscapeLocked;

  if (needsRotateTrick){
    modal.style.width = vh + 'px';
    modal.style.height = vw + 'px';
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.marginTop = (-vw / 2) + 'px';
    modal.style.marginLeft = (-vh / 2) + 'px';
    modal.style.transform = 'rotate(90deg)';
  } else {
    modal.style.width = '';
    modal.style.height = '';
    modal.style.position = '';
    modal.style.top = '';
    modal.style.left = '';
    modal.style.marginTop = '';
    modal.style.marginLeft = '';
    modal.style.transform = '';
  }
}

function fitFullscreenTimerStage(){
  const modal = document.getElementById('fullscreen-timer-modal');
  const deck = document.querySelector('.fs-content-deck');
  const clockBlock = document.querySelector('.fs-clock-block');
  const buttonsBlock = document.querySelector('.fs-buttons-block');
  if (!modal || !deck || !clockBlock || !buttonsBlock || !modal.classList.contains('active')) return;

  applyFullscreenOverlayGeometry();

  deck.style.transform = 'none';
  clockBlock.style.transform = 'none';
  buttonsBlock.style.transform = 'none';

  const pad = getFullscreenTimerFitPadding(modal);
  const availW = modal.clientWidth - pad * 2;
  const availH = modal.clientHeight - pad * 2;
  const smallerDim = Math.min(window.innerWidth, window.innerHeight);
  const isPhone = smallerDim <= 480;

  if (isPhone){
    const clockW = clockBlock.offsetWidth, clockH = clockBlock.offsetHeight;
    const btnW = buttonsBlock.offsetWidth, btnH = buttonsBlock.offsetHeight;
    if (!clockW || !clockH || !btnW || !btnH){
      requestAnimationFrame(fitFullscreenTimerStage);
      return;
    }

    const stackGap = 22;
    const usableH = Math.max(availH - stackGap, 1);

    let btnScale = availW / btnW;
    if (!isFinite(btnScale) || btnScale <= 0) btnScale = 1;
    btnScale = Math.max(0.3, Math.min(btnScale, 1.0));

    const minClockShare = usableH * 0.62;
    let btnAvailH = usableH - (btnH * btnScale);
    if (btnAvailH < minClockShare){
      btnAvailH = Math.max(usableH - minClockShare, 1);
      btnScale = Math.max(0.3, Math.min(btnAvailH / btnH, btnScale));
    }

    const clockAvailH = Math.max(usableH - (btnH * btnScale), 1);
    let clockScale = Math.min(availW / clockW, clockAvailH / clockH);
    if (!isFinite(clockScale) || clockScale <= 0) clockScale = 1;
    clockScale = Math.max(0.35, Math.min(clockScale, 1.9));

    const PHONE_FIT_SAFETY = 0.84;
    clockScale *= PHONE_FIT_SAFETY;
    btnScale *= PHONE_FIT_SAFETY;

    clockBlock.style.transform = `scale(${clockScale})`;
    buttonsBlock.style.transform = `scale(${btnScale})`;

    const clockMarginV = (clockH * clockScale - clockH) / 2;
    const btnMarginV = (btnH * btnScale - btnH) / 2;
    clockBlock.style.marginTop = clockMarginV + 'px';
    clockBlock.style.marginBottom = clockMarginV + 'px';
    buttonsBlock.style.marginTop = btnMarginV + 'px';
    buttonsBlock.style.marginBottom = btnMarginV + 'px';
  } else {
    const stageW = deck.offsetWidth, stageH = deck.offsetHeight;
    if (!stageW || !stageH){
      requestAnimationFrame(fitFullscreenTimerStage);
      return;
    }
    let scale = Math.min(availW / stageW, availH / stageH);
    if (!isFinite(scale) || scale <= 0) scale = 1;
    scale = Math.max(0.3, Math.min(scale, 1.6));
    deck.style.transform = `scale(${scale})`;
  }
}

let fitFsRaf = null;
function scheduleFitFullscreenTimer(){
  if (fitFsRaf) cancelAnimationFrame(fitFsRaf);
  fitFsRaf = requestAnimationFrame(() => {
    fitFullscreenTimerStage();
    setTimeout(fitFullscreenTimerStage, 150);
    setTimeout(fitFullscreenTimerStage, 450);
  });
}
window.addEventListener('resize', scheduleFitFullscreenTimer);
window.addEventListener('orientationchange', scheduleFitFullscreenTimer);
if (screen.orientation) screen.orientation.addEventListener('change', scheduleFitFullscreenTimer);
let vvDebounce = null;
function debouncedScheduleFit(){
  clearTimeout(vvDebounce);
  vvDebounce = setTimeout(scheduleFitFullscreenTimer, 80);
}
if (window.visualViewport){
  window.visualViewport.addEventListener('resize', debouncedScheduleFit);
  window.visualViewport.addEventListener('scroll', debouncedScheduleFit);
}

/* 👀 Viewer timer mirror */
let viewerTimerMirrorInterval = null;
function mirrorTimerFromPayload(payload){
  clearInterval(viewerTimerMirrorInterval);
  const running = !!payload['__timer_running'];
  const endAt = payload['__timer_end_at'];
  const staticRemaining = payload['__timer_remaining'] || 0;
  if (running && endAt){
    const tick = () => {
      const remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      globalTimeRemaining = remaining;
      syncAllTimerDisplays();
      if (remaining <= 0) clearInterval(viewerTimerMirrorInterval);
    };
    tick();
    viewerTimerMirrorInterval = setInterval(tick, 1000);
  } else {
    globalTimeRemaining = staticRemaining;
    syncAllTimerDisplays();
  }
}

/* ⏱️ Focus timer setup */
let globalTimerInterval = null, globalTimeRemaining = 0, isTimerRunning = false, savedInitialSeconds = 0;
const startTargetBtn = document.getElementById('btn-start-target-timer');
const pauseTargetBtn = document.getElementById('btn-pause-target-timer');
const resetTargetBtn = document.getElementById('btn-reset-target-timer');
const stopAlarmBtn = document.getElementById('btn-alarm-stop-target');
const fsModal = document.getElementById('fullscreen-timer-modal');
const fsToggleBtn = document.getElementById('btn-fs-toggle');
const fsPauseBtn = document.getElementById('btn-fs-pause');
const fsStopBtn = document.getElementById('btn-fs-stop');
const fsAlarmStopBtn = document.getElementById('btn-fs-alarm-stop');
const fsThemeBtn = document.getElementById('btn-fs-theme');
const inHrs = document.getElementById('in-hrs'), inMins = document.getElementById('in-mins'), inSecs = document.getElementById('in-secs');

function getInputsTotalSeconds(){
  const h = parseInt(inHrs.value,10) || 0, m = parseInt(inMins.value,10) || 0, s = parseInt(inSecs.value,10) || 0;
  return (h*3600) + (m*60) + s;
}
function updateFlipDigitSpan(spanId, newDigit){
  const span = document.getElementById(spanId);
  if (span && span.innerText !== newDigit) span.innerText = newDigit;
}
function syncAllTimerDisplays(){
  const h = Math.floor(globalTimeRemaining/3600), m = Math.floor((globalTimeRemaining%3600)/60), s = globalTimeRemaining%60;
  const strH = pad2(h), strM = pad2(m), strS = pad2(s);
  inHrs.value = strH; inMins.value = strM; inSecs.value = strS;
  const f = `${strH}${strM}${strS}`;
  updateFlipDigitSpan('card-h1', f[0]); updateFlipDigitSpan('card-h2', f[1]);
  updateFlipDigitSpan('card-m1', f[2]); updateFlipDigitSpan('card-m2', f[3]);
  updateFlipDigitSpan('card-s1', f[4]); updateFlipDigitSpan('card-s2', f[5]);
}
function updateInputsStyleState(running){
  const boxes = [document.getElementById('box-hrs'), document.getElementById('box-mins'), document.getElementById('box-secs')];
  [inHrs, inMins, inSecs].forEach(inp => inp.disabled = running);
  boxes.forEach(b => running ? b.classList.add('running') : b.classList.remove('running'));
}
function startGlobalTimer(){
  if (isAlarmRinging) stopAlarmRingtone();
  if (isTimerRunning) return;
  if (globalTimeRemaining <= 0) globalTimeRemaining = getInputsTotalSeconds();
  if (globalTimeRemaining <= 0){ showCustomMessage('Enter a target duration > 0.', 'error'); return; }
  if (savedInitialSeconds <= 0 || globalTimeRemaining === getInputsTotalSeconds()) savedInitialSeconds = globalTimeRemaining;
  isTimerRunning = true;
  updateInputsStyleState(true);
  startTargetBtn.style.display = 'none'; pauseTargetBtn.style.display = 'inline-flex'; stopAlarmBtn.style.display = 'none';
  fsToggleBtn.style.display = 'none'; fsPauseBtn.style.display = 'inline-flex'; fsAlarmStopBtn.style.display = 'none';
  showCustomMessage('Study sprint started! 🌸', 'info');
  clearInterval(globalTimerInterval);
  globalTimerInterval = setInterval(() => {
    globalTimeRemaining--;
    syncAllTimerDisplays();
    if (globalTimeRemaining <= 0) stopGlobalTimer(true);
  }, 1000);
  scheduleCloudPush(true);
}
function pauseGlobalTimer(){
  clearInterval(globalTimerInterval);
  isTimerRunning = false;
  updateInputsStyleState(false);
  startTargetBtn.style.display = 'inline-flex'; startTargetBtn.innerText = '▶️ Resume';
  pauseTargetBtn.style.display = 'none';
  fsToggleBtn.style.display = 'inline-flex'; fsToggleBtn.innerText = '▶️ Resume Session';
  fsPauseBtn.style.display = 'none';
  showCustomMessage('Timer paused.', 'info');
  scheduleCloudPush(true);
}
function stopGlobalTimer(isCompleted){
  clearInterval(globalTimerInterval);
  isTimerRunning = false;
  if (isCompleted){
    updateInputsStyleState(false);
    globalTimeRemaining = 0;
    syncAllTimerDisplays();
    startAlarmRingtone();
    showCustomMessage('🎯 Target completed! Great job! 🌸', 'success');
    scheduleCloudPush(true);
  } else {
    resetGlobalTimer();
  }
}
function resetGlobalTimer(){
  clearInterval(globalTimerInterval);
  isTimerRunning = false;
  if (isAlarmRinging) stopAlarmRingtone();
  updateInputsStyleState(false);
  startTargetBtn.style.display = 'inline-flex'; startTargetBtn.innerText = '▶️ Start';
  pauseTargetBtn.style.display = 'none'; stopAlarmBtn.style.display = 'none';
  fsToggleBtn.style.display = 'inline-flex'; fsToggleBtn.innerText = '▶️ Start Session';
  fsPauseBtn.style.display = 'none'; fsAlarmStopBtn.style.display = 'none';
  globalTimeRemaining = savedInitialSeconds > 0 ? savedInitialSeconds : getInputsTotalSeconds();
  syncAllTimerDisplays();
  showCustomMessage('Timer reset.', 'info');
  scheduleCloudPush(true);
}
function setTimerPreset(h, m, s){
  resetGlobalTimer();
  inHrs.value = pad2(h); inMins.value = pad2(m); inSecs.value = pad2(s);
  globalTimeRemaining = (h*3600) + (m*60) + s;
  savedInitialSeconds = globalTimeRemaining;
  syncAllTimerDisplays();
  scheduleCloudPush(true);
}
startTargetBtn.addEventListener('click', startGlobalTimer);
pauseTargetBtn.addEventListener('click', pauseGlobalTimer);
resetTargetBtn.addEventListener('click', resetGlobalTimer);
stopAlarmBtn.addEventListener('click', stopAlarmRingtone);
fsToggleBtn.addEventListener('click', startGlobalTimer);
fsPauseBtn.addEventListener('click', pauseGlobalTimer);
fsStopBtn.addEventListener('click', resetGlobalTimer);
fsAlarmStopBtn.addEventListener('click', stopAlarmRingtone);

const fsThemesList = [
  { class:'fst-obsidian', name:'🖤 OLED Obsidian' }, { class:'fst-sakura', name:'🌸 Soft Sakura' },
  { class:'fst-lilac', name:'💜 Velvet Lilac' }, { class:'fst-cyan', name:'💎 Frosted Cyan' },
  { class:'fst-mint', name:'🍃 Sage Mint' }, { class:'fst-sunset', name:'🌅 Warm Sunset' },
  { class:'fst-slate', name:'🌫️ Nordic Slate' }, { class:'fst-terracotta', name:'🧱 Earthy Terracotta' },
  { class:'fst-rose', name:'🌹 Pastel Rose' }, { class:'fst-galaxy', name:'🌌 Deep Galaxy' },
  { class:'fst-matcha', name:'🍵 Matcha Tea' }, { class:'fst-mocha', name:'☕ Mocha Cream' },
  { class:'fst-solar', name:'☀️ Solar Amber' }, { class:'fst-arctic', name:'❄️ Arctic Ice' },
  { class:'fst-ruby', name:'🍷 Royal Ruby' }, { class:'fst-cyberpunk', name:'⚡ Cyberpunk Neon' }
];
let currentFsThemeIndex = 0;
fsThemeBtn.addEventListener('click', () => {
  fsThemesList.forEach(t => fsModal.classList.remove(t.class));
  currentFsThemeIndex = (currentFsThemeIndex+1) % fsThemesList.length;
  fsModal.classList.add(fsThemesList[currentFsThemeIndex].class);
  showCustomMessage(`Fullscreen Theme: ${fsThemesList[currentFsThemeIndex].name}`, 'info');
});

[inHrs, inMins, inSecs].forEach(inp => {
  inp.addEventListener('focus', function(){ this.select(); });
  inp.addEventListener('blur', function(){
    let val = parseInt(this.value,10);
    if (isNaN(val) || val < 0) val = 0;
    const max = parseInt(this.max,10);
    if (!isNaN(max) && val > max) val = max;
    this.value = pad2(val);
    if (!isTimerRunning && !isAlarmRinging){
      globalTimeRemaining = getInputsTotalSeconds();
      savedInitialSeconds = globalTimeRemaining;
      syncAllTimerDisplays();
    }
  });
});

const fsEditOverlay = document.getElementById('fs-edit-overlay');
const fsEditHrs = document.getElementById('fs-edit-hrs'), fsEditMins = document.getElementById('fs-edit-mins'), fsEditSecs = document.getElementById('fs-edit-secs');
[0,1,2,3,4,5].forEach(idx => {
  const el = document.getElementById(`fscard-${idx}`);
  if (!el) return;
  const openEdit = () => {
    if (isTimerRunning || isAlarmRinging) return;
    fsEditHrs.value = inHrs.value; fsEditMins.value = inMins.value; fsEditSecs.value = inSecs.value;
    fsEditOverlay.classList.add('active');
    setTimeout(() => { fsEditHrs.focus(); fsEditHrs.select(); }, 50);
  };
  el.addEventListener('click', openEdit);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openEdit(); } });
});
document.getElementById('btn-save-fs-edit').addEventListener('click', () => {
  let h = parseInt(fsEditHrs.value,10) || 0, m = parseInt(fsEditMins.value,10) || 0, s = parseInt(fsEditSecs.value,10) || 0;
  if (h > 23) h = 23; if (m > 59) m = 59; if (s > 59) s = 59;
  inHrs.value = pad2(h); inMins.value = pad2(m); inSecs.value = pad2(s);
  globalTimeRemaining = getInputsTotalSeconds();
  savedInitialSeconds = globalTimeRemaining;
  syncAllTimerDisplays();
  fsEditOverlay.classList.remove('active');
  showCustomMessage('Target saved!', 'success');
});
document.getElementById('btn-cancel-fs-edit').addEventListener('click', () => fsEditOverlay.classList.remove('active'));

document.getElementById('btn-open-fullscreen-timer').addEventListener('click', async () => {
  if (!isTimerRunning && globalTimeRemaining <= 0) globalTimeRemaining = getInputsTotalSeconds();
  syncAllTimerDisplays();
  await enterTrueFullscreenAndLandscape();
  requestWakeLock();
  fsModal.classList.add('active');
  document.documentElement.classList.add('no-scroll');
  document.body.classList.add('no-scroll');
  scheduleFitFullscreenTimer();
});
document.getElementById('btn-fs-close').addEventListener('click', closeFullscreenOverlay);
function closeFullscreenOverlay(){
  fsModal.classList.remove('active');
  document.documentElement.classList.remove('no-scroll');
  document.body.classList.remove('no-scroll');
  exitTrueFullscreenAndLandscape();
  releaseWakeLock();
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && fsModal.classList.contains('active')) closeFullscreenOverlay();
  else scheduleFitFullscreenTimer();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (document.getElementById('custom-messages-modal').classList.contains('active')) closeMessagesModal();
  else if (document.getElementById('custom-notes-modal').classList.contains('active')) closeNotesModal();
  else if (document.getElementById('mock-test-modal').classList.contains('active')) closeMockTestModal();
  else if (document.getElementById('custom-calendar-modal').classList.contains('active')) closeCustomCalendar();
  else if (fsModal.classList.contains('active')) closeFullscreenOverlay();
  else if (securityModal.classList.contains('active')) securityModal.classList.remove('active');
  else if (logModal.classList.contains('active')) logModal.classList.remove('active');
  else if (document.getElementById('streak-modal').classList.contains('active')) closeStreakModal();
});

globalTimeRemaining = getInputsTotalSeconds();
savedInitialSeconds = globalTimeRemaining;
syncAllTimerDisplays();

function recordActivityLog(message, type){
  let logs = JSON.parse(localStorage.getItem('neet_activity_logs') || '[]');
  const time = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  logs.unshift({ time, message, type });
  if (logs.length > 50) logs.pop();
  localStorage.setItem('neet_activity_logs', JSON.stringify(logs));
  if (logModal.classList.contains('active')) renderActivityLogs();
}
function renderActivityLogs(){
  const container = document.getElementById('log-content');
  if (!container) return;
  const logs = JSON.parse(localStorage.getItem('neet_activity_logs') || '[]');
  if (!logs.length){
    container.innerHTML = '<div style="text-align:center;color:var(--bio-glow);padding:22px;">No activity logged yet.</div>';
    return;
  }
  container.innerHTML = logs.map(l => `
    <div class="log-entry">
      <span class="log-time">[${l.time}]</span>
      <span>${l.type==='success'?'🌸':l.type==='error'?'🛡️':'✨'}</span>
      <span style="color:${l.type==='success'?'var(--success)':l.type==='error'?'var(--danger)':'#fdf2f8'};">${l.message}</span>
    </div>`).join('');
}
function showCustomMessage(message, type){
  type = type || 'info';
  recordActivityLog(message, type);
  const container = document.getElementById('toast-container');
  const msgBox = document.createElement('div');
  msgBox.className = `custom-message-box ${type}`;
  msgBox.innerHTML = `<span>${type==='success'?'🌸':type==='error'?'🛡️':'✨'}</span> <span>${message}</span>`;
  container.appendChild(msgBox);
  setTimeout(() => msgBox.classList.add('show'), 10);
  setTimeout(() => { msgBox.classList.remove('show'); setTimeout(() => msgBox.remove(), 400); }, 2600);
}

const securityModal = document.getElementById('security-modal');
const logModal = document.getElementById('log-modal');
document.getElementById('btn-cancel-modal').addEventListener('click', () => securityModal.classList.remove('active'));
document.getElementById('btn-close-log').addEventListener('click', () => logModal.classList.remove('active'));
document.getElementById('btn-clear-log').addEventListener('click', () => {
  localStorage.removeItem('neet_activity_logs');
  renderActivityLogs();
  showCustomMessage('Activity log cleared.', 'info');
});
function openLogModal(){ renderActivityLogs(); logModal.classList.add('active'); }
function openSecurityModal(title, desc, icon, confirmAction, confirmText, isDanger){
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-desc').innerText = desc;
  document.getElementById('modal-icon').innerText = icon;
  const btn = document.getElementById('modal-confirm-btn');
  btn.innerText = confirmText;
  btn.className = isDanger ? 'btn btn-danger' : 'btn btn-primary';
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', () => { securityModal.classList.remove('active'); confirmAction(); });
  securityModal.classList.add('active');
}

/* 📦 Init */
document.addEventListener('DOMContentLoaded', () => {
  const savedThemeIdx = localStorage.getItem('neet_active_theme_idx');
  if (savedThemeIdx !== null){
    currentGlobalThemeIdx = parseInt(savedThemeIdx,10) || 0;
    applyThemeByIndex(currentGlobalThemeIdx);
  }

  document.querySelectorAll('.date-badge-btn').forEach(btn => {
    const saved = localStorage.getItem(btn.id);
    if (saved){
      const textSpan = btn.querySelector('.date-text-val');
      if (textSpan) textSpan.innerText = saved;
    }
  });

  const allInputs = document.querySelectorAll('input:not([type="file"]):not(#tracker-code-input):not(#mt-name):not(#mt-date):not(#mt-phy):not(#mt-chem):not(#mt-bio):not(#chat-input-text):not(#chat-sender-name-input), textarea:not(#new-note-text)');
  let textTimeout;
  allInputs.forEach(input => {
    const saved = localStorage.getItem(input.id);
    if (saved !== null){
      if (input.type === 'checkbox') input.checked = (saved === 'true');
      else input.value = saved;
    }
    input.addEventListener('input', (e) => {
      const val = e.target.type === 'checkbox' ? (e.target.checked ? 'true':'false') : sanitizeInput(e.target.value);
      localStorage.setItem(e.target.id, val);
      if (e.target.type === 'checkbox'){
        showCustomMessage('Progress saved 🌸', 'success');
        refreshAllProgress();
        scheduleCloudPush(true);
      } else {
        clearTimeout(textTimeout);
        textTimeout = setTimeout(() => showCustomMessage('Saved ✨', 'info'), 800);
        scheduleCloudPush();
      }
    });
  });

  refreshAllProgress();

  document.getElementById('btn-mock-tests').addEventListener('click', openMockTestModal);
  document.getElementById('mt-date-today').addEventListener('click', () => {
    document.getElementById('mt-date').value = new Date().toLocaleDateString('en-GB');
  });
  document.getElementById('btn-streak').addEventListener('click', openStreakModal);
  document.getElementById('btn-mark-today').addEventListener('click', markTodayStudied);
});

const PAYLOAD_INPUT_SELECTOR = 'input:not([type="file"]):not(#tracker-code-input):not(#mt-name):not(#mt-date):not(#mt-phy):not(#mt-chem):not(#mt-bio):not(#chat-input-text):not(#chat-sender-name-input), textarea:not(#new-note-text)';

function collectFullPayload(){
  const payload = {};
  document.querySelectorAll(PAYLOAD_INPUT_SELECTOR).forEach(input => {
    payload[input.id] = input.type === 'checkbox' ? input.checked : sanitizeInput(input.value);
  });
  document.querySelectorAll('.date-badge-btn').forEach(btn => {
    const saved = localStorage.getItem(btn.id);
    payload[btn.id] = saved || '';
  });
  payload['__custom_saved_notes'] = localStorage.getItem('neet_custom_saved_notes') || '[]';
  payload['__mock_test_scores'] = localStorage.getItem('neet_mock_test_scores') || '[]';
  payload['__streak_dates'] = localStorage.getItem('neet_streak_dates') || '[]';
  payload['__theme_idx'] = String(currentGlobalThemeIdx);
  payload['__timer_running'] = isTimerRunning;
  payload['__timer_end_at'] = isTimerRunning ? (Date.now() + globalTimeRemaining * 1000) : null;
  payload['__timer_remaining'] = globalTimeRemaining;
  payload['__timer_initial'] = savedInitialSeconds;
  return payload;
}

function applyPayloadToDom(payload){
  const allTargets = [
    ...Array.from(document.querySelectorAll(PAYLOAD_INPUT_SELECTOR)).map(i => i.id),
    ...Array.from(document.querySelectorAll('.date-badge-btn')).map(b => b.id)
  ];
  const isViewer = document.body.classList.contains('sync-viewer-mode');
  for (const k of allTargets){
    if (payload[k] === undefined) continue;
    let val = payload[k];
    const el = document.getElementById(k);
    if (!el) continue;
    if (el.type === 'checkbox'){
      val = (val === true || val === 'true') ? 'true' : 'false';
      el.checked = (val === 'true');
      if (!isViewer) localStorage.setItem(k, val);
    } else if (el.classList.contains('date-badge-btn')){
      const textSpan = el.querySelector('.date-text-val');
      if (val && String(val).trim() !== ''){
        if (textSpan) textSpan.innerText = val;
        if (!isViewer) localStorage.setItem(k, val);
      } else {
        if (textSpan) textSpan.innerText = 'Set Date';
        if (!isViewer) localStorage.removeItem(k);
      }
    } else {
      val = sanitizeInput(String(val));
      el.value = val;
      if (!isViewer) localStorage.setItem(k, val);
    }
  }
  if (!isViewer){
    if (payload['__custom_saved_notes']) localStorage.setItem('neet_custom_saved_notes', payload['__custom_saved_notes']);
    if (payload['__mock_test_scores']) localStorage.setItem('neet_mock_test_scores', payload['__mock_test_scores']);
    if (payload['__streak_dates']) localStorage.setItem('neet_streak_dates', payload['__streak_dates']);
  } else {
    if (payload['__custom_saved_notes']) {
      localStorage.setItem('neet_custom_saved_notes', payload['__custom_saved_notes']);
      if (document.getElementById('custom-notes-modal').classList.contains('active')) renderCustomNotes();
    }
    if (payload['__mock_test_scores']) {
      localStorage.setItem('neet_mock_test_scores', payload['__mock_test_scores']);
      if (document.getElementById('mock-test-modal').classList.contains('active')) renderMockTests();
    }
    if (payload['__streak_dates']) {
      localStorage.setItem('neet_streak_dates', payload['__streak_dates']);
      if (document.getElementById('streak-modal').classList.contains('active')) computeStreakStats();
    }
  }
  if (payload['__theme_idx'] !== undefined){
    currentGlobalThemeIdx = parseInt(payload['__theme_idx'],10) || 0;
    applyThemeByIndex(currentGlobalThemeIdx);
    if (!isViewer) localStorage.setItem('neet_active_theme_idx', currentGlobalThemeIdx);
  }
  if (!isTimerRunning && payload['__timer_remaining'] !== undefined){
    if (payload['__timer_initial']) savedInitialSeconds = payload['__timer_initial'];
    globalTimeRemaining = payload['__timer_remaining'];
    syncAllTimerDisplays();
  }
  refreshAllProgress();
  if (document.getElementById('custom-notes-modal').classList.contains('active')) renderCustomNotes();
  if (document.getElementById('mock-test-modal').classList.contains('active')) renderMockTests();
  if (document.getElementById('streak-modal').classList.contains('active')) computeStreakStats();
}

/* 🔧 PWA Service Worker */
if ('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.update();
    }).catch(() => {});
  });
}

let deferredInstallPrompt = null;
const installBtn = document.getElementById('btn-install-app');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installBtn) installBtn.style.display = 'inline-flex';
});
if (installBtn){
  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') showCustomMessage('Installed! Find it on your home screen 🎉', 'success');
    deferredInstallPrompt = null;
    installBtn.style.display = 'none';
  });
}
window.addEventListener('appinstalled', () => {
  if (installBtn) installBtn.style.display = 'none';
  deferredInstallPrompt = null;
});

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('action') === 'timer'){
    const openBtn = document.getElementById('btn-open-fullscreen-timer');
    if (openBtn) setTimeout(() => openBtn.click(), 300);
  }
});

function persistDateToCloud(){}
function scheduleCloudPush(){}
