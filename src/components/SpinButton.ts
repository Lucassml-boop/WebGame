import { Circle, Container, Sprite, Texture } from "pixi.js";
import { gsap } from "gsap";
import { EventBus } from "../core/EventBus";

type ButtonEvents = { spin: undefined };

export class SpinButton extends Container {
  readonly events = new EventBus<ButtonEvents>();
  private readonly sprite: Sprite;
  private enabled = true;
  private pulseTween?: gsap.core.Tween;

  constructor(texture: Texture) {
    super();
    this.eventMode = "static";
    this.cursor = "pointer";
    this.hitArea = new Circle(0, 0, 88);
    this.sprite = new Sprite(texture);
    this.sprite.anchor.set(0.5);
    this.addChild(this.sprite);
    this.bind();
    this.startPulse();
  }

  get isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(value: boolean): void {
    this.enabled = value;
    this.alpha = value ? 1 : 0.55;
    this.cursor = value ? "pointer" : "default";
    if (value) this.startPulse();
    else this.pulseTween?.pause();
  }

  private bind(): void {
    this.on("pointertap", () => {
      if (!this.enabled) return;
      gsap.fromTo(this.scale, { x: 0.92, y: 0.92 }, { x: 1, y: 1, duration: 0.2 });
      this.events.emit("spin", undefined);
    });
    this.on("pointerover", () => this.enabled && gsap.to(this.scale, { x: 1.05, y: 1.05, duration: 0.16 }));
    this.on("pointerout", () => this.enabled && gsap.to(this.scale, { x: 1, y: 1, duration: 0.16 }));
  }

  private startPulse(): void {
    this.pulseTween?.kill();
    this.pulseTween = gsap.to(this.scale, {
      x: 1.035,
      y: 1.035,
      duration: 0.75,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
}
