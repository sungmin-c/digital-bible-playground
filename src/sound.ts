// Sounds are synthesized with Web Audio, so there are no audio files to license.
let ctx: AudioContext | undefined
let muted = false
export const setMuted = (m: boolean) => { muted = m }

const NOTES = { flip: [660], match: [523, 784], done: [523, 659, 784, 1047] }

export function play(name: keyof typeof NOTES) {
  if (muted) return
  try {
    ctx ??= new AudioContext()
    NOTES[name].forEach((freq, i) => {
      const t = ctx!.currentTime + i * 0.12
      const osc = ctx!.createOscillator()
      const gain = ctx!.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.15, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      osc.connect(gain).connect(ctx!.destination)
      osc.start(t)
      osc.stop(t + 0.25)
    })
  } catch {
    // no audio available: every sound also has a visual signal
  }
}
