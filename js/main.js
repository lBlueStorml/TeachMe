import { start } from './app.js';

start().catch((e) => {
  console.error(e);
  document.getElementById('app').innerHTML = `<div class="stack"><h1>Oups</h1><p>Un problème est survenu au démarrage. Ferme l'appli et rouvre-la.</p><pre class="small">${String(e && e.message)}</pre></div>`;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      // vérifie s'il y a une nouvelle version quand l'appli revient au premier plan
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    }).catch(() => {});
  });
}
