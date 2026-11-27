'use strict';

/**
 * EduBridge Academy — portfolio demo by NexOrbit.
 * No API requests, analytics, tracking, data storage or form submissions.
 * Replace demo text and enable communications only after obtaining client consent.
 */

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const courseCards = [...document.querySelectorAll('.course-card')];
const programCount = document.getElementById('programCount');
const courseButtons = [...document.querySelectorAll('[data-course]')];
const inquiryForm = document.getElementById('inquiryForm');
const inquiryProgram = document.getElementById('inquiryProgram');
const inquiryDialog = document.getElementById('inquiryDialog');
const messagePreview = document.getElementById('messagePreview');
const toast = document.getElementById('toast');
let toastTimeout;

function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 3500);
}

function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
}

menuToggle.addEventListener('click', () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening;
  menuToggle.setAttribute('aria-expanded', String(opening));
  menuToggle.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
});

mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) closeMenu();
});

document.addEventListener('click', event => {
  if (!mobileNav.hidden && !event.target.closest('.site-header')) closeMenu();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    courseCards.forEach(card => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
      if (show) count++;
    });
    programCount.textContent = `Showing ${count} ${count === 1 ? 'program' : 'programs'}`;
  });
});

courseButtons.forEach(button => {
  button.addEventListener('click', () => {
    inquiryProgram.value = button.dataset.course;
    document.getElementById('admissions').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('inquirerName').focus({ preventScroll: true }), 450);
  });
});

function safeLine(input, maxLength = 500) {
  return String(input ?? '').trim().slice(0, maxLength);
}

inquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const name = safeLine(document.getElementById('inquirerName').value, 80);
  const role = safeLine(document.getElementById('inquirerRole').value, 40);
  const grade = safeLine(document.getElementById('inquiryGrade').value, 40);
  const marks = safeLine(document.getElementById('inquiryMarks').value, 30);
  const phone = safeLine(document.getElementById('inquiryPhone').value, 20);
  const program = safeLine(inquiryProgram.value, 100);
  const question = safeLine(document.getElementById('inquiryQuestion').value, 400);

  // textContent prevents any supplied input from being interpreted as HTML.
  messagePreview.textContent = [
    'SAMPLE APPLICATION ONLY - NOT SUBMITTED',
    'To: EduBridge Academy (fictional)',
    '',
    `Student name: ${name}`,
    `Applicant: ${role}`,
    `Current / previous class: ${grade}`,
    `Previous exam marks: ${marks}`,
    `Demo contact phone: ${phone}`,
    `Course of interest: ${program}`,
    ...(question ? [`Question: ${question}`] : ['Question: Please share admission requirements and batch information.']),
    '',
    'No message was sent. No information is stored by the academy.'
  ].join('\n');

  if (typeof inquiryDialog.showModal === 'function') {
    inquiryDialog.showModal();
  } else {
    showToast('This browser cannot open the preview dialog. Please use an updated browser.');
  }
});

function closeDialog() {
  if (inquiryDialog.open) inquiryDialog.close();
}

document.getElementById('closeDialog').addEventListener('click', closeDialog);
document.getElementById('backToForm').addEventListener('click', () => {
  closeDialog();
  document.getElementById('inquirerName').focus();
});

inquiryDialog.addEventListener('click', event => {
  // Clicking the dialog backdrop closes it, without affecting dialog contents.
  if (event.target === inquiryDialog) closeDialog();
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) { /* Try the legacy fallback for local-file previews. */ }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
  textarea.remove();
  return copied;
}

document.getElementById('copyMessage').addEventListener('click', async () => {
  const copied = await copyText(messagePreview.textContent);
  showToast(copied ? 'Message copied — this is still only a demo.' : 'Unable to copy automatically. Select and copy the message above.');
});

document.getElementById('footerYear').textContent = String(new Date().getFullYear());

