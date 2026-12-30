import { settings, pick, many, reduceMotion, limit, frameCanvas, visible } from './content.js';
import { arrange, drawStores } from './gallery.js';

(() => {
  const gradient = [
    '#5b93ff',
    '#ffd02e',
    '#ff4f93',
    '#b06bff',
    '#ff8126',
    '#3fdcd6',
    '#56e36f',
    '#d8f23a',
    '#ff4a4a',
  ];
  const labels = [
    'React',
    'API',
    'Model',
    'Design',
    'Tester',
    'Data',
    'Build',
    'Deploy',
    'Node',
    'Cloud',
    'Query',
    'Docker',
    'Git',
  ];
  const pointer = { x: innerWidth * 0.5, y: 0 },
    mobile = innerWidth < 900,
    sky = pick('#pointers');
  const TAU = 2 * Math.PI,
    ease = (x) => 1 - (1 - limit(x)) ** 3;
  const lightTheme = () => document.documentElement.dataset.theme === 'light';
  const makeSprites = (light) => gradient.map((color) => {
    const img = document.createElement('canvas');
    img.width = img.height = 104;
    const c = img.getContext('2d');
    c.translate(38, 38);
    c.scale(2, 2);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(6, 15);
    c.lineTo(8.5, 8.5);
    c.lineTo(15, 6);
    c.closePath();
    c.shadowColor = c.fillStyle = color;
    c.shadowBlur = light ? 6 : 20;
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = light ? '#392024cc' : '#ffffffbd';
    c.lineWidth = 0.85;
    c.stroke();
    return img;
  });
  let sprites = makeSprites(lightTheme());
  addEventListener('portfolio-theme-change', () => {
    sprites = makeSprites(lightTheme());
  });
  function arrow(c, x, y, i, size = 1, turn = 0, alpha = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(size, size);
    c.globalAlpha *= limit(alpha);
    c.drawImage(sprites[i % 9], -19, -19, 52, 52);
    c.restore();
  }
  const direction = (x, y) => Math.atan2(y, x) + Math.PI * 0.75;
  const bar = pick('nav'),
    links = many('nav a'),
    dest = links.map((a) => pick(a.hash));
  const story = pick('#story'),
    wordParts = [];
  function textNodes(el, apply) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
      list = [];
    while (walk.nextNode()) list.push(walk.currentNode);
    list.forEach((node) => {
      const f = document.createDocumentFragment();
      node.data.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) f.append(part);
        else {
          const span = document.createElement('span');
          span.textContent = part;
          apply(span);
          f.append(span);
        }
      });
      node.replaceWith(f);
    });
  }
  textNodes(story, (w) => wordParts.push(w));
  function measure() {
    const end = document.documentElement.scrollHeight - innerHeight,
      progress = (2 * scrollY) / Math.max(1, end);
    pick('.start').style.transform = 'scaleY(' + limit(progress) + ')';
    pick('.end').style.transform = 'scaleY(' + limit(progress - 1) + ')';
    let current = 0;
    dest.forEach((elem, i) => {
      if (elem.getBoundingClientRect().top < innerHeight * 0.45) current = i;
    });
    if (scrollY >= end - 4) current = links.length - 1;
    links.forEach((a, i) => {
      a.classList.toggle('current', i === current);
      if (i === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    const r = story.getBoundingClientRect(),
      spot = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.2);
    wordParts.forEach(
      (word, i) => (word.style.opacity = reduceMotion || i < spot * wordParts.length ? '1' : 'var(--reading-opacity, .38)'),
    );
  }
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
  document.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const el = e.target.closest('.glass,.button,button,.demo');
      if (!el || reduceMotion) return;
      const r = el.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--x', x * 100 + '%');
      el.style.setProperty('--y', y * 100 + '%');
      if (el.matches('.glass:not(nav,.orbitCard)'))
        el.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-4px)`;
    },
    { passive: true },
  );
  many('.glass:not(nav,.orbitCard)').forEach((el) => (el.onpointerleave = () => (el.style.transform = '')));
  // Generate a separate rim displacement map for each glass surface.
  function glassLens() {
    if (!navigator.userAgentData || reduceMotion) return;
    const ns = 'http://www.w3.org/2000/svg';
    const filterBank = document.createElementNS(ns, 'svg');
    filterBank.id = 'glassBank';
    filterBank.style.cssText = 'position:absolute;width:0;height:0';
    filterBank.setAttribute('aria-hidden', 'true');
    pick('#glassBank')?.remove();
    document.body.append(filterBank);
    many('nav,.summary .glass,.intro .button').forEach((el, i) => {
      const w = el.offsetWidth,
        h = el.offsetHeight,
        edge = Math.min(h * 0.25, 22),
        radius = Math.min(h / 2, 20);
      const map = document.createElement('canvas');
      map.width = w;
      map.height = h;
      const ctx = map.getContext('2d'),
        raster = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const u = x - limit(x, radius, w - radius),
            v = y - limit(y, radius, h - radius),
            dist = Math.hypot(u, v);
          const power = (limit(1 - (radius - dist) / edge) ** 2 * 76) / Math.max(dist, 1),
            j = 4 * (y * w + x);
          raster.data[j] = 128 + u * power;
          raster.data[j + 1] = 128 + v * power;
          raster.data[j + 3] = 255;
        }
      ctx.putImageData(raster, 0, 0);
      filterBank.insertAdjacentHTML(
        'beforeend',
        `<filter id="rim${i}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feImage href="${map.toDataURL()}" width="${w}" height="${h}" result="rimMap"/><feDisplacementMap in="SourceGraphic" in2="rimMap" xChannelSelector="R" yChannelSelector="G" scale="-65"/></filter>`,
      );
      el.style.backdropFilter = `url(#rim${i}) blur(${i === 0 ? 3 : 5}px) saturate(150%)`;
    });
  }
  let lensTimer;
  addEventListener('resize', () => {
    clearTimeout(lensTimer);
    lensTimer = setTimeout(glassLens, 180);
  });
  const deskClip = pick('#deskMotion');
  if (deskClip && !reduceMotion) {
    deskClip.muted = true;
    deskClip.addEventListener('playing', () => deskClip.classList.add('playing'));
    deskClip.addEventListener('error', () => deskClip.classList.remove('playing'));
    const updateDeskPlayback = () => {
      if (!document.hidden && visible(deskClip.parentElement)) {
        if (deskClip.paused) deskClip.play().catch(() => {});
      } else if (!deskClip.paused) deskClip.pause();
    };
    new IntersectionObserver(updateDeskPlayback).observe(deskClip.parentElement);
    addEventListener('pageshow', updateDeskPlayback);
    addEventListener('pointerdown', updateDeskPlayback, { once: true, passive: true });
    document.addEventListener('visibilitychange', updateDeskPlayback);
    document.fonts.ready.then(() => requestAnimationFrame(updateDeskPlayback));
  }
  // Map each burst of typing to the characters it adds to the code sample.
  const typingBeats = [
    [0.26, 4], [0.493, 7], [0.779, 11], [0.971, 15], [1.24, 19],
    [1.497, 22], [1.73, 26], [2.16, 30], [2.41, 34], [2.641, 38],
    [2.943, 42], [3.137, 45], [3.409, 49], [3.671, 53], [3.91, 57],
    [4.03, 61], [4.274, 64], [4.495, 68], [4.794, 72], [4.984, 76],
    [5.246, 79], [5.49, 83], [5.77, 87], [6.02, 91], [6.252, 94],
    [6.465, 98], [6.763, 102], [6.953, 106], [7.209, 109], [7.45, 113],
    [7.62, 117], [7.915, 122], [8.187, 126], [8.441, 130], [8.768, 135],
    [9.03, 139], [9.44, 142], [9.679, 146], [9.868, 149], [10.142, 153],
    [10.353, 156], [10.555, 159], [10.817, 163], [11.03, 166], [11.12, 171],
    [11.417, 176], [11.638, 180], [11.94, 185],
  ];
  function charactersTyped(t, total) {
    if (reduceMotion) return total;
    if (!deskClip || !deskClip.classList.contains('playing')) return Math.floor(t * 0.015) % (total + 60);
    const seconds = deskClip.currentTime;
    let count = 0;
    for (const [time, next] of typingBeats) {
      if (seconds < time - 0.025) break;
      const progress = Math.min(1, (seconds - time + 0.025) / 0.136);
      count = Math.round(count + (next - count) * progress);
    }
    return Math.min(total, count);
  }
  function desk(t) {
    const el = pick('#terminalArt');
    if (!visible(el)) return;
    const { c, w } = frameCanvas(el);
    c.scale(w / 895, w / 895);
    c.textAlign = 'left';
    const pulse = reduceMotion ? 1 : 0.93 + 0.046 * Math.sin(t / 140) + 0.022 * Math.cos(t / 53);
    c.globalAlpha = pulse;
    const beam = c.createLinearGradient(0, 550, 0, 366);
    beam.addColorStop(0, '#ff452e70');
    beam.addColorStop(1, '#ff452e05');
    c.fillStyle = beam;
    c.beginPath();
    c.moveTo(564, 553);
    c.lineTo(877, 541);
    c.lineTo(859, 366);
    c.lineTo(562, 366);
    c.fill();
    c.beginPath();
    c.save();
    c.translate(-21, 0);
    c.globalAlpha = 1;
    c.roundRect(578, 54, 306, 313, 16);
    c.fillStyle = 'rgba(18, 6, 10, ' + (0.80 * pulse) + ')';
    c.fill();
    c.strokeStyle = '#ff6a5f';
    c.lineWidth = 2;
    c.stroke();
    ['#ff5546', '#fbcd43', '#56e36f'].forEach((color, i) => {
      c.beginPath();
      c.arc(603 + 18 * i, 76, 5, 0, TAU);
      c.fillStyle = color;
      c.fill();
    });
    const source =
      'import { db } from "./db"\n\nasync function getOrders(id) {\n  const orders = await db\n    .select("amount", "date")\n    .from("transactions")\n    .where({ userId: id })\n\n  return orders\n}';
    const lines = source
      .slice(0, charactersTyped(t, source.length))
      .split('\n');
    c.font = '600 15px Consolas,monospace';
    lines.forEach((line, i) => {
      c.fillStyle = /import|async|return/.test(line) ? '#ff9d94' : '#fff';
      c.fillText(line, 593, 110 + i * 25);
    });
    c.fillStyle = '#ff2a23';
    c.fillRect(595 + c.measureText(lines.at(-1)).width, 97 + (lines.length - 1) * 25, 8, 16);
    c.restore();
    for (let k = 0; !reduceMotion && k < 14; k++) {
      const d = (k / 14 + t * 0.00022) % 1;
      c.fillStyle = 'rgba(255,196,173,' + (1 - d) + ')';
      c.fillRect(570 + ((k * 67) % 281), 541 - d * 168, 4, 4);
    }
    c.shadowBlur = 28;
    c.shadowColor = c.fillStyle = '#ff2a23';
    c.beginPath();
    c.arc(706, 704, 31, 0, TAU);
    c.fill();
    c.shadowBlur = 0;
    c.fillStyle = '#fff';
    c.font = '26px Anton';
    c.textAlign = 'center';
    c.fillText('SB', 706, 715);
  }
  function disc(t) {
    const el = pick('#disc');
    if (!visible(el)) return;
    const { w, c } = frameCanvas(el),
      pos = el.getBoundingClientRect();
    for (let i = 0; i < 90; i++) {
      const a = i * 2.399963 + t / 8000,
        r = w * 0.46 * Math.sqrt((i + 0.5) / 90) + 5 * Math.sin(i + t / 800);
      const x = w / 2 + Math.cos(a) * r,
        y = w / 2 + Math.sin(a) * r;
      arrow(c, x, y, i, 0.45 + 0.16 * (i % 6), direction(pointer.x - pos.left - x, pointer.y - pos.top - y));
    }
  }
  let progress = 0;
  const marks = many('.step i');
  function road() {
    const el = pick('#road');
    if (!visible(el)) return;
    const { w, h, c } = frameCanvas(el),
      box = el.getBoundingClientRect(),
      wide = innerWidth > 900;
    const nodes = marks.map((dot) => {
      const r = dot.getBoundingClientRect();
      return [r.left + 15 - box.left, r.top + 15 - box.top];
    });
    const pts = wide
      ? [[0, nodes[0][1] + 60], ...nodes, [w, nodes.at(-1)[1] - 70]]
      : [[nodes[0][0], 0], ...nodes, [nodes.at(-1)[0], h]];
    const track = [];
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i - 1],
        [X, Y] = pts[i];
      for (let j = 0; j < 40; j++) {
        const p = j / 40;
        track.push(
          wide
            ? [x + (X - x) * p, y + (Y - y) * (3 - 2 * p) * p * p]
            : [x + 9 * Math.sin(Math.PI * (i + p)), y + (Y - y) * p],
        );
      }
    }
    progress = reduceMotion
      ? 1
      : progress + 0.05 * (limit((innerHeight * 0.82 - box.top) / (h * (wide ? 0.95 : 1))) - progress);
    const end = Math.max(1, Math.floor(progress * (track.length - 1)));
    function line(last, width, color, dash = []) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.setLineDash(dash);
      c.beginPath();
      for (let i = 0; i <= last; i++) c.lineTo(...track[i]);
      c.stroke();
    }
    line(track.length - 1, 3, '#7a5553', [3, 12]);
    c.lineCap = 'round';
    line(end, 16, '#ff2a2348');
    line(end, 5, '#ff2a23');
    marks.forEach((m, i) => m.classList.toggle('lit', end >= 39 + 40 * i));
    if (progress < 0.985) {
      const [x, y] = track[end],
        [a, b] = track[end - 1];
      arrow(c, x, y, 1, 1.7, direction(x - a, y - b));
    }
  }
  // One job per measured region. Type only the heading inside a name block.
  const boxes = many('[data-scene]'),
    banner = pick('.billboard'),
    readyElements = new Set();
  banner.replaceChildren(
    ...[...banner.textContent].map((letter, i) => {
      const s = document.createElement('span');
      s.textContent = letter;
      s.style.setProperty('--i', i);
      return s;
    }),
  );
  const jobs = boxes.map((el) => {
    const kind = el.dataset.scene,
      chars = [];
    if (el === banner) chars.push(...banner.children);
    const title = kind === 'Name' ? el.querySelector('h1') : kind === 'Heading' ? el : null;
    if (title && !reduceMotion) {
      title.setAttribute('aria-label', title.innerText.replace(/\s+/g, ' '));
      textNodes(title, (s) => {
        s.className = 'word';
        s.setAttribute('aria-hidden', 'true');
        s.replaceChildren(
          ...[...s.textContent].map((l) => {
            const k = document.createElement('span');
            k.textContent = l;
            k.className = 'letter';
            chars.push(k);
            return k;
          }),
        );
      });
    }
    const number = el.matches('.metric'),
      hero = el.matches('.portrait');
    const length =
      el === banner ? 1500 : hero ? 1900 : number ? 1150 : title ? limit(chars.length * 45, 550, 1200) : 950;
    return { el, chars, kind, number, hero, length, index: 0 };
  });
  function count(label, instant) {
    const max = Number(label.dataset.goal);
    if (instant) {
      label.textContent = max;
      return;
    }
    const from = performance.now();
    function step(now) {
      const p = (now - from) / 1300;
      label.textContent = (max * ease(p)).toFixed(Number.isInteger(max) ? 0 : 1);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function begin(job, instant = false) {
    if (job.started) return;
    job.started = true;
    const { el, hero, number, chars } = job;
    el.classList.remove('hiddenBuild');
    if (!instant) {
      if (hero) el.classList.add('rising');
      else if (number) {
        const dx = [-30, -70, -150],
          dy = [46, 64, 52],
          i = many('.metric').indexOf(el);
        el.animate([{ translate: dx[i] + 'px ' + dy[i] + 'px' }, { translate: '0 0' }], {
          duration: 1000,
          easing: 'cubic-bezier(.3,.8,.3,1)',
        });
      } else if (!chars.length && el !== bar) el.classList.add('assemble');
    }
    el.querySelectorAll('[data-goal]').forEach((n) => count(n, instant));
    if (hero && settings.portraitVideo && !reduceMotion) {
      const clip = pick('#livePortrait');
      clip.src = settings.portraitVideo;
      clip.addEventListener('playing', () => {
        clip.hidden = false;
        el.querySelector('svg').style.opacity = '0';
      });
      clip.onerror = () => {
        clip.hidden = true;
        el.querySelector('svg').style.opacity = '1';
      };
      setTimeout(
        () =>
          new IntersectionObserver(([e]) => {
            if (e.isIntersecting) clip.play().catch(() => {});
            else clip.pause();
          }).observe(el),
        2400,
      );
    }
  }
  function ink(job, n) {
    while (job.index < n && job.index < job.chars.length)
      job.chars[job.index++].classList.remove('unlit', 'letter');
  }
  function finish(job) {
    begin(job, true);
    ink(job, job.chars.length);
    if (job.el !== banner) readyElements.add(job.el);
  }
  const tiles = many('.project');
  if (reduceMotion) {
    function staticView() {
      road();
      disc(0);
      desk(0);
      arrange(0);
      drawStores(0);
    }
    addEventListener('scroll', staticView, { passive: true });
    addEventListener('resize', staticView);
    addEventListener('portfolio-theme-change', staticView);
    document.fonts.ready.then(staticView);
    return;
  }
  const pending = [];
  const tileObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
          e.target.classList.remove('hiddenBuild');
          if (e.isIntersecting) e.target.classList.add('enter');
          tileObserver.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  tiles.forEach((t) => {
    t.classList.add('hiddenBuild');
    tileObserver.observe(t);
  });
  const byElement = new Map(jobs.map((j) => [j.el, j]));
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const job = byElement.get(e.target);
        if (e.isIntersecting) {
          job.wait = performance.now();
          pending.push(job);
        } else if (e.boundingClientRect.bottom < 0) finish(job);
        else return;
        observer.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  jobs.forEach((j) => {
    if (j.el === banner) j.chars.forEach((s) => s.classList.add('unlit'));
    else j.el.classList.add('hiddenBuild');
    observer.observe(j.el);
  });
  const crew = labels
    .slice(0, mobile ? 6 : 13)
    .map((name, i) => ({
      name,
      i,
      x: innerWidth / 2,
      y: innerHeight / 2,
      path: [],
      alpha: 0,
      until: 0,
      status: '',
      job: null,
    }));
  function badge(c, x, y, value, bg, fg = '#fff', type = '600 11px Consolas,monospace', h = 20, r = 4) {
    c.save();
    c.font = type;
    c.textBaseline = 'middle';
    const width = c.measureText(value).width + 12;
    c.fillStyle = bg;
    c.beginPath();
    c.roundRect(x, y, width, h, r);
    c.fill();
    c.fillStyle = fg;
    c.fillText(value, x + 6, y + h / 2);
    c.restore();
    return width;
  }
  function box(c, x, y, w, h, label, alpha) {
    c.save();
    c.globalAlpha = limit(alpha);
    c.fillStyle = '#ffbead32';
    c.fillRect(x, y, w, h);
    c.strokeStyle = lightTheme() ? '#394b73' : '#e6edff';
    c.lineWidth = 1.3;
    c.strokeRect(x, y, w, h);
    const tag = (l, t, value) => badge(c, l, t, value, lightTheme() ? '#2355bc' : '#3f7cff', 'white', '600 11px Instrument', 16, 0);
    tag(Math.max(0, x), Math.max(0, y - 16), label);
    tag(x + w / 2 - 30, y + h + 5, Math.round(w) + ' × ' + Math.round(h));
    c.restore();
  }
  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
  // Keep drifting labels away from text, controls and the portrait. Cache document
  // coordinates so animation frames don't have to measure every card on scroll.
  const protectedRegions = many(
    '.intro, .summary, .portrait, .ticker, main h2, main h3, main p, dl, .desk, .glass, ' +
    '.project, .demo, .caption, .honors, blockquote, .step article, #profiles a, .actions, footer',
  ).filter((el) => !el.closest('nav, .orbitCard'));
  let boundaries = [];
  function measureRegions() {
    boundaries = protectedRegions.map((el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY };
    }).filter((r) => r.right > r.left);
  }
  const resizeRegions = new ResizeObserver(measureRegions);
  resizeRegions.observe(pick('main'));
  resizeRegions.observe(pick('#samples'));
  addEventListener('resize', measureRegions);
  document.fonts.ready.then(measureRegions);
  function overlapsContent(x, y, width) {
    const top = y + scrollY;
    return y < 70 || boundaries.some((r) =>
      r.top < top + 38 && r.bottom > top - 3 && r.left < x + width && r.right > x - 3
    );
  }
  function wander(a, c, t) {
    if (t > a.until) {
      const choices = Array.from(readyElements).filter((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.top > 60 &&
          r.bottom < innerHeight - 40 &&
          r.width &&
          !crew.some((other) => other !== a && other.target === el)
        );
      });
      a.target = Math.random() < 0.7 ? random(choices) : null;
      a.select = a.target && Math.random() < 0.3 && !crew.some((b) => b.select);
      a.status = a.select
        ? 'selecting'
        : a.target
          ? random(['reviewing', 'commenting', 'tweaking', '', ''])
          : '';
      for (let attempt = 0; attempt < 10; attempt++) {
        a.tx = 12 + (innerWidth - 95) * Math.random();
        a.ty = innerHeight * (0.14 + 0.74 * Math.random());
        if (!overlapsContent(a.tx, a.ty, 72)) break;
      }
      a.until = t + 2200 + Math.random() * 3200;
    }
    if (a.target) {
      const r = a.target.getBoundingClientRect();
      a.tx = Math.min(innerWidth - (mobile ? 82 : 175), r.right);
      a.ty = r.bottom + 4;
      if (r.top > innerHeight || r.bottom < 0) a.until = 0;
      if (a.select && Math.hypot(a.tx - a.x, a.ty - a.y) < 30) {
        c.strokeStyle = lightTheme() ? '#006578' : '#7fdcec';
        c.lineWidth = 1.2;
        c.fillStyle = '#fff';
        c.strokeRect(r.left - 4, r.top - 4, r.width + 8, r.height + 8);
        for (const x of [r.left - 4, r.right + 4])
          for (const y of [r.top - 4, r.bottom + 4]) {
            c.fillRect(x - 3, y - 3, 6, 6);
            c.strokeRect(x - 3, y - 3, 6, 6);
          }
      }
    }
    a.x += (a.tx - a.x) * 0.05;
    a.y += (a.ty - a.y) * 0.05;
  }
  const activity = {
    Title: 'lettering',
    Name: 'typing',
    Heading: 'typing',
    Photo: 'materializing',
    Buttons: 'placing',
    Text: 'adding content',
  };
  function build(a, c, t) {
    const j = a.job,
      r = j.el.getBoundingClientRect(),
      elapsed = t - j.time,
      p = limit((elapsed - 810) / j.length),
      after = elapsed - 810 - j.length;
    if (after >= 320 || r.bottom < 0) {
      finish(j);
      a.job = null;
      a.status = '';
      a.cross = false;
      a.until = t + 500 + 900 * Math.random();
      a.tx = a.x + 26;
      a.ty = a.y + 22;
      return;
    }
    if (elapsed < 380) {
      const q = ease(elapsed / 380);
      a.x = j.x + (r.left - j.x) * q;
      a.y = j.y + (r.top - j.y) * q;
      return;
    }
    const u = ease((elapsed - 380) / 430);
    box(c, r.left, r.top, r.width * u, r.height * u, j.kind, 1 - after / 320);
    a.cross = p < 1 && !j.chars.length;
    if (u < 1) {
      a.cross = true;
      a.x = r.left + r.width * u;
      a.y = r.top + r.height * u;
      return;
    }
    begin(j);
    a.status = j.number ? 'placing' : activity[j.kind] || 'filling in';
    let x = r.left + r.width * (0.5 + 0.07 * Math.sin(t / 380 + a.i)),
      y = r.top + r.height * (0.55 + 0.08 * Math.cos(t / 300 + a.i)),
      k = 0.16;
    if (j.chars.length) {
      ink(j, Math.floor(p * j.chars.length) + 1);
      const letter = j.chars[j.index - 1].getBoundingClientRect();
      x = letter.right + 4;
      y = letter.top + letter.height * 0.62;
      k = 0.4;
      if (j.el !== banner && p < 1) {
        c.save();
        c.lineWidth = 3;
        c.shadowBlur = 12;
        c.shadowColor = c.strokeStyle = '#ff2a23';
        c.beginPath();
        c.moveTo(x, letter.top - 10);
        c.lineTo(x - letter.height * 0.1, letter.bottom + 10);
        c.stroke();
        c.restore();
      }
    } else if (j.hero) {
      y = r.bottom - r.height * limit(1.18 * p);
      const glow = c.createLinearGradient(0, y - 46, 0, y + 46);
      glow.addColorStop(0, '#ffbfb000');
      glow.addColorStop(0.5, '#ffdbce80');
      glow.addColorStop(1, '#ffbfb000');
      c.save();
      c.globalAlpha = Math.sin(Math.PI * p);
      c.fillStyle = glow;
      c.fillRect(r.left, y - 46, r.width, 92);
      c.restore();
    } else if (j.number) {
      x = r.right - 16;
      y = r.bottom - 10;
      k = 0.5;
    }
    a.x += (x - a.x) * k;
    a.y += (y - a.y) * k;
  }
  function paint(c, a) {
    const old = a.path[0] || [a.x, a.y],
      dx = a.x - old[0],
      dy = a.y - old[1],
      fast = Math.hypot(dx, dy) > 55;
    a.path.push([a.x, a.y]);
    if (a.path.length > 7) a.path.shift();
    const obscuresText = !a.job && overlapsContent(a.x, a.y, !mobile && a.status ? 158 : 72);
    const opacity = a.job || a.i < (mobile ? 3 : 8) ? (obscuresText ? 0.12 : 1) : 0;
    a.alpha += (opacity - a.alpha) * (obscuresText ? 0.32 : 0.08);
    if (a.alpha < 0.02) return;
    c.save();
    c.globalAlpha = a.alpha;
    if (fast)
      [1, 3, 5].forEach((n, i) => {
        const pt = a.path[n];
        if (pt) arrow(c, ...pt, a.i, 1, direction(dx, dy), [0.16, 0.3, 0.5][i]);
      });
    const color = gradient[a.i % 9];
    if (a.cross) {
      c.fillStyle = color;
      c.fillRect(a.x - 9, a.y - 1, 18, 2);
      c.fillRect(a.x - 1, a.y - 9, 2, 18);
    } else arrow(c, a.x, a.y, a.i, 1, fast ? direction(dx, dy) : 0);
    if (!obscuresText || a.alpha > 0.15) {
      const x = a.x + 12,
        y = a.y + 14;
      const w = badge(c, x, y, a.name, color, '#14080a', '700 12px Instrument');
      if (!mobile && a.status) badge(c, x + w + 2, y, a.status, 'black');
    }
    c.restore();
  }
  let start,
    launch,
    next = 0,
    skip = !!location.hash || scrollY > 50 || !document.documentElement.classList.contains('opening');
  const locationAt = (i, t) => {
    const q = i * 2.39996 + Math.max(0, t - 0.4) * 1.5,
      rad =
        Math.min(190, innerWidth * 0.3) *
        (0.45 + 0.06 * ((i * 7) % 11)) *
        (1 + 5 * (1 - limit(t / 0.75)) ** 2);
    const u = Math.cos(q) * rad,
      v = Math.sin(q) * rad;
    return [innerWidth / 2 + 1.21 * u - 0.16 * v, innerHeight / 2 + 0.8 * v + 0.2 * u];
  };
  function startPage(t) {
    launch = t;
    pending.forEach((j) => (j.wait = t));
    const splash = pick('#splash');
    splash.style.opacity = '0';
    setTimeout(() => document.documentElement.classList.remove('opening'), 450);
    crew.forEach((a, i) => {
      [a.x, a.y] = locationAt(i * 3, (t - start) / 1000);
      a.tx = a.x;
      a.ty = a.y;
      a.until = t + 600;
    });
  }
  for (const event of ['wheel', 'keydown', 'touchmove', 'pointerdown'])
    addEventListener(event, () => (skip = true), { once: true, passive: true });
  addEventListener('pointerdown', (e) => {
    if (!launch || e.target.closest('a,button,input,dialog')) return;
    crew.forEach((a, i) => {
      if (!a.job) {
        a.target = null;
        a.select = false;
        a.status = 'hi!';
        a.until = performance.now() + 2000;
        a.tx = e.clientX + 80 * Math.cos(i * 0.8);
        a.ty = e.clientY + 70 * Math.sin(i * 0.8);
      }
    });
  });
  function assign(t) {
    if (!pending.length || t < next) return;
    const j = pending[0],
      r = j.el.getBoundingClientRect();
    const dist = (a) => Math.hypot(a.x - r.left, a.y - r.top);
    const a = crew.filter((a) => !a.job).sort((x, y) => dist(x) - dist(y))[0];
    if (r.bottom < 0 || (!a && t - j.wait > 1200)) {
      finish(pending.shift());
      return;
    }
    if (!a) return;
    if (j.el.closest('#contact')) {
      const discRect = pick('#disc').getBoundingClientRect(),
        theta = Math.random() * TAU;
      if (discRect.top < innerHeight) {
        a.x = discRect.left + discRect.width * (0.5 + 0.4 * Math.cos(theta));
        a.y = discRect.top + discRect.height * (0.5 + 0.4 * Math.sin(theta));
      }
    }
    j.x = a.x;
    j.y = a.y;
    j.time = t;
    a.target = null;
    a.select = false;
    a.status = random(['blocking out', 'adding frame', 'laying out']);
    a.job = pending.shift();
    next = t + 50;
  }
  function loop(t) {
    start ??= t;
    const { c } = frameCanvas(sky);
    if (!launch && (skip || t - start > 1900)) startPage(t);
    const age = ((launch || t) - start) / 1000,
      elapsed = launch ? t - launch : 0;
    if (launch && elapsed < 3800 && scrollY < innerHeight) {
      const r = pick('#home').getBoundingClientRect(),
        s = ease(elapsed / 420);
      box(c, 1, r.top + 17, (r.width - 2) * s, (r.height - 100) * s, 'Hero', (3800 - elapsed) / 500);
    }
    if (elapsed < 2400 && (!launch || age > 0.05)) {
      for (let i = 0; i < 46; i++) {
        const [x, y] = locationAt(i, age),
          [prevX, prevY] = locationAt(i, age - 0.05),
          size = 0.55 + (i % 5) * 0.13;
        const turn = direction(x - prevX, y - prevY);
        if (age < 0.75)
          for (let k = 1; k < 4; k++) arrow(c, ...locationAt(i, age - k * 0.03), i, size, turn, 0.6 / k);
        const scatter = launch ? 1 + elapsed / 1100 : 1;
        arrow(
          c,
          innerWidth / 2 + (x - innerWidth / 2) * scatter,
          innerHeight / 2 + (y - innerHeight / 2) * scatter,
          i,
          size,
          launch ? turn * limit(1 - elapsed / 500) : turn,
          launch ? (0.5 + ((i * 13) % 19) / 10 - elapsed / 1000) * 3 : age * 5,
        );
      }
    }
    if (launch) {
      assign(t);
      crew.forEach((a) => (a.job ? build(a, c, t) : wander(a, c, t)));
      crew.forEach((a) => paint(c, a));
      arrange(t);
      disc(t);
      desk(t);
      road();
      drawStores(t);
    }
    requestAnimationFrame(loop);
  }
  // If drawing fails on an unsupported graphics stack, leave all text and actions available.
  function restore() {
    observer.disconnect();
    tileObserver.disconnect();
    jobs.forEach(finish);
    tiles.forEach((el) => el.classList.remove('hiddenBuild'));
    document.documentElement.classList.remove('opening');
    sky.hidden = true;
  }
  window.addEventListener('error', restore, { once: true });
  document.fonts.ready
    .then(() => {
      glassLens();
      requestAnimationFrame(loop);
    })
    .catch(restore);
})();
