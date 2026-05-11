import { Container, Sprite, Text, TextStyle } from "pixi.js";
import type { PsdUiAssets } from "../assets/manifest";
import { UI_POSITIONS } from "../constants/layout";
import type { GameState } from "../core/GameState";
import { formatCurrency } from "../utils/format";

export class HUD extends Container {
  private readonly balanceText: Text;
  private readonly winText: Text;
  private readonly betText: Text;

  constructor(private readonly assets: PsdUiAssets, private readonly state?: GameState) {
    super();
    const hud = new Sprite(this.assets.hud);
    hud.position.set(465, 933);
    this.addChild(hud);

    const valueStyle = new TextStyle({
      fontFamily: "Grobold",
      fontSize: 28,
      fill: 0x1aff20,
      stroke: {
        color: 0xffffff,
        width: 5,
      },
      dropShadow: {
        color: 0x0d5f12,
        blur: 2,
        distance: 2,
        alpha: 0.9,
      },
    });

    this.balanceText = new Text(formatCurrency(state?.balance ?? 0), valueStyle);
    this.balanceText.anchor.set(0.5, 0.5);
    this.balanceText.position.set(UI_POSITIONS.balance.x, UI_POSITIONS.balance.y - 6);

    this.winText = new Text(formatCurrency(state?.win ?? 0), valueStyle);
    this.winText.anchor.set(0.5, 0.5);
    this.winText.position.set(UI_POSITIONS.win.x, UI_POSITIONS.win.y - 6);

    this.betText = new Text(formatCurrency(state?.bet ?? 0), valueStyle);
    this.betText.anchor.set(0.5, 0.5);
    this.betText.position.set(UI_POSITIONS.bet.x - 18, UI_POSITIONS.bet.y - 6);

    this.addChild(this.balanceText, this.winText, this.betText);
  }

  refresh(): void {
    if (!this.state) return;
    this.balanceText.text = formatCurrency(this.state.balance);
    this.winText.text = formatCurrency(this.state.win);
    this.betText.text = formatCurrency(this.state.bet);
  }
}
