import { AnimatedSprite, Container, Texture } from "pixi.js";
import { UI_POSITIONS } from "../constants/layout";

export class CharacterActor extends Container {
  private readonly sprite: AnimatedSprite;

  constructor(private readonly idle: Texture[], private readonly win: Texture[]) {
    super();
    this.sprite = new AnimatedSprite(idle);
    this.sprite.anchor.set(0.5, 1);
    this.sprite.position.set(UI_POSITIONS.character.x, UI_POSITIONS.character.y + 250);
    this.sprite.scale.set(0.92);
    this.sprite.animationSpeed = 0.34;
    this.sprite.play();
    this.addChild(this.sprite);
  }

  playIdle(): void {
    this.play(this.idle, 0.34, true);
  }

  playWin(): void {
    this.play(this.win.length > 0 ? this.win : this.idle, 0.42, false);
  }

  private play(textures: Texture[], speed: number, loop: boolean): void {
    this.sprite.textures = textures;
    this.sprite.animationSpeed = speed;
    this.sprite.loop = loop;
    this.sprite.gotoAndPlay(0);
  }
}
