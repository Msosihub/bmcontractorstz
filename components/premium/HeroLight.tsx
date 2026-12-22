"use client";

import { useEffect, useRef } from "react";
import "./hero-light.css";

/** Decorative only. All content, imagery and links remain server rendered. */
export function HeroLight({ lang, variant = "default" }: { lang: "en" | "sw"; variant?: "default" | "hospitality" }) {
  const heroSelector = variant === "hospitality" ? ".ht-hero" : ".bm-hero";
  const helpId = variant === "hospitality" ? "ht-hero-motion-help" : "bm-hero-motion-help";
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const hero = canvas.closest(heroSelector);
    let cancelled = false,
      paused = false,
      pending = false,
      dispose: (() => void) | undefined,
      cancelStart: (() => void) | undefined;

    const start = async () => {
      cancelStart = undefined;
      try {
        if (cancelled || motion.matches) return;
        const { mountHeroLight } = await import("./hero-light");
        if (cancelled || motion.matches) return;
        canvas.dataset.motionState = "initializing";
        dispose = mountHeroLight(
          canvas,
          variant === "hospitality"
            ? { hero, protectedSelector: ".ht-hero-copy h1,.ht-hero-copy > p,.ht-actions a" }
            : undefined,
        );
        if (paused)
          canvas.dispatchEvent(new CustomEvent("bm:hero-pause", { detail: true }));
      } catch {
        if (!cancelled) canvas.dataset.motionState = "static";
      } finally {
        pending = false;
      }
    };

    const schedule = () => {
      // Once mounted, the renderer handles changes to motion preferences itself.
      if (cancelled || dispose || pending || motion.matches) return;
      pending = true;
      canvas.dataset.motionState = "scheduled";
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(start, { timeout: 1800 });
        cancelStart = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(start, 0);
        cancelStart = () => window.clearTimeout(id);
      }
    };
    const restore = () => {
      // A restored WebGL context needs fresh shaders, buffers and observers.
      dispose?.();
      dispose = undefined;
      schedule();
    };
    const image = hero?.querySelector<HTMLImageElement>("picture img");
    if (image?.decode) image.decode().then(schedule, schedule);
    else schedule();
    motion.addEventListener("change", schedule);
    canvas.addEventListener("webglcontextrestored", restore);
    const pauseShortcut = (event: KeyboardEvent) => {
      if (
        !event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.code !== "KeyP"
      )
        return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input,textarea,select,[contenteditable=true]")
      )
        return;
      event.preventDefault();
      if (event.repeat) return;
      paused = !paused;
      canvas.dispatchEvent(
        new CustomEvent("bm:hero-pause", { detail: paused }),
      );
    };
    window.addEventListener("keydown", pauseShortcut);
    return () => {
      cancelled = true;
      cancelStart?.();
      motion.removeEventListener("change", schedule);
      canvas.removeEventListener("webglcontextrestored", restore);
      dispose?.();
      window.removeEventListener("keydown", pauseShortcut);
    };
  }, [variant, heroSelector]);
  return (
    <>
      <div className="bm-hero-light" aria-hidden="true">
        <svg
          className="bm-hero-light-static"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="bm-light-metal" x1="0" x2="1" y1="0" y2=".5">
              <stop stopColor="#267d78" />
              <stop offset=".3" stopColor="#b99663" />
              <stop offset=".58" stopColor="#f3debb" />
              <stop offset=".75" stopColor="#8e683c" />
              <stop offset="1" stopColor="#214b59" />
            </linearGradient>
          </defs>
          <path
            d="M1200 -80 C930 170 1500 390 1250 640 S1260 930 1530 1040 L1630 1020 C1310 800 1390 800 1410 620 S1140 220 1350 -70Z"
            fill="url(#bm-light-metal)"
            opacity=".56"
          />
          <path
            d="M1350 -90 C1120 220 1570 390 1410 740"
            fill="none"
            stroke="#79b7b5"
            strokeWidth="3"
            opacity=".35"
          />
        </svg>
        <canvas
          ref={ref}
          className="bm-hero-light-canvas"
          data-motion-state="static"
        />
      </div>
      <span id={helpId} className="bm-hero-motion-help">
        {lang === "sw"
          ? "Bonyeza Alt+P kusitisha au kuendeleza mwendo wa mwanga."
          : "Press Alt+P to pause or resume the light animation."}
      </span>
    </>
  );
}
