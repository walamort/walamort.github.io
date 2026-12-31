'use strict';
// Only attach known referral source and campaign labels to WhatsApp messages.
// No cookies, storage, analytics, network requests or personal data collection.
const allowedSources = new Map([
  ['instagram', 'Instagram'],
  ['facebook', 'Facebook'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube']
]);
const allowedCampaigns = new Map([
  ['ruta_salsa_01', 'Ruta Salsa 01'],
  ['academy_enero_2027', 'Clases enero 2027'],
  ['live_enero_2027', 'Música en vivo enero 2027']
]);

function applyAttribution(href, search) {
  const input = new URLSearchParams(search);
  const source = allowedSources.get((input.get('utm_source') || '').toLowerCase());
  if (!source) return href;
  const campaign = allowedCampaigns.get((input.get('utm_campaign') || '').toLowerCase());
  const url = new URL(href);
  const text = url.searchParams.get('text') || '';
  const suffixParts = [];
  if (!text.includes('Origen: ' + source)) {
    suffixParts.push('Origen: ' + source);
  }
  if (campaign && !text.includes('Campaña: ' + campaign)) {
    suffixParts.push('Campaña: ' + campaign);
  }
  if (suffixParts.length > 0) {
    url.searchParams.set('text', text + '\n' + suffixParts.join('\n'));
  }
  return url.href;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.querySelectorAll('a[data-contact]').forEach(link => {
    link.href = applyAttribution(link.href, window.location.search);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { applyAttribution, allowedSources, allowedCampaigns };
}
