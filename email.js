// =============================================
// email.js – EmailJS + Google Sheets integration
// =============================================

// ── CONFIG (edit these) ───────────────────────
const CONFIG = {
  // EmailJS – sign up free at emailjs.com, create a service + template
  emailjs: {
    serviceId:  'YOUR_EMAILJS_SERVICE_ID',   // e.g. 'service_abc123'
    studentTpl: 'YOUR_STUDENT_TEMPLATE_ID',  // template for student
    adminTpl:   'YOUR_ADMIN_TEMPLATE_ID',    // template for admin
    publicKey:  'YOUR_EMAILJS_PUBLIC_KEY',   // under Account > API Keys
  },
  // Admin email that receives every submission
  adminEmail: 'your-email@example.com',
  // Google Apps Script Web App URL (see apps-script.js)
  sheetsUrl: 'YOUR_GOOGLE_APPS_SCRIPT_URL',
};

// ── Load EmailJS SDK lazily ───────────────────
function loadEmailJS(cb) {
  if (window.emailjs) { cb(); return; }
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
  s.onload = () => { emailjs.init(CONFIG.emailjs.publicKey); cb(); };
  document.head.appendChild(s);
}

// ── Send emails ───────────────────────────────
function sendEmails(result) {
  // Skip if not configured
  if (CONFIG.emailjs.serviceId === 'YOUR_EMAILJS_SERVICE_ID') {
    console.warn('EmailJS not configured – skipping email send.');
    return;
  }

  loadEmailJS(() => {
    const base = {
      student_name:  result.student.name,
      student_email: result.student.email,
      student_phone: result.student.phone,
      score:         `${result.correct}/${result.total}`,
      percentage:    result.pct + '%',
      grade:         result.grade,
      correct:       result.correct,
      wrong:         result.wrong,
      unattempted:   result.unattempted,
      submit_time:   new Date(result.submitTime).toLocaleString(),
    };

    // Student email
    emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.studentTpl, {
      ...base, to_email: result.student.email,
    }).catch(err => console.error('Student email failed:', err));

    // Admin email with attached PDF report
    const doc = generatePDFReport(result, false);
    const pdfBase64 = doc.output('datauristring').split(',')[1];

    emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.adminTpl, {
      ...base,
      to_email: CONFIG.adminEmail,
      report_pdf: pdfBase64
    }).catch(err => console.error('Admin email failed:', err));
  });
}

// ── Save to Google Sheets ─────────────────────
function saveToSheets(result) {
  if (CONFIG.sheetsUrl === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
    console.warn('Google Sheets URL not configured – skipping.');
    return;
  }

  const doc = generatePDFReport(result, false);
  const pdfBase64 = doc.output('datauristring').split(',')[1];

  const payload = {
    name:        result.student.name,
    email:       result.student.email,
    phone:       result.student.phone,
    score:       result.correct,
    total:       result.total,
    percentage:  result.pct,
    grade:       result.grade,
    wrong:       result.wrong,
    unattempted: result.unattempted,
    submitTime:  result.submitTime,
    reportPdf:   pdfBase64,
  };

  fetch(CONFIG.sheetsUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(err => console.error('Sheets save failed:', err));
}