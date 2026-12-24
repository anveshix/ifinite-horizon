// Landing pages + sitemap from tools/seo/chapters.json. Run: node tools/seo/build.mjs [--check]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { clip, runCommitted, siteUrl, slug } from './lib.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const data = JSON.parse(readFileSync(new URL('./chapters.json', import.meta.url), 'utf8'));
const repo = 'ifinite-horizon';
const cfg = { repo, site: siteUrl(repo), siteName: 'Infinite Horizons', image: 'og.png', credit: '© PP Creations © Paras Pranav', googleVerification: '' };

const home = { name: 'Infinite Horizons', path: '' };
const hub = { name: 'Science chapters', path: 'learn/' };
const pages = [];
const sets = [
  { key: 'x', n: '10', cls: 'X' },
  { key: 'ix', n: '9', cls: 'IX' },
];
const pathOf = (s, c) => `learn/class-${s.n}/${slug(c.title)}/`;

pages.push({
  path: hub.path,
  title: 'Class 9 & 10 Science Chapters in 3D | Infinite Horizons',
  description: 'Chapter-wise 3D science models for CBSE Class IX and X in English and Hindi. Free to use in the browser, also offline.',
  h1: 'CBSE Class IX and X Science in 3D',
  hi: 'विज्ञान के सभी अध्याय 3D में',
  crumbs: [home],
  open: { href: '', label: 'Open the 3D book (3D पुस्तक खोलें)' },
  sections: sets.map((s) => ({
    heading: `Class ${s.cls} Science`,
    items: data[s.key].map((c) => ({ text: `Chapter ${c.no}: ${c.title}`, hi: c.hi, path: pathOf(s, c) })),
  })),
});

for (const s of sets) {
  for (const c of data[s.key]) {
    const tail = ` | Class ${s.n} Science 3D`;
    pages.push({
      path: pathOf(s, c),
      level: `Class ${s.cls}`,
      name: c.title,
      title: clip(c.title, 70 - tail.length) + tail,
      description: clip(`CBSE Class ${s.cls} Science Chapter ${c.no}, ${c.title}, in 3D: ${c.topics.map((t) => t.en).join(', ')}.`),
      h1: `Class ${s.cls} Science Chapter ${c.no}: ${c.title}`,
      hi: c.hi,
      intro: c.brief,
      crumbs: [home, hub],
      open: { href: c.topics[0].hash, label: 'Open this chapter in 3D (यह अध्याय 3D में खोलें)' },
      sections: [
        {
          heading: '3D topics in this chapter (इस अध्याय के 3D विषय)',
          // hash links open the model inside the app; Google indexes this page, the reader lands on the model
          items: c.topics.map((t) => ({ text: t.en, hi: t.hi, path: t.hash })),
        },
      ],
    });
  }
}

runCommitted({
  root,
  cfg,
  pages,
  home: {
    file: 'index.html',
    page: {
      path: '',
      name: 'Infinite Horizons',
      title: 'Class 9 & 10 Science in 3D, CBSE (Hindi–English) | Infinite Horizons',
      description: 'Free interactive 3D science models for CBSE Class IX and X (NCERT 2026-27): drag, explore and predict. English and हिंदी, works offline.',
    },
  },
});
