import examBank from '../data/examBank.json'

const OPTION_KEYS = ['A', 'B', 'C', 'D']

export const POINTS_PER_QUESTION = 0.5
export const EXAM_QUESTION_COUNT = 8
export const MAX_EXAM_SCORE = 4

export function shuffleArray(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function formatDuration(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const mins = Math.floor(safeSeconds / 60)
  const secs = safeSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function calculateExamScore(correctCount) {
  const safeCorrect = Math.max(0, Math.floor(Number(correctCount) || 0))
  return Math.round(safeCorrect * POINTS_PER_QUESTION * 10) / 10
}

export function formatScore(score) {
  const numeric = Math.round((Number(score) || 0) * 10) / 10
  if (Number.isInteger(numeric)) return String(numeric)
  return String(numeric).replace('.', ',')
}

export function getGrades() {
  return examBank.grades
}

export function getGradeById(gradeId) {
  return examBank.grades.find((g) => Number(g.id) === Number(gradeId)) || null
}

export function getExamsByGrade(gradeId) {
  const grade = getGradeById(gradeId)
  return grade ? grade.exams : []
}

export function getExamById(examId) {
  for (const grade of examBank.grades) {
    const exam = grade.exams.find((e) => e.id === examId)
    if (exam) {
      return { grade, exam }
    }
  }
  return null
}

export function prepareExamQuestions(sourceQuestions) {
  if (!Array.isArray(sourceQuestions) || sourceQuestions.length === 0) {
    return []
  }

  // Keep the 8 fixed exam questions in fixed order; shuffle A/B/C/D options per attempt.
  return sourceQuestions.map((q) => {
    const shuffledOptionTexts = shuffleArray(q.options)
    const options = shuffledOptionTexts.map((text, idx) => ({
      key: OPTION_KEYS[idx] || String(idx + 1),
      text,
    }))

    const correctOpt = options.find((opt) => opt.text === q.correctAnswer)

    return {
      id: q.id,
      grade: q.grade,
      examId: q.examId,
      topicId: q.topicId,
      difficulty: q.difficulty,
      question: q.question,
      image: q.image,
      imageAlt: q.imageAlt || q.question,
      options,
      correctKey: correctOpt ? correctOpt.key : 'A',
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }
  })
}

export function createQuizSession({ examId }) {
  const found = getExamById(examId)
  if (!found) return null

  const { grade, exam } = found
  const preparedQuestions = prepareExamQuestions(exam.questions)

  return {
    sessionId: `quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    grade: grade.id,
    gradeTitle: grade.title,
    examId: exam.id,
    examNumber: exam.examNumber,
    examTitle: exam.title,
    examSubtitle: exam.subtitle,
    mode: 'exam',
    questions: preparedQuestions,
    currentIndex: 0,
    answers: {},
    confirmedMap: {},
    elapsedSeconds: 0,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

export function gradeQuizSession(session) {
  const questions = Array.isArray(session?.questions) ? session.questions : []
  const answers = session?.answers || {}
  const totalCount = questions.length

  let correctCount = 0
  let wrongCount = 0
  let blankCount = 0

  const reviewItems = questions.map((q, index) => {
    const selectedKey = answers[q.id] || null
    const selectedOption = q.options.find((o) => o.key === selectedKey) || null
    const correctOption = q.options.find((o) => o.key === q.correctKey) || null

    let status = 'blank'
    if (selectedKey) {
      if (selectedKey === q.correctKey) {
        status = 'correct'
        correctCount += 1
      } else {
        status = 'wrong'
        wrongCount += 1
      }
    } else {
      blankCount += 1
    }

    return {
      index,
      id: q.id,
      grade: q.grade,
      examId: q.examId || session?.examId,
      topicId: q.topicId,
      difficulty: q.difficulty,
      question: q.question,
      image: q.image,
      imageAlt: q.imageAlt,
      options: q.options,
      selectedKey,
      selectedText: selectedOption ? selectedOption.text : null,
      correctKey: q.correctKey,
      correctText: correctOption ? correctOption.text : q.correctAnswer,
      status,
      explanation: q.explanation,
    }
  })

  const score = calculateExamScore(correctCount)
  const maxScore = calculateExamScore(totalCount)
  const durationSeconds = Math.max(0, Math.floor(Number(session?.elapsedSeconds) || 0))

  return {
    id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    completedAt: new Date().toISOString(),
    grade: session?.grade ?? 3,
    gradeTitle: session?.gradeTitle || `Khối ${session?.grade ?? 3}`,
    examId: session?.examId || '',
    examNumber: session?.examNumber || 1,
    examTitle: session?.examTitle || 'Đề 1',
    examSubtitle: session?.examSubtitle || '',
    mode: session?.mode || 'exam',
    totalCount,
    correctCount,
    wrongCount,
    blankCount,
    score,
    maxScore,
    durationSeconds,
    duration: formatDuration(durationSeconds),
    reviewItems,
  }
}
