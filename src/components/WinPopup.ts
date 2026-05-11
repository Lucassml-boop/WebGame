import { AnimatedSprite, Container, Graphics, Text, Texture } from "pixi.js";
import { gsap } from "gsap";
import { GAME_HEIGHT, GAME_WIDTH } from "../constants/layout";
import { formatCurrency, randomBetween, wait } from "../utils/format";
import type { WinType } from "../core/GameState";

export class WinPopup extends Container {
  private static currentInstance?: WinPopup;
  private readonly overlay = new Graphics();
  private readonly panel = new Graphics();
  private readonly title: Text;
  private readonly value: Text;
  private readonly coins: AnimatedSprite[] = [];
  private winAnimation?: AnimatedSprite;
  private winAnimations: Record<WinType, Texture[]> = {
    big: [],
    mega: [],
    superMega: [],
    total: [],
  };

  constructor(coinTextures: Texture[], winAnimTextures: Record<WinType, Texture[]>) {
    super();
    if (WinPopup.currentInstance && WinPopup.currentInstance !== this) {
      try {
        WinPopup.currentInstance.parent?.removeChild(WinPopup.currentInstance);
        WinPopup.currentInstance.destroy({ children: true });
      } catch (e) {
        // ignore
      }
    }
    WinPopup.currentInstance = this;
    this.winAnimations = winAnimTextures;
    this.visible = false;
    this.alpha = 0;
    this.overlay.rect(0, 0, GAME_WIDTH, GAME_HEIGHT).fill({ color: 0x000000, alpha: 0.68 });
    this.panel.roundRect(-330, -98, 660, 196, 38).fill(0x111111).stroke({ color: 0xffffff, width: 10 });
    this.panel.position.set(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 5);
    this.panel.visible = false;
    this.title = this.createTitle();
    this.value = this.createValue();
    this.createCoins(coinTextures);
    this.createWinAnimation();
    this.addChild(this.overlay);
    if (this.winAnimation) {
      this.addChild(this.winAnimation);
    }
    this.addChild(...this.coins);
  }

  async show(amount: number, winType: WinType = "big"): Promise<void> {
    this.visible = true;
    this.alpha = 1;
    this.title.visible = false;
    this.value.text = formatCurrency(0);
    this.value.visible = true;
    this.randomizeCoins();
    this.playWinAnimation(winType);
    this.updateTitleForWinType(winType);
    gsap.fromTo(this.overlay, { alpha: 0 }, { alpha: 1, duration: 0.25 });
    gsap.fromTo(this.panel.scale, { x: 0.55, y: 0.55 }, { x: 1, y: 1, duration: 0.45, ease: "back.out(1.8)" });
    const counter = { amount: 0 };
    gsap.to(counter, {
      amount,
      duration: 1.35,
      ease: "power2.out",
      onUpdate: () => {
        this.value.text = formatCurrency(counter.amount);
      },
    });
    await wait(2.9);
  }

  async showSequence(winTypes: WinType[]): Promise<void> {
    const amount = 50000;
    for (const winType of winTypes) {
      this.visible = true;
      this.alpha = 1;
      this.title.visible = false;
      this.value.text = formatCurrency(0);
      this.value.visible = true;
      this.randomizeCoins();
      this.playWinAnimation(winType);
      this.updateTitleForWinType(winType);
      gsap.fromTo(this.overlay, { alpha: 0 }, { alpha: 1, duration: 0.25 });
      gsap.fromTo(this.panel.scale, { x: 0.55, y: 0.55 }, { x: 1, y: 1, duration: 0.45, ease: "back.out(1.8)" });
      const counter = { amount: 0 };
      gsap.to(counter, {
        amount,
        duration: 1.35,
        ease: "power2.out",
        onUpdate: () => {
          this.value.text = formatCurrency(counter.amount);
        },
      });
      await wait(2.9);
      this.hide();
      await wait(0.5);
    }
  }

  hide(): void {
    gsap.to(this, {
      alpha: 0,
      duration: 0.28,
      onComplete: () => {
        this.visible = false;
      },
    });
  }

  private createTitle(): Text {
    const text = new Text({
      text: "BIG WIN",
      style: {
        fill: 0x1aff20,
        fontFamily: "Grobold",
        fontSize: 86,
        stroke: { color: 0xffffff, width: 8 },
        dropShadow: { color: 0x44ff00, blur: 18, distance: 0, alpha: 1 },
      },
    });
    text.anchor.set(0.5);
    text.position.set(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 170);
    text.visible = false;
    return text;
  }

  private createWinAnimation(): void {
    if (this.winAnimations.big && this.winAnimations.big.length > 0) {
      this.winAnimation = new AnimatedSprite(this.winAnimations.big);
      this.winAnimation.anchor.set(0.5);
      this.winAnimation.scale.set(1.2);
      this.winAnimation.position.set(GAME_WIDTH / 2, GAME_HEIGHT / 2);
      this.winAnimation.animationSpeed = 0.3;
      this.winAnimation.visible = false;
    }
  }

  private updateTitleForWinType(winType: WinType): void {
    const titles: Record<WinType, string> = {
      big: "BIG WIN",
      mega: "MEGA WIN",
      superMega: "SUPER MEGA WIN",
      total: "TOTAL WIN",
    };
    this.title.text = titles[winType];
  }

  private playWinAnimation(winType: WinType): void {
    if (!this.winAnimation) return;
    const textures = this.winAnimations[winType];
    if (textures && textures.length > 0) {
      this.winAnimation.textures = textures;
      this.winAnimation.gotoAndPlay(0);
      this.winAnimation.visible = true;
    }
  }

  private createValue(): Text {
    const text = new Text({
      text: "$ 0",
      style: {
        fill: 0xffb000,
        fontFamily: "Grobold",
        fontSize: 86,
        stroke: { color: 0xffffff, width: 9 },
        dropShadow: { color: 0x000000, blur: 5, distance: 5, alpha: 0.9 },
      },
    });
    text.anchor.set(0.5);
    text.position.set(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    text.visible = false;
    return text;
  }

  private createCoins(textures: Texture[]): void {
    for (let index = 0; index < 18; index += 1) {
      const coin = new AnimatedSprite(textures);
      coin.anchor.set(0.5);
      coin.scale.set(randomBetween(0.35, 0.68));
      coin.animationSpeed = randomBetween(0.38, 0.72);
      coin.play();
      this.coins.push(coin);
    }
  }

  private randomizeCoins(): void {
    this.coins.forEach((coin) => {
      coin.position.set(randomBetween(500, 1420), randomBetween(245, 850));
      gsap.fromTo(coin, { alpha: 0, y: coin.y - 120 }, { alpha: 1, y: coin.y, duration: randomBetween(0.5, 1.1) });
    });
  }
}
