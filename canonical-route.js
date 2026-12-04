(() => {
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) return;

  const path = new URL(canonical.href).pathname;
  if (window.location.pathname === path) return;

  const destination = new URL(window.location.href);
  destination.pathname = path;

  const fallback = document.getElementById('canonical-page');
  if (fallback) fallback.href = destination.href;
  window.location.replace(destination.href);
})();
