import { Sparkles, X } from 'lucide-react';
import type { ActiveEggToast } from '../hooks/useEasterEggs';

interface EggToastProps {
  toast: ActiveEggToast | null;
  onDismiss: () => void;
  closeLabel: string;
}

export function EggToast({ toast, onDismiss, closeLabel }: EggToastProps) {
  if (!toast) {
    return null;
  }

  return (
    <div className="egg-toast" role="status" aria-live="polite">
      <div className="egg-toast__icon" aria-hidden="true">
        <Sparkles size={16} />
      </div>
      <div className="egg-toast__content">
        {toast.title && <p className="egg-toast__title">{toast.title}</p>}
        <p className="egg-toast__message">{toast.message}</p>
      </div>
      <button
        type="button"
        className="egg-toast__close"
        aria-label={closeLabel}
        onClick={onDismiss}
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
