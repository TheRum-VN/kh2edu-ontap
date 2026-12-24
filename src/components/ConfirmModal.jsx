import { AlertTriangle, X } from 'lucide-react'
import { GlossyButton } from './GlossyButton'

export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Xác nhận',
  confirmVariant = 'gold',
  secondaryLabel = null,
  secondaryVariant = 'blue',
  cancelLabel = 'Hủy',
  onConfirm,
  onSecondary,
  onCancel,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061c46]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="cartoon-panel cartoon-panel-white w-full max-w-md p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3 border-b-2 border-sky-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <AlertTriangle className="h-6 w-6" strokeWidth={2.6} />
            </span>
            <h2
              id="confirm-modal-title"
              className="font-display text-xl font-extrabold text-[#0f367d] sm:text-2xl"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Đóng hộp thoại"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sky-100 text-[#0f367d] hover:bg-sky-200"
          >
            <X className="h-5 w-5" strokeWidth={2.8} />
          </button>
        </div>

        <p className="mt-4 text-base font-bold leading-relaxed text-[#0f2957]">
          {message}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-full border-2 border-sky-200 bg-sky-50 px-5 py-2.5 text-base font-extrabold text-[#0f367d] hover:bg-sky-100"
          >
            {cancelLabel}
          </button>

          {secondaryLabel && onSecondary && (
            <GlossyButton
              variant={secondaryVariant}
              onClick={onSecondary}
              className="px-5 py-2.5 text-base"
            >
              {secondaryLabel}
            </GlossyButton>
          )}

          <GlossyButton
            variant={confirmVariant}
            onClick={onConfirm}
            className="px-6 py-2.5 text-base"
          >
            {confirmLabel}
          </GlossyButton>
        </div>
      </div>
    </div>
  )
}