/* ---------------------------------------------
   Academy portfolio interactions
   Everything is client-side only. No PII leaves
   this browser; all portal and admissions data
   is explicitly fictional.
--------------------------------------------- */
const demoCourseData = {"matric-9":{"name":"Grade 9 — Matric","duration":"9 months","batch":"Morning / Evening","summary":"Math, Physics, Chemistry & English","topics":["Mathematics basics","Physics principles","Chemistry foundations","English grammar"]},"matric-10":{"name":"Grade 10 — Matric","duration":"9 months","batch":"Morning / Evening","summary":"Board preparation & concept revision","topics":["Board exam practice","Science numericals","Past paper drills","Time management"]},"pre-med":{"name":"FSc Pre-Medical","duration":"2 academic years","batch":"Morning / Evening","summary":"Biology, Chemistry, Physics","topics":["Biology fundamentals","Chemistry applications","Physics concepts","Board paper preparation"]},"pre-eng":{"name":"FSc Pre-Engineering","duration":"2 academic years","batch":"Morning / Evening","summary":"Mathematics, Physics & Chemistry","topics":["Advanced mathematics","Physics numericals","Chemistry review","Exam strategies"]},"ics":{"name":"ICS — Computer Science","duration":"2 academic years","batch":"Morning / Evening","summary":"Computer Science, Math & Physics","topics":["Computer fundamentals","Programming logic","Mathematics","Exam preparation"]},"icom":{"name":"I.Com — Commerce","duration":"2 academic years","batch":"Morning / Evening","summary":"Accounting, Economics & Business","topics":["Accounting principles","Economics basics","Commerce concepts","Past papers"]},"mdcat":{"name":"MDCAT Preparation","duration":"12 weeks","batch":"Evening / Weekend","summary":"Medical entrance exam practice","topics":["Biology MCQs","Chemistry MCQs","Physics MCQs","Timed mock tests"]},"ecat":{"name":"ECAT Preparation","duration":"12 weeks","batch":"Evening / Weekend","summary":"Engineering entrance test practice","topics":["Mathematics speed drills","Physics MCQs","English aptitude","Mock tests"]},"english":{"name":"Spoken English","duration":"8 weeks","batch":"Evening / Weekend","summary":"Conversation, speaking & confidence","topics":["Everyday conversations","Speaking fluency","Pronunciation","Presentations"]},"it-basics":{"name":"Computer & IT Basics","duration":"8 weeks","batch":"Evening / Weekend","summary":"Office tools and digital literacy","topics":["Computer essentials","Word and Excel","Internet safety","Practical exercises"]},"web-basics":{"name":"Web Development Basics","duration":"12 weeks","batch":"Evening / Weekend","summary":"Introduction to HTML, CSS and web pages","topics":["HTML structure","CSS styling","Responsive layouts","Mini website project"]}};
const courseDialog = document.getElementById('courseDialog');
const portalDialog = document.getElementById('portalDialog');
const demoClassDialog = document.getElementById('demoClassDialog');
const whatsappDialog = document.getElementById('whatsappDialog');
let selectedCourseId = '';

function openDemoDialog(dialog) {
  if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
  else showToast('Please use a browser with native dialog support.');
}
function closeDemoDialog(dialog) {
  if (dialog && dialog.open) dialog.close();
}
function chooseCourseForInquiry(courseName) {
  inquiryProgram.value = courseName;
  closeDemoDialog(courseDialog);
  document.getElementById('admissions').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(function () { document.getElementById('inquirerName').focus({ preventScroll: true }); }, 350);
}

