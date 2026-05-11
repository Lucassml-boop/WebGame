import { Assets, Texture } from "pixi.js";
import { SYMBOL_KEYS } from "../constants/game";
import { sortedAssetUrls } from "../utils/frameSort";
import psdBackgroundUrl from "./generated/psd/BACKGROUND.psd.png?url";
import psdMachineFrameUrl from "./generated/psd/crops/side-frame.png?url";
import psdSpinButtonUrl from "./generated/psd/crops/spin-button.png?url";
import psdHudUrl from "./generated/psd/crops/win-balance-bet.png?url";
import psdGameLogoUrl from "./generated/psd/crops/game-logo.png?url";
import idle00 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_00.png?url";
import idle04 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_04.png?url";
import idle08 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_08.png?url";
import idle12 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_12.png?url";
import idle16 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_16.png?url";
import idle20 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_20.png?url";
import idle24 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_24.png?url";
import idle28 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_28.png?url";
import idle32 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_32.png?url";
import idle36 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_36.png?url";
import idle40 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_40.png?url";
import idle44 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_44.png?url";
import idle48 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_48.png?url";
import idle52 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_52.png?url";
import idle56 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_56.png?url";
import idle60 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Idle/Fox-Idle_60.png?url";
import win00 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_00.png?url";
import win04 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_04.png?url";
import win08 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_08.png?url";
import win12 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_12.png?url";
import win16 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_16.png?url";
import win20 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_20.png?url";
import win24 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_24.png?url";
import win28 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_28.png?url";
import win32 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_32.png?url";
import win36 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_36.png?url";
import win40 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_40.png?url";
import win44 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_44.png?url";
import win48 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_48.png?url";
import win52 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_52.png?url";
import win56 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_56.png?url";
import win60 from "../../BANK ROBERRY SLOT/animation/_Sequences/Character/Win/Win_60.png?url";

const symbolModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Objects/*/*_00.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const coinModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Coins/Golden_coin_1/*.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const bigWinModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Wins/Big_Win/*.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const megaWinModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Wins/Mega_Win/*.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const superMegaWinModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Wins/Super_MEga_Win/*.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const totalWinModules = import.meta.glob(
  "../../BANK ROBERRY SLOT/animation/_Sequences/Wins/Total_Win/*.png",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const idleUrls = [
  idle00, idle04, idle08, idle12, idle16, idle20, idle24, idle28,
  idle32, idle36, idle40, idle44, idle48, idle52, idle56, idle60,
];

const winUrls = [
  win00, win04, win08, win12, win16, win20, win24, win28,
  win32, win36, win40, win44, win48, win52, win56, win60,
];

export type SymbolAsset = { key: string; texture: Texture };

export type PsdUiAssets = {
  background: Texture;
  machineFrame: Texture;
  spinButton: Texture;
  hud: Texture;
  gameLogo: Texture;
};

export type GameAssets = {
  psd: PsdUiAssets;
  symbols: SymbolAsset[];
  characterIdle: Texture[];
  characterWin: Texture[];
  coins: Texture[];
  winAnimations: {
    big: Texture[];
    mega: Texture[];
    superMega: Texture[];
    total: Texture[];
  };
};

const urlForSymbol = (key: string): string => {
  const entry = Object.entries(symbolModules).find(([path]) => path.includes(`/${key}/`));
  if (!entry) throw new Error(`Missing symbol asset: ${key}`);
  return entry[1];
};

export const loadGameAssets = async (): Promise<GameAssets> => {
  const symbolUrls = SYMBOL_KEYS.map(urlForSymbol);
  const coinUrls = sortedAssetUrls(coinModules);
  const bigWinUrls: string[] = sortedAssetUrls(bigWinModules);
  const megaWinUrls: string[] = sortedAssetUrls(megaWinModules);
  const superMegaWinUrls: string[] = sortedAssetUrls(superMegaWinModules);
  const totalWinUrls: string[] = sortedAssetUrls(totalWinModules);
  const psdUrls = [
    psdBackgroundUrl, psdMachineFrameUrl, psdSpinButtonUrl,
    psdHudUrl, psdGameLogoUrl,
  ];
  const urls = [...psdUrls, ...symbolUrls, ...idleUrls, ...winUrls, ...coinUrls, ...bigWinUrls, ...megaWinUrls, ...superMegaWinUrls, ...totalWinUrls];
  await Assets.load(urls);

  return {
    psd: {
      background: Texture.from(psdBackgroundUrl),
      machineFrame: Texture.from(psdMachineFrameUrl),
      spinButton: Texture.from(psdSpinButtonUrl),
      hud: Texture.from(psdHudUrl),
      gameLogo: Texture.from(psdGameLogoUrl),
    },
    symbols: SYMBOL_KEYS.map((key, index) => ({ key, texture: Texture.from(symbolUrls[index]!) })),
    characterIdle: idleUrls.map((url) => Texture.from(url)),
    characterWin: winUrls.map((url) => Texture.from(url)),
    coins: coinUrls.map((url) => Texture.from(url)),
    winAnimations: {
      big: bigWinUrls.map((url) => Texture.from(url)),
      mega: megaWinUrls.map((url) => Texture.from(url)),
      superMega: superMegaWinUrls.map((url) => Texture.from(url)),
      total: totalWinUrls.map((url) => Texture.from(url)),
    },
  };
};
