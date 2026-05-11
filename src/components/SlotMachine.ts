import { Container, Graphics, Texture } from "pixi.js";
import { gsap } from "gsap";
import { BIG_WIN_VALUE, REEL_BASE_STOP_TIME, REEL_STOP_GAP } from "../constants/game";
import { REEL_CONFIG } from "../constants/layout";
import { EventBus } from "../core/EventBus";
import type { SymbolAsset } from "../assets/manifest";
import { wait } from "../utils/format";
import { Reel } from "./Reel";

type SlotEvents = {
  spinStarted: undefined;
  spinComplete: { amount: number };
};

export class SlotMachine extends Container {
  readonly events = new EventBus<SlotEvents>();
  private readonly reels: Reel[] = [];
  private readonly textures: Texture[];
  private spinning = false;
  private spinCount = 0;

  constructor(symbols: SymbolAsset[]) {
    super();
    this.textures = symbols.map((symbol) => symbol.texture);
    this.position.set(REEL_CONFIG.x, REEL_CONFIG.y);
    this.drawReelWindow();
    this.createReels();
  }

  get isSpinning(): boolean {
    return this.spinning;
  }

  async spin(): Promise<void> {
    if (this.spinning) return;
    this.spinning = true;
    this.spinCount += 1;
    this.events.emit("spinStarted", undefined);
    this.reels.forEach((reel) => reel.spin());
    await wait(0.55);
    const result = this.buildResult();
    for (const [index, reel] of this.reels.entries()) {
      reel.stop(result[index]!, REEL_BASE_STOP_TIME + index * 0.15);
      await wait(REEL_STOP_GAP);
    }
    await wait(1.2);
    this.spinning = false;
    this.reels.forEach((reel) => reel.highlightRows([1]));
    this.events.emit("spinComplete", { amount: this.spinCount === 1 ? BIG_WIN_VALUE : 25000 });
  }

  update(deltaSeconds: number): void {
    this.reels.forEach((reel) => reel.update(deltaSeconds));
  }

  toDebugState(): object {
    return { spinning: this.spinning, reels: this.reels.length };
  }

  private createReels(): void {
    for (let column = 0; column < REEL_CONFIG.columns; column += 1) {
      const reel = new Reel(this.textures, {
        width: REEL_CONFIG.cellWidth,
        height: REEL_CONFIG.height,
        cellHeight: REEL_CONFIG.cellHeight,
        rows: REEL_CONFIG.rows,
      });
      reel.x = column * REEL_CONFIG.cellWidth;
      this.reels.push(reel);
      this.addChild(reel);
    }
  }

  private buildResult(): Texture[][] {
    const winning = this.textures[0]!;
    return Array.from({ length: REEL_CONFIG.columns }, (_, column) =>
      Array.from({ length: REEL_CONFIG.rows }, (_, row) => (
        row === 1 ? winning : this.textures[(column + row + this.spinCount) % this.textures.length]!
      )),
    );
  }

  private drawReelWindow(): void {
    const lineLayer = new Graphics();
    for (let column = 1; column < REEL_CONFIG.columns; column += 1) {
      const x = column * REEL_CONFIG.cellWidth - 60;
      lineLayer.moveTo(x, -16).lineTo(x, REEL_CONFIG.height - 17);
    }
    lineLayer.stroke({ width: 5, color: 0xff1d20, alpha: 0.92 });
    lineLayer.filters = [];
    this.addChild(lineLayer);

    gsap.to(lineLayer, { alpha: 0.72, duration: 0.5, repeat: -1, yoyo: true });
  }
}
