// =============================================
// apps-script.js
// Paste this into Google Apps Script (script.google.com)
// Deploy as Web App → Anyone (even anonymous)
// =============================================

const ADMIN_EMAIL  = 'rupali.eduquest@gmail'; // ← change this
const SHEET_NAME   = 'Submissions';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss    = SpreadsheetApp.getActiveSpreadsheet();
    let sheet   = ss.getSheetByName(SHEET_NAME);

    // Create sheet + headers on first run
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp','Name','Email','Phone',
        'Score','Total','Percentage','Grade',
        'Correct','Wrong','Unattempted'
      ]);
      sheet.getRange(1,1,1,11).setFontWeight('bold')
           .setBackground('#1a56db').setFontColor('#ffffff');
    }

    sheet.appendRow([
      new Date(data.submitTime),
      data.name, data.email, data.phone,
      data.score, data.total,
      data.percentage + '%', data.grade,
      data.score, data.wrong, data.unattempted
    ]);

    // Email admin with PDF report attachment
    let attachments = [];
    if (data.reportPdf) {
      try {
        const pdfBlob = Utilities.newBlob(
          Utilities.base64Decode(data.reportPdf),
          'application/pdf',
          `${data.name.replace(/\s+/g,'_')}_APChem_Report.pdf`
        );
        attachments.push(pdfBlob);
      } catch (attachErr) {
        // Fallback if attachment decoding fails
      }
    }

    GmailApp.sendEmail(
      ADMIN_EMAIL,
      `[AP Chem] New Submission – ${data.name}`,
      `Student: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\n` +
      `Score: ${data.score}/${data.total} (${data.percentage}%)\nGrade: ${data.grade}\n` +
      `Submitted: ${new Date(data.submitTime).toLocaleString()}`,
      attachments.length ? { attachments: attachments } : {}
    );

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Serve a basic dashboard JSON for dashboard.html
function doGet(e) {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) return ContentService.createTextOutput(JSON.stringify([]));

  const rows = sheet.getDataRange().getValues().slice(1); // skip header
  const data = rows.map(r => ({
    time: r[0], name: r[1], email: r[2], phone: r[3],
    score: r[4], total: r[5], pct: r[6], grade: r[7]
  }));

  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}