// Page-load smoke gate — boots index.html in jsdom (fake WebGL/2D) and fails on ANY runtime error.
// Guards against boot-time crashes (e.g. scope bugs like IXC) that static/syntax tests never catch.
// Run: node tests/load-smoke.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

// --- minimal but faithful WebGL fake: real enums for getParameter, no-op methods, ext proxies ---
const REAL = {
  VERSION: 0x1f02, SHADING_LANGUAGE_VERSION: 0x8b8c, VENDOR: 0x1f00, RENDERER: 0x1f01,
  MAX_TEXTURE_SIZE: 0x0d33, MAX_CUBE_MAP_TEXTURE_SIZE: 0x851c, MAX_3D_TEXTURE_SIZE: 0x8073,
  MAX_ARRAY_TEXTURE_LAYERS: 0x88ff, MAX_COMBINED_TEXTURE_IMAGE_UNITS: 0x8b4d,
  MAX_VERTEX_TEXTURE_IMAGE_UNITS: 0x8b4c, MAX_VARYING_VECTORS: 0x8b4b,
  MAX_VERTEX_UNIFORM_VECTORS: 0x8b4a, MAX_FRAGMENT_UNIFORM_VECTORS: 0x8b49,
  MAX_TEXTURE_IMAGE_UNITS: 0x8872, MAX_VERTEX_ATTRIBS: 0x8869, MAX_DRAW_BUFFERS: 0x8824,
  MAX_COLOR_ATTACHMENTS: 0x8cdf, MAX_SAMPLES: 0x8d57, MAX_VIEWPORT_DIMS: 0x0d3a,
  ALIASED_LINE_WIDTH_RANGE: 0x846e, ALIASED_POINT_SIZE_RANGE: 0x846d,
  SCISSOR_BOX: 0x0c10, VIEWPORT: 0x0ba2, MAX_TEXTURE_MAX_ANISOTROPY: 0x84ff,
};
const isConstName = (p) => typeof p === 'string' && /^[A-Z][A-Z0-9_]*$/.test(p);
function makeFakeGL(canvas) {
  const extCache = {};
  const consts = new Map(Object.entries(REAL));
  let nextConst = 0x90000;
  let nextExtC = 0x91000;
  return new Proxy({}, {
    get(t, p) {
      if (p === 'canvas') return canvas;
      if (p === 'drawingBufferWidth') return canvas.width || 300;
      if (p === 'drawingBufferHeight') return canvas.height || 150;
      if (typeof p === 'symbol') return undefined;
      if (p === 'getParameter') return (q) => {
        if (q === 0x1f02) return 'WebGL 1.0 (fake)';
        if (q === 0x8b8c) return 'WebGL GLSL ES 1.0 (fake)';
        if (q === 0x1f00) return 'FakeVendor';
        if (q === 0x1f01) return 'FakeRenderer';
        if (q === 0x0c10 || q === 0x0ba2) return new Int32Array([0, 0, canvas.width || 300, canvas.height || 150]);
        if (q === 0x0d3a) return new Int32Array([4096, 4096]);
        if (q === 0x846e || q === 0x846d) return new Float32Array([1, 1024]);
        if (q === 0x0d33 || q === 0x851c || q === 0x8073) return 4096;
        if (q === 0x8869) return 16;
        if (q === 0x8872 || q === 0x8b4c || q === 0x8b4d) return 16;
        if (q === 0x8b4a || q === 0x8b49 || q === 0x8b4b) return 1024;
        if (q === 0x88ff) return 2048;
        if (q === 0x8824 || q === 0x8cdf) return 8;
        if (q === 0x8d57) return 4;
        if (q === 0x84ff) return 16;
        if (q === 0x8b8a || q === 0x8b8b) return 1024;
        if (q === 0x8b89) return 16;
        return typeof q === 'number' ? 0 : '';
      };
      if (p === 'getExtension') return (n) => {
        if (n === 'WEBGL_debug_renderer_info') return { UNMASKED_VENDOR_WEBGL: 0x9245, UNMASKED_RENDERER_WEBGL: 0x9246 };
        if (n === 'WEBGL_lose_context') return { loseContext() {}, restoreContext() {} };
        if (n === 'EXT_texture_filter_anisotropic' || n === 'WEBKIT_EXT_texture_filter_anisotropic') return { MAX_TEXTURE_MAX_ANISOTROPY: 0x84ff, name: n };
        if (!extCache[n]) {
          extCache[n] = new Proxy({ name: n }, {
            get(t2, q) {
              if (q === 'name') return t2.name;
              if (typeof q === 'symbol') return undefined;
              if (isConstName(q)) return ++nextExtC;
              return () => undefined;
            },
          });
        }
        return extCache[n];
      };
      if (p === 'getSupportedExtensions') return () => [];
      if (p === 'getShaderPrecisionFormat') return () => ({ rangeMin: 127, rangeMax: 127, precision: 23 });
      if (p === 'getShaderInfoLog' || p === 'getProgramInfoLog') return () => '';
      if (p === 'getShaderParameter' || p === 'getProgramParameter') return () => true;
      if (p === 'getAttribLocation') return () => 0;
      if (p === 'getUniformLocation') return () => ({ __u: 1 });
      if (p === 'getActiveUniform') return () => ({ name: 'u', size: 1, type: 0x8b5c });
      if (p === 'getActiveAttrib') return () => ({ name: 'a', size: 1, type: 0x8b5c });
      if (p === 'checkFramebufferStatus') return () => 0x8cd5;
      if (p === 'getError') return () => 0;
      if (p === 'isContextLost') return () => false;
      if (/^is[A-Z]/.test(p)) return () => true;
      if (/^create[A-Z]/.test(p)) return () => ({ __o: 1 });
      if (p === 'fenceSync') return () => ({ __s: 1 });
      if (isConstName(p)) {
        if (!consts.has(p)) consts.set(p, nextConst++);
        return consts.get(p);
      }
      return () => undefined;
    },
    set() { return true; },
  });
}
function makeFake2D() {
  return new Proxy({}, {
    get(t, p) {
      if (p === 'canvas') return { width: 100, height: 100 };
      if (p === 'measureText') return () => ({ width: 0 });
      if (p === 'createLinearGradient' || p === 'createRadialGradient' || p === 'createPattern') return () => ({ addColorStop() {} });
      if (p === 'getImageData' || p === 'createImageData') {
        return (a1, a2, a3) => {
          const w = typeof a1 === 'object' ? (a1.width || 1) : a1;
          const h = typeof a1 === 'object' ? (a1.height || 1) : (a3 || a2 || 1);
          return { data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h };
        };
      }
      if (typeof p === 'string') return () => undefined;
      return undefined;
    },
    set() { return true; },
  });
}

