"use client";
import { useEffect, useRef } from "react";
/** One bounded 3.6s documentation sequence. Essential labels are always server-rendered. */
export function VisitTrace({lang}:{lang:"en"|"sw"}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current;if(!el)return;const reduced=matchMedia("(prefers-reduced-motion: reduce)");let visible=false,started=false;
    const update=()=>{if(reduced.matches){el.dataset.motion="static";return;}if(!started&&visible&&!document.hidden){started=true;el.dataset.motion="once";}el.style.setProperty("--mt-play",visible&&!document.hidden?"running":"paused");el.dataset.paused=String(!visible||document.hidden);};
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();},{threshold:.3});observer.observe(el);document.addEventListener("visibilitychange",update);reduced.addEventListener("change",update);return()=>{observer.disconnect();document.removeEventListener("visibilitychange",update);reduced.removeEventListener("change",update);};
  },[]);
  return <div className="mt-visit-trace" ref={ref} data-motion="static"><div aria-hidden="true" className="mt-trace-line"><span/><span/><span/></div><ol>{(lang==="sw"?["Tambua kifaa","Kagua na hudumia","Rekodi hatua"]:["Identify equipment","Inspect & service","Record next steps"]).map((label,i)=><li key={label}><span aria-hidden="true">0{i+1}</span>{label}</li>)}</ol></div>;
}
