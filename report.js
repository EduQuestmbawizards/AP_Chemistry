// =============================================
// report.js – PDF report generation via jsPDF
// =============================================

function generatePDFReport(result, shouldSave = true) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, M = 15;
  let y = 0;

  // ── Helpers ──
  const line  = (x1,y1,x2,y2,r=0,g=0,b=0,lw=0.3) => {
    doc.setDrawColor(r,g,b); doc.setLineWidth(lw); doc.line(x1,y1,x2,y2);
  };
  const rect  = (x,yy,w,h,r,g,b,fill=true) => {
    fill ? doc.setFillColor(r,g,b) : doc.setDrawColor(r,g,b);
    fill ? doc.rect(x,yy,w,h,'F') : doc.rect(x,yy,w,h,'S');
  };
  const txt = (s,x,yy,sz=10,bold=false,color=[30,30,30],align='left') => {
    doc.setFontSize(sz);
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setTextColor(...color);
    doc.text(String(s), x, yy, { align });
  };

  // ── Header ──
  rect(0,0,W,28,26,86,219);
  txt('⚗ AP Chemistry Diagnostic Test', W/2, 12, 16, true, [255,255,255], 'center');
  txt('Official Performance Report', W/2, 20, 10, false, [200,220,255], 'center');
  y = 35;

  // ── Student info ──
  rect(M,y,W-2*M,22,245,248,255);
  txt('STUDENT INFORMATION', M+4, y+6, 8, true, [26,86,219]);
  txt(`Name:  ${result.student.name}`,    M+4, y+12, 9);
  txt(`Email: ${result.student.email}`,   M+4, y+17, 9);
  txt(`Phone: ${result.student.phone}`,   W/2, y+12, 9);
  txt(`Date:  ${new Date(result.submitTime).toLocaleString()}`, W/2, y+17, 9);
  y += 28;

  // ── Score hero ──
  const gradeColor = result.pct >= 70 ? [14,159,110] : result.pct >= 50 ? [251,191,36] : [224,36,36];
  rect(M,y,W-2*M,24,...gradeColor);
  txt(result.grade, M+8, y+16, 20, true, [255,255,255]);
  txt(`${result.pct}%`, M+30, y+16, 20, true, [255,255,255]);
  txt(`${result.correct} Correct  ·  ${result.wrong} Wrong  ·  ${result.unattempted} Unattempted`,
      W/2+10, y+10, 10, false, [255,255,255]);
  txt(`Out of ${result.total} questions`, W/2+10, y+18, 9, false, [220,240,255]);
  y += 30;

  // ── Score boxes ──
  const boxes = [
    ['Correct',     result.correct,     [14,159,110]],
    ['Wrong',       result.wrong,       [224,36,36]],
    ['Unattempted', result.unattempted, [251,191,36]],
    ['Score',       result.pct+'%',     [26,86,219]],
  ];
  const bw = (W-2*M-9)/4;
  boxes.forEach(([label, val, [r,g,b]], i) => {
    const bx = M + i*(bw+3);
    rect(bx,y,bw,16,r,g,b,false);
    doc.setDrawColor(r,g,b); doc.setLineWidth(0.4); doc.rect(bx,y,bw,16,'S');
    txt(String(val), bx+bw/2, y+9, 14, true, [r,g,b], 'center');
    txt(label,       bx+bw/2, y+14, 7, false, [80,80,80], 'center');
  });
  y += 22;

  // ── Topic analysis table ──
  txt('TOPIC-WISE PERFORMANCE', M, y+6, 9, true, [26,86,219]);
  y += 10;
  rect(M,y,W-2*M,7,235,240,255);
  ['Topic','Total','Correct','Wrong','Accuracy'].forEach((h,i) => {
    const xs = [M+2, M+78, M+95, M+110, M+125];
    txt(h, xs[i], y+5, 7.5, true, [26,86,219]);
  });
  y += 7;

  result.topicAnalysis.forEach((t, idx) => {
    if (y > 265) { doc.addPage(); y = 20; }
    if (idx % 2 === 0) rect(M, y, W-2*M, 7, 249, 250, 251);
    txt(t.name,    M+2,   y+5, 8);
    txt(t.total,   M+80,  y+5, 8, false, [80,80,80], 'center');
    txt(t.correct, M+97,  y+5, 8, false, [14,159,110], 'center');
    txt(t.wrong,   M+112, y+5, 8, false, [224,36,36], 'center');
    // Accuracy bar
    const barX = M+125, barW = 55, barH = 3;
    rect(barX, y+2, barW, barH, 220,220,220);
    const fillColor = t.acc>=70?[14,159,110]:t.acc>=40?[251,191,36]:[224,36,36];
    rect(barX, y+2, barW*(t.acc/100), barH, ...fillColor);
    txt(`${t.acc}%`, barX+barW+2, y+5, 7, false, [80,80,80]);
    y += 7;
  });

  // ── Incorrect Answers Details ──
  const LETTERS = ['A', 'B', 'C', 'D'];
  const incorrectQuestions = result.details.filter(d => d.status === 'wrong');
  if (incorrectQuestions.length > 0) {
    doc.addPage();
    y = 20;

    // Header for Incorrect Answers section on new page
    rect(M, y, W-2*M, 8, 254, 242, 242);
    doc.setDrawColor(224, 36, 36);
    doc.setLineWidth(0.4);
    doc.rect(M, y, W-2*M, 8, 'S');
    txt('INCORRECT ANSWERS REVIEW', M+4, y+5.5, 9, true, [224, 36, 36]);
    y += 14;

    incorrectQuestions.forEach((qObj) => {
      // Helper to clean up HTML markup and entities for PDF
      const cleanHTML = (str) => {
        if (!str) return '';
        return str
          .replace(/<sub[^>]*>(.*?)<\/sub>/gi, '$1')
          .replace(/<sup[^>]*>(.*?)<\/sup>/gi, '$1')
          .replace(/<i[^>]*>(.*?)<\/i>/gi, '$1')
          .replace(/<b[^>]*>(.*?)<\/b>/gi, '$1')
          .replace(/<[^>]*>/g, '')
          .replace(/&nbsp;/gi, ' ')
          .replace(/&deg;/gi, '°')
          .replace(/&rarr;/gi, '→')
          .replace(/&larr;/gi, '←')
          .replace(/&harr;/gi, '⇌')
          .replace(/&minus;/gi, '−')
          .replace(/&plus;/gi, '+');
      };

      const qText = `Question ${qObj.id}: ${cleanHTML(qObj.text)}`;
      const chosenText = `Your Answer: (${LETTERS[qObj.chosen]}) ${cleanHTML(qObj.options[qObj.chosen])}`;
      const correctText = `Correct Answer: (${LETTERS[qObj.answer]}) ${cleanHTML(qObj.options[qObj.answer])}`;

      const maxW = W - 2 * M - 8;
      const linesQ = doc.splitTextToSize(qText, maxW);
      const linesChosen = doc.splitTextToSize(chosenText, maxW - 4);
      const linesCorrect = doc.splitTextToSize(correctText, maxW - 4);

      // Calculate height required for this card
      const requiredHeight = (linesQ.length * 4.5) + (linesChosen.length * 4) + (linesCorrect.length * 4) + 12;

      if (y + requiredHeight > 270) {
        doc.addPage();
        y = 20;
      }

      // Draw left border indicator for wrong question
      rect(M, y, 1.5, requiredHeight - 6, 224, 36, 36);

      let innerY = y;
      // Draw question
      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 30);
      linesQ.forEach(line => {
        doc.text(line, M + 4, innerY + 3);
        innerY += 4.5;
      });

      // Draw your answer
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(224, 36, 36);
      linesChosen.forEach(line => {
        doc.text(line, M + 8, innerY + 3);
        innerY += 4;
      });

      // Draw correct answer
      doc.setTextColor(14, 159, 110);
      linesCorrect.forEach(line => {
        doc.text(line, M + 8, innerY + 3);
        innerY += 4;
      });

      y += requiredHeight;
    });
  }

  // ── Footer ──
  if (y > 270) {
    doc.addPage();
    y = 20;
  }
  line(M, y+4, W-M, y+4, 200,200,200);
  txt('Generated by AP Chemistry Diagnostic Portal', W/2, y+9, 7, false, [150,150,150], 'center');
  txt(`© ${new Date().getFullYear()} – Confidential`, W/2, y+13, 7, false, [180,180,180], 'center');

  if (shouldSave) {
    doc.save(`${result.student.name.replace(/\s+/g,'_')}_APChem_Report.pdf`);
  }
  return doc;
}