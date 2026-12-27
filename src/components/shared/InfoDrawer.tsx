import { Info, X } from 'lucide-react';
import { useEffect } from 'react';

interface InfoDrawerProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function InfoDrawer({ open, title, subtitle, onClose, children }: InfoDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-950/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-surface border-l border-line flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-line bg-sand-50">
          <div>
            <div className="flex items-center gap-2 text-xs text-petrol-700 font-medium mb-1">
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Nota contextual y metodológica</span>
            </div>
            <h2 id="info-drawer-title" className="font-serif text-xl font-semibold text-navy-900">
              {title}
            </h2>
            {subtitle && <p className="text-xs text-ink-500 mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-ink-500 hover:text-navy-900 hover:bg-sand-100 rounded-md transition-colors shrink-0 cursor-pointer"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-ink-700 space-y-4">
          {children}
        </div>
        <div className="px-6 py-4 border-t border-line bg-sand-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-navy-900 text-white rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