async function main() {
  const server = http.createServer((req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nf'); }
      res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
      res.end(fs.readFileSync(f));
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => {
    const m = (e && e.message) || '';
    if (m.startsWith('Not implemented')) return; // jsdom lacks browser APIs; polyfilled below where load-relevant
    errors.push(`jsdomError: ${m} | ${String(e.stack || '').split('\n').slice(0, 4).join(' << ')}`);
  });
  vc.on('error', (...a) => errors.push(`console.error: ${a.map(String).join(' ').slice(0, 300)}`));
  vc.on('warn', () => {});
  vc.on('log', () => {});

  const dom = await JSDOM.fromURL(`http://127.0.0.1:${port}/index.html`, {
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, media: '', addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {}; w.scrollBy = () => {};
      w.alert = () => {}; w.confirm = () => false; w.prompt = () => null; w.open = () => null; w.print = () => {};
      w.Element.prototype.scrollIntoView = function () {};
      w.Element.prototype.scrollTo = function () {};
      w.Element.prototype.scrollBy = function () {};
      w.HTMLCanvasElement.prototype.getContext = function (type) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return makeFakeGL(this);
        return makeFake2D();
      };
      w.HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
      w.addEventListener('error', (ev) => {
        errors.push(`page.onerror: ${String((ev.error && ev.error.message) || ev.message)} | ${String((ev.error && ev.error.stack) || '').split('\n').slice(0, 5).join(' << ')}`);
      });
      w.addEventListener('unhandledrejection', (ev) => {
        errors.push(`page.unhandled: ${String((ev.reason && ev.reason.message) || ev.reason)}`);
      });
    },
  });

  const w = dom.window;
  const d = w.document;
  // wait for the boot splash to be removed (end of boot IIFE), then settle for async/rAF errors
  let bootGone = false;
  for (let i = 0; i < 100; i++) {
    if (!d.querySelector('#boot')) { bootGone = true; break; }
    await new Promise((r) => setTimeout(r, 100));
  }
  await new Promise((r) => setTimeout(r, 2500));

  const fails = [];
  if (errors.length) fails.push(`${errors.length} runtime error(s):\n  - ${errors.slice(0, 8).join('\n  - ')}`);
  if (!bootGone) fails.push('#boot splash never removed (boot IIFE did not finish)');
  const probes = {
    title: d.title.includes('Infinite Horizons'),
    elements: d.querySelectorAll('*').length > 500,
    atlas: w.eval('typeof window.__atlas') === 'object',
    va: w.eval('typeof window.__va') === 'object',
    IXC: w.eval('typeof window.IXC') === 'object',
    setSet: w.eval('window.__atlas ? typeof window.__atlas.setSet : "missing"') === 'function',
  };
  for (const [k, ok] of Object.entries(probes)) if (!ok) fails.push(`probe failed: ${k}`);

  w.close();
  server.close();

  if (fails.length) {
    console.error('load-smoke FAIL');
    fails.forEach((f) => console.error(' -', f));
    process.exit(1);
  }
  console.log(`load-smoke PASS (boot removed, ${d.querySelectorAll('*').length} elements, globals ok, 0 runtime errors)`);
  process.exit(0);
}

main().catch((e) => { console.error('load-smoke FAIL (harness):', e); process.exit(1); });
