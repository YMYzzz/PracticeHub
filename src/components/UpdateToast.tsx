type Props = {
  visible: boolean;
  onReload: () => void;
  onDismiss: () => void;
};

export default function UpdateToast({ visible, onReload, onDismiss }: Props) {
  if (!visible) {
    return null;
  }

  return (
    <div className="toast" role="status" aria-live="polite">
      <div>
        <strong>Update available</strong>
        <p className="toast-description">A new version of PracticeHub is ready.</p>
      </div>
      <div className="toast-actions">
        <button className="btn ghost" type="button" onClick={onDismiss}>
          Later
        </button>
        <button className="btn primary" type="button" onClick={onReload}>
          Reload
        </button>
      </div>
    </div>
  );
}
