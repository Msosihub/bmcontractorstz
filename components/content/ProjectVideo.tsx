"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ProjectVideo({
  videoId,
  lang,
  poster,
}: {
  videoId: string;
  lang: "en" | "sw";
  poster: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const sw = lang === "sw";
  const watch = "https://www.youtube.com/watch?v=" + videoId;

  useEffect(() => {
    if (open) player.current?.focus();
  }, [open]);

  return (
    <section className="section pc-video" aria-labelledby="pc-project-video-title">
      <h2 id="pc-project-video-title">{sw ? "Video ya mradi" : "Project video"}</h2>
      {open ? (
        <>
          <iframe
            className="pc-video-frame"
            ref={player}
            src={"https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=0&playsinline=1"}
            title={sw ? "Kicheza video ya mradi cha YouTube" : "YouTube project video player"}
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <a className="text-link" href={watch}>{sw ? "Tazama kwenye YouTube" : "Watch on YouTube"} ↗</a>
        </>
      ) : (
        <a
          className="pc-video-frame pc-video-poster"
          href={watch}
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
              return;
            event.preventDefault();
            setOpen(true);
          }}
        >
          {poster}
          <span className="pc-video-play">
            <span aria-hidden="true">▶</span> {sw ? "Fungua kicheza video" : "Open video player"}
          </span>
        </a>
      )}
    </section>
  );
}
