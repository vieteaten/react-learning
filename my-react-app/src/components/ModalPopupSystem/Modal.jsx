import {useEffect} from 'react';
import "./Modal.css";

export default function Modal({isOpen, onClose, title, children}) {
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
        window.addEventListener('keydown', handleEscape);
        }
        // Cleanup function để tránh rò rỉ bộ nhớ khi component unmount
        return () => {
            window.removeEventListener('keydown', handleEscape);
        }}, [isOpen, onClose]); 

        // Nếu isOpen là false thì không vẽ gì ra màn hình cả
        if (!isOpen) {
            return null;
        }

    // Modal.jsx
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <header className="modal-header">
                    <h3 style={{ margin: 0, color: '#333' }}>{title}</h3>
                    <button className="close-button" onClick={onClose}>&times;</button>
                </header>

                <div className="modal-body">
                    {children}
                </div>

                <footer className="modal-footer">
                    <button className="btn-secondary" onClick={onClose}>
                        Xác nhận
                    </button>
                </footer>
            </div>
        </div>
    );
}