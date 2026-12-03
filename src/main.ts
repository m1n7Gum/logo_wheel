import { mount } from 'svelte';
import { registerSW } from 'virtual:pwa-register';
import App from './App.svelte';
import './app.css';

mount(App, { target: document.getElementById('app')! });

// A new version is installed in the background; `autoUpdate` then reloads the page right away
// instead of waiting for the next cold start. Android keeps the app alive in the background,
// so also look for updates whenever it comes back to the foreground.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || !navigator.onLine) return;
      // Offline or server unreachable: keep the installed version and try again next time.
      registration.update().catch(() => {});
    });
  },
});
