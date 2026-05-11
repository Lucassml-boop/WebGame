export class AudioController {
  private context?: AudioContext;
  muted = false;

  private get audio(): AudioContext | undefined {
    this.context ??= new AudioContext();
    return this.context;
  }

  tick(frequency = 420, duration = 0.05): void {
    if (this.muted) return;
    const ctx = this.audio;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  win(): void {
    [520, 660, 840].forEach((tone, index) => {
      window.setTimeout(() => this.tick(tone, 0.12), index * 90);
    });
  }
}
