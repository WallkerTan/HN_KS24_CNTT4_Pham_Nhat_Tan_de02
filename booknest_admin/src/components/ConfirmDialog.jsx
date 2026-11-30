import React, { useEffect } from "react";

const ConfirmDialog = ({ open, message, onCancel, onConfirm, loading = false }) => {
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => e.key === "Escape" && onCancel();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div className="dialog-overlay" data-testid="confirm-dialog" onClick={onCancel}>
            <div
                className="dialog-box"
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
            >
                <h3>Xác nhận xoá</h3>
                <p>{message}</p>
                <div className="dialog-actions">
                    <button type="button" className="btn-cancel" data-testid="confirm-no" onClick={onCancel}>
                        Huỷ
                    </button>
                    <button
                        type="button"
                        className="btn-danger"
                        data-testid="confirm-yes"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        Xoá
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
