// Keep pointer, keyboard and touch input available for sliders, plots and 3D views.
const media = 'img, picture, video, canvas, svg, .youtube-player__button, .reel-tile, a[data-figure]';
const root = new URL('./', import.meta.url);

export function isFigure(url, base = root) {
  return url.origin === base.origin && url.pathname.startsWith(base.pathname)
    && /\.(?:png|svg|jpe?g|webp|gif|avif)$/i.test(url.pathname);
}

export function installContentProtection(doc) {
  // Delegation also covers later Astro page swaps and dynamic charts.
  doc.addEventListener('contextmenu', event => {
    if (event.target.closest?.(media)) event.preventDefault();
  }, true);
  doc.addEventListener('dragstart', event => {
    const target = event.target;
    if (!target.isContentEditable && !target.closest?.('input, textarea')) event.preventDefault();
  }, true);

  // Keep full-size links and normal new-tab behavior without navigating to a raw file.
  function prepareLink(link) {
    if (!link || !isFigure(link)) return;
    const viewer = new URL('figure.html', root);
    viewer.hash = new URLSearchParams({
      src: link.pathname + link.search,
      alt: link.querySelector('img')?.alt || link.textContent.trim() || 'Figure',
    }).toString();
    link.href = viewer.href;
    link.dataset.figure = '';
    link.setAttribute('data-astro-reload', '');
  }
  function preparePage() {
    for (const link of doc.querySelectorAll('a[href]')) prepareLink(link);
    for (const element of doc.querySelectorAll('a[href], img, video')) element.draggable = false;
    for (const video of doc.querySelectorAll('video[controls]')) {
      video.controlsList?.add('nodownload');
    }
  }
  preparePage();
  doc.addEventListener('astro:after-swap', preparePage);
  // A 3D viewer may add a fallback image link after the page is ready.
  doc.addEventListener('click', event => prepareLink(event.target.closest?.('a[href]')), true);
}

if (typeof document !== 'undefined') installContentProtection(document);
