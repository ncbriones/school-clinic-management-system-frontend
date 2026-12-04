import { useId, type ReactNode } from "react";

type ModalProps = {
  title: string;
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
};

const Modal = ({ title, children, isOpen, onClose }: ModalProps) => {
  const titleId = useId();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-primary text-white shadow-2xl"
      >
        <div className="p-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 id={titleId} className="min-w-0 text-lg font-semibold leading-6">
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="shrink-0 rounded-full p-2 text-xl leading-none text-white/60 transition-colors hover:bg-white/5 hover:text-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              &times;
            </button>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
