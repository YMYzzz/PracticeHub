type Props = {
  open: boolean;
  onInstall: () => void;
  onDismiss: () => void;
};

export default function AddToHomeScreenPrompt({ open, onInstall, onDismiss }: Props) {
  if (!open) {
    return null;
  }

  return (
    <section className="a2hs-prompt" role="dialog" aria-live="assertive" aria-label="Install PracticeHub" aria-modal="true">
      <div className="prompt-content">
        <h2>Install PracticeHub</h2>
        <p>Get an app-like experience with offline access by adding PracticeHub to your home screen.</p>
      </div>
      <div className="prompt-actions">
        <button className="btn ghost" type="button" onClick={onDismiss}>
          Not now
        </button>
        <button className="btn primary" type="button" onClick={onInstall}>
          Install
        </button>
      </div>
    </section>
  );
}
