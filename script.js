// =============================================
// AP Chemistry Diagnostic – script.js
// =============================================

// ── State ────────────────────────────────────
let student = {};
let answers  = {};          // { questionId: optionIndex }
let current  = 0;           // index into QUESTIONS[]
let timerInterval;
let secondsLeft = 60 * 60;  // 60 min

// ── Helpers ───────────────────────────────────
const $  = id => document.getElementById(id);
const q  = () => QUESTIONS[current];
const LETTERS = ['A','B','C','D'];

// ── Page switcher ─────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $(id).classList.add('active');
}

// ── Registration ──────────────────────────────
function startTest() {
  const name  = $('regName').value.trim();
  const email = $('regEmail').value.trim();
  const phone = $('regPhone').value.trim();

  if (!name || !email || !phone) {
    alert('Please fill in all fields before starting the test.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  student = { name, email, phone, startTime: new Date().toISOString() };
  sessionStorage.setItem('student', JSON.stringify(student));

  showPage('pageTest');
  buildPalette();
  renderQuestion();
  startTimer();

  // Warn on reload
  window.addEventListener('beforeunload', e => {
    e.preventDefault();
    e.returnValue = 'Your test progress will be lost. Are you sure?';
  });
}

// ── Timer ─────────────────────────────────────
function startTimer() {
  $('timerBox').style.display = 'flex';
  timerInterval = setInterval(() => {
    secondsLeft--;
    const m = String(Math.floor(secondsLeft / 60)).padStart(2,'0');
    const s = String(secondsLeft % 60).padStart(2,'0');
    $('timerDisplay').textContent = `${m}:${s}`;
    if (secondsLeft <= 300) $('timerBox').classList.add('warning');
    if (secondsLeft <= 0) { clearInterval(timerInterval); submitTest(); }
  }, 1000);
}

// ── Palette ───────────────────────────────────
function buildPalette() {
  const grid = $('palette');
  grid.innerHTML = '';
  QUESTIONS.forEach((q, i) => {
    const btn = document.createElement('button');
    btn.className = 'pal-btn';
    btn.textContent = q.id;
    btn.id = `pal-${i}`;
    btn.onclick = () => jumpTo(i);
    grid.appendChild(btn);
  });
}

function updatePalette() {
  QUESTIONS.forEach((q, i) => {
    const btn = $(`pal-${i}`);
    btn.className = 'pal-btn' +
      (answers[q.id] !== undefined ? ' attempted' : '') +
      (i === current ? ' current' : '');
  });
  const attempted = Object.keys(answers).length;
  $('progressFill').style.width = `${(attempted / QUESTIONS.length) * 100}%`;
  $('progressText').textContent = `${attempted} of ${QUESTIONS.length} answered`;
}

// ── Question render ────────────────────────────
function renderQuestion() {
  const qObj = q();
  $('qNum').textContent  = `Question ${qObj.id} of ${QUESTIONS.length}`;
  $('qTopic').textContent = TOPIC_MAP[qObj.topic]?.name || '';
  $('qText').innerHTML   = qObj.text;

  const opts = $('qOptions');
  opts.innerHTML = '';
  qObj.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'opt' + (answers[qObj.id] === i ? ' selected' : '');
    div.innerHTML = `<div class="opt-letter">${LETTERS[i]}</div>
                     <div class="opt-text">${opt}</div>`;
    div.onclick = () => selectAnswer(i);
    opts.appendChild(div);
  });

  // Nav buttons
  $('btnPrev').style.display   = current === 0 ? 'none' : 'inline-block';
  $('btnNext').style.display   = current < QUESTIONS.length - 1 ? 'inline-block' : 'none';
  $('btnSubmit').style.display = current === QUESTIONS.length - 1 ? 'inline-block' : 'none';

  updatePalette();
}

function selectAnswer(idx) {
  answers[q().id] = idx;
  sessionStorage.setItem('answers', JSON.stringify(answers));
  renderQuestion();
}

