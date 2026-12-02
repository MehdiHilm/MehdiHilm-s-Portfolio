/* =========================================================
   Mehdi Hilm · Gaming Creator — vanilla JS, no dependencies
   ========================================================= */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------------- Video data ---------------- */
const VIDEOS = {
  bangers: [
    { id: 'kShf31Zxemk', title: 'FUT Draft challenge vs MENCHY_WEEB: who won? 😂', game: 'FIFA 21', views: '855K' },
    { id: 'Kw4mw-pT0as', title: 'The +195 Draft challenge. Did I make it? 🔥', game: 'FIFA 21', views: '818K' },
    { id: 'zhAzlWurTlM', title: 'I played MENCHY_WEEB… and he got me 😒', game: 'FIFA 22', views: '691K' },
    { id: 'z0UFkarqkYk', title: 'YouTubers pick my FUT Draft players 🤩', game: 'FIFA 23', views: '606K' },
    { id: 'VSaJC5Ud38c', title: 'I moved to a brand new city ✈️🏙️ (RP #1)', game: 'GTA V RP', views: '544K' },
    { id: '3vAhdLmkxCw', title: 'First Arab nation to win the World Cup 🇲🇦🏆', game: 'FC 24 · Player Career', views: '510K' },
  ],
  fresh: [
    { id: 'aAPUEjSH3fU', title: 'I made a GTA 6 FUT DRAFT in EA FC 27 😂🔥', game: 'EA FC 27', views: '50K', isNew: true },
    { id: 'B2V9LU19ED0', title: "I challenged the world's #1 ranked eFootball player 🤯", game: 'eFootball', views: '192K', isNew: true },
    { id: 'ggkLDNA3j6o', title: 'I burned the coins on the new Buck Henry… 😱', game: 'eFootball', views: '76K', isNew: true },
    { id: 'WnRlNF7vo5o', title: "I got ALL the Ballon d'Or event players 🏆", game: 'eFootball', views: '97K', isNew: true },
    { id: '87HsQL8cPaI', title: 'From Zero #6: testing a Halloween event player 🎃', game: 'EA FC 27', views: '82K', isNew: true },
    { id: 'Fq-ktS8asDE', title: 'From Scratch #7: the strongest Draft… but! 🤨', game: 'EA FC', views: '69K', isNew: true },
  ],
  collabs: [
    { id: 'Gknn81xlxJM', title: 'A YouTuber team for the World Cup. Who wins?', game: 'with Abdo 2xd & friends', views: '1.6M' },
    { id: 'pSEzt1rdvIg', title: 'I challenged Abdelhamid Sabiri in eFootball 🔥⚽', game: 'with Ahmed Sabiri Gaming', views: '414K' },
    { id: '6EmBG6Z7OfU', title: 'Which Arab national team is the strongest? 👀', game: 'with Abdo 2xd', views: '264K' },
    { id: 'B2V9LU19ED0', title: "Taking on the world's #1 eFootball player 🤯", game: 'with Zakaria_Jylaly', views: '192K' },
    { id: 'lnFC45wpjAw', title: 'Opening the strongest defensive Legends pack 🤯', game: 'eFootball squad collab', views: '152K' },
    { id: 'y1RlSv8m2RU', title: "Mehdi's setup video 🖥️", game: 'with RedLine', views: '74K' },
  ],
};

const grid = $('#videoGrid');

function renderVideos(key) {
  grid.innerHTML = VIDEOS[key]
    .map(
      (v, i) => `
      <a class="video" href="https://youtu.be/${v.id}" target="_blank" rel="noopener"
         style="animation-delay:${i * 60}ms">
        <div class="video__thumb">
          <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" />
          <span class="video__tag ${v.isNew ? 'video__tag--new' : ''}">
            ${v.isNew ? 'NEW' : '👁 ' + v.views}
          </span>
        </div>
        <div class="video__body">
          <p class="video__title">${v.title}</p>
          <p class="video__meta">${v.game} · ${v.views} views</p>
        </div>
      </a>`
    )
    .join('');
}

