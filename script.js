const DEVEX_RATE = 0.00255;
const ROBUX_MARKUP = 0.30;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

function splitWords(el) {
  if (el.dataset.split === 'done') return;
  const text = el.textContent.trim();
  el.textContent = '';
  const words = text.split(' ');
  words.forEach((w, i) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'word';
    const inner = document.createElement('span');
    inner.textContent = w + (i < words.length - 1 ? '\u00A0' : '');
    wordSpan.appendChild(inner);
    el.appendChild(wordSpan);
  });
  el.dataset.split = 'done';
}

document.querySelectorAll('.split').forEach(splitWords);

const heroSplit = document.querySelector('#top .split');
const heroReveals = document.querySelectorAll('#top .reveal-up');

function activateHero() {
  if (heroSplit) heroSplit.classList.add('in');
  heroReveals.forEach(el => el.classList.add('in'));
}

const splitIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      splitIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.split').forEach(el => {
  if (!el.closest('#top')) splitIO.observe(el);
});

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-up').forEach(el => {
  if (!el.closest('#top')) revealIO.observe(el);
});

const preloader = document.getElementById('preloader');
const loadPercent = document.getElementById('loadPercent');
const loadBarFill = document.getElementById('loadBarFill');
const duration = prefersReduced ? 350 : 1700;
const startTime = performance.now();

function finishLoad() {
  preloader.classList.add('exit');
  document.body.classList.remove('loading');
  document.body.classList.add('ready');
  activateHero();
  setTimeout(() => { preloader.remove(); }, prefersReduced ? 200 : 950);
}

function tick(now) {
  const elapsed = now - startTime;
  const progress = Math.min(elapsed / duration, 1);
  const eased = 1 - Math.pow(1 - progress, 3);
  const pct = Math.round(eased * 100);
  loadPercent.textContent = pct;
  loadBarFill.style.width = pct + '%';
  if (progress < 1) {
    requestAnimationFrame(tick);
  } else {
    finishLoad();
  }
}
requestAnimationFrame(tick);

const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const height = h.scrollHeight - h.clientHeight;
  const pct = height > 0 ? (scrolled / height) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

if (isFinePointer) {
  document.documentElement.classList.add('has-cursor');
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  function cursorLoop() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(cursorLoop);
  }
  cursorLoop();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .gallery-item, input, .skill-chip')) ring.classList.add('cursor-active');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .gallery-item, input, .skill-chip')) ring.classList.remove('cursor-active');
  });

  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

const iceField = document.getElementById('iceField');
const frostToggle = document.getElementById('frostToggle');
let frostOn = !prefersReduced;

function buildIceField() {
  iceField.innerHTML = '';
  const mobile = window.innerWidth < 640;
  const snowCount = mobile ? 14 : 26;
  const shardCount = mobile ? 5 : 9;

  for (let i = 0; i < snowCount; i++) {
    const dot = document.createElement('div');
    dot.className = 'snow-dot';
    const size = Math.random() * 3 + 2;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';
    dot.style.left = Math.random() * 100 + 'vw';
    dot.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
    dot.style.setProperty('--flake-o', (Math.random() * 0.35 + 0.3).toFixed(2));
    dot.style.animationDuration = (Math.random() * 8 + 10) + 's';
    dot.style.animationDelay = (Math.random() * -14) + 's';
    iceField.appendChild(dot);
  }

  for (let i = 0; i < shardCount; i++) {
    const shard = document.createElement('div');
    shard.className = 'ice-shard';
    const size = Math.random() * 34 + 18;
    shard.style.width = size + 'px';
    shard.style.height = size + 'px';
    shard.style.left = Math.random() * 100 + 'vw';
    shard.style.top = Math.random() * 100 + 'vh';
    shard.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    shard.style.setProperty('--dy', (Math.random() * 80 - 40) + 'px');
    shard.style.setProperty('--rot', (Math.random() * 50 - 25) + 'deg');
    shard.style.animationDuration = (Math.random() * 10 + 14) + 's';
    shard.style.animationDelay = (Math.random() * -14) + 's';
    shard.innerHTML = '<svg viewBox="0 0 100 100"><use href="#crystal"></use></svg>';
    iceField.appendChild(shard);
  }
}

function setFrost(on) {
  frostOn = on;
  iceField.classList.toggle('paused', !on);
  frostToggle.querySelector('span').textContent = 'Frost: ' + (on ? 'on' : 'off');
}

buildIceField();
setFrost(frostOn);
window.addEventListener('resize', () => { if (frostOn) buildIceField(); });
frostToggle.addEventListener('click', () => setFrost(!frostOn));

