const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = [
  { file: 'en/contact.html', path: '/en/contact', lang: 'en', source: 'contact_owner_en', channels: ['email', 'wechat', 'whatsapp', 'phone'] },
  { file: 'es/contacto.html', path: '/es/contacto', lang: 'es', source: 'contact_owner_es', channels: ['email', 'whatsapp', 'wechat', 'phone'] },
  { file: 'pt/contato.html', path: '/pt/contato', lang: 'pt', source: 'contact_owner_pt', channels: ['email', 'whatsapp', 'wechat', 'phone'] },
  { file: 'ru/kontakty.html', path: '/ru/kontakty', lang: 'ru', source: 'contact_owner_ru', channels: ['email', 'wechat', 'whatsapp', 'phone'] },
  { file: 'ar/contact.html', path: '/ar/contact', lang: 'ar', source: 'contact_owner_ar', channels: ['email', 'whatsapp', 'wechat', 'phone'] }
];
const requiredFields = ['name', 'company', 'contact', 'country', 'product_interest', 'quantity', 'application'];
const allowedProducts = ['horizontal', 'cg', 'cb', 'parts', 'multiple'];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex');
}

function openingTag(html, name) {
  return html.match(new RegExp(`<(?:input|select|textarea)\\b[^>]*\\bname=["']${escapeRegExp(name)}["'][^>]*>`, 'i'))?.[0] || '';
}

function between(html, start, end) {
  const startIndex = html.indexOf(start);
  const endIndex = html.indexOf(end, startIndex + start.length);
  if (startIndex < 0 || endIndex < 0) return '';
  return html.slice(startIndex, endIndex + end.length);
}

