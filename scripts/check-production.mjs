import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const server = spawn(process.execPath, [next, 'start', '-H', '127.0.0.1', '-p', '0'], {
  stdio: ['ignore', 'pipe', 'inherit'],
  env: { ...process.env, NODE_ENV: 'production', NO_COLOR: '1' },
});

async function audit(origin) {
  async function read(path, status = 200, options = {}) {
    const url = new URL(path, origin);
    assert.equal(url.origin, origin);
    const response = await fetch(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(15000) });
    assert.equal(response.status, status, path + ' returned ' + response.status);
    return Buffer.from(await response.arrayBuffer());
  }

  const pages = new Map();
  const assets = new Map();
  const site = 'https://srinivasanb.vercel.app';
  const sitemap = String(await read('/sitemap.xml'));
  assert.ok(String(await read('/robots.txt')).includes(site + '/sitemap.xml'));
  for (const [path, jsLimit, cssLimit] of [['/', 235, 23], ['/recruiter', 210, 11], ['/projects', 235, 23]]) {
    const html = String(await read(path));
    const canonical = new URL(path, site).href;
    assert.ok(sitemap.includes('<loc>' + canonical.replace(/\/$/, '') + '</loc>'), path + ' missing from sitemap');
    const link = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(link).href, canonical, path + ' canonical');
    assert.equal(html.match(/<h1\b/g)?.length, 1, path + ' heading');
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size, path + ' duplicate IDs');
    pages.set(path, { ids, html });

    const sizes = { js: 0, css: 0 };
    const files = new Set([...html.matchAll(/\s(?:src|href)="(\/(?:_next\/static|studio)\/[^"]+\.(?:js|css)(?:\?[^"]*)?)"/g)].map(m => m[1]));
    for (const file of files) {
      if (!assets.has(file)) assets.set(file, gzipSync(await read(file)).length);
      sizes[new URL(file, origin).pathname.split('.').pop()] += assets.get(file);
    }
    for (const [type, limit] of [['js', jsLimit], ['css', cssLimit]]) {
      console.log(path, type, (sizes[type] / 1024).toFixed(1), 'KiB gzip');
      assert.ok(sizes[type] > 0 && sizes[type] <= limit * 1024, path + ' check ' + type + ' budget');
    }
  }

  const checked = new Set();
  for (const [path, { html, ids }] of pages) {
    if (path === '/recruiter') assert.ok(html.includes('href="/Srinivasan_Resume.pdf"'));
    if (path === '/') {
      assert.ok(ids.includes('resume') && ids.includes('request') && ids.includes('pointers'));
      assert.ok(html.includes('href="/recruiter"') && html.includes('href="/projects"'));
      for (const [, src] of html.matchAll(/(?:src|href)="(\/studio\/[^"]+)"/g)) await read(src);
    }
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      const url = new URL(href, origin + path);
      if (url.origin !== origin || checked.has(url.href)) continue;
      checked.add(url.href);
      if (url.hash) assert.ok(pages.get(url.pathname)?.ids.includes(url.hash.slice(1)), 'Broken anchor ' + href);
      if (!pages.has(url.pathname)) {
        const file = await read(url);
        if (url.pathname.endsWith('.pdf')) assert.equal(file.toString('ascii', 0, 5), '%PDF-');
      }
    }
  }
  const card = await read('/opengraph-image');
  assert.deepEqual([card.readUInt32BE(16), card.readUInt32BE(20)], [1200, 630]);
  assert.match(String(await read('/missing-portfolio-page', 404)), /Back home/);
  await read('/api/contact', 400, { method: 'POST', body: '{}' });
  console.log('Passed', checked.size, 'local links, metadata, share card, 404 and invalid contact submission.');
}

try {
  const origin = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Next.js startup timeout')), 30000);
    timeout.unref();
    let output = '';
    server.once('error', reject);
    server.once('exit', code => reject(new Error('Next.js exited ' + code + ' ' + output)));
    server.stdout.on('data', chunk => {
      output += chunk;
      const url = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (url && output.includes('Ready')) {
        clearTimeout(timeout);
        resolve(url[0]);
      }
    });
  });
  await audit(origin);
} finally {
  server.kill();
}
