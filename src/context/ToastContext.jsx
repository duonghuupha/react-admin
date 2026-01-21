import React, { createContext, useContext, useState, useCallback } from "react";
import ToastContainer from "../systems/toast/ToastContainer";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const addToast = useCallback((type, message) => {
        const id = Date.now() + Math.random();

        setToasts((prev) => [
            ...prev,
            { id, type, message },
        ]);
    }, []);

    const toast = {
        success: (msg) => addToast("success", msg),
        error: (msg) => addToast("error", msg),
        warning: (msg) => addToast("warning", msg),
        info: (msg) => addToast("info", msg),
    };

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within ToastProvider");
    }
    return context;
};
