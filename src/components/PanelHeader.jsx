import { Home } from 'lucide-react'

export function PanelHeader({ icon: Icon, title, rightContent, onHome }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="panel-tab-badge inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-white">
        {Icon && <Icon className="h-5 w-5 shrink-0 text-white" strokeWidth={2.5} />}
        <span className="font-display text-lg font-extrabold tracking-wide sm:text-xl">
          {title}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {rightContent}
        {onHome && (
          <button
            type="button"
            onClick={onHome}
            title="Về trang chủ"
            aria-label="Về trang chủ"
            className="glossy-btn glossy-btn-navy h-11 w-11 rounded-full p-0"
          >
            <Home className="relative z-10 h-5 w-5 text-white" strokeWidth={2.5} />
          </button>
        )}
      </div>
    </div>
  )
}
