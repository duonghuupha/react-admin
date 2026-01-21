import React, { useEffect } from "react";
import Toast from "./Toast";

const AUTO_CLOSE_TIME = 3000;

const ToastContainer = ({ toasts, removeToast }) => {
    useEffect(() => {
        if (!toasts.length) return;

        const timers = toasts.map((toast) =>
            setTimeout(() => {
                removeToast(toast.id);
            }, AUTO_CLOSE_TIME)
        );

        return () => {
            timers.forEach(clearTimeout);
        };
    }, [toasts, removeToast]);

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <Toast
                    key={toast.id}
                    type={toast.type}
                    message={toast.message}
                    onClose={() => removeToast(toast.id)}
                />
            ))}
        </div>
    );
};

export default ToastContainer;
