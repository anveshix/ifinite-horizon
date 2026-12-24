// Refresh tools/seo/chapters.json from the running app (needs Playwright). Run: node tools/seo/extract.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, '../../index.html') + '#ch1');
  await page.waitForSelector('#toc .chap a.tp', { state: 'attached' });
  const data = await page.evaluate(() => ({
    x: [...document.querySelectorAll('#toc .chap')].map((c) => ({
      no: c.querySelector('summary .no').textContent.trim(),
      title: c.querySelector('summary .ct').childNodes[0].textContent.trim(),
      hi: c.querySelector('summary .ct small')?.textContent.trim() || '',
      topics: [...c.querySelectorAll('a.tp')].map((a) => ({
        hash: a.getAttribute('href'),
        en: a.childNodes[0].textContent.trim(),
        hi: a.querySelector('small')?.textContent.trim() || '',
      })),
    })),
    ix: window.IXC.map((c) => ({
      no: c.no,
      kp: c.kp,
      title: c.title,
      hi: c.hi,
      brief: c.brief,
      topics: c.topics.map((t) => ({
        hash: '#' + c.kp + '/' + (Array.isArray(t) ? t[0] : t.id || t.k),
        en: Array.isArray(t) ? t[1] : t.t || t.title || t.en,
        hi: (Array.isArray(t) ? t[2] : t.hi || t.h) || '',
      })),
    })),
  }));
  fs.writeFileSync(path.join(__dirname, 'chapters.json'), JSON.stringify(data, null, 1) + '\n');
  console.log(`chapters.json: ${data.x.length} Class X, ${data.ix.length} Class IX`);
  await browser.close();
})();
