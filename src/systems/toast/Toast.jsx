import React from "react";

/**
 * type: success | error | info | warning
 */
const Toast = ({ type = "info", message, onClose }) => {
    const getIcon = () => {
        switch (type) {
            case "success":
                return "bi-check-circle-fill";
            case "error":
                return "bi-x-circle-fill";
            case "warning":
                return "bi-exclamation-triangle-fill";
            default:
                return "bi-info-circle-fill";
        }
    };

    return (
        <div className={`toast-item toast-${type}`}>
            <div className="toast-icon">
                <i className={`bi ${getIcon()}`}></i>
            </div>

            <div className="toast-message">
                {message}
            </div>

            <button
                className="toast-close"
                onClick={onClose}
                aria-label="Close"
            >
                <i className="bi bi-x"></i>
            </button>
        </div>
    );
};

export default Toast;
