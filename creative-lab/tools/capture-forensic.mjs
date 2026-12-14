// Capture targeted forensic BEFORE/AFTER component screenshots on http://127.0.0.1:3015
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3015';
const OUT = process.argv[2] || path.resolve('forensic-before');
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9348;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-for-'));
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'
], { stdio: 'ignore' });

async function getWsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Edge DevTools unreachable');
}

function connect(url) {
  return new Promise((resolve) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      }
    };
    ws.onopen = () => resolve({
      send: (method, params = {}) => new Promise((res, rej) => {
        const mid = ++id; pending.set(mid, { res, rej });
        ws.send(JSON.stringify({ id: mid, method, params }));
      }),
      close: () => ws.close()
    });
  });
}

const evalJS = async (cdp, expr) => {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  return r.result?.value;
};

async function shot(cdp, file, full = false) {
  const params = { format: 'png', captureBeyondViewport: !!full };
  if (full) {
    const m = await cdp.send('Page.getLayoutMetrics');
    const h = Math.min(Math.ceil(m.cssContentSize.height), 12000);
    params.clip = { x: 0, y: 0, width: m.cssLayoutViewport.clientWidth, height: h, scale: 1 };
  }
  const { data } = await cdp.send('Page.captureScreenshot', params);
  fs.writeFileSync(path.join(OUT, file), Buffer.from(data, 'base64'));
}

try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  // 1. Project Detail — Architecture + Review Lifecycle section
  await cdp.send('Page.navigate', { url: `${BASE}/projects/pulsegrid-cloud-ops` });
  await sleep(1000);
  await evalJS(cdp, `document.querySelector('.review-timeline, [data-review-lifecycle]')?.scrollIntoView({ behavior: 'instant', block: 'center' }); true`);
  await sleep(350);
  await shot(cdp, 'review-lifecycle-1440.png', false);

  // 2. Project Detail — Mobile Review Lifecycle
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await cdp.send('Page.navigate', { url: `${BASE}/projects/pulsegrid-cloud-ops` });
  await sleep(900);
  await evalJS(cdp, `document.querySelector('.review-timeline, [data-review-lifecycle]')?.scrollIntoView({ behavior: 'instant', block: 'start' }); true`);
  await sleep(350);
  await shot(cdp, 'review-lifecycle-390.png', false);

  // 3. Homepage — Mentorship section + Project Cards
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(1000);
  await evalJS(cdp, `document.querySelector('#mentorship')?.scrollIntoView({ behavior: 'instant', block: 'center' }); true`);
  await sleep(350);
  await shot(cdp, 'home-mentorship-1440.png', false);

  // 4. Homepage — Project Modal (Overview + Review tab)
  await evalJS(cdp, `document.querySelector('#projects')?.scrollIntoView({ behavior: 'instant' }); true`);
  await sleep(300);
  await evalJS(cdp, `document.querySelector('#projects button.poster-card')?.click(); true`);
  await sleep(450);
  await shot(cdp, 'modal-overview-1440.png', false);
  await evalJS(cdp, `(() => { const t = [...document.querySelectorAll('[role="dialog"] [role="tab"]')].find(x => /review/i.test(x.textContent || '')); t?.click(); return true; })()`);
  await sleep(350);
  await shot(cdp, 'modal-reviews-1440.png', false);

  // 5. Projects Catalogue & Courses Catalogue (card density + titles + pills)
  await cdp.send('Page.navigate', { url: `${BASE}/projects` });
  await sleep(950);
  await evalJS(cdp, `scrollTo({ top: 520, behavior: 'instant' }); true`);
  await sleep(250);
  await shot(cdp, 'projects-cards-1440.png', false);

  await cdp.send('Page.navigate', { url: `${BASE}/courses` });
  await sleep(950);
  await evalJS(cdp, `scrollTo({ top: 520, behavior: 'instant' }); true`);
  await sleep(250);
  await shot(cdp, 'courses-cards-1440.png', false);

  // 6. Tablet 768px Review Lifecycle
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${BASE}/projects/pulsegrid-cloud-ops` });
  await sleep(900);
  await evalJS(cdp, `document.querySelector('.review-timeline, [data-review-lifecycle]')?.scrollIntoView({ behavior: 'instant', block: 'center' }); true`);
  await sleep(300);
  await shot(cdp, 'review-lifecycle-768.png', false);

  // 7. Isolated Component Design Lab (/component-lab) — Desktop 1440px & Mobile 390px
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${BASE}/component-lab` });
  await sleep(900);
  await shot(cdp, 'component-lab-1440.png', true);
  // Test interactive stepper tab click in Component Lab
  await evalJS(cdp, `(() => { const btns = [...document.querySelectorAll('.review-stepper-btn')]; btns[2]?.click(); return btns[2]?.getAttribute('aria-selected'); })()`);
  await sleep(250);
  const labCheck = await evalJS(cdp, `(() => ({ overflow: document.documentElement.scrollWidth > window.innerWidth, brokenImgs: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).length }))()`);

  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await cdp.send('Page.navigate', { url: `${BASE}/component-lab` });
  await sleep(900);
  await shot(cdp, 'component-lab-390.png', true);
  await evalJS(cdp, `document.querySelector('[data-review-lifecycle="stepper"]')?.scrollIntoView({ behavior: 'instant', block: 'center' }); true`);
  await sleep(300);
  await shot(cdp, 'component-lab-stepper-390.png', false);

  // 8. Responsive overflow & broken-image sweep across key refined routes
  const sweep = [];
  for (const [label, url, w, h, mob] of [
    ['home-1440', '/', 1440, 900, false],
    ['home-390', '/', 390, 844, true],
    ['projects-1440', '/projects', 1440, 900, false],
    ['projects-390', '/projects', 390, 844, true],
    ['courses-1440', '/courses', 1440, 900, false],
    ['courses-390', '/courses', 390, 844, true],
    ['detail-1440', '/projects/pulsegrid-cloud-ops', 1440, 900, false],
    ['detail-768', '/projects/pulsegrid-cloud-ops', 768, 1024, false],
    ['detail-390', '/projects/pulsegrid-cloud-ops', 390, 844, true],
    ['about-1440', '/about', 1440, 900, false],
  ]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
    await cdp.send('Page.navigate', { url: `${BASE}${url}` });
    await sleep(650);
    const res = await evalJS(cdp, `(() => ({ overflow: document.documentElement.scrollWidth > window.innerWidth, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, brokenImgs: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).length }))()`);
    sweep.push({ label, ...res });
  }
  fs.writeFileSync(path.join(OUT, 'forensic-audit.json'), JSON.stringify({ labCheck, sweep }, null, 2));

  cdp.close();
  console.log('Forensic capture complete:', OUT);
} finally {
  edge.kill();
}
