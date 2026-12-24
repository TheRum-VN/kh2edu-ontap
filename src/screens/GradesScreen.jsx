import { ArrowRight, Layers, PlayCircle } from 'lucide-react'
import { PanelHeader } from '../components/PanelHeader'

const THEME_CLASS = {
  blue: 'topic-card-blue',
  green: 'topic-card-green',
  purple: 'topic-card-purple',
  orange: 'topic-card-orange',
}

export function GradesScreen({
  grades,
  activeSession,
  onSelectGrade,
  onResumeQuiz,
  onHome,
  largeText,
}) {
  return (
    <section
      aria-label="Chọn khối ôn tập"
      className="cartoon-panel cartoon-panel-white p-5 sm:p-7 lg:p-8"
    >
      <PanelHeader
        icon={Layers}
        title="Chọn khối"
        onHome={onHome}
        rightContent={
          activeSession ? (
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
          ) : null
        }
      />

      <div className="mt-4 rounded-2xl border-2 border-sky-100 bg-sky-50/75 px-4 py-3 text-sm font-bold text-[#0f367d] sm:text-base">
        Chọn khối lớp của em để luyện tập bộ 5 đề chuẩn Tin học (Kết nối tri thức) — mỗi
        đề 8 câu trắc nghiệm, thang điểm 4, làm lại thoải mái không giới hạn.
      </div>

      {/* 3 Large Glossy Grade Cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {grades.map((grade) => {
          const totalExams = grade.exams.length
          const totalQuestions = grade.exams.reduce(
            (sum, exam) => sum + exam.questions.length,
            0
          )

          return (
            <button
              key={grade.id}
              type="button"
              onClick={() => onSelectGrade(grade.id)}
              className={`topic-card ${
                THEME_CLASS[grade.colorTheme] || THEME_CLASS.blue
              } flex min-h-[290px] flex-col items-center justify-between px-6 py-6 text-center text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300`}
            >
              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-black text-white backdrop-blur-xs">
                  {totalExams} đề cố định
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#0f367d] shadow-xs">
                  {totalQuestions} câu hỏi
                </span>
              </div>

              <div className="relative z-10 my-3 flex h-28 w-28 items-center justify-center rounded-3xl bg-white/20 p-2 shadow-inner backdrop-blur-xs">
                <img
                  src={grade.mascot || grade.icon}
                  alt={grade.title}
                  className="h-24 w-24 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)]"
                />
              </div>

              <div className="relative z-10 w-full">
                <h2
                  className={`font-display font-extrabold leading-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.22)] ${
                    largeText ? 'text-3xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {grade.title}
                </h2>
                <p className="mt-1.5 text-sm font-bold text-white/95">
                  {grade.subtitle}
                </p>

                <div className="mt-3 rounded-2xl bg-black/15 px-3 py-2 text-xs font-extrabold text-white/95">
                  8 câu / đề • Thang điểm 4 • Ôn tập tự do
                </div>
              </div>

              <span className="relative z-10 mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-base font-black text-[#12336e] shadow-[0_4px_0_rgba(0,0,0,0.16)]">
                <span>Vào chọn đề</span>
                <ArrowRight className="h-4 w-4" strokeWidth={3} />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
