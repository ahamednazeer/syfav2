// Comprehensive Production Visual + Functional QA Capture via Headless Edge CDP
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3010';
const OUT = process.argv[2] || path.resolve('prod-screens');
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9340;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-prod-'));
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
  const fullPath = path.join(OUT, file);
  fs.writeFileSync(fullPath, Buffer.from(data, 'base64'));
  return fullPath;
}

const pages = [
  { name: 'home', route: '/', vps: [['desktop', 1440, 900, false], ['tablet', 768, 1024, false], ['mobile', 390, 844, true], ['mobile360', 360, 780, true]], fullDesktop: true },
  { name: 'projects', route: '/projects', vps: [['desktop', 1440, 900, false], ['mobile', 390, 844, true]], fullDesktop: true },
  { name: 'project-detail', route: '/projects/pulsegrid-cloud-ops', vps: [['desktop', 1440, 900, false], ['mobile', 390, 844, true]], fullDesktop: true },
  { name: 'courses', route: '/courses', vps: [['desktop', 1440, 900, false], ['mobile', 390, 844, true]], fullDesktop: true },
  { name: 'course-detail', route: '/courses/python-django-engineering', vps: [['desktop', 1440, 900, false]], fullDesktop: true },
  { name: 'internships', route: '/internships', vps: [['desktop', 1440, 900, false]], fullDesktop: false },
  { name: 'in-plant-training', route: '/in-plant-training', vps: [['desktop', 1440, 900, false]], fullDesktop: false },
  { name: 'workshops', route: '/workshops', vps: [['desktop', 1440, 900, false]], fullDesktop: false },
  { name: 'about', route: '/about', vps: [['desktop', 1440, 900, false]], fullDesktop: false },
  { name: 'contact', route: '/contact?type=Final-Year+Project&topic=PulseGrid+Cloud+Ops', vps: [['desktop', 1440, 900, false], ['mobile', 390, 844, true]], fullDesktop: false }
];

const results = [];
try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable'); await cdp.send('Log.enable'); await cdp.send('Network.enable');
  let consoleErrors = [];
  let failedRequests = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/favicon\.ico/.test(m.params.entry.url || '')) consoleErrors.push(m.params.entry.text);
    if (m.method === 'Network.loadingFailed' && !/favicon\.ico/.test(m.params.errorText || '')) failedRequests.push(m.params.errorText);
  });

  for (const p of pages) {
    for (const [vpName, w, h, mob] of p.vps) {
      consoleErrors = []; failedRequests = [];
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
      await cdp.send('Page.navigate', { url: `${BASE}${p.route}` });
      await sleep(1600);
      await evalJS(cdp, 'document.fonts.ready.then(()=>true)');
      const metrics = await evalJS(cdp, `(() => {
        const skip = document.querySelector('.skip-link');
        const skipRect = skip ? skip.getBoundingClientRect() : null;
        const skipHidden = !skip || getComputedStyle(skip).opacity === '0' || (skipRect && skipRect.bottom <= 0);
        const nav = performance.getEntriesByType('navigation')[0];
        return {
          scrollW: document.documentElement.scrollWidth,
          innerW: innerWidth,
          height: document.documentElement.scrollHeight,
          h1Count: document.querySelectorAll('h1').length,
          brokenImgs: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
          skipHidden,
          dclMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null
        };
      })()`);
      const heroPath = await shot(cdp, `${p.name}-${vpName}.png`, false);
      let fullPath = null;
      if (p.fullDesktop && vpName === 'desktop') {
        fullPath = await shot(cdp, `${p.name}-desktop-full.png`, true);
      }
      results.push({ page: p.name, viewport: vpName, ...metrics, consoleErrors: [...consoleErrors], failedRequests: [...failedRequests], heroPath, fullPath });
    }
  }

  // Interactive Check 1: Homepage Project Modal (verifying visual artwork inside Visual Overview!)
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(1500);
  await evalJS(cdp, `document.querySelector('#projects')?.scrollIntoView(); true`);
  await sleep(500);
  const modalOpened = await evalJS(cdp, `(() => { const b = document.querySelector('#projects button.poster-card, #projects [data-project-card]'); if (!b) return false; b.click(); return true; })()`);
  await sleep(700);
  const modalShot = await shot(cdp, 'interaction-home-modal.png', false);
  const modalHasArt = await evalJS(cdp, `Boolean(document.querySelector('[role="dialog"] .modal-art-preview img, [role="dialog"] .modal-art-preview svg'))`);
  results.push({ interaction: 'home-project-modal', modalOpened, modalHasArt, modalShot });

  // Interactive Check 2: Courses Comparison Strip
  await cdp.send('Page.navigate', { url: `${BASE}/courses` });
  await sleep(1400);
  const compared = await evalJS(cdp, `(() => { const btns = [...document.querySelectorAll('button')].filter(b => /compare/i.test(b.textContent || '')); btns.slice(0, 2).forEach(b => b.click()); return btns.length; })()`);
  await sleep(600);
  const compareShot = await shot(cdp, 'interaction-courses-compare.png', false);
  results.push({ interaction: 'courses-compare', compareButtons: compared, compareShot });

  // Interactive Check 3: Contact Form POST /api/enquiry
  await cdp.send('Page.navigate', { url: `${BASE}/contact?type=Final-Year+Project&topic=PulseGrid+Cloud+Ops` });
  await sleep(1400);
  const formRes = await evalJS(cdp, `(async () => {
    const setVal = (sel, val) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
      setter?.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal('input[name="name"]', 'Aarav Nair');
    setVal('input[name="email"]', 'aarav@college.edu');
    setVal('input[name="phone"]', '+91 98765 43210');
    setVal('select[name="degree"]', 'B.E. / B.Tech (CSE / IT / AI&DS)');
    setVal('textarea[name="message"]', 'Testing local preview enquiry for PulseGrid.');
    await new Promise(r => setTimeout(r, 200));
    document.querySelector('form button[type="submit"]')?.click();
    await new Promise(r => setTimeout(r, 900));
    return document.body.innerText.includes('SYFA-') || document.body.innerText.includes('preview');
  })()`);
  const contactSubmitShot = await shot(cdp, 'interaction-contact-submit.png', false);
  results.push({ interaction: 'contact-api-submit', previewReceiptShown: formRes, contactSubmitShot });

  cdp.close();
} catch (e) {
  results.push({ fatal: String(e) });
} finally {
  edge.kill();
  fs.writeFileSync(path.join(OUT, 'prod-audit.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
}
