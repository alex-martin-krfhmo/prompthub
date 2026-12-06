import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [, , url, out, W, H] = process.argv;
const width = Number(W), startH = Number(H);

const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars',
  '--remote-debugging-port=0', '--user-data-dir=/tmp/cdp-' + Date.now(),
  '--force-device-scale-factor=1', 'about:blank'
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((res, rej) => {
  let buf = '';
  const t = setTimeout(() => rej(new Error('no devtools url')), 15000);
  chrome.stderr.on('data', d => {
    buf += d.toString();
    const m = buf.match(/ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[^\s]+/);
    if (m) { clearTimeout(t); res(m[0]); }
  });
});
const ws = new WebSocket(wsUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}, sessionId) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) })); return new Promise((res, rej) => pending.set(i, m => m.error ? rej(new Error(method + ': ' + JSON.stringify(m.error))) : res(m.result))); };

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
await send('Page.enable', {}, sessionId);
const metrics = (h) => send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: 1, mobile: false, screenWidth: width, screenHeight: h }, sessionId);
await metrics(startH);
await send('Page.navigate', { url }, sessionId);
await new Promise(r => setTimeout(r, 1400));
const { cssContentSize } = await send('Page.getLayoutMetrics', {}, sessionId);
const fullH = Math.max(startH, Math.ceil(cssContentSize.height));
await metrics(fullH);
await new Promise(r => setTimeout(r, 500));
const shot = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false }, sessionId);
fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
console.log(out, width + 'x' + fullH);
ws.close(); chrome.kill('SIGKILL'); process.exit(0);
