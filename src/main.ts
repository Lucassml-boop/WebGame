import { Application } from "pixi.js";
import "./style.css";
import { loadGameAssets } from "./assets/manifest";
import { LoadingScreen } from "./ui/LoadingScreen";
import { GameScene } from "./scenes/GameScene";

const bootstrap = async (): Promise<void> => {
  const host = document.querySelector<HTMLDivElement>("#app");
  if (!host) throw new Error("Missing #app host");

  const loader = new LoadingScreen();
  loader.setProgress(0.2);
  const app = new Application();
  await app.init({
    antialias: true,
    backgroundAlpha: 0,
    resolution: Math.min(window.devicePixelRatio, 2),
    autoDensity: true,
    resizeTo: window,
  });
  host.appendChild(app.canvas);

  loader.setProgress(0.55);
  const assets = await loadGameAssets();
  const scene = new GameScene(assets);
  app.stage.addChild(scene);
  loader.setProgress(1);
  loader.destroy();

  app.ticker.add((ticker) => scene.update(ticker.deltaMS / 1000));
  window.addEventListener("resize", () => scene.onResize(window.innerWidth, window.innerHeight));
  window.render_game_to_text = () => scene.renderDebug();
  window.advanceTime = (ms: number) => scene.update(ms / 1000);
};

void bootstrap();
