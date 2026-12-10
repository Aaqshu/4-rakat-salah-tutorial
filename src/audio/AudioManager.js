/**
 * Manages verified human recitation audio files (uploaded by user)
 * and optional English-only posture narration (never synthesizes Arabic).
 */
export class AudioManager {
  constructor() {
    this.verifiedTracks = new Map(); // stepId -> { url, name }
    this.currentAudio = null;
    this.englishNarrationEnabled = false;
    this.muted = false;
  }

  attachVerifiedAudio(stepId, file) {
    const prev = this.verifiedTracks.get(stepId);
    if (prev?.url) {
      URL.revokeObjectURL(prev.url);
    }
    const url = URL.createObjectURL(file);
    this.verifiedTracks.set(stepId, { url, name: file.name });
  }

  getVerifiedTrack(stepId) {
    return this.verifiedTracks.get(stepId) || null;
  }

  stopAll() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopAll();
    }
  }

  setEnglishNarration(enabled) {
    this.englishNarrationEnabled = enabled;
    if (!enabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  playForStep(step, playbackRate = 1.0) {
    this.stopAll();
    if (this.muted) return;

    const verified = this.verifiedTracks.get(step.id);
    if (verified) {
      const audio = new Audio(verified.url);
      audio.playbackRate = Math.min(Math.max(playbackRate, 0.5), 1.5);
      audio.play().catch(() => {});
      this.currentAudio = audio;
    }

    if (this.englishNarrationEnabled && 'speechSynthesis' in window) {
      const text = `${step.title}. ${step.instruction}`;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = Math.min(Math.max(playbackRate * 0.95, 0.7), 1.25);
      utter.pitch = 0.92;
      // Prefer a calm male English voice if available on macOS/browser
      const voices = window.speechSynthesis.getVoices();
      const calmMale =
        voices.find((v) => /Daniel|Alex|Rishi|Aaron|Arthur/i.test(v.name) && v.lang.startsWith('en')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (calmMale) utter.voice = calmMale;
      window.speechSynthesis.speak(utter);
    }
  }
}