document.querySelectorAll('[data-syllabus]').forEach(function (button) {
  button.addEventListener('click', function () {
    const id = button.dataset.syllabus;
    const course = demoCourseData[id];
    if (!course) return;
    selectedCourseId = id;
    document.getElementById('courseDialogTitle').textContent = course.name;
    document.getElementById('courseDialogDesc').textContent = course.summary + '. All details shown for illustration only.';
    const meta = document.getElementById('courseDialogMeta');
    meta.replaceChildren();
    [['Duration (sample)', course.duration], ['Batch times (sample)', course.batch]].forEach(function (part) {
      const div = document.createElement('div');
      const small = document.createElement('small');
      small.textContent = part[0];
      const strong = document.createElement('strong');
      strong.textContent = part[1];
      div.append(small, strong);
      meta.append(div);
    });
    const list = document.getElementById('courseSyllabus');
    list.replaceChildren();
    course.topics.forEach(function (topic) {
      const li = document.createElement('li');
      li.textContent = topic;
      list.append(li);
    });
    openDemoDialog(courseDialog);
  });
});

document.getElementById('enquireFromDialog').addEventListener('click', function () {
  if (!selectedCourseId) return;
  const card = document.querySelector('[data-courseid="' + selectedCourseId + '"]');
  const btn = card && card.querySelector('[data-course]');
  if (btn) chooseCourseForInquiry(btn.dataset.course);
});

document.querySelectorAll('[data-close]').forEach(function (button) {
  button.addEventListener('click', function () {
    closeDemoDialog(document.getElementById(button.dataset.close));
  });
});
[courseDialog, portalDialog, demoClassDialog, whatsappDialog].forEach(function (dialog) {
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) closeDemoDialog(dialog);
  });
});

document.getElementById('openPortal').addEventListener('click', function () {
  openDemoDialog(portalDialog);
});
document.getElementById('openDemoClass').addEventListener('click', function () {
  document.getElementById('demoClassForm').reset();
  document.getElementById('demoClassResult').hidden = true;
  openDemoDialog(demoClassDialog);
});
document.getElementById('demoClassForm').addEventListener('submit', function (event) {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const subject = document.getElementById('demoClassSubject').value;
  const date = document.getElementById('demoClassDate').value;
  const result = document.getElementById('demoClassResult');
  result.textContent = 'Sample booking preview: ' + subject + ' for ' + date + '. No class has been booked or requested. This is an interactive demonstration.';
  result.hidden = false;
});
['floatingWhatsApp', 'contactWhatsApp'].forEach(function (id) {
  document.getElementById(id).addEventListener('click', function () { openDemoDialog(whatsappDialog); });
});
document.getElementById('copyWhatsAppPreview').addEventListener('click', async function () {
  const ok = await copyText(document.getElementById('whatsappPreview').textContent);
  showToast(ok ? 'Sample message copied — not sent.' : 'Copy the message manually.');
});

/* Build simple valid single-page PDF files without external JS libraries.
   Every page prominently states that it is DEMO ONLY. */
function buildDemoPdf(title, contentLines) {
  function clean(s) {
    return String(s).normalize('NFKD').replace(/[^\x20-\x7E]/g, '-').replace(/[\\()]/g, '\\$&');
  }
  const allLines = [
    'EDUBRIDGE ACADEMY - FICTIONAL WEBSITE DEMO',
    '',
    title,
    'DEMO ONLY - NOT AN OFFICIAL ACADEMIC OR PAYMENT DOCUMENT',
    '',
    ...contentLines,
    '',
    'This document is an illustrative downloadable template by NexOrbit.',
    'It must not be used as an official fee challan, result, notice, or exam paper.'
  ];
  const wrapped = [];
  allLines.forEach(function (raw) {
    const line = clean(raw);
    if (!line) { wrapped.push(''); return; }
    const words = line.split(/\s+/);
    let current = '';
    words.forEach(function (word) {
      if (current && (current.length + word.length + 1) > 88) { wrapped.push(current); current = word; }
      else current = current ? current + ' ' + word : word;
    });
    if (current) wrapped.push(current);
  });
  const commands = ['BT', '/F1 12 Tf', '47 782 Td', '17 TL'];
  wrapped.slice(0, 39).forEach(function (line, i) {
    if (i === 0) commands.push('/F1 13 Tf');
    if (i === 2) commands.push('/F1 16 Tf');
    if (i === 3) commands.push('/F1 10 Tf');
    if (i === 5) commands.push('/F1 11 Tf');
    commands.push('(' + line + ') Tj');
    commands.push('T*');
  });
  commands.push('ET');
  const stream = commands.join('\n') + '\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream'
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach(function (object, i) {
    offsets.push(pdf.length);
    pdf += (i + 1) + ' 0 obj\n' + object + '\nendobj\n';
  });
  const xref = pdf.length;
  pdf += 'xref\n0 6\n0000000000 65535 f \n';
  offsets.slice(1).forEach(function (offset) {
    pdf += String(offset).padStart(10, '0') + ' 00000 n \n';
  });
  pdf += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return new Blob([pdf], { type: 'application/pdf' });
}
function downloadDemoPdf(name, title, lines) {
  const blob = buildDemoPdf(title, lines);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  showToast('Sample PDF prepared for download — not an official document.');
}

