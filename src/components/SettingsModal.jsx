import { Monitor, Type, Volume2, X } from 'lucide-react'
import { GlossyButton } from './GlossyButton'

export function SettingsModal({ isOpen, settings, onUpdate, onClose }) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061c46]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="cartoon-panel cartoon-panel-white w-full max-w-lg p-6 sm:p-7">
        <div className="flex items-center justify-between border-b-2 border-sky-100 pb-4">
          <h2
            id="settings-title"
            className="font-display text-2xl font-extrabold text-[#0f367d]"
          >
            Cài đặt
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-sky-100 text-[#0f367d] hover:bg-sky-200"
          >
            <X className="h-5 w-5" strokeWidth={2.8} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-white shadow-sm">
                <Volume2 className="h-6 w-6" />
              </div>
              <div>
                <div className="text-base font-extrabold text-[#0f2957]">
                  Âm thanh hiệu ứng
                </div>
                <div className="text-sm font-semibold text-slate-500">
                  Bật tiếng vui nhộn khi chọn đáp án
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => onUpdate({ ...settings, soundEnabled: e.target.checked })}
              className="h-6 w-6 cursor-pointer accent-[#1982f5]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <Type className="h-6 w-6" />
              </div>
              <div>
                <div className="text-base font-extrabold text-[#0f2957]">
                  Cỡ chữ siêu lớn
                </div>
                <div className="text-sm font-semibold text-slate-500">
                  Tăng kích thước chữ cho màn hình phòng máy
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.largeText}
              onChange={(e) => onUpdate({ ...settings, largeText: e.target.checked })}
              className="h-6 w-6 cursor-pointer accent-[#1982f5]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
                <Monitor className="h-6 w-6" />
              </div>
              <div>
                <div className="text-base font-extrabold text-[#0f2957]">
                  Tối ưu phòng Tin học
                </div>
                <div className="text-sm font-semibold text-slate-500">
                  Giảm hiệu ứng chuyển động, tăng độ tương phản
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.labMode}
              onChange={(e) => onUpdate({ ...settings, labMode: e.target.checked })}
              className="h-6 w-6 cursor-pointer accent-[#1982f5]"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end">
          <GlossyButton variant="blue" onClick={onClose} className="px-8 py-3 text-lg">
            Lưu &amp; Đóng
          </GlossyButton>
        </div>
      </div>
    </div>
  )
}
