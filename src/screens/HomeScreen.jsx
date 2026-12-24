import { Home, Play, PlayCircle, Settings } from 'lucide-react'
import { GlossyButton } from '../components/GlossyButton'
import { PanelHeader } from '../components/PanelHeader'

export function HomeScreen({
  onNavigate,
  onOpenSettings,
  activeSession,
  onResumeQuiz,
  largeText,
}) {
  return (
    <section
      aria-label="Menu chính"
      className="cartoon-panel cartoon-panel-sky p-5 sm:p-7 lg:p-8"
    >
      {/* Subtle cartoon hill & cloud accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-[55%] rounded-[100%] bg-gradient-to-b from-[#b7e4ff]/70 to-[#9cd7ff]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-[-8%] h-40 w-[62%] rounded-[100%] bg-gradient-to-b from-[#b7e4ff]/65 to-[#8fd0ff]/35"
      />

      <div className="relative z-10">
        <PanelHeader icon={Home} title="Menu chính" />

        <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Mascot + Speech Bubble */}
          <div className="relative flex flex-col items-center justify-center pt-4 sm:pt-2">
            {/* Decorative golden stars */}
            <img
              src="/assets/rewards/star-gold.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 h-9 w-9 -rotate-12 object-contain drop-shadow-sm sm:left-4 sm:h-11 sm:w-11"
            />
            <img
              src="/assets/rewards/star-gold.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-6 bottom-12 h-8 w-8 rotate-12 object-contain drop-shadow-sm sm:right-10 sm:h-10 sm:w-10"
            />

            <div className="relative flex flex-col items-center sm:flex-row sm:items-start">
              {/* Speech Bubble */}
              <div className="speech-bubble relative mb-3 px-6 py-3.5 text-center sm:order-2 sm:mt-2 sm:-ml-6 sm:mb-0">
                <p
                  className={`font-display font-extrabold leading-snug text-[#0f367d] ${
                    largeText ? 'text-2xl sm:text-[26px]' : 'text-xl sm:text-2xl'
                  }`}
                >
                  Cùng ôn tập
                  <br />
                  Tin học nhé!
                </p>
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-2.5 bottom-5 h-5 w-5 rotate-45 border-b-2 border-l-2 border-[#dbeeff] bg-white"
                />
              </div>

              <img
                src="/assets/robots/robot-laptop.png"
                alt="Robot KH2Edu cùng máy tính xách tay"
                className="sm:order-1 h-56 w-auto object-contain drop-shadow-[0_12px_18px_rgba(12,62,140,0.2)] sm:h-72"
              />
            </div>
          </div>

          {/* Right: Primary Practice CTA + Settings (+ optional Resume banner) */}
          <div className="flex flex-col items-center gap-4 sm:gap-5">
            {activeSession && (
              <button
                type="button"
                onClick={onResumeQuiz}
                className="flex w-full max-w-[380px] cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-white bg-white/95 px-4 py-2.5 text-left text-[#0f367d] shadow-[0_6px_14px_rgba(15,62,138,0.16)] transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2.5">
                  <PlayCircle className="h-6 w-6 shrink-0 text-[#1982f5]" strokeWidth={2.5} />
                  <div>
                    <div className="text-sm font-black text-[#0f367d]">
                      Tiếp tục bài đang làm
                    </div>
                    <div className="text-xs font-bold text-slate-600">
                      {activeSession.gradeTitle} • {activeSession.examTitle} • Câu{' '}
                      {activeSession.currentIndex + 1}/{activeSession.questions.length}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-800">
                  Tiếp tục
                </span>
              </button>
            )}

            <GlossyButton
              variant="gold"
              onClick={() => onNavigate('grades')}
              className="w-full max-w-[380px] py-4.5 px-7 sm:py-5.5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#e38600] shadow-inner">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" />
              </span>
              <span
                className={`font-display font-extrabold tracking-wide ${
                  largeText ? 'text-3xl' : 'text-2xl sm:text-[28px]'
                }`}
              >
                Bắt đầu ôn tập
              </span>
            </GlossyButton>

            <GlossyButton
              variant="green"
              onClick={onOpenSettings}
              className="w-full max-w-[380px] py-3.5 px-7 sm:py-4"
            >
              <Settings className="h-6 w-6 shrink-0" strokeWidth={2.6} />
              <span
                className={`font-display font-extrabold ${
                  largeText ? 'text-2xl' : 'text-xl sm:text-2xl'
                }`}
              >
                Cài đặt
              </span>
            </GlossyButton>
          </div>
        </div>
      </div>
    </section>
  )
}
