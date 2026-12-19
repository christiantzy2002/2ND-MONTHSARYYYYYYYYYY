'use strict';
// PERSONALIZE HERE: replace captions, dates, and photo paths with your real memories.
const memories = [
  { title: 'Our food date', caption: 'A simple meal, a memory worth keeping.', image: 'photos/memory1.jpg' },
  { title: 'Our concert night', caption: 'The lights, the music, and this moment together.', image: 'photos/memory2.jpg' },
  { title: 'Our adventure', caption: 'Another place, another favorite photo.', image: 'photos/memory3.jpg' }
];
const reasons = [
  ['You made an ordinary day unforgettable', 'Sino mag-aakala na dahil lang bored tayo that day, makikilala ko yung taong gusto kong mahalin araw-araw? Buti na lang nag-Bumble tayo, babyyy. ♡'],
  ['Your gentle heart', 'Akala ko masungit ka nung una, pero ang nakilala ko pala is someone so mabait, thoughtful, and caring. Ang swerte ko sayo, Hannah.'],
  ['You make me feel loved', 'Nung nagkasakit ako, ramdam na ramdam ko yung pag-aalala mo. Kahit yung simpleng pagpapahiram mo ng jacket, hindi ko yun makakalimutan.'],
  ['Every first with you', 'Our first date, first rides, first concert, and every little adventure. Kahit may aberya, basta kasama kita, masaya pa rin ako.'],
  ['You let me into your world', 'Thank you for introducing me to Tito and Tita, and for letting me know more of the people you love. I never take that trust for granted.'],
  ['You chose me on October 16', 'Sa Patcakes, akala ko simpleng date lang. Hindi ko alam na uuwi akong may pinakamagandang sagot. Thank you for saying yes, babyyy.'],
  ['You are my safe place', 'Sa mga random kwento, kulitan, at tahimik na moments, ikaw yung taong gusto kong takbuhan at pakinggan. I hope I make you feel that safe too.'],
  ['I want to keep choosing you', 'Hindi lang dahil second monthsary natin ngayon. Gusto kitang mahalin sa ordinary days, sa mahihirap na araw, at sa lahat ng monthsary na darating. Ikaw pa rin, Hannah Nicole Dumlao. ♡']
];
const milestones = [
  { date: 'CHAPTER ONE', title: 'The day we met', text: 'Who knew one hello could turn into something this special?' },
  { date: 'CHAPTER TWO', title: 'Our first real conversation', text: 'Somehow, talking to you became the easiest part of my day.' },
  { date: 'OCTOBER 16 · CHAPTER THREE', title: 'October 16 · The day you said yes', text: 'The day you said yes to being my girlfriend. The happiest surprise at Patcakes, babyyy. ♡' },
  { date: 'TODAY & BEYOND', title: 'Our second monthsary', text: 'Still choosing you, and excited for all the chapters ahead.' }
];
const $ = (selector) => document.querySelector(selector);
// Love-lock: a playful client-side gate, not secure protection for private content.
const PIN = '081626';
let enteredPin = '';
let wrongTimer = null;
let wrongIndex = 0;
const pinGate = $('#pinGate');
const wrongGate = $('#wrongGate');
const pinStatus = $('#pinStatus');
const galleryPhotos = [...document.querySelectorAll('#gallery img')];
function drawPin() {
  document.querySelectorAll('#pinDots span').forEach((dot,i) => dot.classList.toggle('filled',i < enteredPin.length));
  $('#pinDots').setAttribute('aria-label', `${enteredPin.length} of 6 digits entered`);
}
function showWrongPhoto() {
  if (!galleryPhotos.length) return;
  const img = galleryPhotos[wrongIndex % galleryPhotos.length];
  $('#wrongPhoto').src = img.src;
  $('#wrongPhoto').alt = img.alt;
  $('#wrongCaption').textContent = img.closest('.photo-card').querySelector('strong').textContent;
  wrongIndex++;
}
function checkPin() {
  if (enteredPin.length !== 6) return;
  if (enteredPin === PIN) {
    pinGate.hidden = true;
    $('#welcome').hidden = false;
    $('#enterBtn').focus();
  } else {
    pinGate.hidden = true;
    wrongGate.hidden = false;
    wrongIndex = 0;
    showWrongPhoto();
    clearInterval(wrongTimer);
    wrongTimer = setInterval(showWrongPhoto, 2400);
    $('#retryPin').focus();
  }
  enteredPin = '';
  drawPin();
}
function addDigit(digit) {
  if (pinGate.hidden || enteredPin.length >= 6) return;
  enteredPin += digit;
  pinStatus.textContent = 'Every little number brings you closer ♡';
  drawPin();
  if (enteredPin.length === 6) setTimeout(checkPin, 200);
}
$('#pinPad').querySelectorAll('[data-digit]').forEach(btn => btn.addEventListener('click', () => addDigit(btn.dataset.digit)));
$('#pinDelete').addEventListener('click', () => { enteredPin = enteredPin.slice(0,-1); drawPin(); });
$('#pinClear').addEventListener('click', () => { enteredPin = ''; drawPin(); });
$('#retryPin').addEventListener('click', () => {
  clearInterval(wrongTimer); wrongTimer = null;
  wrongGate.hidden = true; pinGate.hidden = false;
  enteredPin = ''; drawPin();
  pinStatus.textContent = 'Try again, babyyy ♡';
  $('#pinPad [data-digit="1"]').focus();
});
document.addEventListener('keydown', e => {
  if (pinGate.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  if (/^[0-9]$/.test(e.key)) addDigit(e.key);
  if (e.key === 'Backspace') { enteredPin = enteredPin.slice(0,-1); drawPin(); }
  if (e.key === 'Escape') { enteredPin = ''; drawPin(); }
});
const enterBtn = $('#enterBtn');
enterBtn.addEventListener('click', () => {
  $('#welcome').hidden = true;
  $('#site').hidden = false;
  document.body.style.overflow = '';
  window.scrollTo(0, 0);
  startHearts();
  startFloatingStickers();
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
document.body.style.overflow = 'hidden';
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .1 });
const menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$('#nav').querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  $('#nav').classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));
// Photos are written directly into HTML so they display even if JavaScript is unavailable.
const dialog = $('#photoDialog');
document.querySelectorAll('#gallery img').forEach(img => {
  img.closest('.photo-card').addEventListener('click', () => {
    $('#dialogImage').src = img.src;
    $('#dialogImage').alt = img.alt;
    $('#dialogCaption').textContent = img.closest('.photo-card').querySelector('strong').textContent;
    dialog.showModal();
  });
});
$('#closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
reasons.forEach(([title, answer]) => {
  const card = document.createElement('button'); card.type = 'button'; card.className = 'reason-card'; card.setAttribute('aria-pressed', 'false');
  const prompt = document.createElement('span'); prompt.className = 'prompt';
  const icon = document.createElement('span'); icon.className = 'icon'; icon.textContent = '♡';
  const heading = document.createElement('strong'); heading.textContent = title;
  const hint = document.createElement('small'); hint.textContent = 'tap to reveal';
  prompt.append(icon, document.createElement('br'), heading, document.createElement('br'), hint);
  const reveal = document.createElement('span'); reveal.className = 'answer'; reveal.textContent = answer;
  card.append(prompt, reveal);
  card.addEventListener('click', () => { const open = card.classList.toggle('flipped'); card.setAttribute('aria-pressed', String(open)); });
  $('#reasonGrid').append(card);
});
milestones.forEach(item => {
  const card = document.createElement('article'); card.className = 'milestone';
  const date = document.createElement('span'); date.textContent = item.date;
  const title = document.createElement('h3'); title.textContent = item.title;
  const text = document.createElement('p'); text.textContent = item.text;
  card.append(date, title, text); $('#timeline').append(card);
});
const envelope = $('#envelope');
function toggleEnvelope(forceClose = false) {
  const open = forceClose ? false : !envelope.classList.contains('open');
  envelope.classList.toggle('open', open);
  envelope.setAttribute('aria-expanded', String(open));
  envelope.setAttribute('aria-label', open ? 'Close the love note' : 'Open the love note');
  $('#secretMessage').hidden = !open;
  if (open) { burstHearts(); setTimeout(() => $('#secretMessage').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 150); }
}
envelope.addEventListener('click', () => toggleEnvelope());
$('#againBtn').addEventListener('click', () => { toggleEnvelope(true); envelope.focus(); });
let heartTimer;
function createHeart() {
  const heart = document.createElement('span'); heart.className = 'floating-heart'; heart.textContent = Math.random() > .5 ? '♥' : '♡';
  heart.style.setProperty('--left', `${Math.random() * 100}%`);
  heart.style.setProperty('--size', `${12 + Math.random() * 17}px`);
  heart.style.setProperty('--duration', `${6 + Math.random() * 5}s`);
  $('#hearts').append(heart);
  heart.addEventListener('animationend', () => heart.remove(), { once: true });
}
function startHearts() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || heartTimer) return;
  heartTimer = setInterval(() => { if (!document.hidden) createHeart(); }, 950);
}
function burstHearts() { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 12; i++) setTimeout(createHeart, i * 90); }

