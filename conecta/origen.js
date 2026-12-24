'use strict';
// Only attach a known referral source to the WhatsApp message. No cookies, storage,
// analytics, network request or personal data collection is performed here.
const allowed = new Map([
  ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok'], ['youtube', 'YouTube']
]);
const input = new URLSearchParams(window.location.search);
const source = allowed.get((input.get('utm_source') || '').toLowerCase());
if (source) {
  document.querySelectorAll('a[data-contact]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('text', url.searchParams.get('text') + '\nOrigen: ' + source);
    link.href = url.href;
  });
}