function navigate(dir) {
  current = Math.max(0, Math.min(QUESTIONS.length - 1, current + dir));
  renderQuestion();
}

function jumpTo(i) {
  current = i;
  renderQuestion();
}

// ── Submit flow ───────────────────────────────
function confirmSubmit() {
  const unanswered = QUESTIONS.length - Object.keys(answers).length;
  $('modalTitle').textContent = 'Submit Test?';
  $('modalMsg').textContent   = unanswered > 0
    ? `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
    : 'You have answered all questions. Ready to submit?';
  $('modal').classList.add('open');
}

function closeModal() { $('modal').classList.remove('open'); }

function submitTest() {
  clearInterval(timerInterval);
  closeModal();
  window.removeEventListener('beforeunload', () => {});

  // Score
  let correct = 0, wrong = 0, unattempted = 0;
  const details = QUESTIONS.map(qObj => {
    const chosen = answers[qObj.id];
    let status;
    if (chosen === undefined) { unattempted++; status = 'unattempted'; }
    else if (chosen === qObj.answer) { correct++; status = 'correct'; }
    else { wrong++; status = 'wrong'; }
    return { ...qObj, chosen, status };
  });

  const pct   = Math.round((correct / QUESTIONS.length) * 100);
  const grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : 'D';

  const result = {
    student,
    correct, wrong, unattempted,
    total: QUESTIONS.length,
    pct, grade, details,
    submitTime: new Date().toISOString()
  };

  // Topic analysis
  result.topicAnalysis = buildTopicAnalysis(details);

  sessionStorage.setItem('result', JSON.stringify(result));

  showPage('pageResult');
  renderResults(result);

  // Background: save to Google Sheets + send email
  saveToSheets(result);
  sendEmails(result);
}

function buildTopicAnalysis(details) {
  return Object.entries(TOPIC_MAP).map(([id, { name, questions: qNums }]) => {
    const rows = details.filter(d => qNums.includes(d.id));
    const attempted = rows.filter(d => d.status !== 'unattempted').length;
    const correct   = rows.filter(d => d.status === 'correct').length;
    const wrong     = rows.filter(d => d.status === 'wrong').length;
    const acc       = attempted ? Math.round((correct / attempted) * 100) : 0;
    return { id, name, total: rows.length, attempted, correct, wrong, acc };
  });
}

// ── Results page ──────────────────────────────
function renderResults(result) {
  const { student, correct, wrong, unattempted, total, pct, grade, topicAnalysis } = result;
  const wrap = $('resultsWrap');

  wrap.innerHTML = `
    <div class="result-hero">
      <div class="grade-badge">${grade}</div>
      <div class="score-pct">${correct} / ${total} &nbsp;·&nbsp; ${pct}%</div>
      <div class="score-sub">${student.name} &nbsp;·&nbsp; ${new Date(result.submitTime).toLocaleString()}</div>
    </div>

    <div class="stats-row">
      <div class="stat-card correct"><div class="num">${correct}</div><div class="lbl">Correct</div></div>
      <div class="stat-card wrong"><div class="num">${wrong}</div><div class="lbl">Wrong</div></div>
      <div class="stat-card skip"><div class="num">${unattempted}</div><div class="lbl">Unattempted</div></div>
      <div class="stat-card"><div class="num">${pct}%</div><div class="lbl">Score</div></div>
    </div>

    <div class="charts-row">
      <div class="chart-card"><h3>Score Breakdown</h3><canvas id="pieChart"></canvas></div>
      <div class="chart-card"><h3>Topic Accuracy</h3><canvas id="barChart"></canvas></div>
    </div>

    <div class="topic-table">
      <h3>Topic-wise Performance</h3>
      <table>
        <thead><tr><th>Topic</th><th>Total</th><th>Correct</th><th>Wrong</th><th>Accuracy</th></tr></thead>
        <tbody>
          ${topicAnalysis.map(t => `
            <tr>
              <td>${t.name}</td>
              <td>${t.total}</td>
              <td style="color:var(--green)">${t.correct}</td>
              <td style="color:var(--red)">${t.wrong}</td>
              <td>
                <div style="display:flex;align-items:center;gap:8px">
                  <div class="acc-bar" style="flex:1"><div class="acc-fill" style="width:${t.acc}%;background:${t.acc>=70?'var(--green)':t.acc>=40?'var(--yellow)':'var(--red)'}"></div></div>
                  <span>${t.acc}%</span>
                </div>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>

    ${wrong > 0 ? `
    <div class="incorrect-review-card" style="background:var(--white); border-radius:var(--radius); box-shadow:var(--shadow); padding:24px; margin-bottom:20px; text-align:left;">
      <h3 style="color:var(--red); font-size:1.2rem; margin-bottom:18px; display:flex; align-items:center; gap:8px; border-bottom:2px solid var(--gray-100); padding-bottom:10px;">
        ⚠️ Incorrect Answers Review (${wrong} Questions)
      </h3>
      <div style="display:flex; flex-direction:column; gap:20px">
        ${result.details.filter(d => d.status === 'wrong').map(qObj => `
          <div style="border-bottom:1px solid var(--gray-100); padding-bottom:16px; margin-bottom:4px">
            <h4 style="font-size:0.98rem; font-weight:600; color:var(--gray-800); margin-bottom:10px; line-height:1.5">
              Question ${qObj.id}: ${qObj.text}
            </h4>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:0.9rem; padding-left:12px">
              <div style="color:var(--red); font-weight:500; display:flex; align-items:flex-start; gap:6px">
                <span style="font-size:1rem; line-height:1">❌</span>
                <span><strong>Your Answer:</strong> (${LETTERS[qObj.chosen]}) ${qObj.options[qObj.chosen]}</span>
              </div>
              <div style="color:var(--green); font-weight:500; display:flex; align-items:flex-start; gap:6px">
                <span style="font-size:1rem; line-height:1">✅</span>
                <span><strong>Correct Answer:</strong> (${LETTERS[qObj.answer]}) ${qObj.options[qObj.answer]}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div class="result-actions">
      <button class="btn btn-primary" onclick="downloadPDF()">⬇ Download PDF Report</button>
      <button class="btn btn-outline" onclick="location.reload()">🔄 Retake Test</button>
    </div>`;

  // Charts
  new Chart($('pieChart'), {
    type: 'doughnut',
    data: {
      labels: ['Correct', 'Wrong', 'Unattempted'],
      datasets: [{ data: [correct, wrong, unattempted],
        backgroundColor: ['#0e9f6e','#e02424','#fbbf24'], borderWidth: 2 }]
    },
    options: { plugins: { legend: { position: 'bottom' } }, cutout: '65%' }
  });

  new Chart($('barChart'), {
    type: 'bar',
    data: {
      labels: topicAnalysis.map(t => t.name.split(' ').slice(0,2).join(' ')),
      datasets: [{ label: 'Accuracy %', data: topicAnalysis.map(t => t.acc),
        backgroundColor: topicAnalysis.map(t =>
          t.acc >= 70 ? '#0e9f6e44' : t.acc >= 40 ? '#fbbf2444' : '#e0242444'),
        borderColor: topicAnalysis.map(t =>
          t.acc >= 70 ? '#0e9f6e' : t.acc >= 40 ? '#fbbf24' : '#e02424'),
        borderWidth: 2, borderRadius: 6 }]
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: { x: { max: 100, ticks: { callback: v => v + '%' } } }
    }
  });
}

// ── PDF Download (via report.js) ──────────────
function downloadPDF() {
  const result = JSON.parse(sessionStorage.getItem('result'));
  if (result) generatePDFReport(result, true);
}