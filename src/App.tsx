import { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import AddToHomeScreenPrompt from './components/AddToHomeScreenPrompt';
import UpdateToast from './components/UpdateToast';
import './App.css';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function App() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installPromptOpen, setInstallPromptOpen] = useState(false);
  const [installOutcome, setInstallOutcome] = useState<'accepted' | 'dismissed' | null>(null);
  const [updateVisible, setUpdateVisible] = useState(false);
  const [offlineBanner, setOfflineBanner] = useState(false);

  const {
    updateServiceWorker,
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady]
  } = useRegisterSW({
    onNeedRefresh() {
      setUpdateVisible(true);
    },
    onOfflineReady() {
      setOfflineBanner(true);
    }
  });

  useEffect(() => {
    if (!needRefresh) {
      return;
    }

    setUpdateVisible(true);
  }, [needRefresh]);

  useEffect(() => {
    if (!offlineReady) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setOfflineBanner(false);
      setOfflineReady(false);
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [offlineReady, setOfflineReady]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setInstallPromptOpen(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  useEffect(() => {
    if (!installOutcome) {
      return;
    }

    const timeout = window.setTimeout(
      () => setInstallOutcome(null),
      installOutcome === 'accepted' ? 6000 : 4000
    );

    return () => window.clearTimeout(timeout);
  }, [installOutcome]);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      return;
    }

    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setInstallOutcome(choice.outcome);
    setInstallPromptOpen(false);
    setDeferredPrompt(null);
  };

  const handleReload = () => {
    updateServiceWorker(true);
    setNeedRefresh(false);
    setUpdateVisible(false);
  };

  const handleDismissUpdate = () => {
    setUpdateVisible(false);
  };

  const handleDismissInstall = () => {
    setInstallPromptOpen(false);
  };

  const manualInstallAvailable = Boolean(deferredPrompt) && !installPromptOpen;

  return (
    <div className="app">
      <header className="hero">
        <h1>PracticeHub</h1>
        <p className="subtitle">PracticeHub now runs seamlessly offline with full PWA capabilities.</p>
        <div className="actions">
          <a className="btn primary" href="https://web.dev/progressive-web-apps/" target="_blank" rel="noreferrer">
            Learn about PWAs
          </a>
          {manualInstallAvailable && (
            <button className="btn secondary" type="button" onClick={() => setInstallPromptOpen(true)}>
              Install app
            </button>
          )}
        </div>
      </header>

      <main className="content">
        <section className="card">
          <h2>Offline first</h2>
          <p>
            The core interface and previously fetched data are cached locally so you can continue to use PracticeHub even
            without a network connection.
          </p>
        </section>
        <section className="card">
          <h2>Smart updates</h2>
          <p>
            When a new release is available, you&apos;ll receive a gentle prompt to reload and instantly access the latest
            features.
          </p>
        </section>
        <section className="card">
          <h2>Add to Home Screen</h2>
          <p>
            On supported Android devices you&apos;ll see a tailored install prompt or you can use the Install button above
            at any time.
          </p>
        </section>
      </main>

      {offlineBanner && (
        <div className="banner success" role="status" aria-live="polite">
          PracticeHub is ready for offline use.
        </div>
      )}

      {installOutcome === 'accepted' && (
        <div className="banner success" role="status" aria-live="polite">
          Thank you! PracticeHub has been added to your device.
        </div>
      )}

      {installOutcome === 'dismissed' && (
        <div className="banner" role="status" aria-live="polite">
          No worries, you can install PracticeHub whenever you&apos;re ready.
        </div>
      )}

      <AddToHomeScreenPrompt open={installPromptOpen} onInstall={handleInstall} onDismiss={handleDismissInstall} />

      <UpdateToast visible={updateVisible} onReload={handleReload} onDismiss={handleDismissUpdate} />
    </div>
  );
}
