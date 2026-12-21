// Genera index.html e servizi/*.html a partire da src/.
// Uso: node tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { services } from '../src/services.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const partials = Object.fromEntries(
  ['head', 'header', 'footer'].map((name) => [name, read(`src/partials/${name}.html`)])
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');

function render(template, vars) {
  return template
    .replace(/\{\{> (\w+)\}\}/g, (_, name) => partials[name].trimEnd())
    .replace(/\{\{(\w+)\}\}/g, (m, key) => (key in vars ? vars[key] : m));
}

// ---------- Homepage ----------
const servicesList = services
  .map(
    (s, i) => `          <li class="service-row" data-reveal>
            <a href="servizi/${s.slug}.html" data-service-img="img/web/${s.image}.webp">
              <span class="service-num">${pad(i + 1)}</span>
              <span class="service-name">${esc(s.title)}</span>
              <span class="service-short">${esc(s.short)}</span>
              <span class="service-arrow" aria-hidden="true">→</span>
            </a>
          </li>`
  )
  .join('\n');

writeFileSync(
  join(root, 'index.html'),
  render(read('src/index.html'), { base: '', home: '', services_list: servicesList })
);

// ---------- Pagine servizi ----------
mkdirSync(join(root, 'servizi'), { recursive: true });
const serviceTpl = read('src/service.html');

services.forEach((s, i) => {
  const what = s.what.map((p) => `            <p>${esc(p)}</p>`).join('\n');
  const when = s.when.map((w) => `              <li>${esc(w)}</li>`).join('\n');
  const how = s.how
    .map(
      ([t, d], j) => `              <li><span class="svc-step-num">${pad(j + 1)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`
    )
    .join('\n');
  const faq = s.faq
    .map(
      ([q, a]) => `              <details class="faq-item">
                <summary>${esc(q)}<span class="faq-icon" aria-hidden="true"></span></summary>
                <p>${esc(a)}</p>
              </details>`
    )
    .join('\n');
  const others = services
    .filter((o) => o.slug !== s.slug)
    .map(
      (o) => `          <li data-reveal><a href="${o.slug}.html"><span class="svc-more-num">${pad(services.indexOf(o) + 1)}</span><span class="svc-more-name">${esc(o.title)}</span><span aria-hidden="true">→</span></a></li>`
    )
    .join('\n');

  const html = render(serviceTpl, {
    base: '../',
    home: '../index.html',
    title: esc(s.title),
    short: esc(s.short),
    intro: esc(s.intro),
    image: s.image,
    num: pad(i + 1),
    total: pad(services.length),
    what,
    when,
    how,
    faq,
    others,
  });
  writeFileSync(join(root, 'servizi', `${s.slug}.html`), html);
});

console.log(`Generati index.html e ${services.length} pagine servizi.`);
