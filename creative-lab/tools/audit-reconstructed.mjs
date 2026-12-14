// Comprehensive 8-Viewport + All-Routes + Contact Sheet + Interaction QA Runner
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3015';
const OUT = process.argv[2] || path.resolve('reconstructed-after');
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = [
  '/', '/projects', '/projects/pulsegrid-cloud-ops', '/projects/visionaid-medscan',
  '/projects/sensedesk-campus-iot', '/projects/shieldtrace-threat-watch',
  '/projects/learnloop-study-hub', '/projects/ledgerflow-core-engine',
  '/projects/documind-rag-assistant', '/projects/carepulse-mobile-triage',
  '/projects/pipelinewatch-devops-sandbox', '/projects/certchain-academic-verifier',
  '/courses', '/courses/python-django-engineering', '/courses/mern-full-stack-studio',
  '/courses/java-full-stack-systems', '/courses/applied-ai-data-science',
  '/courses/cybersecurity-cloud-defense', '/courses/cloud-linux-devops',
  '/courses/mobile-app-engineering', '/courses/ui-ux-product-design',
  '/internships', '/industrial-training', '/in-plant-training',
  '/workshops', '/about', '/contact', '/contact-sheet'
];

const FULL_SHOTS = new Set(['/', '/projects', '/courses', '/contact-sheet']);
const HERO_SHOTS = new Set([
  '/', '/projects/pulsegrid-cloud-ops', '/courses/python-django-engineering',
  '/internships', '/industrial-training', '/in-plant-training',
  '/workshops', '/about', '/contact'
]);

const ALL_VIEWPORTS = [
  ['1920', 1920, 1080, false],
  ['1440', 1440, 900, false],
  ['1280', 1280, 800, false],
  ['1024', 1024, 768, false],
  ['768', 768, 1024, false],
  ['430', 430, 932, true],
  ['390', 390, 844, true],
  ['360', 360, 780, true]
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9346;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-rec-'));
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
    const listeners = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) listeners.forEach((fn) => fn(msg));
    };
    ws.onopen = () => resolve({
      send: (method, params = {}) => new Promise((res, rej) => {
        const mid = ++id; pending.set(mid, { res, rej });
        ws.send(JSON.stringify({ id: mid, method, params }));
      }),
      on: (fn) => listeners.push(fn),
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
  const fp = path.join(OUT, file);
  fs.writeFileSync(fp, Buffer.from(data, 'base64'));
  return fp;
}

const slugName = (r) => (r === '/' ? 'home' : r.replace(/^\//, '').replace(/\//g, '--'));
const report = { routes: [], viewports: [], interactions: [] };

try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable'); await cdp.send('Log.enable');
  let errors = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  });

  // 1. All 28 routes at 1440px
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const route of ROUTES) {
    errors = [];
    const res = await fetch(`${BASE}${route}`);
    await cdp.send('Page.navigate', { url: `${BASE}${route}` });
    await sleep(850);
    await evalJS(cdp, 'document.fonts.ready.then(()=>true)');
    const m = await evalJS(cdp, `({ sw: document.documentElement.scrollWidth, iw: innerWidth, h1: document.querySelectorAll('h1').length, broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length })`);
    if (HERO_SHOTS.has(route)) await shot(cdp, `${slugName(route)}-1440-hero.png`, false);
    if (FULL_SHOTS.has(route)) await shot(cdp, `${slugName(route)}-1440-full.png`, true);
    report.routes.push({ route, status: res.status, ...m, errors: [...errors] });
  }

  // 2. All 8 viewports on Homepage + key viewports on Projects/Courses
  for (const [label, w, h, mob] of ALL_VIEWPORTS) {
    errors = [];
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
    await cdp.send('Page.navigate', { url: `${BASE}/` });
    await sleep(750);
    const m = await evalJS(cdp, `({ sw: document.documentElement.scrollWidth, iw: innerWidth })`);
    if (['1920', '1280', '1024', '768', '430', '390', '360'].includes(label)) {
      await shot(cdp, `home-${label}.png`, false);
    }
    report.viewports.push({ route: '/', viewport: label, ...m, errors: [...errors] });
  }

  for (const route of ['/projects', '/courses', '/contact']) {
    for (const [label, w, h, mob] of [['768', 768, 1024, false], ['390', 390, 844, true]]) {
      errors = [];
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
      await cdp.send('Page.navigate', { url: `${BASE}${route}` });
      await sleep(750);
      const m = await evalJS(cdp, `({ sw: document.documentElement.scrollWidth, iw: innerWidth })`);
      if (label === '390') await shot(cdp, `${slugName(route)}-390.png`, false);
      report.viewports.push({ route, viewport: label, ...m, errors: [...errors] });
    }
  }

  // 3. Key Interactive Verifications (Modal + Course Theme Shift + Physics Mode Switch)
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(1000);
  // Click AI Mode in physics dock
  const physicsSwitched = await evalJS(cdp, `(() => { const b = [...document.querySelectorAll('.stage-dock button')].find(x => /AI Mode/i.test(x.textContent || '')); b?.click(); return Boolean(b); })()`);
  await sleep(450);
  await shot(cdp, 'interaction-physics-ai.png', false);
  // Open first project modal
  await evalJS(cdp, `document.querySelector('#projects')?.scrollIntoView({ behavior: 'instant' }); true`);
  await sleep(300);
  const modalOpened = await evalJS(cdp, `(() => { const b = document.querySelector('#projects button.poster-card'); b?.click(); return Boolean(b); })()`);
  await sleep(450);
  await shot(cdp, 'interaction-modal.png', false);
  report.interactions.push({ physicsSwitched, modalOpened });

  cdp.close();
} catch (e) {
  report.fatal = String(e);
} finally {
  edge.kill();
  fs.writeFileSync(path.join(OUT, 'reconstructed-audit.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    routesChecked: report.routes.length,
    non200: report.routes.filter((r) => r.status !== 200).map((r) => [r.route, r.status]),
    overflows: [...report.routes, ...report.viewports].filter((x) => x.sw > x.iw),
    consoleErrors: [...report.routes, ...report.viewports].reduce((a, x) => a + x.errors.length, 0),
    interactions: report.interactions
  }, null, 2));
}
