(() => {
  const button = document.getElementById('pwaInstall');
  let pending;
  window.addEventListener('beforeinstallprompt', event => {
    if (!button) return;
    event.preventDefault();
    pending = event;
    button.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    pending = null;
    if (button) button.hidden = true;
  });
  if (button) button.addEventListener('click', async () => {
    if (!pending) return;
    const prompt = pending;
    pending = null;
    button.hidden = true;
    try { await prompt.prompt(); } catch (_) { /* browser menu remains available */ }
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      console.warn('Offline app setup could not be completed.');
    });
  }
})();
