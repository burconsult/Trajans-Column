// Keep previews, offline copies and forks out of the public site's visitor counts.
(() => {
  if (location.origin !== 'https://trajans-column.vercel.app') return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', event => {
    if (event.type !== 'pageview') return null;
    // Keep one page name for all views of a scene, without share parameters.
    const url = new URL(event.url, location.origin);
    if (url.pathname === '/index.html') url.pathname = '/';
    return { ...event, url: url.origin + url.pathname };
  });
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.async = true;
  document.head.appendChild(script);
})();
