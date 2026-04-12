class AudioEngine {
  private audioContext: AudioContext | null = null
  private masterGain: GainNode | null = null

  private init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      this.masterGain = this.audioContext.createGain()
      this.masterGain.gain.value = 0.3 // Master volume
      this.masterGain.connect(this.audioContext.destination)
    }
    return this.audioContext
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    const ctx = this.init()
    if (!ctx || !this.masterGain) return

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

    oscillator.connect(gainNode)
    gainNode.connect(this.masterGain)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration)
  }

  playCountdownBeep(count: number) {
    const frequencies = [523.25, 659.25, 783.99] // C5, E5, G5
    const freq = frequencies[count - 1] || 880 // Default to A5
    this.playTone(freq, 0.2, 'sine')
  }

  playGoSound() {
    this.playTone(880, 0.3, 'square')
  }

  playSuccess() {
    const ctx = this.init()
    if (!ctx) return

    // Play a chord
    this.playTone(523.25, 0.4, 'sine') // C5
    setTimeout(() => this.playTone(659.25, 0.4, 'sine'), 50) // E5
    setTimeout(() => this.playTone(783.99, 0.4, 'sine'), 100) // G5
  }

  playError() {
    this.playTone(200, 0.3, 'sawtooth')
  }

  playWordFlash() {
    this.playTone(1200, 0.02, 'sine')
  }

  setVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume))
    }
  }
}

export const audioEngine = new AudioEngine()
