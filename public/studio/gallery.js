import { pick, many, reduceMotion, limit, chipList, appendHTML, frameCanvas, visible } from './content.js';
const projects = [
  {
    name: 'Twenty4 DigiGold',
    summary:
      'I build storefronts and admin tools for jewellers, connecting live rates, purchases and transaction history.',
    tags: 'Next.js|Node.js|PostgreSQL',
    url: 'https://digigold.twenty4.in/',
    metric: 'Live',
    label: 'gold rate updates',
    tint: '#f3bb65',
    demo: 'stores',
  },
  {
    name: 'Weather Forecast',
    summary: 'A city search brings together the current temperature, humidity and upcoming forecast.',
    tags: 'React|Weather API|CSS',
    url: 'https://weather-app-two-pi-85.vercel.app/',
    repo: 'Weather-App',
    metric: 'API',
    label: 'weather by city',
    tint: '#8cdcff',
    demo: 'weather',
  },
  {
    name: 'Wallet IQ',
    summary: 'I use OCR to read receipts and AI to suggest a spending category for each purchase.',
    tags: 'OCR|OpenAI|Prisma',
    url: 'https://ai-expense-tracker-sage-seven.vercel.app/',
    repo: 'ai-expense-tracker',
    metric: 'OCR',
    label: 'receipt recognition',
    tint: '#88efca',
    demo: 'reader',
  },
  {
    name: 'Smart Teacher Register',
    summary: 'A digital class register that brings attendance, marks and fee records together for teachers.',
    tags: 'Next.js|TypeScript|Prisma',
    url: 'https://smart-teacher-register-pej4.vercel.app/',
    repo: 'smart-teacher-register',
    metric: '3',
    label: 'types of class records',
    tint: '#b1a0ff',
  },
  {
    name: 'NOSTRA',
    summary: 'A responsive fashion storefront with catalog search, product pages and account sign-in.',
    tags: 'React|Auth.js|Prisma',
    url: 'https://nostra-mens-clothing.vercel.app/',
    repo: 'NOSTRA-ECOMMERCE-NEXT-JS',
    metric: 'Shop',
    label: 'on mobile or desktop',
    tint: '#fab6a3',
  },
];
function artwork(p, i) {
  const marks = [
    `<g fill="${p.tint}"><path d="M55 120l27-52h50l27 52Z"/><path d="M40 132h135l29 52H10Z" opacity=".75"/></g>
 <text x="233" y="98" font-size="22">Gold holdings</text><text x="233" y="159" font-size="52" font-weight="700">2.450 g</text>
 <path d="M20 245l45-20 38 12 55-39 66 28 50-12 53 15 63-56 36 13 58-22 25 9" fill="none" stroke="#efb865" stroke-width="5"/>`,
    `<circle cx="402" cy="114" r="63" fill="#ffd891"/><path d="M311 166a42 42 0 1 1 40-74 55 55 0 0 1 97 38 28 28 0 1 1 0 56H315Z" fill="#f1f8ff"/>
 <text x="28" y="96" font-size="25">Coimbatore</text><text x="25" y="173" font-size="76" font-weight="700">28°</text>
 <path d="M26 241Q82 188 162 232T336 225T511 233" fill="none" stroke="${p.tint}" stroke-width="5"/>`,
    `<g transform="translate(22 70) rotate(-4 70 65)"><rect width="158" height="190" rx="6" fill="#fefff2"/><g stroke="#47665b" stroke-width="6"><path d="M20 25h118 M20 52h98 M20 68h105 M20 94h61 M20 116h98 M20 150h113"/></g></g>
 <rect x="10" y="152" width="189" height="5" fill="#23f49a"/>
 <text x="233" y="120" font-size="22">Groceries</text><text x="230" y="174" font-size="50" font-weight="700">₹ 1,240</text><text x="233" y="222" font-size="23" fill="${p.tint}">✓ Categorized</text>`,
    `<text x="25" y="98" font-size="24">Class register</text>${Array.from({ length: 4 }, (_, i) => `<g transform="translate(28 ${128 + i * 36})"><circle r="11" fill="#c1bbff"/><rect x="26" y="-5" rx="4" width="${111 - i * 12}" height="10" fill="#fcfbff"/>${[0, 1, 2, 3, 4, 5].map((j) => `<rect x="${195 + j * 49}" y="-12" rx="6" width="27" height="24" fill="${(i * 3 + j) % 5 ? '#99eacc' : '#ff8882'}"/>`).join('')}</g>`).join('')}`,
    `<text x="30" y="128" font-size="42" font-family="Georgia">NOSTRA</text><text x="30" y="161" font-size="19" letter-spacing="3">ESSENTIALS</text>
 <rect x="30" y="202" width="160" height="33" rx="16" fill="#fff"/><text x="56" y="225" font-size="18" fill="#231819">Shop now</text>
 <g transform="translate(254 64)"><path d="M79 5l-57 27-21 65 51 16 10-29-3 111h141l-4-111 14 29 46-16-21-65-57-27Q129 44 79 5Z" fill="#f3dfcb"/><path d="M78 5q46 62 100 0M62 175h136M64 64l-4 55M193 61l5 67" fill="none" stroke="#c69e83" stroke-width="5"/></g>`,
  ];
  return `<svg viewBox="0 0 720 450" role="img" aria-label="${p.name} concept illustration">
 <defs><radialGradient id="tone${i}"><stop stop-color="${p.tint}"/><stop offset="1" stop-color="#10080d"/></radialGradient></defs>
 <rect width="720" height="450" fill="url(#tone${i})"/>
 <g transform="translate(68 62)" fill="white" font-family="Instrument,Arial">
 <rect width="540" height="314" rx="17" fill="#090910" stroke="#95939f" stroke-width="4"/>
 <rect x="10" y="10" width="520" height="294" rx="10" fill="${p.tint}" opacity=".12"/>
 <g fill="${p.tint}"><circle cx="30" cy="32" r="5"/><circle cx="47" cy="32" r="5"/><circle cx="64" cy="32" r="5"/></g>
 <text x="263" y="40" font-size="18" text-anchor="middle">${p.name}</text>
 ${marks[i]}<path d="M-38 311H578Q575 331 546 331H-6Q-38 328-38 311" fill="#bdbdc5"/>
 <g transform="translate(468 74)"><rect width="130" height="273" rx="22" fill="#121220" stroke="#9998a6" stroke-width="4"/>
 <rect x="45" y="10" width="40" height="6" rx="3" fill="#484955"/>
 <circle cx="65" cy="78" r="31" fill="${p.tint}"/><text x="65" y="89" text-anchor="middle" font-size="31" font-weight="700" fill="#15131b">${['Au', '28°', 'IQ', 'A+', 'N'][i]}</text>
 <g fill="#ffffff42"><rect x="18" y="133" width="94" height="11" rx="5"/><rect x="18" y="158" width="78" height="11" rx="5"/><rect x="18" y="183" width="87" height="11" rx="5"/></g>
 <rect x="18" y="224" width="94" height="24" rx="12" fill="${p.tint}"/></g></g></svg>`;
}
for (let k = 0; k < 9; k++)
  appendHTML(
    '#streaks',
    `<i style="left:${4 + ((k * 29) % 90)}%;top:${12 + k * 9}%;animation-delay:-${k * 3.83}s"></i>`,
  );
