"use client";

import { useState } from "react";

// confirmation dialog for destructive actions
export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  danger = true,
  onConfirm,
  onClose,
}) {
  const [working, setWorking] = useState(false);
  if (!open) return null;

  const handleConfirm = async () => {
    setWorking(true);
    await onConfirm();
    setWorking(false);
  };

  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box max-w-md">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-base-content/70">{message}</p>
        <div className="modal-action">
          <button className="btn btn-ghost" onClick={onClose} disabled={working}>
            Cancel
          </button>
          <button
            className={`btn ${danger ? "btn-error" : "btn-primary"}`}
            onClick={handleConfirm}
            disabled={working}
          >
            {working && <span className="loading loading-spinner loading-xs" />}
            {confirmLabel}
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={() => !working && onClose()} />
    </div>
  );
}
