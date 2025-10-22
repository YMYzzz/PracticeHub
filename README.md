# PracticeHub

Progressive web application scaffold for PracticeHub built with React and Vite. The project is configured with `vite-plugin-pwa` to deliver an installable, offline-capable experience complete with an update flow and custom Add to Home Screen prompt for Android devices.

## Getting started

```bash
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to interact with the development build. The service worker is enabled in development mode for easier testing.

To create a production build and run the preview server:

```bash
npm run build
npm run preview
```

## PWA features

- **Manifest & icons** – A full manifest is generated through `vite-plugin-pwa` including maskable icons in multiple sizes to satisfy installability requirements.
- **Offline shell & data caching** – Workbox runtime caching strategies keep the application shell available offline and cache `/data/*` responses with a network-first policy.
- **Update prompt** – When a new service worker version is available, users receive an in-app toast with the option to reload instantly or postpone.
- **Add to Home Screen flow** – Android users see a custom install prompt that leverages the `beforeinstallprompt` event, along with a manual install button.

## Verifying with Lighthouse

1. Run the production preview locally:
   ```bash
   npm run build
   npm run preview
   ```
2. Open the site in Chrome at the address printed by `npm run preview` (defaults to http://localhost:4173).
3. Open Chrome DevTools → **Lighthouse**.
4. Select the **Progressive Web App** category (you can deselect others for a faster run) and click **Analyze page load**.
5. Confirm that the **Installable** and **PWA Optimized** sections report passing audits. The update prompt and offline caching can also be tested from the **Application** tab under **Service Workers**.

For command-line verification you can use `npx lighthouse http://localhost:4173 --only-categories=pwa` after running the preview server.
