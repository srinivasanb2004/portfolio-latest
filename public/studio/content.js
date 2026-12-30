'use strict';
import { revealTheme } from './reveal.js';

// The optional clip should match the still portrait's crop and have a transparent background.
const settings = {
  portraitVideo: '/studio/assets/portrait.webm',
  mail: 'bsrinivasan2004@gmail.com',
  phone: '916381296152',
  github: 'https://github.com/Srinivasanb2004',
  linkedin: 'https://www.linkedin.com/in/srinivasan2004/',
  technology: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Docker',
    'Redis',
    'Prisma',
    'Tailwind CSS',
    'OpenAI',
  ],
  skills: [
    [
      'Frontend',
      'I build responsive screens for tasks like taking attendance and searching a catalog.',
      'React|Next.js|TypeScript|Tailwind CSS',
    ],
    [
      'Backend',
      'I write APIs for sign-in, purchase history and email delivery.',
      'Node.js|Express|REST APIs',
    ],
    [
      'Databases',
      'I model related records, from students and marks to orders and payments.',
      'PostgreSQL|Prisma|Knex.js',
    ],
    [
      'Workflow',
      'I use version control to track changes across storefronts for different brands.',
      'Git|GitHub|GitLab',
    ],
    [
      'AI & language models',
      'I combine receipt recognition with AI to suggest categories for expenses.',
      'OCR|OpenAI|Gemini|RAG',
    ],
    [
      'Deployment',
      'I run local services in containers and deploy web apps and databases.',
      'Docker|Vercel|Supabase',
    ],
  ],
  credentials: [
    ['Prompt Engineering', 'Error Makes Clever Academy', '2026', '#98324b'],
    ['Full Stack MERN Development', 'Error Makes Clever Academy', '2024', '#164e81'],
    ['Relational Database Management System', 'NPTEL', '2024', '#714829'],
  ],
  history: [
    ['2022', 'Customer support', 'I worked on the Swiggy support team at HRH NEXT.', 120],
    [
      '2024',
      'Information technology',
      'I graduated from Sri Krishna Adithya College of Arts and Science in Coimbatore.',
      60,
    ],
    [
      '2024–25',
      'Development internships',
      'I worked on full stack projects at Error Makes Clever and frontend development at Knowillence.',
      90,
    ],
    [
      'Today',
      'Junior Full Stack Developer',
      'I build digital gold storefronts, transaction APIs and admin tools at Twenty4 Jewellery.',
      0,
    ],
  ],
};
const pick = (selector) => document.querySelector(selector);
const themeKey = 'portfolio-theme-green';
const themeSwitch = pick('#themeSwitch');
function applyTheme(light) {
  const root = document.documentElement;
  const changed = (root.dataset.theme === 'light') !== light;
  root.dataset.theme = light ? 'light' : 'dark';
  pick('meta[name="theme-color"]').content = light ? '#fffaf7' : '#0a0506';
  themeSwitch.title = light ? 'Switch to dark theme' : 'Switch to light theme';
  themeSwitch.setAttribute('aria-label', themeSwitch.title);
  if (changed) window.dispatchEvent(new Event('portfolio-theme-change'));
}
function restoreTheme() {
  try {
    applyTheme(localStorage.getItem(themeKey) === 'light');
  } catch {
    applyTheme(document.documentElement.dataset.theme === 'light');
  }
}
function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme !== 'light');
  try {
    localStorage.setItem(themeKey, document.documentElement.dataset.theme);
  } catch { /* The current page still works when storage is blocked. */ }
}
themeSwitch.addEventListener('click', () => revealTheme(themeSwitch, toggleTheme));
window.addEventListener('storage', (event) => {
  if (event.key === themeKey || event.key === null) restoreTheme();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) restoreTheme();
});
restoreTheme();

const many = (selector) => Array.from(document.querySelectorAll(selector));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const limit = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const chipList = (line) =>
  line
    .split('|')
    .map((item) => '<span>' + item + '</span>')
    .join('');
