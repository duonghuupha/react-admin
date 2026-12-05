import { useEffect } from "react";
import { createPortal } from "react-dom";

function Modal({open, title, onClose, children, footer, height, width = "900px", bodyClassName = ""}){
    useEffect(() => {
        if(!open) return;
        const onEsc = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, [open]);

    if(!open) return null;
    const modalRoot = document.getElementById("modal-root");
    if (!modalRoot) return null;

    return createPortal(
        <div className="modal-overlay">
            <div className="app-modal" style={{ maxWidth:width, height: height, maxHeight: height === "auto" ? "80vh" : height, overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
                <div className="app-modal-header">
                    <h3>{title}</h3>
                    <button className="app-modal-close" onClick={onClose}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
                <div className={`app-modal-body ${bodyClassName}`}>
                    {children}
                </div>

                {footer && <div className="app-modal-footer">{footer}</div>}
            </div>
        </div>,
        modalRoot
    );
}

export default Modal;