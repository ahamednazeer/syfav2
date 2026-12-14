// Focused interaction captures. Usage: node capture-interactions.mjs <outDir>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:4180';
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9334;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-cap2-'));
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

async function wsUrl() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = l.find((t) => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {}
    await sleep(200);
  }
  throw new Error('no devtools');
}
function connect(url) {
  return new Promise((resolve) => {
    const ws = new WebSocket(url); let id = 0; const pend = new Map(); const errs = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { const { res, rej } = pend.get(m.id); pend.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); } else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description); };
    ws.onopen = () => resolve({ errs, send: (method, params = {}) => new Promise((res, rej) => { const mid = ++id; pend.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })); }), close: () => ws.close() });
  });
}

const steps = [
  { c: 'velvet-stage', vp: [360, 780, true], name: 'velvet-stage-mobile360-hero', js: '' },
  { c: 'velvet-stage', vp: [390, 844, true], name: 'velvet-stage-mobile390-hero', js: '' },
  { c: 'velvet-stage', vp: [1440, 900, false], name: 'velvet-stage-desktop-project-detail', js: `document.querySelector('#projects').scrollIntoView(); await w(700); document.querySelector('[data-open-project]').click(); await w(1200);` }
];

const log = [];
try {
  const cdp = await connect(await wsUrl());
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  for (const s of steps) {
    const [wd, ht, mob] = s.vp;
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: wd, height: ht, deviceScaleFactor: mob ? 2 : 1, mobile: mob });
    await cdp.send('Page.navigate', { url: `${BASE}/${s.c}/?t=${Date.now()}` });
    await sleep(2300);
    const r = await cdp.send('Runtime.evaluate', { expression: `(async()=>{const w=(ms)=>new Promise(r=>setTimeout(r,ms)); try{${s.js}}catch(e){return 'ERR '+e.message} const h=document.querySelector('h1'); const st=h&&h.closest('section,header,div'); return JSON.stringify({sw:document.documentElement.scrollWidth,iw:innerWidth, h1Overflow: h? (h.scrollWidth>h.clientWidth+1):null})})()`, awaitPromise: true, returnByValue: true });
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const f = path.join(OUT, `${s.name}.png`);
    fs.writeFileSync(f, Buffer.from(data, 'base64'));
    log.push({ step: s.name, result: r.result?.value, errors: [...cdp.errs], file: f });
    cdp.errs.length = 0;
  }
  cdp.close();
} catch (e) { log.push({ fatal: String(e) }); }
finally { edge.kill(); console.log(JSON.stringify(log, null, 2)); }

