"use client";
import { useEffect, useRef, useState } from "react";

type Feedback = { likes: number; dislikes: number; selected: number };
export function ProjectFeedback({ project, lang, saved }: { project: number; lang: "en" | "sw"; saved: boolean }) {
  const [data, setData] = useState<Feedback | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(saved ? (lang === "sw" ? "Maoni yako yamehifadhiwa." : "Your feedback is saved.") : "");
  const lock = useRef(false);
  const sw = lang === "sw";
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/project-feedback?project=${project}`, { signal: controller.signal, cache: "no-store" })
      .then(async r => { if (!r.ok) throw Error(); return r.json(); })
      .then(setData).catch(() => { if (!controller.signal.aborted) setMessage(sw ? "Maoni hayapatikani kwa sasa." : "Feedback is temporarily unavailable."); });
    return () => controller.abort();
  }, [project, sw]);
  async function vote(choice: number) {
    if (lock.current) return;
    if (!data) { setMessage(sw ? "Pakia ukurasa upya ili kuangalia maoni." : "Please refresh the page to check feedback availability."); return; }
    lock.current = true; setBusy(true);
    try {
      const r = await fetch("/api/project-feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ project, choice, lang }) });
      if (!r.ok) {
        if (r.status === 429) { setMessage(sw ? "Subiri kidogo kabla ya kubadilisha maoni." : "Please wait a moment before changing your feedback."); return; }
        throw Error();
      }
      setData(await r.json()); setMessage(choice === 0 ? (sw ? "Maoni yako yameondolewa." : "Your feedback is removed.") : (sw ? "Asante. Maoni yako yamehifadhiwa." : "Thank you. Your feedback is saved."));
    } catch {
      setData(null); setMessage(sw ? "Jibu halijathibitishwa. Pakia ukurasa upya kuangalia; usitume tena sasa." : "We could not confirm the result. Refresh to check your selection before trying again.");
    } finally { lock.current = false; setBusy(false); }
  }
  return <section id="project-feedback" className="pc-feedback" aria-labelledby="project-feedback-title">
    <div><p className="eyebrow">{sw ? "MAONI YAKO" : "YOUR PERSPECTIVE"}</p>
      <h2 id="project-feedback-title">{sw ? "Unaionaje kazi hii?" : "What do you think of this project?"}</h2>
      <p>{sw ? "Chaguo moja kwa mradi kwenye kivinjari hiki. Unaweza kulibadilisha au kuliondoa." : "One selection per project in this browser. Change or remove it at any time."}</p>
      <small>{sw ? "Kidakuzi hutumika kukumbuka chaguo lako. Hizi ni hisia za wageni, si tathmini za wateja zilizothibitishwa." : "A cookie remembers your selection. Visitor feedback, not verified customer reviews."}</small>
    </div>
    <div>
      <form action="/api/project-feedback" method="post" onSubmit={e => {
        e.preventDefault(); const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement; if (button) void vote(Number(button.value));
      }}>
        <input type="hidden" name="project" value={project} /><input type="hidden" name="lang" value={lang} />
        <button name="choice" value="1" aria-pressed={data?.selected === 1} disabled={busy}>
          <span aria-hidden="true">♡</span> {sw ? "Napenda" : "Like"}{data ? ` · ${data.likes}` : ""}
        </button>
        <button name="choice" value="-1" aria-pressed={data?.selected === -1} disabled={busy}>
          {sw ? "Sipendi" : "Dislike"}{data ? ` · ${data.dislikes}` : ""}
        </button>
        <button className="pc-feedback-clear" name="choice" value="0" disabled={busy}>{sw ? "Ondoa chaguo" : "Remove selection"}</button>
      </form>
      <p className="pc-feedback-status" role="status" aria-live="polite">{busy ? (sw ? "Inahifadhi…" : "Saving…") : message}</p>
    </div>
  </section>;
}
