import {
  ArrowLeft,
  BookOpen,
  FileText,
  Play,
  PlayCircle,
} from 'lucide-react'
import { PanelHeader } from '../components/PanelHeader'

const CARD_ACCENTS = [
  'from-[#3bb8ff] to-[#1485f2] border-[#9be0ff]',
  'from-[#63d938] to-[#2f9b13] border-[#c8ff8c]',
  'from-[#c47bff] to-[#7c2ae8] border-[#e2bfff]',
  'from-[#ffc43d] to-[#f07600] border-[#ffe394]',
  'from-[#2dd4bf] to-[#0d9488] border-[#99f6e4]',
]

export function ExamsScreen({
  grades,
  selectedGrade,
  activeSession,
  onSwitchGrade,
  onBackToGrades,
  onStartExam,
  onResumeQuiz,
  onHome,
  largeText,
}) {
  const currentGrade =
    grades.find((g) => Number(g.id) === Number(selectedGrade)) || grades[0]

  return (
    <section
      aria-label="Chọn đề ôn tập"
      className="cartoon-panel cartoon-panel-white p-5 sm:p-7 lg:p-8"
    >
      <PanelHeader
        icon={BookOpen}
        title={`Chọn đề • ${currentGrade.title}`}
        onHome={onHome}
        rightContent={
          <div className="flex flex-wrap items-center gap-2">
            {activeSession && (
              <button
                type="button"
                onClick={onResumeQuiz}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-amber-300 bg-amber-50 px-3.5 py-1.5 text-sm font-extrabold text-amber-900 hover:bg-amber-100"
              >
                <PlayCircle className="h-4 w-4 text-amber-600" />
                <span>
                  Tiếp tục {activeSession.gradeTitle} • {activeSession.examTitle} (Câu{' '}
                  {activeSession.currentIndex + 1}/{activeSession.questions.length})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackToGrades}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-extrabold text-[#0f459e] hover:bg-sky-100"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.8} />
              <span>Đổi khối</span>
            </button>
          </div>
        }
      />

      {/* Grade Quick Switcher & Practice Info Banner */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border-2 border-sky-100 bg-sky-50/75 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-black uppercase tracking-wide text-[#0f459e]">
            Khối lớp:
          </span>
          {grades.map((grade) => {
            const isActive = Number(grade.id) === Number(currentGrade.id)
            return (
              <button
                key={grade.id}
                type="button"
                onClick={() => onSwitchGrade(grade.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-extrabold transition-all ${
                  isActive
                    ? 'bg-[#1982f5] text-white shadow-[0_3px_0_#09459c]'
                    : 'border border-sky-200 bg-white text-[#0f367d] hover:bg-sky-100'
                }`}
              >
                {grade.title}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm font-extrabold text-[#0f367d]">
          <span className="rounded-full bg-white px-3.5 py-1 shadow-xs">
            {currentGrade.exams.length} đề cố định • 8 câu / đề
          </span>
          <span className="rounded-full bg-amber-100 px-3.5 py-1 text-amber-900">
            Thang điểm: 4 điểm (0,5đ / câu)
          </span>
        </div>
      </div>

      {/* 5 Exam Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {currentGrade.exams.map((exam, idx) => {
          const isInProgress = activeSession?.examId === exam.id
          const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length]

          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => onStartExam(exam.id)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-[24px] border-3 border-[#d4e8ff] bg-white p-5 text-left shadow-[0_8px_0_#d0e4f7,0_12px_22px_rgba(15,62,138,0.12)] transition-all duration-150 hover:-translate-y-1 hover:border-[#60a5fa] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
            >
              <div>
                {/* Top row: Exam badge & optional in-progress badge */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 bg-gradient-to-b px-3.5 py-1 text-sm font-black text-white shadow-xs ${accent}`}
                  >
                    <FileText className="h-4 w-4" strokeWidth={2.6} />
                    <span>{exam.title}</span>
                  </span>

                  {isInProgress && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                      <PlayCircle className="h-3.5 w-3.5" />
                      Đang làm dở
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h2
                  className={`mt-3.5 font-display font-extrabold text-[#0f2957] ${
                    largeText ? 'text-2xl' : 'text-xl'
                  }`}
                >
                  {currentGrade.title} • {exam.title}
                </h2>
                <p className="mt-1 text-sm font-bold text-slate-600">
                  {exam.subtitle}
                </p>

                {/* Metadata pills */}
                <div className="mt-4 space-y-2 rounded-2xl bg-[#f4f9ff] p-3.5 text-sm font-extrabold text-[#0f367d]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Số câu hỏi:</span>
                    <span className="font-black text-[#1251b5]">
                      {exam.questions.length} câu trắc nghiệm
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Cách tính điểm:</span>
                    <span className="font-black text-[#0f367d]">
                      Thang 4 (0,5đ / câu)
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Luyện tập:</span>
                    <span className="font-black text-emerald-700">
                      Làm lại không giới hạn
                    </span>
                  </div>
                </div>
              </div>

              {/* Action CTA inside card */}
              <div className="mt-4 flex items-center justify-between border-t border-sky-100 pt-3">
                <span className="text-xs font-extrabold text-slate-500">
                  {isInProgress
                    ? `Câu ${activeSession.currentIndex + 1}/${activeSession.questions.length}`
                    : 'Nhấn để bắt đầu'}
                </span>
                <span className="glossy-btn glossy-btn-gold px-4 py-1.5 text-sm">
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Play className="h-4 w-4 fill-current" />
                    <span>Làm bài</span>
                  </span>
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