projects.forEach((p, i) => {
  appendHTML(
    '#orbit',
    `<article class="glass orbitCard" tabindex="0" role="button" aria-label="Bring ${p.name} forward">${artwork(p, i)}<h3>${p.name}</h3><p>${p.summary}</p><div class="chips">${chipList(p.tags.split('|').slice(0, 2).join('|'))}</div></article>`,
  );
  const destination = p.demo && p.repo ? 'https://github.com/srinivasanb2004/' + p.repo : p.url;
  appendHTML(
    '#projects',
    `<article class="project" style="--order:${i}"><div class="stage"><b>${p.metric}</b>${p.label}</div><h3>${p.name}</h3><p>${p.summary}</p><div class="chips">${chipList(p.tags)}</div>
 <div class="actions"><a class="button ghost" href="${destination}" target="_blank" rel="noopener">${destination === p.url ? 'Open app' : 'Code'}</a>${p.demo ? `<button aria-controls="${p.demo}" aria-expanded="false">Try the demo</button>` : ''}</div></article>`,
  );
});
const orbit = pick('#orbit'),
  cards = many('.orbitCard');
let angle = 0,
  offset = 0,
  last = 0,
  startX = null,
  swiped = false;
function arrange(now) {
  const dt = limit((now - last) / 1000, 0, 0.05);
  last = now;
  const step = offset * Math.min(1, dt * 5);
  offset -= step;
  if (!visible(orbit)) return;
  angle += step + (reduceMotion ? 0 : dt * (0.2 + 0.2 * Math.sin(Math.PI * angle) ** 2));
  const surface = pick('#tracks'),
    { w, h, c } = frameCanvas(surface);
  const radius = Math.min(w / 2 - cards[0].offsetWidth * 0.28, 520),
    rise = 0.27 * h;
  for (const size of [1, 1.12, 0.86]) {
    c.beginPath();
    c.ellipse(w / 2, h - 46 - rise, size * radius, size * rise, 0, 0, 2 * Math.PI);
    c.lineWidth = 2;
    c.strokeStyle = size === 1 ? '#ff4a408c' : '#ff4a4038';
    c.stroke();
  }
  cards.forEach((card, i) => {
    const cardHeight = card.offsetHeight;
    const a = (2 * Math.PI * (i - angle)) / cards.length,
      depth = (1 + Math.cos(a)) / 2;
    const scale = 0.42 + 0.58 * depth ** 1.4;
    card.style.transform = `translate(calc(-50% + ${radius * Math.sin(a)}px),${h - 46 - cardHeight - 2 * rise * (1 - depth)}px) scale(${scale})`;
    card.style.zIndex = Math.round(100 * depth);
    card.style.filter = depth > 0.97 ? 'none' : 'brightness(var(--card-brightness, ' + (0.35 + 0.6 * depth) + '))';
    card.classList.toggle('front', depth > 0.97);
  });
}
function rotateBy(shift) {
  if (reduceMotion) {
    angle += shift;
    arrange(performance.now());
  } else offset = shift;
}
orbit.onpointerdown = (e) => {
  startX = e.clientX;
  swiped = false;
};
addEventListener('pointerup', (e) => {
  if (startX !== null && Math.abs(e.clientX - startX) > 45) {
    swiped = true;
    rotateBy(e.clientX < startX ? 1 : -1);
  }
  startX = null;
});
addEventListener('pointercancel', () => (startX = null));
cards.forEach((card, i) => {
  const front = () => rotateBy(i - angle - Math.round((i - angle) / cards.length) * cards.length);
  card.onclick = () => {
    if (!swiped) front();
  };
  card.onkeydown = (e) => {
    if ([' ', 'Enter'].includes(e.key)) {
      e.preventDefault();
      front();
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      rotateBy(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
});
const screens = [
  [
    'stores',
    'DigiGold · Send a rate update to nine storefronts',
    '<div class="screen"><canvas id="shops" role="img" aria-label="A central server and nine storefronts"></canvas><button id="sync">Sync</button></div><p class="status" aria-live="polite">One update is ready.</p>',
    'Visual simulation only. No live rates or accounts are connected.',
  ],
  [
    'weather',
    'Weather · Explore a day of temperatures',
    `<canvas id="forecast" role="img" aria-label="Hourly temperature and heat threshold"></canvas><div class="actions">${['Clear day', 'Heatwave', 'Rain'].map((s, i) => `<button class="ghost" data-mode="${i}" aria-pressed="${i === 0}">${s}</button>`).join('')}<label>Threshold <span id="degrees"></span><input type="range" min="18" max="44" value="32" aria-label="Temperature threshold"></label><button id="auto" class="ghost">Choose automatically</button></div><p class="status" role="status"></p>`,
    'Illustrative weather data. Adjust the threshold to highlight hot hours.',
  ],
  [
    'reader',
    'Wallet IQ · Read a sample receipt',
    `<div class="console" role="log"></div><div class="actions">${['List receipts', 'Groceries', 'Transport', 'Faded receipt'].map((s, i) => `<button data-receipt="${i}" class="ghost">${s}</button>`).join('')}</div>`,
    'Simulated OCR and category suggestions. No upload required.',
  ],
];
screens.forEach(([id, title, markup, note]) =>
  appendHTML(
    '#samples',
    `<article id="${id}" hidden class="demo"><h3>${title}</h3>${markup}<small>${note}</small></article>`,
  ),
);
many('.project button').forEach(
  (button) =>
    (button.onclick = () => {
      const demo = document.getElementById(button.getAttribute('aria-controls'));
      demo.hidden = !demo.hidden;
      button.setAttribute('aria-expanded', String(!demo.hidden));
      button.textContent = demo.hidden ? 'Try the demo' : 'Close demo';
      if (!demo.hidden) {
        drawForecast();
        drawStores(performance.now());
        demo.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'instant' : 'smooth' });
      }
    }),
);
let syncTime = 0;
pick('#sync').onclick = () => {
  syncTime = syncTime ? 0 : performance.now();
  pick('#sync').textContent = syncTime ? 'Reset' : 'Sync';
  drawStores(performance.now());
};
function drawStores(t) {
  if (pick('#stores').hidden || !visible(pick('#shops'))) return;
  const { w, h, c } = frameCanvas(pick('#shops')),
    r = syncTime ? (reduceMotion ? 2 * w : (t - syncTime) * 0.00024 * w) : -1;
  const x0 = w * 0.46,
    y0 = h * 0.51;
  if (r > 0 && !reduceMotion)
    for (let k = 0; k < 5; k++) {
      const span = w * 0.62,
        dist = (r + 0.11 * k * w) % span;
      if (dist > r) continue;
      c.strokeStyle = 'rgba(255,70,60,' + 0.8 * (1 - dist / span) + ')';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(x0, y0, dist, 0, 2 * Math.PI);
      c.stroke();
    }
  let count = 0;
  [
    [0.46, 0.51],
    [0.1, 0.2],
    [0.28, 0.35],
    [0.46, 0.17],
    [0.66, 0.23],
    [0.89, 0.19],
    [0.75, 0.49],
    [0.61, 0.79],
    [0.28, 0.8],
    [0.11, 0.57],
  ].forEach(([u, v], i) => {
    const x = u * w,
      y = v * h,
      on = Math.hypot(x - x0, y - y0) <= r;
    if (on && i) count++;
    c.save();
    c.translate(x, y);
    const scale = Math.min(1, w / 730, h / 290);
    c.scale(scale, scale);
    c.fillStyle = i ? (on ? '#c87c46' : '#523644') : '#ff332b';
    c.fillRect(-29, -13, 58, 42);
    c.beginPath();
    c.moveTo(-39, -10);
    c.lineTo(-25, -32);
    c.lineTo(25, -32);
    c.lineTo(39, -10);
    c.fill();
    c.fillStyle = on ? '#ffdf78' : '#190d15';
    c.shadowColor = on ? '#ffc355' : 'transparent';
    c.shadowBlur = 14;
    c.fillRect(-22, -3, 16, 24);
    c.fillRect(2, -3, 20, 16);
    c.restore();
  });
  const s = pick('#stores .status'),
    msg =
      r < 0
        ? 'One update is ready.'
        : count < 9
          ? count + ' of 9 storefronts updated.'
          : 'All 9 storefronts received the update.';
  if (s.textContent !== msg) s.textContent = msg;
}
let weather = 0;
const threshold = pick('#weather input');
function drawForecast() {
  if (pick('#weather').hidden) return;
  const { w, h, c } = frameCanvas(pick('#forecast')),
    cut = Number(threshold.value);
  const temp = (i) =>
    [27, 33, 23][weather] +
    [8, 9, 5][weather] * Math.cos(((i - 14) * Math.PI) / 12) +
    1.25 * Math.sin(i * 1.7);
  const y = (v) => h - 34 - ((v - 14) * (h - 80)) / 32,
    x = (i) => (w * i) / 24;
  let hours = 0;
  for (let i = 0; i < 24; i++) {
    if (temp(i) > cut) {
      hours++;
      c.fillStyle = '#ff2a2355';
      c.fillRect(x(i), 0, w / 24 + 1, h);
    }
  }
  c.beginPath();
  for (let i = 0; i <= 240; i++) c.lineTo(x(i / 10), y(temp(i / 10)));
  c.strokeStyle = 'white';
  c.lineWidth = 2;
  c.stroke();
  c.beginPath();
  c.setLineDash([8, 6]);
  c.moveTo(0, y(cut));
  c.lineTo(w, y(cut));
  c.strokeStyle = '#ff9088';
  c.stroke();
  c.setLineDash([]);
  c.font = 'bold 14px Instrument,Arial';
  c.fillStyle = '#fff';
  c.fillText('Temperature  °C', 16, 24);
  c.fillStyle = '#ffada5';
  c.fillText(cut + '°', 15, y(cut) - 8);
  for (let i = 0; i <= 18; i += 6) c.fillText(String(i).padStart(2, '0') + ':00', x(i) + 9, h - 10);
  pick('#degrees').textContent = cut + '°C';
  pick('#weather .status').textContent = hours + ' of 24 hourly readings above ' + cut + '°C.';
}
pick('#auto').onclick = () => {
  threshold.value = [32, 38, 26][weather];
  drawForecast();
};
many('[data-mode]').forEach(
  (b, i) =>
    (b.onclick = () => {
      weather = i;
      many('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(b === x)));
      pick('#auto').click();
    }),
);
threshold.oninput = drawForecast;
addEventListener('resize', drawForecast);
const samples = [
  ['list_receipts()', 'market.txt   travel.txt   faded.txt'],
  ['scan("market.txt")', 'Fresh Market   ₹1,240.00   → Groceries'],
  ['scan("travel.txt")', 'Rail ticket    ₹430.00     → Transport'],
  ['scan("faded.txt")', 'Amount unclear. Please review before saving.'],
];
function receipt(i) {
  const log = pick('.console'),
    line = document.createElement('p');
  line.textContent = samples[i][1];
  if (i === 3) line.className = 'error';
  log.append('> ' + samples[i][0] + '\n', line);
  log.scrollTop = log.scrollHeight;
}
many('[data-receipt]').forEach((b, i) => (b.onclick = () => receipt(i)));
receipt(0);

export { arrange, drawStores };
