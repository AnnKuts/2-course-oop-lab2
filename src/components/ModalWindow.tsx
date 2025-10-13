import { ReactNode } from 'react';

interface ModalWindowProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

const ModalWindow: React.FC<ModalWindowProps> = ({
                                                   isOpen,
                                                   onClose,
                                                   title,
                                                   children,
                                                   className = '',
                                                 }) => {
  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${className}`}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{title}</h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

export default ModalWindow;
