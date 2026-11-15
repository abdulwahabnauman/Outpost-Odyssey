import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { soundFx } from '../../services/audioService';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'default' | 'mars' | 'lunar';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  children,
  footer,
  maxWidth = 'lg',
  variant = 'default',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        soundFx.playClick();
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  const variantStyles = {
    default: 'border-sky-500/20 bg-space-900/95 shadow-[0_0_50px_rgba(3,7,18,0.9)]',
    mars: 'border-orange-500/25 bg-stone-950/95 shadow-[0_0_50px_rgba(20,8,6,0.9)]',
    lunar: 'border-cyan-400/25 bg-slate-950/95 shadow-[0_0_50px_rgba(6,11,24,0.9)]',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div
        className={`relative w-full ${maxWidthStyles[maxWidth]} rounded-2xl border backdrop-blur-xl ${variantStyles[variant]} z-10 flex flex-col max-h-[90vh] overflow-hidden`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            {icon && <span className="p-2 rounded-lg bg-sky-950/60 border border-sky-500/30 text-sky-400">{icon}</span>}
            <div>
              <h3 className="font-display font-bold text-lg text-slate-100">{title}</h3>
              {subtitle && <p className="text-xs font-mono text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">{children}</div>

        {/* Footer */}
        {footer && <div className="p-4 sm:p-5 border-t border-slate-800/80 bg-space-950/40 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
};

