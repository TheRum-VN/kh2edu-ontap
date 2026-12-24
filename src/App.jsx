import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { ConfirmModal } from './components/ConfirmModal'
import { SettingsModal } from './components/SettingsModal'
import { ExamsScreen } from './screens/ExamsScreen'
import { GradesScreen } from './screens/GradesScreen'
import { HomeScreen } from './screens/HomeScreen'
import { QuizScreen } from './screens/QuizScreen'
import { ResultScreen } from './screens/ResultScreen'
import {
  createQuizSession,
  getGrades,
  gradeQuizSession,
} from './utils/quizEngine'
import {
  playCompleteSound,
  playCorrectSound,
  playSelectSound,
  playWrongSound,
} from './utils/sound'
import {
  clearActiveSession,
  loadActiveScreen,
  loadActiveSession,
  loadSelectedGrade,
  loadSettings,
  saveActiveScreen,
  saveActiveSession,
  saveSelectedGrade,
  saveSettings,
} from './utils/storage'

export function App() {
  const grades = useMemo(() => getGrades(), [])

  const [activeSession, setActiveSession] = useState(() => loadActiveSession())
  const [selectedGrade, setSelectedGrade] = useState(() => loadSelectedGrade())
  const [activeScreen, setActiveScreen] = useState(() => {
    const savedScreen = loadActiveScreen()
    const savedSession = loadActiveSession()
    if (savedScreen === 'quiz' && !savedSession) return 'grades'
    if (savedScreen === 'result') return savedSession ? 'quiz' : 'home'
    return savedScreen
  })

  const [latestResult, setLatestResult] = useState(null)
  const [settings, setSettings] = useState(() => loadSettings())
  const [settingsOpen, setSettingsOpen] = useState(false)

  const [pendingExitTarget, setPendingExitTarget] = useState(null)
  const [pendingNewExamId, setPendingNewExamId] = useState(null)

  useEffect(() => {
    saveActiveScreen(activeScreen)
  }, [activeScreen])

  useEffect(() => {
    saveSelectedGrade(selectedGrade)
  }, [selectedGrade])

  useEffect(() => {
    saveActiveSession(activeSession)
  }, [activeSession])

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const isAnyModalOpen =
    settingsOpen || pendingExitTarget !== null || pendingNewExamId !== null
  const hasActiveSession = Boolean(activeSession)

  // Live elapsed timer for active quiz
  useEffect(() => {
    if (activeScreen !== 'quiz' || !hasActiveSession || isAnyModalOpen) return undefined

    const timer = window.setInterval(() => {
      setActiveSession((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          elapsedSeconds: (prev.elapsedSeconds || 0) + 1,
        }
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [activeScreen, hasActiveSession, isAnyModalOpen])

  const startExamImmediately = useCallback((examId) => {
    const session = createQuizSession({ examId })
    if (!session || session.questions.length === 0) return

    setLatestResult(null)
    setSelectedGrade(session.grade)
    setActiveSession(session)
    setActiveScreen('quiz')
  }, [])

  const requestStartExam = (examId) => {
    if (activeSession) {
      setPendingNewExamId(examId)
      return
    }
    startExamImmediately(examId)
  }

  const handleSelectGrade = (gradeId) => {
    setSelectedGrade(gradeId)
    setActiveScreen('exams')
  }

  const handleFinishQuiz = useCallback(
    (sessionOverride = null) => {
      const targetSession = sessionOverride || activeSession
      if (!targetSession) return

      const graded = gradeQuizSession(targetSession)
      clearActiveSession()

      setLatestResult(graded)
      setActiveSession(null)
      setActiveScreen('result')
      playCompleteSound(settings.soundEnabled)
    },
    [activeSession, settings.soundEnabled]
  )

  const handleNavigate = (targetScreen) => {
    if (targetScreen === activeScreen) return
    if (activeScreen === 'quiz' && activeSession) {
      setPendingExitTarget(targetScreen)
      return
    }
    setActiveScreen(targetScreen)
  }

  const handleSelectOption = useCallback(
    (questionId, optionKey) => {
      setActiveSession((prev) => {
        if (!prev || prev.confirmedMap?.[questionId]) return prev
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [questionId]: optionKey,
          },
        }
      })
      playSelectSound(settings.soundEnabled)
    },
    [settings.soundEnabled]
  )

  const handleConfirmAnswer = useCallback(
    (questionId) => {
      setActiveSession((prev) => {
        if (!prev || prev.confirmedMap?.[questionId]) return prev
        const chosen = prev.answers?.[questionId]
        if (!chosen) return prev

        const q = prev.questions.find((item) => item.id === questionId)
        if (q) {
          if (chosen === q.correctKey) {
            playCorrectSound(settings.soundEnabled)
          } else {
            playWrongSound(settings.soundEnabled)
          }
        }

        return {
          ...prev,
          confirmedMap: {
            ...prev.confirmedMap,
            [questionId]: true,
          },
        }
      })
    },
    [settings.soundEnabled]
  )

  const handleNextQuestion = useCallback(() => {
    setActiveSession((prev) => {
      if (!prev) return prev
      const nextIndex = Math.min(prev.currentIndex + 1, prev.questions.length - 1)
      return {
        ...prev,
        currentIndex: nextIndex,
      }
    })
  }, [])

  const handleSkipQuestion = useCallback(
    (questionId) => {
      if (!activeSession) return
      const isLast = activeSession.currentIndex >= activeSession.questions.length - 1
      const nextAnswers = { ...activeSession.answers }
      delete nextAnswers[questionId]

      const nextSession = {
        ...activeSession,
        answers: nextAnswers,
      }

      if (isLast) {
        handleFinishQuiz(nextSession)
      } else {
        setActiveSession({
          ...nextSession,
          currentIndex: activeSession.currentIndex + 1,
        })
      }
    },
    [activeSession, handleFinishQuiz]
  )

  const handleRetryExam = () => {
    if (!latestResult?.examId) {
      setActiveScreen('exams')
      return
    }
    requestStartExam(latestResult.examId)
  }

  const handleChooseOtherExams = () => {
    if (latestResult?.grade) {
      setSelectedGrade(latestResult.grade)
    }
    handleNavigate('exams')
  }

  const confirmedCountInSession = activeSession
    ? activeSession.questions.filter((q) => activeSession.confirmedMap?.[q.id]).length
    : 0

  const isSameExamConflict =
    Boolean(activeSession) && activeSession.examId === pendingNewExamId

  return (
    <div className={`min-h-screen flex flex-col ${settings.labMode ? 'lab-mode' : ''}`}>
      <AppHeader activeScreen={activeScreen} onNavigate={handleNavigate} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {activeScreen === 'home' && (
          <HomeScreen
            onNavigate={handleNavigate}
            onOpenSettings={() => setSettingsOpen(true)}
            activeSession={activeSession}
            onResumeQuiz={() => setActiveScreen('quiz')}
            largeText={settings.largeText}
          />
        )}

        {activeScreen === 'grades' && (
          <GradesScreen
            grades={grades}
            activeSession={activeSession}
            onSelectGrade={handleSelectGrade}
            onResumeQuiz={() => setActiveScreen('quiz')}
            onHome={() => handleNavigate('home')}
            largeText={settings.largeText}
          />
        )}

        {activeScreen === 'exams' && (
          <ExamsScreen
            grades={grades}
            selectedGrade={selectedGrade}
            activeSession={activeSession}
            onSwitchGrade={setSelectedGrade}
            onBackToGrades={() => handleNavigate('grades')}
            onStartExam={requestStartExam}
            onResumeQuiz={() => setActiveScreen('quiz')}
            onHome={() => handleNavigate('home')}
            largeText={settings.largeText}
          />
        )}

        {activeScreen === 'quiz' && (
          <QuizScreen
            key={activeSession?.sessionId || 'no-session'}
            session={activeSession}
            onSelectOption={handleSelectOption}
            onConfirmAnswer={handleConfirmAnswer}
            onSkipQuestion={handleSkipQuestion}
            onNext={handleNextQuestion}
            onFinish={() => handleFinishQuiz()}
            onChooseExams={() => handleNavigate('exams')}
            onHome={() => handleNavigate('home')}
            isModalOpen={isAnyModalOpen}
            largeText={settings.largeText}
          />
        )}

        {activeScreen === 'result' && (
          <ResultScreen
            key={latestResult?.id || 'no-result'}
            result={latestResult}
            onRetryExam={handleRetryExam}
            onChooseExams={handleChooseOtherExams}
            onHome={() => handleNavigate('home')}
            largeText={settings.largeText}
          />
        )}
      </main>

      <SettingsModal
        isOpen={settingsOpen}
        settings={settings}
        onUpdate={setSettings}
        onClose={() => setSettingsOpen(false)}
      />

      <ConfirmModal
        isOpen={pendingExitTarget !== null}
        title="Em đang làm bài dở!"
        message={`Bài làm ${activeSession?.gradeTitle || ''} • ${
          activeSession?.examTitle || ''
        } đã xác nhận ${confirmedCountInSession}/${
          activeSession?.questions?.length || 0
        } câu. Em muốn lưu để làm tiếp sau hay nộp bài ngay?`}
        cancelLabel="Làm tiếp"
        secondaryLabel="Lưu & Thoát"
        secondaryVariant="blue"
        confirmLabel="Nộp bài ngay"
        confirmVariant="gold"
        onCancel={() => setPendingExitTarget(null)}
        onSecondary={() => {
          const next = pendingExitTarget
          setPendingExitTarget(null)
          if (next) setActiveScreen(next)
        }}
        onConfirm={() => {
          setPendingExitTarget(null)
          handleFinishQuiz()
        }}
      />

      <ConfirmModal
        isOpen={pendingNewExamId !== null}
        title={isSameExamConflict ? 'Đề này đang làm dở!' : 'Bắt đầu đề mới?'}
        message={
          isSameExamConflict
            ? `Em đang làm dở ${activeSession?.gradeTitle} • ${activeSession?.examTitle} (Câu ${(activeSession?.currentIndex || 0) + 1}/${activeSession?.questions?.length || 8}). Em muốn làm tiếp hay bắt đầu lại từ đầu?`
            : `Em đang làm dở ${activeSession?.gradeTitle} • ${activeSession?.examTitle}. Nếu bắt đầu đề mới, bài đang làm dở sẽ bị thay thế.`
        }
        cancelLabel="Hủy"
        secondaryLabel="Tiếp tục bài cũ"
        secondaryVariant="blue"
        confirmLabel={isSameExamConflict ? 'Làm lại từ đầu' : 'Bắt đầu đề mới'}
        confirmVariant="gold"
        onCancel={() => setPendingNewExamId(null)}
        onSecondary={() => {
          setPendingNewExamId(null)
          setActiveScreen('quiz')
        }}
        onConfirm={() => {
          const targetExamId = pendingNewExamId
          setPendingNewExamId(null)
          if (targetExamId) startExamImmediately(targetExamId)
        }}
      />
    </div>
  )
}

export default App
