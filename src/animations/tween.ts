import { gsap } from "gsap";

export const pulse = (target: gsap.TweenTarget, scale: number, duration = 0.55): gsap.core.Tween =>
  gsap.to(target, {
    pixi: undefined,
    duration,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    scale,
  });

export const popIn = (target: gsap.TweenTarget): gsap.core.Timeline =>
  gsap.timeline().fromTo(
    target,
    { alpha: 0, scale: 0.55 },
    { alpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" },
  );
