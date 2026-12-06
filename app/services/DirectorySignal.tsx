"use client";

import { useEffect, useRef } from "react";

const routes = [
  { d: "M175 344H293Q309 344 309 328V211Q309 196 324 196H510", x: 510, y: 196, tone: "gold" },
  { d: "M175 344H389Q405 344 405 328V280Q405 265 421 265H585", x: 585, y: 265, tone: "teal" },
  { d: "M175 344H274Q290 344 290 360V391Q290 407 307 407H506", x: 506, y: 407, tone: "silver" },
] as const;

export function DirectorySignal() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const graphic = root.current;
    if (!graphic || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let inView = false;
    let completed = false;

    const sync = () => {
      if (completed || motion.matches || connection?.saveData) {
        graphic.dataset.motion = "static";
        return;
      }
      if (inView && !document.hidden) {
        graphic.dataset.motion = "playing";
      } else if (graphic.dataset.motion === "playing") {
        graphic.dataset.motion = "paused";
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      sync();
    }, { threshold: 0.15 });
    const finish = (event: AnimationEvent) => {
      if (event.animationName === "sdir-signal-flow" && event.target === graphic.querySelector(".sdir-signal-pulse-last")) {
        completed = true;
        sync();
      }
    };
    observer.observe(graphic);
    graphic.addEventListener("animationend", finish);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      graphic.removeEventListener("animationend", finish);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      graphic.dataset.motion = "static";
    };
  }, []);

  return (
    <svg ref={root} viewBox="0 0 640 500" preserveAspectRatio="none" className="sdir-signal" aria-hidden="true" focusable="false" data-motion="static">
      {routes.map(({ d, x, y, tone }, index) => (
        <g key={tone} data-trace={tone}>
          <path d={d} className="sdir-signal-shadow" />
          <path d={d} className="sdir-signal-track" />
          <path d={d} pathLength={100} className={"sdir-signal-pulse" + (index === routes.length - 1 ? " sdir-signal-pulse-last" : "")} />
          <circle cx={x} cy={y} r="11" className="sdir-signal-halo" />
          <circle cx={x} cy={y} r="3" className="sdir-signal-point" />
        </g>
      ))}
      <circle cx="175" cy="344" r="13" className="sdir-signal-origin" />
      <circle cx="175" cy="344" r="4" className="sdir-signal-point" />
    </svg>
  );
}
