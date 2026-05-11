import { BET_VALUE, INITIAL_BALANCE, INITIAL_WIN } from "../constants/game";

export type MachineMode = "loading" | "idle" | "spinning" | "win";
export type WinType = "big" | "mega" | "superMega" | "total";

export class GameState {
  mode: MachineMode = "loading";
  balance = INITIAL_BALANCE;
  win = INITIAL_WIN;
  bet = BET_VALUE;
  lastWin = 0;
  winType: WinType = "big";

  startSpin(): void {
    this.mode = "spinning";
    this.balance = Math.max(0, this.balance - this.bet);
    this.win = 0;
  }

  applyWin(amount: number): void {
    this.mode = amount > 0 ? "win" : "idle";
    this.lastWin = amount;
    this.win = amount;
    this.balance += amount;
    // Determine win type based on amount
    if (amount >= 75000) {
      this.winType = "total";
    } else if (amount >= 50000) {
      this.winType = "superMega";
    } else if (amount >= 30000) {
      this.winType = "mega";
    } else {
      this.winType = "big";
    }
  }

  finishWin(): void {
    this.mode = "idle";
  }
}
