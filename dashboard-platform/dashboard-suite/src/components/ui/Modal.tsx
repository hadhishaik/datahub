import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    confirmText?: string;
    onConfirm?: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, confirmText, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>{title}</h2>
                <div className="modal-body">
                    {children}
                </div>
                <div className="modal-footer">
                    {confirmText && (
                        <button onClick={onConfirm} className="modal-confirm">
                            {confirmText}
                        </button>
                    )}
                    <button onClick={onClose} className="modal-close">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;