import { Container, Sprite } from "pixi.js";
import type { PsdUiAssets } from "../assets/manifest";
import { GAME_HEIGHT, GAME_WIDTH } from "../constants/layout";

export class Backdrop extends Container {
  constructor(private readonly assets: PsdUiAssets) {
    super();
    this.addChild(this.createBackground(), this.createMachineFrame(), this.createGameLogo());
  }

  private createBackground(): Sprite {
    const sprite = new Sprite(this.assets.background);
    sprite.width = GAME_WIDTH;
    sprite.height = GAME_HEIGHT;
    return sprite;
  }

  private createMachineFrame(): Sprite {
    const frame = new Sprite(this.assets.machineFrame);
    frame.position.set(294, 3);
    return frame;
  }

  private createGameLogo(): Sprite {
    const logo = new Sprite(this.assets.gameLogo);
    logo.anchor.set(0.5);
    logo.position.set(960, 70);
    return logo;
  }
}