$$('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    $$('.tab').forEach((t) => {
      t.classList.toggle('is-active', t === tab);
      t.setAttribute('aria-selected', t === tab);
    });
    renderVideos(tab.dataset.tab);
  });
});
renderVideos('bangers');

/* ---------------- Reveal on scroll ---------------- */
const revealTargets = $$(
  '.section__head, .scoreboard, .hype, .brand, .offer, .badge, .squad li, .contact__copy, .form'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.children];
      const delay = Math.max(0, siblings.indexOf(entry.target)) * 70;
      entry.target.style.transitionDelay = `${Math.min(delay, 420)}ms`;
      entry.target.classList.add('is-in');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => revealObserver.observe(el));

/* ---------------- Count-up scoreboard ---------------- */
function formatCount(n, el) {
  if (el.dataset.plain !== undefined) return String(Math.round(n));
  const f = el.dataset.format;
  if (f === 'm') return (n / 1e6).toFixed(1) + 'M';
  if (f === 'k') return Math.round(n / 1e3) + 'K';
  return Math.round(n).toLocaleString('en-US');
}

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = el.dataset.plain !== undefined ? 1990 : 0;
  if (reduceMotion) {
    el.textContent = formatCount(target, el);
    return;
  }
  const duration = 1600;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = formatCount(start + (target - start) * eased, el);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        countUp(e.target);
        countObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.6 }
);
$$('[data-count]').forEach((el) => countObserver.observe(el));

/* ---------------- Confetti ---------------- */
const canvas = $('#confetti');
const ctx = canvas.getContext('2d');
let pieces = [];
let confettiRunning = false;
const COLORS = ['#c6ff3d', '#ff3d8b', '#38e1ff', '#ffcc3d', '#ffffff'];

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function confetti({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 140, spread = 1 } = {}) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (4 + Math.random() * 9) * spread;
    pieces.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 10,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      life: 0,
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(drawConfetti);
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter((p) => p.y < window.innerHeight + 40 && p.life < 260);
  pieces.forEach((p) => {
    p.vy += 0.28;
    p.vx *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.life / 8)));
    ctx.restore();
  });
  if (pieces.length) requestAnimationFrame(drawConfetti);
  else {
    confettiRunning = false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ---------------- Toast ---------------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ---------------- Player card: tilt + pack opening ---------------- */
const card = $('#playerCard');
const hint = $('#cardHint');
const packLines = [
  '🎉 WALKOUT! 99-rated creator packed!',
  '🔥 TOTW upgrade: +1 hype',
  '🇲🇦 Moroccan legend unlocked',
  '😱 He packed himself. Again.',
  '📦 Pack luck: 100%',
];
let packCount = 0;

if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--ry', `${px * 22}deg`);
    card.style.setProperty('--rx', `${-py * 22}deg`);
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  });
}

card.addEventListener('click', () => {
  card.classList.remove('is-opening');
  void card.offsetWidth; // restart animation
  card.classList.add('is-opening');
  const r = card.getBoundingClientRect();
  setTimeout(() => confetti({ x: r.left + r.width / 2, y: r.top + r.height / 3 }), 300);
  toast(packLines[packCount % packLines.length]);
  packCount++;
  hint.textContent = packCount > 2 ? '↑ ok you can stop now 😂' : '↑ again? go on…';
});

/* ---------------- Glitch the name every few seconds ---------------- */
if (!reduceMotion) {
  const glitches = $$('.glitch');
  setInterval(() => {
    const g = glitches[(Math.random() * glitches.length) | 0];
    g.classList.add('is-glitching');
    setTimeout(() => g.classList.remove('is-glitching'), 380);
  }, 3200);
}

