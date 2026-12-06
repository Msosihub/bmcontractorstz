"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ContentImage } from "@/lib/content/reader";

export function ProjectGallery({ images, lang }: {
  images: (ContentImage & { caption: string })[];
  lang: "en" | "sw";
}) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const open = active !== null;
  const sw = lang === "sw";
  useEffect(() => {
    if (!open) return;
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      opener.current?.focus();
    };
  }, [open]);
  if (!images.length) return null;
  const current = active === null ? null : images[active];
  const move = (step: number) => setActive(i => i === null ? i : (i + step + images.length) % images.length);
  return (
    <section className="section pc-gallery" aria-labelledby="project-gallery-title">
      <p className="eyebrow">{sw ? "KARIBU UONE ZAIDI" : "A CLOSER LOOK"}</p>
      <div className="pc-gallery-heading">
        <h2 id="project-gallery-title">{sw ? "Picha za mradi" : "Inside the project."}</h2>
        <p>{sw ? "Chagua picha kuiona kwa ukubwa." : "Select a photograph to explore the detail."}</p>
      </div>
      <div className="pc-gallery-grid">
        {images.map((image, index) => (
          <figure key={`${image.id}-${index}`}>
            <a href={`/api/content-media/${image.id}/desktop`}
              aria-label={`${sw ? "Fungua picha" : "Enlarge photograph"} ${index + 1}: ${image.alt}`}
              onClick={e => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !dialog.current?.showModal) return;
                e.preventDefault(); opener.current = e.currentTarget; setActive(index);
              }}>
              <Image unoptimized src={`/api/content-media/${image.id}/card`} alt={image.alt}
                width={720} height={500} loading="lazy" decoding="async" />
              <span className="pc-gallery-enlarge" aria-hidden="true">↗</span>
            </a>
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="pc-lightbox" aria-label={sw ? "Picha za mradi" : "Project photographs"}
        onClose={() => setActive(null)} onCancel={() => setActive(null)}
        onClick={e => { if (e.target === e.currentTarget) setActive(null); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        }}>
        <div className="pc-lightbox-shell">
          <div className="pc-lightbox-top">
            <span>{sw ? "PICHA ZA MRADI" : "PROJECT GALLERY"}</span>
            <button type="button" autoFocus onClick={() => setActive(null)}>{sw ? "Funga" : "Close"} ×</button>
          </div>
          {current && <Image unoptimized src={`/api/content-media/${current.id}/desktop`} alt={current.alt} width={1440} height={1000} />}
          <div className="pc-lightbox-bottom">
            <p aria-live="polite">{current?.caption || current?.alt} <span>{(active ?? 0) + 1} / {images.length}</span></p>
            {images.length > 1 && <div className="pc-lightbox-actions">
              <button type="button" aria-label={sw ? "Picha iliyotangulia" : "Previous photograph"} onClick={() => move(-1)}>←</button>
              <button type="button" aria-label={sw ? "Picha inayofuata" : "Next photograph"} onClick={() => move(1)}>→</button>
            </div>}
          </div>
        </div>
      </dialog>
    </section>
  );
}
