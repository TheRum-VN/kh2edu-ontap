import { GraduationCap } from 'lucide-react'
import { FEATURE_BADGES } from '../data/mockData'

const NAV_TABS = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'grades', label: 'Chọn khối' },
  { id: 'exams', label: 'Chọn đề' },
  { id: 'quiz', label: 'Làm bài' },
  { id: 'result', label: 'Kết quả' },
]

export function AppHeader({ activeScreen, onNavigate }) {
  return (
    <header className="cartoon-app-header text-white">
      <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand + Title */}
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group flex flex-col items-center text-left focus:outline-none cursor-pointer"
              aria-label="Về trang chủ KH2Edu"
            >
              <div className="relative flex items-center">
                <GraduationCap
                  className="absolute -top-3.5 -left-3 h-7 w-7 -rotate-18 text-sky-100 drop-shadow-[0_2px_2px_rgba(6,24,68,0.8)] transition-transform duration-150 group-hover:scale-105"
                  fill="#0b3c9c"
                  strokeWidth={2.2}
                />
                <span className="kh2edu-logo-text text-3xl sm:text-4xl leading-none pl-2">
                  KH2Edu
                </span>
              </div>
              <span className="mt-1 whitespace-nowrap rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold tracking-wide text-[#0d3a8a] shadow-sm">
                Trường Tiểu học Kiến Hải 2
              </span>
            </button>

            <div className="hidden h-12 w-0.5 rounded-full bg-white/30 sm:block" />

            <div>
              <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                Ôn tập <span className="text-[#ffd633]">Tin học</span>
              </h1>
              <p className="text-sm font-bold text-sky-100 sm:text-base">
                Dành cho học sinh Tiểu học
              </p>
            </div>
          </div>

          {/* Practice Feature Badges */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:gap-4">
            {FEATURE_BADGES.map((badge) => (
              <div
                key={badge.id}
                className="flex items-center gap-2 rounded-2xl bg-white/10 px-2.5 py-1.5 backdrop-blur-xs border border-white/15 lg:flex-col lg:bg-transparent lg:border-0 lg:px-1 lg:py-0 lg:text-center"
              >
                <img
                  src={badge.icon}
                  alt={badge.label}
                  className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.3)] lg:h-11 lg:w-11"
                />
                <span className="text-xs font-extrabold leading-tight text-white/95 lg:max-w-[92px]">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Screen Switcher Bar */}
        <nav
          aria-label="Điều hướng các màn hình"
          className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeScreen === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-extrabold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#ffd329] text-[#0e2a5c] shadow-[0_3px_0_#c67800]'
                    : 'bg-white/12 text-white/90 hover:bg-white/22'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
