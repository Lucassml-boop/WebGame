export class LoadingScreen {
  private readonly element = document.createElement("div");

  constructor() {
    this.element.className = "loading-screen";
    this.element.textContent = "LOADING...";
    document.body.appendChild(this.element);
  }

  setProgress(percent: number): void {
    this.element.textContent = `LOADING ${Math.round(percent * 100)}%`;
  }

  destroy(): void {
    this.element.remove();
  }
}
