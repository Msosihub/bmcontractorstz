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
    });
    observer.observe(signal);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <svg ref={ref} className="adv-signal" viewBox="0 0 660 610" aria-hidden="true" focusable="false">
      <path className="adv-signal-blueprint" d="M65 451h42V217h62m381 58h56v151h-52M71 451h524M165 131h330m-330 0v265m330-265v265" />
      <path className="adv-signal-blueprint" d="M41 186v-24h24m24 24v-24H65m-24 48v24h24m24-24v24H65m500 183h56v44h-56z" />
      <path className="adv-signal-zone" d="M565 417h56v44h-56z" />
      <path className="adv-signal-wire" d="M64 198h46v71h92v228h347v-58h44" />
      <path className="adv-signal-run" pathLength="100" d="M64 198h46v71h92v228h347v-58h44" />
      <circle className="adv-signal-first" cx="64" cy="198" r="5" />
      <circle className="adv-signal-mid" cx="330" cy="497" r="4" />
      <circle className="adv-signal-last" cx="593" cy="439" r="5" />
      <circle className="adv-signal-blueprint" cx="64" cy="198" r="14" />
      <path className="adv-signal-blueprint" d="M58 196h12m-11 4h10" />
    </svg>
  );
}
