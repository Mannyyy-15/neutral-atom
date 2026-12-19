// Minimal static server for the Neutral Atom site.
// Serves static files and falls back to index.html for SPA routes.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { remapHtml, remapJsonText, lockHtmlLinks } = require('./content-remap');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) > 0 ? Number(process.env.PORT) : 4173;
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function sendFile(res, file, status = 200) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(file).pipe(res);
}

function sendHtml(res, html, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  });
  res.end(html);
}

function serveLocalHtml(res, routePath) {
  const file = path.join(ROOT, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  sendHtml(res, remapHtml(html, routePath));
}

function safeJoin(base, target) {
  const p = path.normalize(path.join(base, target));
  return p.startsWith(base) ? p : null;
}

// Remove analytics / tracking tags from live HTML pages.
function cleanTracking(html) {
  return html
    .replace(/<script[^>]*src="[^"]*(?:dc87b898|tracker\.iife|gtm\.js|contentsquare|apollo)[^"]*"[^>]*><\/script>/gi, '')
    .replace(/<script>function initApollo\(\)[\s\S]*?initApollo\(\);<\/script>/gi, '')
    .replace(/<link[^>]*(?:googletagmanager\.com|tracker\.iife|dc87b898)[^>]*>/gi, '')
    .replace(/<script[^>]*src="https?:\/\/static\.cloudflareinsights\.com[^"]*"[^>]*><\/script>/gi, '')
    .replace(/<script[^>]*>[^<]*cdn-cgi\/[^<]*<\/script>/gi, '')
    .replace(/gtag:\{enabled:true,/g, 'gtag:{enabled:false,');
}

async function fetchLiveChunk(name, ext) {
  const dir = ext === 'css' ? 'css' : 'js';
  const dest = path.join(ROOT, dir, name);
  try {
    const r = await fetch('https://terminal-industries.com/_nuxt/' + encodeURIComponent(name));
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (!buf.length) return null;
    fs.writeFileSync(dest, buf);
    return dest;
  } catch (e) { return null; }
}

async function fetchLivePage(urlPath) {
  try {
    const r = await fetch('https://terminal-industries.com' + urlPath, { headers: { accept: 'text/html' } });
    if (!r.ok) return null;
    const raw = cleanTracking(await r.text());
    return remapHtml(raw, urlPath);
  } catch (e) { return null; }
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Method not allowed');
  }
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }

  // Only the home page is open in this preview. Other route payloads are blocked.
  if (urlPath.endsWith('/_payload.json')) {
    const route = urlPath.replace(/\/_payload\.json$/, '') || '/';
    if (route !== '/' && route !== '/index.html') {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end('{"error":"not found"}');
    }
    try {
      const r = await fetch('https://terminal-industries.com' + urlPath);
      if (r.ok) {
        const text = remapJsonText(await r.text(), route);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
        return res.end(text);
      }
    } catch (e) { /* fall through to 404 */ }
    res.writeHead(404); return res.end('Not found');
  }

  // Nuxt runtime may ask for /_nuxt/<chunk>; map to local js/ or css/.
  const nuxt = urlPath.match(/^\/_nuxt\/([A-Za-z0-9._~-]+\.(js|css))$/);
  if (nuxt) {
    const file = safeJoin(ROOT, (nuxt[2] === 'css' ? 'css/' : 'js/') + nuxt[1]);
    if (file && fs.existsSync(file)) return sendFile(res, file);
    const fetched = await fetchLiveChunk(nuxt[1], nuxt[2]);
    if (fetched) return sendFile(res, fetched);
    res.writeHead(404); return res.end('Not found');
  }

  // Nuxt build manifest / latest build info saved from the archive.
  const buildMeta = urlPath.match(/^\/_nuxt\/builds\/meta\/([A-Za-z0-9._~-]+\.json)$/);
  if (buildMeta) {
    const file = safeJoin(ROOT, 'js/' + buildMeta[1]);
    if (file && fs.existsSync(file)) return sendFile(res, file);
    res.writeHead(404); return res.end('Not found');
  }
  if (urlPath === '/_nuxt/builds/latest.json') {
    const file = path.join(ROOT, 'builds-latest.json');
    if (fs.existsSync(file)) return sendFile(res, file);
    res.writeHead(404); return res.end('Not found');
  }

  // Some Nuxt chunks request CSS relative to js/; fonts live under /static/fonts/.
  let alt = null;
  const jsCss = urlPath.match(/^\/js\/([A-Za-z0-9._~-]+\.css)$/);
  if (jsCss) alt = 'css/' + jsCss[1];
  // Saved /static/* files (fonts, images, icons, manifest).
  if (urlPath.startsWith('/static/')) {
    const f = safeJoin(ROOT, urlPath.replace(/^\/+/, ''));
    if (f && fs.existsSync(f) && fs.statSync(f).isFile()) return sendFile(res, f);
    const staticFont = urlPath.match(/^\/static\/fonts\/([A-Za-z0-9._~-]+\.(?:woff2?|ttf|otf))$/);
    if (staticFont) alt = 'fonts/' + staticFont[1];
    const staticFile = urlPath.match(/^\/static\/([A-Za-z0-9._~-]+\.(?:png|svg|ico|webmanifest))$/);
    if (staticFile) {
      const g = safeJoin(ROOT, 'images/' + staticFile[1]);
      if (g && fs.existsSync(g)) return sendFile(res, g);
    }
    const imgFile = urlPath.match(/^\/static\/images\/([A-Za-z0-9._~-]+\.(?:png|svg|jpg|jpeg|webp|ico))$/);
    if (imgFile) {
      const g = safeJoin(ROOT, 'images/' + imgFile[1]);
      if (g && fs.existsSync(g)) return sendFile(res, g);
    }
    // Fetch missing static assets from the live site once and save them locally.
    if (/^\/static\/[A-Za-z0-9._\/-]+$/.test(urlPath)) {
      try {
        const r = await fetch('https://terminal-industries.com' + urlPath);
        if (r.ok) {
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length) {
            const dest = safeJoin(ROOT, 'static/' + urlPath.replace(/^\/static\//, ''));
            if (dest) {
              fs.mkdirSync(path.dirname(dest), { recursive: true });
              fs.writeFileSync(dest, buf);
              return sendFile(res, dest);
            }
          }
        }
      } catch (e) { /* fall through */ }
    }
  }
  if (alt) {
    const f = safeJoin(ROOT, alt);
    if (f && fs.existsSync(f)) return sendFile(res, f);
  }

  const isRoot = urlPath === '/';
  if (isRoot) urlPath = '/index.html';

  const file = safeJoin(ROOT, urlPath.replace(/^\/+/, ''));
  if (file && fs.existsSync(file) && fs.statSync(file).isFile()) {
    if (/\.html?$/i.test(file)) {
      if (isRoot) return serveLocalHtml(res, '/');
      return sendHtml(res, lockHtmlLinks(fs.readFileSync(file, 'utf8')));
    }
    return sendFile(res, file);
  }

  // Asset request with an extension that does not exist -> real 404.
  if (path.extname(urlPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not found: ' + urlPath);
  }

  // Home-only preview: every other route goes back to the home page.
  if (!isRoot) {
    res.writeHead(302, { Location: '/' });
    return res.end();
  }
  serveLocalHtml(res, '/');
});

server.listen(PORT, HOST, () => {
  console.log(`Neutral Atom site running at http://${HOST}:${PORT}/`);
});
