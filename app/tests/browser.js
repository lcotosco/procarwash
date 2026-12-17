// Controlador mínimo de Edge/Chrome (DevTools Protocol) para los casos de interfaz.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CANDIDATES = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].filter(Boolean);
export const browserPath = CANDIDATES.find((p) => existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  const profile = await mkdtemp(join(tmpdir(), 'carwash-ui-'));
  const child = spawn(browserPath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
  let lines;
  for (let i = 0; i < 200 && !lines; i++) {
    await sleep(100);
    const text = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    if (text.includes('\n')) lines = text.split('\n');
  }
  if (!lines) { child.kill(); throw new Error('El navegador no respondió'); }
  const socket = new WebSocket(`ws://127.0.0.1:${lines[0]}${lines[1]}`);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const call = waiting.get(message.id);
    if (!call) return;
    waiting.delete(message.id);
    if (message.error) call.reject(new Error(message.error.message));
    else call.resolve(message.result);
  };
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    waiting.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

  return {
    /** Cada página usa un perfil aislado (almacenamiento propio). */
    async page() {
      const { browserContextId } = await send('Target.createBrowserContext');
      const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const cdp = (method, params) => send(method, params, sessionId);
      await cdp('Runtime.enable');
      await cdp('DOM.enable');
      // Sin animaciones, para que las capturas de evidencia no salgan a medio dibujar.
      if (process.env.EVIDENCIAS === '1') {
        await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      }

      const page = {
        async eval(expression) {
          const { result, exceptionDetails } = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
          if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
          return result.value;
        },
        async waitFor(expression, timeout = 8000) {
          const end = Date.now() + timeout;
          for (;;) {
            const value = await page.eval(expression).catch(() => null);
            if (value) return value;
            if (Date.now() > end) {
              const shown = await page.eval('document.body.innerText').catch(() => '');
              throw new Error(`No se cumplió: ${expression}\nPantalla:\n${shown}`);
            }
            await sleep(50);
          }
        },
        async goto(url) {
          await cdp('Page.navigate', { url });
          await page.waitFor(`location.href.startsWith(${JSON.stringify(url)}) && document.readyState === 'complete'`);
          await sleep(100);
        },
        async reload() {
          await page.eval('window.__old = true');
          await cdp('Page.reload');
          await page.waitFor("!window.__old && document.readyState === 'complete'");
          await sleep(200);
        },
        visible: (selector) => page.eval(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); return !!el && el.getClientRects().length > 0; })()`),
        text: (selector) => page.eval(`document.querySelector(${JSON.stringify(selector)})?.innerText ?? ''`),
        see: (selector, text, timeout) => page.waitFor(`document.querySelector(${JSON.stringify(selector)})?.innerText.includes(${JSON.stringify(text)})`, timeout),
        async click(selector) {
          await page.waitFor(`document.querySelector(${JSON.stringify(selector)})?.getClientRects().length > 0`);
          await page.eval(`document.querySelector(${JSON.stringify(selector)}).click()`);
        },
        async fill(values) {
          for (const [selector, value] of Object.entries(values)) {
            await page.waitFor(`!!document.querySelector(${JSON.stringify(selector)})`);
            await page.eval(`(() => { const el = document.querySelector(${JSON.stringify(selector)});
              el.value = ${JSON.stringify(String(value))};
              el.dispatchEvent(new Event('input', { bubbles: true }));
              el.dispatchEvent(new Event('change', { bubbles: true })); })()`);
          }
        },
        resize: (width, height) => cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 }),
        screenshot: async ({ full = false } = {}) => Buffer.from((await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full })).data, 'base64'),
        async upload(selector, files) {
          const { root } = await cdp('DOM.getDocument');
          const { nodeId } = await cdp('DOM.querySelector', { nodeId: root.nodeId, selector });
          await cdp('DOM.setFileInputFiles', { nodeId, files });
        },
      };
      return page;
    },
    async close() {
      await send('Browser.close').catch(() => {});
      socket.close();
      if (child.exitCode === null) await new Promise((r) => { child.once('exit', r); setTimeout(r, 3000).unref(); });
      child.kill();
      await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }).catch(() => {});
    },
  };
}

// ---- Acciones comunes de la interfaz ----
export async function clientLogin(e, browser, user) {
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await page.fill({
    '#login-form [name=docType]': user.docType, '#login-form [name=docNumber]': user.doc, '#login-form [name=password]': user.password,
  });
  await page.click('#login-form button');
  await page.waitFor("!document.querySelector('#view-home').hidden && document.querySelectorAll('#reservations li').length > 0");
  return page;
}

export async function staffLogin(e, browser, user) {
  const page = await browser.page();
  await page.goto(`${e.url}/personal.html`);
  await page.fill({
    '#login-form [name=username]': user.doc, '#login-form [name=password]': user.password, '#login-form [name=device]': user.device,
  });
  await page.click('#login-form button');
  await page.waitFor("!document.querySelector('#logout').hidden && document.querySelector('#view-login').hidden");
  await page.eval('navigator.serviceWorker.ready.then(() => true)');
  await page.waitFor('!!navigator.serviceWorker.controller');
  return page;
}
