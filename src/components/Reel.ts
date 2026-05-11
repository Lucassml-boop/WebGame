import { Container, Graphics, Sprite, Texture } from "pixi.js";
import { gsap } from "gsap";
import { randomBetween } from "../utils/format";

type ReelOptions = {
  width: number;
  height: number;
  cellHeight: number;
  rows: number;
};

export class Reel extends Container {
  readonly sprites: Sprite[] = [];
  speed = 0;
  private readonly baseScales = new Map<Sprite, number>();
  private readonly visibleCount: number;
  private stopTween?: gsap.core.Tween;

  constructor(private readonly textures: Texture[], private readonly options: ReelOptions) {
    super();
    this.visibleCount = options.rows + 2;
    this.createMask();
    this.createSymbols();
  }

  spin(): void {
    this.stopTween?.kill();
    this.speed = randomBetween(2850, 3450);
    this.sprites.forEach((sprite) => {
      sprite.alpha = 1;
      sprite.tint = 0xffffff;
    });
  }

  stop(finalTextures: Texture[], duration: number): Promise<void> {
    this.stopTween?.kill();
    return new Promise((resolve) => {
      this.stopTween = gsap.to(this, {
        speed: 0,
        duration,
        ease: "power3.out",
        onComplete: () => {
          this.snap(finalTextures);
          resolve();
        },
      });
    });
  }

  update(deltaSeconds: number): void {
    if (this.speed <= 0) return;
    const travel = this.speed * deltaSeconds;
    const limit = this.options.height + this.options.cellHeight;
    this.sprites.forEach((sprite) => {
      sprite.y += travel;
      if (sprite.y > limit) {
        sprite.y -= this.visibleCount * this.options.cellHeight;
        this.setTexture(sprite, this.randomTexture());
      }
    });
  }

  highlightRows(rows: number[]): void {
    rows.forEach((row) => {
      const sprite = this.sprites[row + 1];
      if (!sprite) return;
      const scale = this.baseScales.get(sprite) ?? sprite.scale.x;
      sprite.tint = 0xfff2a1;
      gsap.to(sprite.scale, {
        x: scale * 1.12,
        y: scale * 1.12,
        duration: 0.42,
        repeat: 5,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }

  private createMask(): void {
    const mask = new Graphics()
      .rect(-60, 12, this.options.width + 60, this.options.height - 24)
      .fill(0xffffff);
    this.addChild(mask);
    this.mask = mask;
  }

  private createSymbols(): void {
    for (let index = 0; index < this.visibleCount; index += 1) {
      const sprite = new Sprite(this.randomTexture());
      sprite.anchor.set(0.5);
      sprite.x = this.options.width / 2 - 60;
      sprite.y = (index - 1) * this.options.cellHeight + this.options.cellHeight / 2 - 18;
      this.fitSprite(sprite);
      this.sprites.push(sprite);
      this.addChild(sprite);
    }
  }

  private snap(finalTextures: Texture[]): void {
    this.sprites
      .sort((a, b) => a.y - b.y)
      .forEach((sprite, index) => {
        sprite.y = (index - 1) * this.options.cellHeight + this.options.cellHeight / 2 - 18;
        this.setTexture(sprite, index > 0 && index <= finalTextures.length
          ? finalTextures[index - 1]!
          : this.randomTexture());
      });
  }

  private setTexture(sprite: Sprite, texture: Texture): void {
    sprite.texture = texture;
    this.fitSprite(sprite);
  }

  private fitSprite(sprite: Sprite): void {
    const maxWidth = this.options.width * 0.78;
    const maxHeight = this.options.cellHeight * 0.78;
    const scale = Math.min(maxWidth / sprite.texture.width, maxHeight / sprite.texture.height);
    sprite.scale.set(scale);
    this.baseScales.set(sprite, scale);
  }

  private randomTexture(): Texture {
    return this.textures[Math.floor(Math.random() * this.textures.length)]!;
  }
}
