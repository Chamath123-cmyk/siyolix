(() => {
  const body = document.body;
  const target = body.dataset.target;
  const delay = Number(body.dataset.delay || 2600);
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Set canonical URLs to the deployed Netlify page automatically.
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = window.location.href.split('?')[0];

  // Keep a visible fallback link in case JavaScript redirects are blocked.
  if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setTimeout(() => { window.location.replace(target); }, delay);
  } else if (target) {
    // Reduced-motion users can use the visible Continue link.
  }
})();
