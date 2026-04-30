export function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // La PWA todavía está en fase base; el service worker se implementará en una iteración posterior.
    });
  }
}
