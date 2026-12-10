import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { projects } from '../src/projectsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json',
};

function findBrowserExecutable() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    // Windows
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    // Linux
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function resolveBrowserConfig() {
  const baseArgs = [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
  ];

  const envPath = process.env.PUPPETEER_EXECUTABLE_PATH || process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) {
    return { executablePath: envPath, args: baseArgs };
  }

  if (process.platform === 'linux') {
    try {
      const { default: chromium } = await import('@sparticuz/chromium');
      const sparticuzPath = await chromium.executablePath();
      if (sparticuzPath && fs.existsSync(sparticuzPath)) {
        return {
          executablePath: sparticuzPath,
          args: [...new Set([...(chromium.args || []), ...baseArgs])],
          headless: chromium.headless ?? true,
        };
      }
    } catch (err) {
      console.warn('[prerender] @sparticuz/chromium unavailable:', err.message);
    }
  }

  const localPath = findBrowserExecutable();
  if (localPath) {
    return { executablePath: localPath, args: baseArgs, headless: true };
  }

  return null;
}

function startStaticServer() {
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'));

  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let filePath = path.join(distDir, decodeURIComponent(reqUrl.pathname));

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      const dirIndex = path.join(filePath, 'index.html');
      if (fs.existsSync(dirIndex)) {
        filePath = dirIndex;
      }
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(indexHtml);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

async function prerender() {
  if (!fs.existsSync(distDir)) {
    console.error('[prerender] dist/ directory not found. Run vite build first.');
    process.exit(1);
  }

  const browserConfig = await resolveBrowserConfig();
  if (!browserConfig) {
    console.warn('[prerender] No Chrome/Chromium executable found; skipping static prerender.');
    return;
  }

  const routes = [
    '/',
    '/projects',
    '/profile',
    ...projects.map((p) => `/projects/${p.slug}`),
  ];

  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-'));
  let browser;

  try {
    try {
      browser = await puppeteer.launch({
        executablePath: browserConfig.executablePath,
        headless: browserConfig.headless ?? true,
        userDataDir,
        args: browserConfig.args,
      });
    } catch (launchErr) {
      console.warn(
        '[prerender] Failed to launch headless browser; continuing with Vite SPA output:',
        launchErr.message
      );
      return;
    }

    const page = await browser.newPage();

    // Block external network requests (Google Fonts, GA, etc.) so prerender is fast & deterministic
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      const url = req.url();
      if (url.startsWith(baseUrl) || url.startsWith('data:') || url.startsWith('blob:')) {
        req.continue();
      } else {
        req.abort();
      }
    });

    for (const route of routes) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });

      // Wait for react-helmet-async to inject canonical tag and lazy route content to mount
      await page.waitForFunction(
        () => {
          const root = document.getElementById('root');
          const canonical = document.querySelector('head link[rel="canonical"]');
          return Boolean(root && root.innerHTML.trim().length > 100 && canonical);
        },
        { timeout: 15000 }
      );

      // Deduplicate all route-managed <head> tags so each prerendered HTML has strictly one of each
      await page.evaluate(() => {
        const titles = Array.from(document.querySelectorAll('head title'));
        if (titles.length > 1) {
          titles.slice(1).forEach((el) => el.remove());
        }

        const canonicals = Array.from(document.querySelectorAll('head link[rel="canonical"]'));
        if (canonicals.length > 1) {
          canonicals.slice(1).forEach((el) => el.remove());
        }

        const seenNames = new Set();
        document.querySelectorAll('head meta[name]').forEach((el) => {
          const key = el.getAttribute('name')?.toLowerCase();
          if (!key) return;
          if (seenNames.has(key)) {
            el.remove();
          } else {
            seenNames.add(key);
          }
        });

        const seenProps = new Set();
        document.querySelectorAll('head meta[property]').forEach((el) => {
          const key = el.getAttribute('property')?.toLowerCase();
          if (!key) return;
          if (seenProps.has(key)) {
            el.remove();
          } else {
            seenProps.add(key);
          }
        });

        const jsonLdScripts = Array.from(document.querySelectorAll('head script[type="application/ld+json"]'));
        if (jsonLdScripts.length > 1) {
          jsonLdScripts.slice(1).forEach((el) => el.remove());
        }
      });

      const html = await page.content();
      const outPath =
        route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.replace(/^\//, ''), 'index.html');

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html, 'utf8');
      console.log(`[prerender] Rendered ${route} -> ${path.relative(rootDir, outPath)}`);
    }
  } finally {
    if (browser) await browser.close();
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup errors on locked temp files
    }
  }
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
