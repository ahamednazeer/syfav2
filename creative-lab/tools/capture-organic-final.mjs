import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:3015';
const OUT = process.argv[2] || path.resolve('organic-after');
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9359;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'edge-oa-'));
const edge = spawn(
  EDGE,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--disable-gpu',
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

const evalJS = async (cdp, expr) =>
  (await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.value;

async function shot(cdp, file) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, file), Buffer.from(data, 'base64'));
}

try {
  const cdp = await connect(await getWsUrl());
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  // 1. Desktop 1440x900 static equilibrium
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(1100);
  await shot(cdp, 'hero-after-1440.png');

  const a11y = await evalJS(
    cdp,
    `(() => {
      const w = document.querySelector('.hero-organic-weave [role="img"]');
      const c = document.querySelector('.hero-organic-weave canvas');
      return {
        hasRoleImg: Boolean(w),
        ariaLabel: w?.getAttribute('aria-label') || null,
        canvasAriaHidden: c?.getAttribute('aria-hidden') || null,
        touchAction: c ? getComputedStyle(c).touchAction : null,
        overflow1440: document.documentElement.scrollWidth > window.innerWidth,
        brokenImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
        forbiddenText: /Live Studio Mix|Live AI Mode|Move cursor or tap|Shuffle/i.test(document.body.innerText),
      };
    })()`
  );

  // 2. Desktop pointer pluck sweep
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 520, y: 680 });
  await sleep(50);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 660, y: 760 });
  await sleep(50);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 820, y: 640 });
  await sleep(80);
  await shot(cdp, 'hero-after-pluck-1440.png');

  // 3. Reduced motion static verification
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(900);
  await shot(cdp, 'hero-after-reduced-motion-1440.png');

  // 4. Mobile 390x844
  await cdp.send('Emulation.setEmulatedMedia', { features: [] });
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(1000);
  await shot(cdp, 'hero-after-390.png');
  const overflow390 = await evalJS(cdp, `document.documentElement.scrollWidth > window.innerWidth`);

  const audit = { errors: cdp.errors, a11y, overflow390 };
  fs.writeFileSync(path.join(OUT, 'organic-final-audit.json'), JSON.stringify(audit, null, 2));
  cdp.close();
  console.log('Final organic audit:', JSON.stringify(audit));
} finally {
  edge.kill();
}
