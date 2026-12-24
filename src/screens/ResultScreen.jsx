import { useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  HelpCircle,
  Home,
  RefreshCw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { GlossyButton } from '../components/GlossyButton'
import { PanelHeader } from '../components/PanelHeader'
import { MAX_EXAM_SCORE, formatScore } from '../utils/quizEngine'

function getBannerTitle(score) {
  if (score >= 3.5) return 'Xuất sắc!'
  if (score >= 2.5) return 'Hoàn thành tốt!'
  if (score >= 2) return 'Khá tốt!'
  return 'Cố gắng thêm nhé!'
}

export function ResultScreen({
  result,
  onRetryExam,
  onChooseExams,
  onHome,
  largeText,
}) {
  const [showReview, setShowReview] = useState(true)

  if (!result) {
    return (
      <section
        aria-label="Kết quả làm bài"
        className="cartoon-panel cartoon-panel-night p-6 text-center text-white sm:p-8"
      >
        <PanelHeader icon={Trophy} title="Kết quả" onHome={onHome} />
        <div className="mx-auto my-10 max-w-md space-y-4">
          <img
            src="/assets/rewards/trophy-laurel.png"
            alt="Cúp vàng vinh danh"
            className="mx-auto h-36 w-auto object-contain opacity-90"
          />
          <p className="font-display text-2xl font-extrabold">
            Chưa có kết quả bài làm nào
          </p>
          <p className="text-base font-bold text-sky-100">
            Hãy chọn khối lớp và hoàn thành một đề trắc nghiệm (8 câu) để xem điểm số
            trên thang điểm 4 nhé!
          </p>
          <GlossyButton variant="gold" onClick={onChooseExams} className="px-7 py-3 text-lg">
            <BookOpen className="h-5 w-5" />
            <span>Chọn đề ôn tập</span>
          </GlossyButton>
        </div>
      </section>
    )
  }

  const maxScore = result.maxScore || MAX_EXAM_SCORE
  const formattedScore = formatScore(result.score)
  const formattedMax = formatScore(maxScore)

  return (
    <section
      aria-label="Kết quả làm bài"
      className="cartoon-panel cartoon-panel-night p-5 text-white sm:p-7 lg:p-8"
    >
      {/* Subtle static celebration stars */}
      <img
        src="/assets/rewards/star-gold.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-6 h-8 w-8 -rotate-12 object-contain opacity-90 sm:left-10 sm:h-10 sm:w-10"
      />
      <img
        src="/assets/rewards/star-gold.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-7 w-7 rotate-12 object-contain opacity-85 sm:h-9 sm:w-9"
      />
      <img
        src="/assets/rewards/star-gold.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/2 hidden h-7 w-7 rotate-6 object-contain opacity-85 lg:block"
      />

      <div className="relative z-10">
        <PanelHeader
          icon={Trophy}
          title="Kết quả"
          onHome={onHome}
          rightContent={
            <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-extrabold text-sky-100">
              {result.gradeTitle || `Khối ${result.grade}`} • {result.examTitle || 'Đề'}
            </span>
          }
        />

        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Golden Trophy & Ribbon */}
          <div className="flex flex-col items-center justify-center py-2">
            <img
              src="/assets/rewards/trophy-laurel.png"
              alt="Cúp vàng vinh danh"
              className="h-52 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)] sm:h-64"
            />
            <div className="ribbon-gold -mt-5 rounded-2xl px-8 py-2.5 text-center">
              <span className="font-display text-2xl font-extrabold tracking-wide text-[#102b5c] sm:text-3xl">
                {getBannerTitle(result.score)}
              </span>
            </div>
          </div>

          {/* Right: Summary Stats Card + 2 Large Practice Action Buttons */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[24px] border-2 border-white bg-white p-5 text-[#0f2957] shadow-[0_14px_28px_rgba(4,20,58,0.42)] sm:p-6">
              {/* Prominent X/4 Score Hero */}
              <div className="mb-4 flex items-center justify-between rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-2 shadow-xs">
                    <img
                      src="/assets/rewards/star-gold.png"
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <div className="text-xs font-black uppercase tracking-wide text-amber-800">
                      Điểm số bài làm
                    </div>
                    <div className="text-xs font-bold text-slate-600">
                      Mỗi câu đúng +0,5 điểm
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-display text-4xl font-black tabular-nums text-[#ea580c] sm:text-5xl">
                    {formattedScore}/{formattedMax}
                  </span>
                  <span className="ml-1.5 text-lg font-extrabold text-[#ea580c]">
                    điểm
                  </span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e5f9df] text-[#22a012]">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={2.6} />
                  </span>
                  <div
                    className={`font-extrabold ${
                      largeText ? 'text-2xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    Số câu đúng:{' '}
                    <span className="text-3xl font-black tabular-nums text-[#22a012]">
                      {result.correctCount}
                    </span>{' '}
                    <span className="text-slate-500">/ {result.totalCount}</span>
                  </div>
                </div>

                {/* Wrong & Blank breakdown */}
                <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-rose-600 sm:text-base">
                    <XCircle className="h-5 w-5 shrink-0" />
                    <span>
                      Số câu sai:{' '}
                      <strong className="tabular-nums">{result.wrongCount}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600 sm:text-base">
                    <HelpCircle className="h-5 w-5 shrink-0 text-amber-500" />
                    <span>
                      Bỏ trống:{' '}
                      <strong className="tabular-nums">{result.blankCount}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#1355c2]">
                    <Clock className="h-7 w-7" strokeWidth={2.5} />
                  </span>
                  <div
                    className={`font-extrabold ${
                      largeText ? 'text-2xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    Thời gian:{' '}
                    <span className="font-black tabular-nums text-[#0f2957]">
                      {result.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Large Primary Buttons: Làm lại đề này & Chọn đề khác */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <GlossyButton
                variant="gold"
                onClick={onRetryExam}
                className="py-4 px-5 text-lg sm:text-xl"
              >
                <RefreshCw className="h-6 w-6 shrink-0" strokeWidth={2.8} />
                <span>Làm lại đề này</span>
              </GlossyButton>

              <GlossyButton
                variant="blue"
                onClick={onChooseExams}
                className="py-4 px-5 text-lg sm:text-xl"
              >
                <BookOpen className="h-6 w-6 shrink-0" strokeWidth={2.8} />
                <span>Chọn đề khác</span>
              </GlossyButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {Array.isArray(result.reviewItems) && result.reviewItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowReview((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/18 px-5 py-2 text-sm font-extrabold text-white hover:bg-white/28"
                >
                  <Eye className="h-4 w-4" />
                  <span>{showReview ? 'Ẩn xem lại đáp án' : 'Xem lại đáp án'}</span>
                  {showReview ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={onHome}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/12 px-4 py-2 text-sm font-extrabold text-sky-100 hover:bg-white/22"
              >
                <Home className="h-4 w-4" />
                <span>Về trang chủ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Inline Review Panel */}
        {showReview && Array.isArray(result.reviewItems) && (
          <div className="mt-7 rounded-[24px] border-2 border-white/80 bg-white p-5 text-[#0f2957] shadow-xl sm:p-6">
            <h3 className="font-display text-xl font-extrabold text-[#0f367d] sm:text-2xl">
              Xem lại đáp án &amp; giải thích ({result.reviewItems.length} câu)
            </h3>

            <div className="mt-4 space-y-3.5">
              {result.reviewItems.map((item, idx) => {
                const statusStyles = {
                  correct: {
                    border: 'border-emerald-200 bg-emerald-50/70',
                    badge: 'bg-emerald-600 text-white',
                    label: 'Đúng (+0,5đ)',
                  },
                  wrong: {
                    border: 'border-rose-200 bg-rose-50/70',
                    badge: 'bg-rose-600 text-white',
                    label: 'Sai (0đ)',
                  },
                  blank: {
                    border: 'border-amber-200 bg-amber-50/70',
                    badge: 'bg-amber-500 text-white',
                    label: 'Bỏ trống (0đ)',
                  },
                }[item.status]

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-4 ${statusStyles.border}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p
                        className={`font-extrabold text-[#0f2957] ${
                          largeText ? 'text-lg' : 'text-base'
                        }`}
                      >
                        Câu {idx + 1}: {item.question}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-black ${statusStyles.badge}`}
                      >
                        {statusStyles.label}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-sm font-bold">
                      <p>
                        Em chọn:{' '}
                        <span
                          className={
                            item.status === 'correct'
                              ? 'text-emerald-700'
                              : item.status === 'wrong'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                          }
                        >
                          {item.selectedKey
                            ? `${item.selectedKey}. ${item.selectedText}`
                            : 'Chưa trả lời (bỏ trống)'}
                        </span>
                      </p>
                      {item.status !== 'correct' && (
                        <p className="text-emerald-800">
                          Đáp án đúng:{' '}
                          <strong>
                            {item.correctKey}. {item.correctText}
                          </strong>
                        </p>
                      )}
                      <p className="text-slate-700">Giải thích: {item.explanation}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
