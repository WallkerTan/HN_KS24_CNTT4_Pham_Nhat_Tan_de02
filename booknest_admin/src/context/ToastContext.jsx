import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Toast from "../components/Toast";

const ToastContext = createContext({ showToast: () => {} });

export const ToastProvider = ({ children }) => {
    const [message, setMessage] = useState("");
    const timerRef = useRef(null);

    const showToast = useCallback((msg) => {
        clearTimeout(timerRef.current);
        setMessage(msg);
        timerRef.current = setTimeout(() => setMessage(""), 3000);
    }, []);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <Toast message={message} />
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