// Decorative floating cartoon stickers and hearts, started after the site unlocks.
let stickerTimer;
function floatSticker() {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.querySelector('#floatingStickers');
  if (!layer || layer.childElementCount > 10) return;
  const useHeart = Math.random() < .55;
  const el = useHeart ? document.createElement('span') : document.createElement('img');
  el.className = 'float-sticker' + (useHeart ? ' is-heart' : '');
  const size = useHeart ? 24 + Math.random()*25 : 35 + Math.random()*27;
  el.style.width = size+'px'; el.style.height = size+'px';
  el.style.left = (Math.random()<.5 ? 1+Math.random()*9 : 88+Math.random()*9)+'%';
  el.style.setProperty('--fly-time',(9+Math.random()*5)+'s');
  if (useHeart) el.textContent = Math.random()<.5 ? '♥' : '♡';
  else {
    el.src = ['stickers/portrait.png','stickers/fingerheart.png','stickers/heart-hug.png'][Math.floor(Math.random()*3)];
    el.alt = '';
    el.addEventListener('error',()=>{el.replaceWith(document.createTextNode(''));},{once:true});
  }
  layer.append(el);
  el.addEventListener('animationend',()=>el.remove(),{once:true});
}
function startFloatingStickers() {
  if (!stickerTimer) stickerTimer = setInterval(floatSticker,1500);
}
