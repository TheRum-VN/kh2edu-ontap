// Phase 3.1 Simple Practice Mode: only persist UI settings, navigation state, and the active quiz session for F5 recovery.
const STORAGE_KEYS = {
  settings: 'kh2edu_settings_v1',
  activeScreen: 'kh2edu_exam_active_screen_v2',
  selectedGrade: 'kh2edu_exam_selected_grade_v2',
  activeSession: 'kh2edu_exam_active_session_v2',
}

const VALID_SCREENS = ['home', 'grades', 'exams', 'quiz', 'result']

const DEFAULT_SETTINGS = {
  soundEnabled: true,
  largeText: false,
  labMode: false,
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function removeItem(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

export function loadSettings() {
  const parsed = readJson(STORAGE_KEYS.settings, null)
  if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_SETTINGS }
  return {
    soundEnabled:
      typeof parsed.soundEnabled === 'boolean'
        ? parsed.soundEnabled
        : DEFAULT_SETTINGS.soundEnabled,
    largeText:
      typeof parsed.largeText === 'boolean'
        ? parsed.largeText
        : DEFAULT_SETTINGS.largeText,
    labMode:
      typeof parsed.labMode === 'boolean'
        ? parsed.labMode
        : DEFAULT_SETTINGS.labMode,
  }
}

export function saveSettings(settings) {
  writeJson(STORAGE_KEYS.settings, settings)
}

export function loadActiveScreen() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.activeScreen)
    if (VALID_SCREENS.includes(raw)) {
      return raw
    }
  } catch {
    // Ignore
  }
  return 'home'
}

export function saveActiveScreen(screen) {
  if (!VALID_SCREENS.includes(screen)) return
  try {
    window.localStorage.setItem(STORAGE_KEYS.activeScreen, screen)
  } catch {
    // Ignore
  }
}

export function loadSelectedGrade() {
  try {
    const raw = Number(window.localStorage.getItem(STORAGE_KEYS.selectedGrade))
    if ([3, 4, 5].includes(raw)) return raw
  } catch {
    // Ignore
  }
  return 3
}

export function saveSelectedGrade(gradeId) {
  if (![3, 4, 5].includes(Number(gradeId))) return
  try {
    window.localStorage.setItem(STORAGE_KEYS.selectedGrade, String(gradeId))
  } catch {
    // Ignore
  }
}

export function loadActiveSession() {
  const parsed = readJson(STORAGE_KEYS.activeSession, null)
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    !parsed.examId ||
    !Array.isArray(parsed.questions) ||
    parsed.questions.length === 0
  ) {
    return null
  }
  const safeIndex = Math.min(
    Math.max(0, Number(parsed.currentIndex) || 0),
    parsed.questions.length - 1
  )
  return {
    ...parsed,
    currentIndex: safeIndex,
    answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
    confirmedMap:
      parsed.confirmedMap && typeof parsed.confirmedMap === 'object'
        ? parsed.confirmedMap
        : {},
    elapsedSeconds: Math.max(0, Number(parsed.elapsedSeconds) || 0),
  }
}

export function saveActiveSession(session) {
  if (!session) {
    removeItem(STORAGE_KEYS.activeSession)
    return
  }
  writeJson(STORAGE_KEYS.activeSession, {
    ...session,
    updatedAt: new Date().toISOString(),
  })
}

export function clearActiveSession() {
  removeItem(STORAGE_KEYS.activeSession)
}