const resourcePdfData = {
  notes: { file: 'EduBridge_SAMPLE_Math_Notes.pdf', title: 'Mathematics - Sample Revision Notes', lines: [
    'Class: Matric - Grade 10 (illustrative)',
    '1. Factorization: a^2 - b^2 = (a + b)(a - b)',
    '2. Linear equations: isolate the variable using equal operations.',
    '3. Quadratics: a*x^2 + b*x + c = 0',
    'Practice: Solve 3x + 7 = 25.',
    'Practice: Factor x^2 - 9.',
    'Practice: If f(x) = 2x + 5, calculate f(4).',
    'These are sample exercises only, not an official syllabus.'
  ]},
  paper: { file: 'EduBridge_SAMPLE_Entry_Test_Practice.pdf', title: 'Sample Entry Test Practice Paper', lines: [
    'Practice Paper - ECAT/MDCAT Style (illustrative, not official)',
    'Q1. 15% of 200 = ? A) 20  B) 25  C) 30  D) 40',
    'Q2. Velocity is measured in which SI unit?',
    'A) m/s  B) kg  C) m^2  D) N',
    'Q3. Which organelle is the powerhouse of a cell?',
    'A) Nucleus  B) Mitochondrion  C) Ribosome  D) Vacuole',
    'Q4. Simplify: (x + 2)(x - 2).',
    'Sample answer key: 1-C, 2-A, 3-B, 4-x^2-4.',
    'Use this paper as an example of the download experience.'
  ]},
  date: { file: 'EduBridge_SAMPLE_Test_Date_Sheet.pdf', title: 'Sample Weekly Test Date Sheet', lines: [
    'Grade 10 Practice Schedule - December 2026 (illustrative)',
    'Monday 07 Dec   Mathematics   09:00 AM',
    'Tuesday 08 Dec  English       09:00 AM',
    'Wednesday 09 Dec  Physics     09:00 AM',
    'Thursday 10 Dec  Chemistry    09:00 AM',
    'Friday 11 Dec   Biology      09:00 AM',
    'No actual tests, dates or batches are announced.'
  ]}
};
document.querySelectorAll('[data-pdf]').forEach(function (button) {
  button.addEventListener('click', function () {
    const doc = resourcePdfData[button.dataset.pdf];
    if (doc) downloadDemoPdf(doc.file, doc.title, doc.lines);
  });
});
document.getElementById('downloadVoucher').addEventListener('click', function () {
  downloadDemoPdf('EduBridge_SAMPLE_Fee_Voucher_NOT_PAYABLE.pdf', 'Sample Fee Voucher - Not Payable', [
    'Student: Ali Student (fictional)',
    'Student ID: ED-101 (demo)',
    'Class: Grade 10',
    'Period: November 2026 (sample)',
    'Status: UNPAID - illustration only',
    'Payable amount: NOT APPLICABLE',
    'Account number / bank: NONE - do not make payments',
    'This PDF demonstrates layout and download only.',
    'A real academy must generate authorized vouchers securely.'
  ]);
});