const appendHTML = (container, html) => pick(container).insertAdjacentHTML('beforeend', html);
const n2 = (i) => String(i + 1).padStart(2, '0');
const frameCanvas = (canvas, clear = true) => {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
  }
  const c = canvas.getContext('2d');
  c.setTransform(d, 0, 0, d, 0, 0);
  if (clear) c.clearRect(0, 0, w, h);
  return { c, w, h };
};
const visible = (el) => {
  const box = el.getBoundingClientRect();
  return box.top < innerHeight && box.bottom > 0 && box.height > 0;
};
const tickers = settings.technology.map((t) => '<span>' + t + '</span>').join('');
many('.ticker').forEach(
  (t) =>
    (t.innerHTML =
      '<div>' +
      tickers +
      '<span aria-hidden="true" class="repeat" style="display:contents">' +
      tickers.repeat(3) +
      '</span></div>'),
);
many('.chips').forEach((c) => (c.innerHTML = chipList(c.textContent)));
settings.skills.forEach(([name, body, tags], i) =>
  appendHTML(
    '#tools',
    `<article class="glass" data-scene="Card"><span class="date">/${n2(i)}</span><h3>${name}</h3><p>${body}</p><div class="chips">${chipList(tags)}</div></article>`,
  ),
);
settings.history.forEach(([year, title, body, y]) =>
  appendHTML(
    '#milestones',
    `<div class="step" style="--offset:${y}px"><i></i><article class="glass" data-scene="Milestone"><b>${year}</b><h3>${title}</h3><p>${body}</p></article></div>`,
  ),
);
function credential([title, issuer, year, color]) {
  const lines =
    title.length > 25
      ? title.replace(' Management', '|Management').replace(' Development', '|Development').split('|')
      : [title];
  return `<svg viewBox="0 0 640 360" role="img" aria-label="${title} summary" xmlns="http://www.w3.org/2000/svg">
 <rect width="640" height="360" fill="#f5f2ee"/><path d="M0 0H640V52L160 9L0 98Z M0 360V310L430 346L640 280V360Z" fill="${color}"/>
 <path d="M46 47h548v266H46Z" stroke="#bf9457" stroke-width="2" fill="none"/>
 <g font-family="Instrument,Arial,sans-serif" text-anchor="middle" fill="${color}">
 <text x="320" y="94" font-size="16" letter-spacing="4">CREDENTIAL SUMMARY</text>
 ${lines.map((l, i) => `<text x="320" y="${lines.length > 1 ? 153 + i * 39 : 174}" font-size="34" font-weight="700">${l}</text>`).join('')}
 <text x="320" y="237" font-size="23">Srinivasan B</text><text x="320" y="276" font-size="19">${issuer} · ${year}</text></g></svg>`;
}
settings.credentials.forEach((item) =>
  appendHTML(
    '#certs',
    `<article class="glass" data-scene="Certificate"><button class="cert" aria-label="View ${item[0]} details">${credential(item)}</button><span class="date">${item[1]}</span><h3>${item[0]}</h3><p>${item[2]}</p></article>`,
  ),
);
many('.cert').forEach(
  (btn) =>
    (btn.onclick = () => {
      pick('#large').innerHTML = btn.innerHTML;
      pick('#paper').showModal();
    }),
);
const mailLink = (subject, body, gmail = false) => {
  const args = new URLSearchParams(
    gmail ? { view: 'cm', fs: '1', to: settings.mail, su: subject, body } : { subject, body },
  );
  return (
    (gmail ? 'https://mail.google.com/mail/?' : 'mailto:' + settings.mail + '?') +
    args.toString().replaceAll('+', '%20')
  );
};
const destinations = {
  ...settings,
  whatsapp: 'https://wa.me/' + settings.phone + '?text=Hi%20Srinivasan',
  email: mailLink('Hello Srinivasan', '', matchMedia('(hover:hover)').matches),
};
const social = [
  ['linkedin', 'LinkedIn', 'My experience'],
  ['github', 'GitHub', 'My code'],
  ['email', 'Email', 'Get in touch'],
  ['whatsapp', 'WhatsApp', 'Chat'],
];
social.forEach(([key, name, caption], i) => {
  const icon = `<svg class="icon ${key}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#mark-${key}"></use></svg>`;
  if (i < 3)
    appendHTML(
      '#profiles',
      `<a data-link="${key}" data-scene="${name}"><span class="button round ${key}">${icon}</span><b>${name}</b><small>${caption}</small></a>`,
    );
  appendHTML(
    '#mini',
    `<a class="button round ghost ${key}" data-link="${key}" aria-label="${name}" title="${name}">${icon}</a>`,
  );
});
many('[data-link]').forEach((a) => {
  a.href = destinations[a.dataset.link];
  if (a.href.startsWith('https:')) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
});
pick('#address').textContent = settings.mail;
pick('#copy').onclick = async function () {
  try {
    await navigator.clipboard.writeText(settings.mail);
    this.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(pick('#address'));
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    this.textContent = 'Address selected · copy';
  }
};
pick('.lock').append(pick('#request svg').cloneNode(true));
pick('#request').onclick = () => pick('#resume').showModal();
many('dialog').forEach((d) => {
  d.querySelector('[data-dismiss]').onclick = () => d.close();
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close();
  });
});
many('form').forEach(
  (form) =>
    (form.onsubmit = (e) => {
      e.preventDefault();
      const info = Object.fromEntries(new FormData(form)),
        cv = 'why' in info;
      const title = cv ? 'Résumé request from ' + info.name : 'Hello from ' + info.name;
      const body = cv
        ? `Hello Srinivasan,\n\nMay I see your résumé?\n\n${info.name}\n${info.email}\n${info.why}`
        : `${info.message || 'Hello Srinivasan!'}\n\n${info.name}\n${info.company}`;
      const web = e.submitter?.value === 'gmail',
        url = mailLink(title, body, web);
      form.querySelector('output').textContent =
        'Finish sending in your email app. You can also write to ' + settings.mail + '.';
      if (web) window.open(url, '_blank', 'noopener,noreferrer');
      else location.href = url;
    }),
);
function clock() {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', timeStyle: 'medium' });
  const update = () => (pick('time').textContent = 'Coimbatore, ' + fmt.format(new Date()) + ' IST');
  update();
  setInterval(update, 1000);
}
clock();
pick('#year').textContent = new Date().getFullYear();
document.fonts.ready.then(() => {
  const b = pick('#signature text').getBBox();
  if (b.width)
    pick('#signature').setAttribute(
      'viewBox',
      [b.x - 6, b.y + b.height * 0.09, b.width + 12, b.height * 0.86].join(' '),
    );
});

export { settings, pick, many, reduceMotion, limit, chipList, appendHTML, frameCanvas, visible };
