let sharedAudioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx()
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {})
  }
  return sharedAudioCtx
}

function playTone(freq, durationSec, startOffsetSec = 0, type = 'sine', gainValue = 0.08) {
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    const now = ctx.currentTime + startOffsetSec
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(gainValue, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + durationSec)
  } catch {
    // Ignore audio errors when autoplay/audio is restricted
  }
}

export function playSelectSound(enabled) {
  if (!enabled) return
  playTone(520, 0.07, 0, 'triangle', 0.05)
}

export function playCorrectSound(enabled) {
  if (!enabled) return
  playTone(523.25, 0.12, 0, 'triangle', 0.08)
  playTone(659.25, 0.14, 0.09, 'triangle', 0.08)
  playTone(783.99, 0.2, 0.18, 'triangle', 0.09)
}

export function playWrongSound(enabled) {
  if (!enabled) return
  playTone(300, 0.14, 0, 'sawtooth', 0.05)
  playTone(220, 0.22, 0.12, 'sawtooth', 0.05)
}

export function playCompleteSound(enabled) {
  if (!enabled) return
  playTone(523.25, 0.11, 0, 'triangle', 0.08)
  playTone(659.25, 0.11, 0.1, 'triangle', 0.08)
  playTone(783.99, 0.12, 0.2, 'triangle', 0.08)
  playTone(1046.5, 0.28, 0.3, 'triangle', 0.1)
}
