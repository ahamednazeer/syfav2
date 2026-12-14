// Comprehensive Live Audit of ALL 33 Routes + Multi-Viewport BEFORE/AFTER Capture
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3010';
const OUT = process.argv[2] || path.resolve('audit-out');
fs.mkdirSync(OUT, { recursive: true });

const ALL_ROUTES = [
  '/',
  '/projects',
  '/projects/pulsegrid-cloud-ops',
  '/projects/visionaid-medscan',
  '/projects/sensedesk-campus-iot',
  '/projects/shieldtrace-threat-watch',
  '/projects/learnloop-study-hub',
  '/projects/ledgerflow-core-engine',
  '/projects/documind-rag-assistant',
  '/projects/carepulse-mobile-triage',
  '/projects/pipelinewatch-devops-sandbox',
  '/projects/certchain-academic-verifier',
  '/courses',
  '/courses/python-django-engineering',
  '/courses/mern-full-stack-studio',
  '/courses/java-full-stack-systems',
  '/courses/applied-ai-data-science',
  '/courses/cybersecurity-cloud-defense',
  '/courses/cloud-linux-devops',
  '/courses/mobile-app-engineering',
  '/courses/ui-ux-product-design',
  '/internships',
  '/industrial-training',
  '/in-plant-training',
  '/workshops',
  '/about',
  '/contact',
  '/nonexistent-404-check'
];

const CAPTURE_ROUTES = new Set([
  '/',
  '/projects',
  '/projects/pulsegrid-cloud-ops',
  '/projects/sensedesk-campus-iot',
  '/projects/learnloop-study-hub',
  '/courses',
  '/courses/python-django-engineering',
  '/internships',
  '/industrial-training',
  '/in-plant-training',
  '/workshops',
  '/about',
  '/contact'
]);

const MULTI_VP_ROUTES = ['/', '/projects', '/courses', '/internships', '/contact'];
const VIEWPORTS = [
  ['1440', 1440, 900, false],
  ['1024', 1024, 768, false],
  ['768', 768, 1024, false],
  ['390', 390, 844, true],
  ['360', 360, 780, true]
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9344;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-33-'));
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
    const h = Math.min(Math.ceil(m.cssContentSize.height), 11000);
    params.clip = { x: 0, y: 0, width: m.cssLayoutViewport.clientWidth, height: h, scale: 1 };
  }
  const { data } = await cdp.send('Page.captureScreenshot', params);
  const fp = path.join(OUT, file);
  fs.writeFileSync(fp, Buffer.from(data, 'base64'));
  return fp;
}

const slugName = (r) => (r === '/' ? 'home' : r.replace(/^\//, '').replace(/\//g, '--'));

const report = { routes: [], viewports: [], endpoints: {} };
try {
  // Check API/SEO endpoints
  for (const ep of ['/sitemap.xml', '/robots.txt']) {
    const res = await fetch(`${BASE}${ep}`);
    report.endpoints[ep] = res.status;
  }

  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable'); await cdp.send('Log.enable');
  let errors = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  });

  // 1. Audit ALL 28 HTML routes at 1440px
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const route of ALL_ROUTES) {
    errors = [];
    const httpRes = await fetch(`${BASE}${route}`);
    await cdp.send('Page.navigate', { url: `${BASE}${route}` });
    await sleep(950);
    await evalJS(cdp, 'document.fonts.ready.then(()=>true)');
    const m = await evalJS(cdp, `(() => ({
      sw: document.documentElement.scrollWidth,
      iw: innerWidth,
      h: document.documentElement.scrollHeight,
      h1: document.querySelectorAll('h1').length,
      imgs: document.images.length,
      broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length,
      svgs: document.querySelectorAll('svg').length
    }))()`);
    let shotFile = null;
    if (CAPTURE_ROUTES.has(route)) {
      const isFull = route === '/' || route === '/projects' || route === '/courses';
      if (isFull) {
        await evalJS(cdp, `(async()=>{const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=Math.round(innerHeight*0.7)){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,120));}scrollTo({top:0,behavior:'instant'});await new Promise(r=>setTimeout(r,650));return true})()`);
      }
      shotFile = await shot(cdp, `${slugName(route)}-1440.png`, isFull);
    }
    report.routes.push({ route, status: httpRes.status, ...m, errors: [...errors], shotFile });
  }

  // 2. Multi-viewport sweep (1024, 768, 390, 360) on key routes
  for (const route of MULTI_VP_ROUTES) {
    for (const [label, w, h, mob] of VIEWPORTS.slice(1)) {
      errors = [];
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
      await cdp.send('Page.navigate', { url: `${BASE}${route}` });
      await sleep(850);
      const m = await evalJS(cdp, `({ sw: document.documentElement.scrollWidth, iw: innerWidth, broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length })`);
      let shotFile = null;
      if (label === '1024' || label === '768' || label === '390' || (label === '360' && route === '/')) {
        shotFile = await shot(cdp, `${slugName(route)}-${label}.png`, false);
      }
      report.viewports.push({ route, viewport: label, ...m, errors: [...errors], shotFile });
    }
  }

  cdp.close();
} catch (e) {
  report.fatal = String(e);
} finally {
  edge.kill();
  fs.writeFileSync(path.join(OUT, 'audit-33.json'), JSON.stringify(report, null, 2));
  const summary = {
    totalRoutesChecked: report.routes.length,
    non200Non404: report.routes.filter((r) => r.status !== 200 && !r.route.includes('404')).map((r) => [r.route, r.status]),
    overflowRoutes: report.routes.filter((r) => r.sw > r.iw).map((r) => [r.route, r.sw, r.iw]),
    overflowViewports: report.viewports.filter((v) => v.sw > v.iw).map((v) => [v.route, v.viewport, v.sw, v.iw]),
    brokenImgs: report.routes.reduce((a, r) => a + r.broken, 0) + report.viewports.reduce((a, v) => a + v.broken, 0),
    consoleErrors: report.routes.reduce((a, r) => a + r.errors.length, 0) + report.viewports.reduce((a, v) => a + v.errors.length, 0),
    endpoints: report.endpoints
  };
  console.log(JSON.stringify(summary, null, 2));
}