/* ---------------- Hype button ---------------- */
const hypeBtn = $('#hypeBtn');
const hypeCount = $('#hypeCount');
const hypeRank = $('#hypeRank');
const RANKS = [
  [0, 'Bronze'],
  [10, 'Silver'],
  [25, 'Gold'],
  [50, 'Inform 🔥'],
  [100, 'TOTY 💎'],
  [200, 'Icon 👑'],
];
const EMOJIS = ['🔥', '⚽', '🏆', '😱', '🤯', '🇲🇦', '💥', '🎮'];

let hype = 0;
try {
  hype = Number(localStorage.getItem('mh-hype')) || 0;
} catch (_) {}

function renderHype() {
  hypeCount.textContent = hype;
  const rank = RANKS.filter(([min]) => hype >= min).pop()[1];
  if (hypeRank.textContent !== rank) {
    if (hype > 0) toast(`⬆️ Hype rank up: ${rank}`);
    hypeRank.textContent = rank;
  }
}
hypeRank.textContent = RANKS.filter(([min]) => hype >= min).pop()[1];
hypeCount.textContent = hype;

hypeBtn.addEventListener('click', (e) => {
  hype++;
  try {
    localStorage.setItem('mh-hype', hype);
  } catch (_) {}
  renderHype();
  if (reduceMotion) return;
  const x = e.clientX || hypeBtn.getBoundingClientRect().left + 60;
  const y = e.clientY || hypeBtn.getBoundingClientRect().top;
  for (let i = 0; i < 3; i++) {
    const f = document.createElement('span');
    f.className = 'fly';
    f.textContent = EMOJIS[(Math.random() * EMOJIS.length) | 0];
    f.style.left = `${x - 12}px`;
    f.style.top = `${y - 20}px`;
    f.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
    f.style.setProperty('--rot', `${(Math.random() - 0.5) * 90}deg`);
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 950);
  }
  if (hype % 25 === 0) confetti({ x, y, count: 90 });
});

/* ---------------- Copy email ---------------- */
$('#copyEmail').addEventListener('click', async (e) => {
  const email = 'mehdihilm.ads@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    e.currentTarget.textContent = 'Copied! GG ✅';
    toast('📋 Email copied. Talk soon!');
  } catch (_) {
    toast(email);
  }
});

/* ---------------- Contact form → mailto ---------------- */
const form = $('#contactForm');
const formError = $('#formError');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').trim();
  const brand = (data.get('brand') || '').trim();
  const message = (data.get('message') || '').trim();

  let error = '';
  if (name.length < 2) error = 'Who are you? Drop your name 👀';
  else if (message.length < 5) error = 'Give me a little more about the idea 🙏';

  if (error) {
    formError.textContent = error;
    form.classList.remove('shake');
    void form.offsetWidth;
    form.classList.add('shake');
    return;
  }
  formError.textContent = '';

  const subject = `Collab idea from ${name}${brand ? ' (' + brand + ')' : ''}`;
  const body = `Hey Mehdi,\n\n${message}\n\n— ${name}${brand ? '\n' + brand : ''}`;
  window.location.href = `mailto:mehdihilm.ads@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  confetti({ count: 120 });
  toast('🚀 Opening your email app…');
});

/* ---------------- Konami code easter egg ---------------- */
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;
window.addEventListener('keydown', (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  konamiIndex = key === KONAMI[konamiIndex] ? konamiIndex + 1 : key === KONAMI[0] ? 1 : 0;
  if (konamiIndex === KONAMI.length) {
    konamiIndex = 0;
    toast('🕹️ Cheat code activated: unlimited FUT coins (not really)');
    for (let i = 0; i < 5; i++) {
      setTimeout(
        () => confetti({ x: Math.random() * window.innerWidth, y: window.innerHeight * 0.3, count: 80 }),
        i * 220
      );
    }
  }
});

/* ---------------- Footer year ---------------- */
$('#year').textContent = new Date().getFullYear();