test('five canonical Contact pages expose the managed procurement owner contract', () => {
  const sitemap = read('sitemap.xml');
  for (const page of pages) {
    const html = read(page.file);
    assert.match(sitemap, new RegExp(`<loc>https://chixiangmotor\\.com${escapeRegExp(page.path)}</loc>`));
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${page.file}: H1`);
    assert.match(html, /CONTACT PROCUREMENT OWNER START/);
    assert.match(html, new RegExp(`data-contact-procurement-owner=["']${page.lang}["']`));
    assert.match(html, /action=["']\/api\/contact["']/i);
    assert.match(html, /data-whatsapp-fallback=["']false["']/i);
    assert.match(html, new RegExp(`name=["']source_form["'][^>]*value=["']${page.source}["']`, 'i'));
  }
});

test('B2B fields and current product choices are explicit in raw HTML', () => {
  for (const page of pages) {
    const html = read(page.file);
    for (const name of requiredFields) {
      assert.match(openingTag(html, name), /\brequired\b/i, `${page.file}:${name}`);
    }
    assert.ok(openingTag(html, 'email'), `${page.file}: optional email`);
    assert.doesNotMatch(openingTag(html, 'email'), /\brequired\b/i, `${page.file}: email remains optional`);
    assert.ok(openingTag(html, 'requirements'), `${page.file}: requirements`);
    for (const value of allowedProducts) {
      assert.match(html, new RegExp(`<option\\b[^>]*value=["']${value}["']`, 'i'), `${page.file}:${value}`);
    }
  }
});

test('Contact product choices do not present complete vehicles as current supply', () => {
  for (const page of pages) {
    const select = between(read(page.file), '<select', '</select>');
    assert.doesNotMatch(select, /value=["'][^"']*(?:motorcycles?|tricycles?)|>\s*(?:Motorcycles?|Tricycles?)\s*</i, page.file);
  }
});

test('Contact pages publish owner-approved commercial terms and avoid unsupported vehicle claims', () => {
  const forbidden = /sample(?:s)?\s+from\s+\d|US\$|USD\s*\d|delivery\s+in\s+\d|complete motorcycles?|complete (?:cargo )?tricycles?/i;
  for (const page of pages) {
    const html = read(page.file);
    assert.doesNotMatch(html, forbidden, page.file);
    assert.match(html, /data-commercial-terms/, `${page.file}: missing commercial terms block`);
    assert.match(html, /50/, `${page.file}: missing 50-unit MOQ`);
    assert.match(html, /10/, `${page.file}: missing 10 working days lead time`);
    assert.match(html, /FOB/i, `${page.file}: missing FOB port terms`);
    assert.match(html, /warranty|garantía|garantia|гарантия|ضمان|garantie/i, `${page.file}: missing defect warranty terms`);
    assert.doesNotMatch(html, /60-day|60 jours|60 días|60 dias|60 дней|60 يوماً/i, `${page.file}: stale rigid 60-day warranty present`);
  }
});

test('localized supplemental contact channels use the approved order', () => {
  for (const page of pages) {
    const region = between(
      read(page.file),
      '<!-- CONTACT CHANNEL LIST START -->',
      '<!-- CONTACT CHANNEL LIST END -->'
    );
    let previous = -1;
    for (const channel of page.channels) {
      const current = region.indexOf(`data-contact-channel="${channel}"`);
      assert.ok(current > previous, `${page.file}:${channel}`);
      previous = current;
    }
  }
});

test('mobile Contact actions are form first and Email second', () => {
  for (const page of pages) {
    const bar = read(page.file).match(/<div class=["'][^"']*mobile-cta-bar[^"']*["'][\s\S]*?<\/div>/i)?.[0] || '';
    assert.match(bar, /href=["']#procurement-form["']/i, `${page.file}:form`);
    assert.match(bar, /href=["']mailto:sales@chixiangmotor\.com["']/i, `${page.file}:email`);
    assert.ok(bar.indexOf('#procurement-form') < bar.indexOf('mailto:'), `${page.file}:order`);
    assert.doesNotMatch(bar, /wa\.me/i, `${page.file}:no WhatsApp-first mobile action`);
  }
});

test('safe ContactPage graph remains and prohibited commerce Schema is absent', () => {
  for (const page of pages) {
    const html = read(page.file);
    assert.match(html, /"@type"\s*:\s*"ContactPage"/);
    assert.match(html, /"@type"\s*:\s*"BreadcrumbList"/);
    assert.doesNotMatch(html, /"@type"\s*:\s*"(?:Product|ProductGroup|Offer|Review|AggregateRating)"/);
  }
});

test('Arabic Contact remains RTL and every honeypot is viewport safe', () => {
  assert.match(read('ar/contact.html'), /<html\b[^>]*\bdir=["']rtl["']/i);
  for (const page of pages) {
    const html = read(page.file);
    assert.match(html, /class=["']contact-honeypot["']/i, `${page.file}:honeypot`);
    assert.doesNotMatch(html, /<div\b[^>]*style=["'][^"']*left\s*:\s*-9999px/i, `${page.file}:off-canvas`);
  }
});

test('conversion and delivery implementation files preserve required API, Turnstile, and inbox contracts', () => {
  const mainJs = read('js/main.js');
  assert.match(mainJs, /leadFormEndpoint\s*=\s*'\/api\/contact'/);
  assert.match(mainJs, /AW-16777656395\/Om_nCMCV4swcEMvwmsA-/);
  assert.match(mainJs, /cf-turnstile-response/);

  const ym = read('js/yandex-metrica.js');
  assert.match(ym, /110874170/);
  assert.match(ym, /ym-submit-leadform/);

  const handler = read('workers/contact-api/src/contact-handler.mjs');
  assert.match(handler, /liumingyang19990530@gmail\.com/);
  assert.match(handler, /TURNSTILE_SITEVERIFY_URL/);
  assert.match(handler, /export\s+function\s+validateInquiry/);

  const workerIndex = read('workers/contact-api/src/index.mjs');
  assert.match(workerIndex, /handleContactRequest/);
});

test('Contact owner generator is idempotent', () => {
  const result = spawnSync(process.execPath, ['scripts/apply-contact-procurement-owner-content.js', '--check'], {
    cwd: root,
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /0 contact owner pages need updates/);
});

test('site entity generator remains idempotent after Contact owner generation', () => {
  const result = spawnSync(process.execPath, ['scripts/apply-site-entity-schema.js', '--check'], {
    cwd: root,
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /0 canonical pages need updates/);
});