const skillsStrip = document.getElementById('skillsStrip');
let dragging = false, dragStartX = 0, dragScrollStart = 0;

skillsStrip.addEventListener('pointerdown', (e) => {
  dragging = true;
  skillsStrip.classList.add('dragging');
  dragStartX = e.clientX;
  dragScrollStart = skillsStrip.scrollLeft;
  skillsStrip.setPointerCapture(e.pointerId);
});
skillsStrip.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  skillsStrip.scrollLeft = dragScrollStart - (e.clientX - dragStartX);
});
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => {
  skillsStrip.addEventListener(ev, () => {
    dragging = false;
    skillsStrip.classList.remove('dragging');
  });
});

document.querySelectorAll('.accordion-item.is-open .accordion-panel').forEach(p => {
  p.style.maxHeight = p.scrollHeight + 'px';
});

document.querySelectorAll('.accordion-item').forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  const panel = item.querySelector('.accordion-panel');
  trigger.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.accordion-item').forEach(other => {
      other.classList.remove('is-open');
      other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.accordion-panel').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

const filterPills = document.querySelectorAll('.filter-pill');
const workCards = document.querySelectorAll('.work-card');

filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const filter = pill.dataset.filter;
    workCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

const galleryIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('thawed');
      galleryIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.gallery-item').forEach(item => galleryIO.observe(item));

const lightbox = document.getElementById('lightbox');
const lightboxMedia = document.getElementById('lightboxMedia');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeGallery = [];
let activeIndex = 0;

function renderLightbox() {
  const item = activeGallery[activeIndex];
  const type = item.dataset.type;
  const media = item.querySelector('.gallery-media');
  const src = media ? media.getAttribute('src') : '';
  const caption = item.dataset.caption || '';

  lightboxMedia.innerHTML = type === 'video'
    ? `<video src="${src}" controls autoplay playsinline></video>`
    : `<img src="${src}" alt="${caption.replace(/"/g, '&quot;')}">`;
  lightboxCaption.textContent = caption;

  const multi = activeGallery.length > 1;
  lightboxPrev.hidden = !multi;
  lightboxNext.hidden = !multi;
}

function openLightbox(card, index) {
  activeGallery = Array.from(card.querySelectorAll('.gallery-item'));
  activeIndex = index;
  renderLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxMedia.innerHTML = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery').forEach(gallery => {
  const items = Array.from(gallery.querySelectorAll('.gallery-item'));
  items.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(item.closest('.work-card'), index));
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
lightboxPrev.addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + activeGallery.length) % activeGallery.length;
  renderLightbox();
});
lightboxNext.addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % activeGallery.length;
  renderLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxPrev.click();
  if (e.key === 'ArrowRight') lightboxNext.click();
});

const fabMain = document.getElementById('fabMain');
const fabMenu = document.getElementById('fabMenu');
const fabContainer = document.getElementById('fabContainer');

function toggleFab(open) {
  const state = open !== undefined ? open : !fabMenu.classList.contains('open');
  fabMenu.classList.toggle('open', state);
  fabMain.setAttribute('aria-expanded', state);
}

fabMain.addEventListener('click', () => toggleFab());
fabMenu.querySelectorAll('a.fab-item').forEach(a => a.addEventListener('click', () => toggleFab(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleFab(false); });
document.addEventListener('click', (e) => {
  if (!fabContainer.contains(e.target)) toggleFab(false);
});

const jobPriceInput = document.getElementById('jobPrice');
const cashOut = document.getElementById('cashOut');
const robuxOut = document.getElementById('robuxOut');
const baseRobuxOut = document.getElementById('baseRobuxOut');

function formatUSD(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function formatRobux(n) {
  return Math.ceil(n).toLocaleString('en-US');
}
function updateCalc() {
  const usd = Math.max(0, parseFloat(jobPriceInput.value) || 0);
  const baseRobux = usd / DEVEX_RATE;
  const totalRobux = baseRobux * (1 + ROBUX_MARKUP);
  cashOut.textContent = formatUSD(usd);
  baseRobuxOut.textContent = formatRobux(baseRobux);
  robuxOut.textContent = formatRobux(totalRobux) + ' R$';
}
jobPriceInput.addEventListener('input', updateCalc);
updateCalc();

const discordCopy = document.getElementById('discordCopy');
discordCopy.addEventListener('click', () => {
  const label = discordCopy.querySelector('span');
  const original = label.textContent;
  navigator.clipboard.writeText('coldishere').then(() => {
    label.textContent = 'Copied!';
    setTimeout(() => { label.textContent = original; }, 1800);
  }).catch(() => {
    label.textContent = 'coldishere';
  });
});
