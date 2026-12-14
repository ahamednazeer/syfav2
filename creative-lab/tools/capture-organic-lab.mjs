import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3015';
const OUT = process.argv[2] || path.resolve('organic-lab-shots');
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9356;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-org-'));
const edge = spawn(
  EDGE,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--hide-scrollbars',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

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
    const errors = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Runtime.exceptionThrown') {
        errors.push(msg.params?.exceptionDetails?.text || 'Runtime exception');
      }
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      }
    };
    ws.onopen = () =>
      resolve({
        errors,
        send: (method, params = {}) =>
          new Promise((res, rej) => {
            const mid = ++id;
            pending.set(mid, { res, rej });
            ws.send(JSON.stringify({ id: mid, method, params }));
          }),
        close: () => ws.close(),
      });
  });
}

async function shot(cdp, file) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, file), Buffer.from(data, 'base64'));
}

try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  for (const exp of ['a', 'b', 'c']) {
    // Desktop 1440x900
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: `${BASE}/organic-lab?exp=${exp}` });
    await sleep(1100);
    await shot(cdp, `exp-${exp}-1440.png`);

    // Simulate organic pointer sweep across the artwork band (y=680..760)
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 520, y: 690 });
    await sleep(60);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 640, y: 745 });
    await sleep(60);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 780, y: 660 });
    await sleep(90);
    await shot(cdp, `exp-${exp}-interact-1440.png`);

    // Mobile 390x844
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send('Page.navigate', { url: `${BASE}/organic-lab?exp=${exp}` });
    await sleep(1000);
    await shot(cdp, `exp-${exp}-390.png`);
  }

  fs.writeFileSync(path.join(OUT, 'organic-lab-audit.json'), JSON.stringify({ errors: cdp.errors }, null, 2));
  cdp.close();
  console.log('Captured organic-lab prototypes:', OUT, 'errors:', cdp.errors.length);
} finally {
  edge.kill();
}
