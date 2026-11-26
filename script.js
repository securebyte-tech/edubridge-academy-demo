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
  const program = safeLine(inquiryProgram.value, 100);
  const question = safeLine(document.getElementById('inquiryQuestion').value, 500);

  // textContent prevents any supplied input from being interpreted as HTML.
  messagePreview.textContent = [
    'Hello EduBridge Academy (demo),',
    '',
    `My name is ${name}. I am a ${role.toLowerCase()}.`,
    `I would like to ask about ${program}.`,
    ...(question ? ['', `My question: ${question}`] : ['', 'Could you please share current admissions requirements and available batches?']),
    '',
    'Thank you.'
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