import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
}) {
  const confirmBtnClass =
    variant === "danger"
      ? "bg-rose-600 text-white hover:bg-rose-700"
      : "admin-primary-btn";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-4 py-2 text-xs font-semibold text-[var(--admin-text)] transition-colors hover:border-[#d4af63]/40"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${confirmBtnClass}`}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-500">
          <AlertTriangle size={20} />
        </div>
        <p className="text-sm leading-relaxed text-[var(--admin-text-muted)]">
          {message}
        </p>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
