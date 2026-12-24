import { useEffect, useState } from 'react'
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  Pencil,
  SkipForward,
  X,
  XCircle,
} from 'lucide-react'
import { GlossyButton } from '../components/GlossyButton'
import { PanelHeader } from '../components/PanelHeader'
import { DIFFICULTY_LABELS } from '../data/mockData'
import { formatDuration } from '../utils/quizEngine'

export function QuizScreen({
  session,
  onSelectOption,
  onConfirmAnswer,
  onSkipQuestion,
  onNext,
  onFinish,
  onChooseExams,
  onHome,
  isModalOpen,
  largeText,
}) {
  const [warningQuestionId, setWarningQuestionId] = useState(null)

  const questions = session?.questions || []
  const questionIndex = session?.currentIndex || 0
  const question = questions[questionIndex] || null
  const totalQuestions = questions.length
  const selectedOption = question ? session?.answers?.[question.id] ?? null : null
  const isConfirmed = question ? Boolean(session?.confirmedMap?.[question.id]) : false
  const isLastQuestion = questionIndex >= totalQuestions - 1
  const confirmedCount = questions.filter((q) => session?.confirmedMap?.[q.id]).length
  const progressPercent =
    totalQuestions > 0
      ? Math.round(((questionIndex + (isConfirmed ? 1 : 0)) / totalQuestions) * 100)
      : 0
  const selectionWarning =
    Boolean(question) &&
    !selectedOption &&
    !isConfirmed &&
    warningQuestionId === question.id

  const handleConfirmClick = () => {
    if (!question) return
    if (!selectedOption) {
      setWarningQuestionId(question.id)
      return
    }
    setWarningQuestionId(null)
    onConfirmAnswer(question.id)
  }

  useEffect(() => {
    if (!question || isModalOpen) return

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (!isConfirmed && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1
        const opt = question.options[idx]
        if (opt) {
          e.preventDefault()
          onSelectOption(question.id, opt.key)
        }
        return
      }

      if (e.key === 'Enter') {
        if (e.target?.closest?.('[data-quiz-aux="true"]')) return
        e.preventDefault()
        if (e.target instanceof HTMLElement && e.target.tagName === 'BUTTON') {
          e.target.blur()
        }
        if (!isConfirmed) {
          if (!selectedOption) {
            setWarningQuestionId(question.id)
          } else {
            setWarningQuestionId(null)
            onConfirmAnswer(question.id)
          }
        } else if (isLastQuestion) {
          onFinish()
        } else {
          onNext()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    question,
    isConfirmed,
    isLastQuestion,
    selectedOption,
    isModalOpen,
    onSelectOption,
    onConfirmAnswer,
    onNext,
    onFinish,
  ])

  if (!session || !question) {
    return (
      <section
        aria-label="Làm bài trắc nghiệm"
        className="cartoon-panel cartoon-panel-white p-6 text-center sm:p-8"
      >
        <PanelHeader icon={Pencil} title="Làm bài" onHome={onHome} />
        <div className="mx-auto my-10 max-w-md space-y-4">
          <p className="font-display text-2xl font-extrabold text-[#0f367d]">
            Chưa có đề nào đang mở
          </p>
          <p className="text-base font-bold text-slate-600">
            Em hãy chọn khối lớp và chọn một đề ôn tập (8 câu) để bắt đầu làm bài nhé!
          </p>
          <GlossyButton variant="gold" onClick={onChooseExams} className="px-7 py-3 text-lg">
            <BookOpen className="h-5 w-5" />
            <span>Chọn khối &amp; đề ngay</span>
          </GlossyButton>
        </div>
      </section>
    )
  }

  const isCorrect = isConfirmed && selectedOption === question.correctKey
  const gradeLabel = session.gradeTitle || `Khối ${session.grade || question.grade}`
  const examLabel = session.examTitle || 'Đề 1'
  const difficultyBadgeText =
    DIFFICULTY_LABELS[question.difficulty] || question.difficulty

  return (
    <section
      aria-label="Làm bài trắc nghiệm"
      className="cartoon-panel cartoon-panel-white p-5 sm:p-7 lg:p-8"
    >
      <PanelHeader
        icon={Pencil}
        title={`${gradeLabel} • ${examLabel}`}
        onHome={onHome}
        rightContent={
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#e8f2ff] px-3.5 py-1.5 text-sm font-black tabular-nums text-[#0f459e]">
              Câu {questionIndex + 1}/{totalQuestions}
            </span>
            <button
              type="button"
              data-quiz-aux="true"
              onClick={onChooseExams}
              className="cursor-pointer rounded-full border-2 border-sky-200 bg-sky-50 px-3.5 py-1.5 text-sm font-extrabold text-[#0f459e] hover:bg-sky-100"
            >
              Đổi đề
            </button>
            <div
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-sky-200 bg-white px-4 py-1.5 text-lg font-black tabular-nums text-[#0f2957] shadow-xs"
              aria-label="Thời gian làm bài"
            >
              <Clock className="h-5 w-5 text-[#1355c2]" strokeWidth={2.6} />
              <span>{formatDuration(session.elapsedSeconds)}</span>
            </div>
          </div>
        }
      />

      {/* Exam Subtitle & Progress Bar */}
      <div className="mt-5">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#124596] sm:text-sm">
          <span>
            {session.examSubtitle ? `${session.examSubtitle} • ` : ''}
            Tiến độ: {confirmedCount}/{totalQuestions} câu đã xác nhận
          </span>
          <span className="text-slate-500">
            Phím tắt: 1–4 chọn đáp án • Enter xác nhận / tiếp theo
          </span>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full border border-sky-200 bg-sky-100/90 p-0.5 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3bb8ff] via-[#1982f5] to-[#4ec51c] transition-all duration-300"
            style={{ width: `${Math.max(4, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Main Quiz Area */}
      <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_1fr] lg:gap-8">
        {/* Left Illustration Frame */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-52 w-full items-center justify-center rounded-3xl border-2 border-[#d3e8ff] bg-gradient-to-b from-[#edf6ff] to-[#deeeff] p-3.5 shadow-inner sm:h-60">
            <img
              src={question.image}
              alt={question.imageAlt}
              className="max-h-48 w-full object-contain drop-shadow-[0_8px_14px_rgba(13,60,136,0.18)]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-black text-[#0f459e]">
              {gradeLabel}
            </span>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-black text-indigo-800">
              {examLabel}
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
              {difficultyBadgeText}
            </span>
          </div>
        </div>

        {/* Right Question + 2x2 Options + Feedback */}
        <div>
          <h2
            className={`font-display font-extrabold leading-snug text-[#0f2957] ${
              largeText ? 'text-3xl' : 'text-2xl sm:text-[28px]'
            }`}
          >
            {question.question}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === opt.key
              const isOptionCorrect = opt.key === question.correctKey

              let optionClass = 'text-[#0f2957]'
              let badgeClass = 'bg-[#e5f1ff] text-[#11449c]'
              let trailingIcon = null

              if (isConfirmed) {
                if (isOptionCorrect) {
                  optionClass = 'quiz-option-correct'
                  badgeClass = 'bg-white text-[#238f10] shadow-xs'
                  trailingIcon = (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#238f10] shadow-xs">
                      <Check className="h-5 w-5" strokeWidth={3.2} />
                    </span>
                  )
                } else if (isSelected && !isOptionCorrect) {
                  optionClass = 'quiz-option-wrong'
                  badgeClass = 'bg-white text-[#c81e1e] shadow-xs'
                  trailingIcon = (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#c81e1e] shadow-xs">
                      <X className="h-5 w-5" strokeWidth={3.2} />
                    </span>
                  )
                }
              } else if (isSelected) {
                optionClass = 'quiz-option-chosen'
                badgeClass = 'bg-white text-[#0e5ec9] shadow-xs'
                trailingIcon = (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0e5ec9] shadow-xs">
                    <Check className="h-5 w-5" strokeWidth={3.2} />
                  </span>
                )
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={isConfirmed}
                  onClick={() => onSelectOption(question.id, opt.key)}
                  aria-label={`Phím ${idx + 1} - Đáp án ${opt.key}: ${opt.text}`}
                  className={`quiz-option flex min-h-[62px] items-center justify-between gap-3 px-4 py-3 text-left ${optionClass}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-black ${badgeClass}`}
                    >
                      {opt.key}
                    </span>
                    <span
                      className={`font-extrabold ${
                        largeText ? 'text-xl' : 'text-lg sm:text-[18px]'
                      }`}
                    >
                      {opt.text}
                    </span>
                  </div>

                  {trailingIcon}
                </button>
              )
            })}
          </div>

          {/* Warning when clicking Confirm without selecting */}
          {selectionWarning && !isConfirmed && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2.5 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-sm font-extrabold text-amber-900 sm:text-base"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
              <span>
                Em hãy chọn một đáp án (A, B, C, D hoặc phím 1–4) trước khi xác nhận nhé!
              </span>
            </div>
          )}

          {/* Explanation Banner after Confirm */}
          {isConfirmed && (
            <div
              role="status"
              className={`mt-4 rounded-2xl border-2 p-4 ${
                isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 text-base font-black sm:text-lg">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <span>Chính xác! (+0,5 điểm)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    <span>Chưa đúng rồi! Đáp án đúng là {question.correctKey}.</span>
                  </>
                )}
              </div>
              <p
                className={`mt-1.5 flex items-start gap-2 font-bold ${
                  largeText ? 'text-lg' : 'text-sm sm:text-base'
                }`}
              >
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{question.explanation}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Progress & Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-sky-100 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-sky-100 px-4 py-1.5 text-lg font-black tabular-nums text-[#0f3b88]">
            Câu {questionIndex + 1}/{totalQuestions}
          </span>

          {!isConfirmed && (
            <button
              type="button"
              data-quiz-aux="true"
              onClick={() => onSkipQuestion(question.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-extrabold text-slate-600 hover:bg-slate-100"
            >
              <SkipForward className="h-4 w-4" />
              <span>Bỏ qua câu này</span>
            </button>
          )}

          <button
            type="button"
            data-quiz-aux="true"
            onClick={onFinish}
            className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-extrabold text-[#1660cc] underline-offset-4 hover:bg-sky-50 hover:underline"
          >
            Nộp bài ngay
          </button>
        </div>

        {!isConfirmed ? (
          <GlossyButton
            key="confirm-btn"
            variant="green"
            onClick={handleConfirmClick}
            className="px-8 py-3 text-lg sm:text-xl"
          >
            <Check className="h-6 w-6" strokeWidth={3} />
            <span>Xác nhận</span>
          </GlossyButton>
        ) : (
          <GlossyButton
            key="next-btn"
            variant="blue"
            onClick={isLastQuestion ? onFinish : onNext}
            className="px-8 py-3 text-lg sm:text-xl"
          >
            <span>{isLastQuestion ? 'Hoàn thành' : 'Tiếp theo'}</span>
            <ChevronRight className="h-6 w-6" strokeWidth={3} />
          </GlossyButton>
        )}
      </div>
    </section>
  )
}
