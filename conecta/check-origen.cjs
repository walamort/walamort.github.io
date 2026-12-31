'use strict';
const assert = require('node:assert/strict');
const { applyAttribution } = require('./origen.js');

const base = 'https://wa.me/573000000000?text=' + encodeURIComponent('Hola Walter, me gustaría consultar clases de música.');

function getText(href) {
  return new URL(href).searchParams.get('text');
}

// 1. youtube + ruta_salsa_01
{
  const out = applyAttribution(base, '?utm_source=youtube&utm_medium=description&utm_campaign=ruta_salsa_01');
  assert.equal(
    getText(out),
    'Hola Walter, me gustaría consultar clases de música.\nOrigen: YouTube\nCampaña: Ruta Salsa 01'
  );
  // Idempotent on re-run
  assert.equal(applyAttribution(out, '?utm_source=youtube&utm_campaign=ruta_salsa_01'), out);
}

// 2. instagram + academy_enero_2027
{
  const out = applyAttribution(base, '?utm_source=instagram&utm_campaign=academy_enero_2027');
  assert.equal(
    getText(out),
    'Hola Walter, me gustaría consultar clases de música.\nOrigen: Instagram\nCampaña: Clases enero 2027'
  );
}

// 3. facebook + live_enero_2027 (mixed case)
{
  const out = applyAttribution(base, '?utm_source=Facebook&utm_campaign=LIVE_ENERO_2027');
  assert.equal(
    getText(out),
    'Hola Walter, me gustaría consultar clases de música.\nOrigen: Facebook\nCampaña: Música en vivo enero 2027'
  );
}

// 4. tiktok without campaign
{
  const out = applyAttribution(base, '?utm_source=tiktok');
  assert.equal(
    getText(out),
    'Hola Walter, me gustaría consultar clases de música.\nOrigen: TikTok'
  );
  assert.equal(getText(out).includes('Campaña:'), false);
}

// 5. valid source + invalid/free-text campaign -> ONLY source added, no free text copied
{
  const out = applyAttribution(base, '?utm_source=youtube&utm_campaign=hack%20<script>alert(1)</script>');
  assert.equal(
    getText(out),
    'Hola Walter, me gustaría consultar clases de música.\nOrigen: YouTube'
  );
  assert.equal(out.includes('script'), false);
  assert.equal(out.includes('hack'), false);
}

// 6. invalid source + valid campaign -> untouched
{
  const out = applyAttribution(base, '?utm_source=evil.com&utm_campaign=ruta_salsa_01');
  assert.equal(out, base);
}

// 7. no params -> untouched
{
  assert.equal(applyAttribution(base, ''), base);
}

// 8. static security scan: no cookies, storage, fetch, XMLHttpRequest, sendBeacon, external scripts
{
  const fs = require('node:fs');
  const src = fs.readFileSync(require('node:path').join(__dirname, 'origen.js'), 'utf8');
  for (const banned of ['document.cookie', 'localStorage', 'sessionStorage', 'fetch(', 'XMLHttpRequest', 'sendBeacon', 'innerHTML', 'eval(']) {
    assert.equal(src.includes(banned), false, `Forbidden API found: ${banned}`);
  }
}

console.log('PASS: 8/8 attribution, allowlist, idempotency, UTF-8 accents, and privacy/security checks.');
