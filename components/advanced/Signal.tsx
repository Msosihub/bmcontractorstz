"use client";

import { useEffect, useRef } from "react";

export function Signal() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const signal = ref.current;
    if (!signal || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => {
      signal.dataset.playing = String(visible && document.visibilityState === "visible");
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.28 });
    observer.observe(signal);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <svg ref={ref} className="adv-signal" viewBox="0 0 520 258" aria-hidden="true" focusable="false">
      <path className="adv-signal-blueprint" d="M44 196h431M70 196v-97l108-63 95 64v96M85 184v-75l94-53 81 53v75m-174-46h174m-82-81v126m96-84h172v97m-156-65h140m-140 31h140m-78-62v95" />
      <path className="adv-signal-zone" d="M306 103h111v78H306z" />
      <path className="adv-signal-wire" d="M107 112h90v42h98v-46h98" />
      <path className="adv-signal-run" pathLength="100" d="M107 112h90v42h98v-46h98" />
      <circle className="adv-signal-first" cx="107" cy="112" r="5" />
      <circle className="adv-signal-mid" cx="295" cy="154" r="5" />
      <circle className="adv-signal-last" cx="393" cy="108" r="5" />
    </svg>
  );
}
