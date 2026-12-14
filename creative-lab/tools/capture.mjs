// Headless Edge capture via Chrome DevTools Protocol (no external deps).
// Usage: node capture.mjs <outDir>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:4180';
const OUT = process.argv[2] || path.resolve('screens');
fs.mkdirSync(OUT, { recursive: true });

const concepts = ['lumen-atelier', 'kinetic-playground', 'velvet-stage'];
const viewports = [
  { name: 'desktop', width: 1440, height: 900, mobile: false, dpr: 1 },
  { name: 'mobile', width: 390, height: 844, mobile: true, dpr: 2 }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9333;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-cap-'));
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'
], { stdio: 'ignore' });

async function getWsUrl() {
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Edge DevTools not reachable');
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

async function shot(cdp, file, full) {
  const params = { format: 'png', captureBeyondViewport: !!full };
  if (full) {
    const m = await cdp.send('Page.getLayoutMetrics');
    const h = Math.min(Math.ceil(m.cssContentSize.height), 14000);
    params.clip = { x: 0, y: 0, width: m.cssLayoutViewport.clientWidth, height: h, scale: 1 };
  }
  const { data } = await cdp.send('Page.captureScreenshot', params);
  fs.writeFileSync(path.join(OUT, file), Buffer.from(data, 'base64'));
  return path.join(OUT, file);
}

const report = [];
try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable'); await cdp.send('Log.enable');
  let consoleErrors = [];
  const failed = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') consoleErrors.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
  });
  await cdp.send('Network.enable');
  cdp.on((m) => { if (m.method === 'Network.loadingFailed') failed.push(m.params.errorText); });

  for (const c of concepts) {
    for (const vp of viewports) {
      consoleErrors = []; failed.length = 0;
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: vp.dpr, mobile: vp.mobile });
      await cdp.send('Page.navigate', { url: `${BASE}/${c}/` });
      await sleep(2500);
      await evalJS(cdp, 'document.fonts.ready.then(()=>true)');
      const hero = await shot(cdp, `${c}-${vp.name}-hero.png`, false);
      // Scroll through to trigger reveal observers
      await evalJS(cdp, `(async()=>{const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=Math.round(innerHeight*0.6)){scrollTo(0,y);await new Promise(r=>setTimeout(r,140));}scrollTo(0,0);await new Promise(r=>setTimeout(r,600));return true})()`);
      const metrics = await evalJS(cdp, `({scrollW:document.documentElement.scrollWidth,innerW:innerWidth,height:document.documentElement.scrollHeight,broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src')),h1:document.querySelectorAll('h1').length})`);
      const full = await shot(cdp, `${c}-${vp.name}-full.png`, true);
      report.push({ concept: c, viewport: vp.name, ...metrics, consoleErrors: [...consoleErrors], failedRequests: [...failed], hero, full });
    }
  }

  // Interaction: open first project detail (drawer / modal / sheet) on desktop
  for (const c of concepts) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: `${BASE}/${c}/` });
    await sleep(2200);
    await evalJS(cdp, `(()=>{const s=document.querySelector('#projects');if(s)s.scrollIntoView();return true})()`);
    await sleep(900);
    await shot(cdp, `${c}-desktop-projects.png`, false);
    const opened = await evalJS(cdp, `(()=>{const sel='#projects [data-project-id], #projects [data-project], #projects button[data-id], #projects .project-tile, #projects article button, #projects article a, #projects article';const el=document.querySelector(sel);if(!el)return 'none';(el.closest('button,a')||el.querySelector('button,a')||el).click();return el.outerHTML.slice(0,140)})()`);
    await sleep(1200);
    await shot(cdp, `${c}-desktop-project-detail.png`, false);
    report.push({ concept: c, interaction: 'open first project', target: opened });
  }
  cdp.close();
} catch (e) {
  report.push({ fatal: String(e) });
} finally {
  edge.kill();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}
