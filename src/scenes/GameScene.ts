import { Container } from "pixi.js";
import { gsap } from "gsap";
import type { GameAssets } from "../assets/manifest";
import { GAME_HEIGHT, GAME_WIDTH, UI_POSITIONS } from "../constants/layout";
import { AudioController } from "../core/AudioController";
import { GameState } from "../core/GameState";
import { CharacterActor } from "../components/CharacterActor";
import { HUD } from "../components/HUD";
import { SlotMachine } from "../components/SlotMachine";
import { SpinButton } from "../components/SpinButton";
import { WinPopup } from "../components/WinPopup";
import { Backdrop } from "../components/Backdrop";

export class GameScene extends Container {
  private readonly state = new GameState();
  private readonly audio = new AudioController();
  private readonly machine: SlotMachine;
  private readonly button: SpinButton;
  private readonly hud: HUD;
  private readonly winPopup: WinPopup;
  private readonly character: CharacterActor;
  private winSequenceIndex = 0;
  private readonly winSequence: Array<import("../core/GameState").WinType> = ["big", "mega", "superMega", "total"];

  constructor(assets: GameAssets) {
    super();
    this.addChild(new Backdrop(assets.psd));
    this.machine = new SlotMachine(assets.symbols);
    this.hud = new HUD(assets.psd, this.state);
    this.winPopup = new WinPopup(assets.coins, assets.winAnimations);
    this.character = new CharacterActor(assets.characterIdle, assets.characterWin);
    this.button = new SpinButton(assets.psd.spinButton);
    this.button.position.set(UI_POSITIONS.spin.x, UI_POSITIONS.spin.y);
    this.addChild(this.machine, this.character, this.hud, this.button, this.winPopup);
    this.state.mode = "idle";
    this.bindEvents();
    this.onResize(window.innerWidth, window.innerHeight);
  }

  update(deltaSeconds: number): void {
    this.machine.update(deltaSeconds);
  }

  onResize(width: number, height: number): void {
    const scale = Math.min(width / GAME_WIDTH, height / GAME_HEIGHT);
    this.scale.set(scale);
    this.position.set(
      Math.round((width - GAME_WIDTH * scale) / 2),
      Math.round((height - GAME_HEIGHT * scale) / 2),
    );
  }

  renderDebug(): string {
    return JSON.stringify({
      mode: this.state.mode,
      balance: this.state.balance,
      win: this.state.win,
      bet: this.state.bet,
      machine: this.machine.toDebugState(),
      spinEnabled: this.button.isEnabled,
      coordinates: "origin top-left, x right, y down, logical 1922x1082",
    });
  }

  private bindEvents(): void {
    this.button.events.on("spin", () => {
      this.audio.tick(260, 0.08);
      void this.machine.spin();
    });
    this.machine.events.on("spinStarted", () => {
      this.state.startSpin();
      this.hud.refresh();
      this.button.setEnabled(false);
      gsap.to(this.button, { rotation: 0.08, duration: 0.12, yoyo: true, repeat: 3 });
    });
    this.machine.events.on("spinComplete", ({ amount }) => {
      this.state.applyWin(amount);
      this.hud.refresh();
      this.audio.win();
      this.character.playWin();
      void this.playWinFlow(amount);
    });
  }

  private async playWinFlow(amount: number): Promise<void> {
    // Show one win animation from the sequence per spin
    const winType = this.winSequence[this.winSequenceIndex % this.winSequence.length];
    await this.winPopup.show(amount, winType);
    this.winPopup.hide();
    this.state.finishWin();
    this.winSequenceIndex += 1;
    this.button.setEnabled(true);
    this.character.playIdle();
  }
}
