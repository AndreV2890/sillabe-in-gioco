'use strict';

// Increment for every published release. The service worker uses this same value.
const releaseVersion = 9;

if (typeof document !== 'undefined') {
  document.getElementById('release-version').textContent = 'Versione ' + releaseVersion;
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    const status = document.getElementById('offline-status');
    const serviceWorker = navigator.serviceWorker;
    let hadController = Boolean(serviceWorker.controller);
    let reloading = false;

    const showStatus = text => {
      status.textContent = text;
      status.hidden = false;
    };

    showStatus(hadController ? 'Pronto offline' : 'Preparazione per l’uso offline…');

    serviceWorker.addEventListener('controllerchange', () => {
      if (!serviceWorker.controller || reloading) return;
      if (hadController) {
        reloading = true;
        location.reload();
      } else {
        hadController = true;
        showStatus('Pronto offline');
      }
    });

    serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(registration => {
      function watchInstallation() {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'redundant' && !serviceWorker.controller) {
            showStatus('Preparazione offline non riuscita. Riapri con la connessione attiva.');
          }
        });
      }
      registration.addEventListener('updatefound', watchInstallation);
      watchInstallation();
      if (serviceWorker.controller) showStatus('Pronto offline');

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && navigator.onLine) {
          registration.update().catch(() => {});
        }
      });
    }).catch(() => {
      if (!serviceWorker.controller) showStatus('Preparazione offline non riuscita. Riapri con la connessione attiva.');
    });
  }
}
