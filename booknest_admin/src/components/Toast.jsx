import React from "react";

const Toast = ({ message }) => {
    if (!message) return null;
    return (
        <div className="toast" data-testid="toast" role="status" aria-live="polite">
            {message}
        </div>
    );
};

export default Toast;
