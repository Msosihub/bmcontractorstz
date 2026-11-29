"use client";
import { useEffect, useRef } from "react";
import Image from "@/components/media/ReliableLocalImage";
/** Photographic hospitality exploration; native controls work without JS. A bounded highlight stops offscreen/hidden. */
export function PropertyExperience({ sw }: { sw: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      finished = false,
      timer: ReturnType<typeof setTimeout> | undefined;
    const sync = () => {
      const run = visible && !document.hidden && !reduce.matches && !finished;
      el.dataset.running = String(run);
      if (run && !timer)
        timer = setTimeout(() => {
          finished = true;
          el.dataset.running = "false";
        }, 4600);
      if (!run && timer) {
        clearTimeout(timer);
        timer = undefined;
      }
    };
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      if (timer) clearTimeout(timer);
    };
  }, []);
  return (
    <div ref={ref} className="ht-property" data-running="false">
      <fieldset>
        <legend>
          {sw ? "Chagua sehemu ya huduma" : "Follow the guest experience"}
        </legend>
        {["welcome", "stay", "operations"].map((id, i) => (
          <span key={id}>
            <input
              type="radio"
              name="hospitality-experience"
              id={"ht-" + id}
              defaultChecked={i === 0}
            />
            <label htmlFor={"ht-" + id}>
              {
                (sw
                  ? ["Mapokezi", "Malazi", "Uendeshaji"]
                  : [
                      "A warm welcome",
                      "A comfortable stay",
                      "Behind the scenes",
                    ])[i]
              }
            </label>
          </span>
        ))}
        <div className="ht-property-scene">
          <Image
            src="/images/hospitality/property.webp"
            width={1536}
            height={1024}
            sizes="(max-width:760px) 89vw, 55vw"
            alt={
              sw
                ? "Lodge yenye mapokezi, njia za kutembea, vyumba vya wageni na jengo la huduma"
                : "Lodge reception, landscaped paths, guest rooms and a separate service building"
            }
          />
          <span className="ht-pin ht-pin-welcome" aria-hidden="true">
            <b>01</b>
            {sw ? "Mapokezi" : "Reception"}
          </span>
          <span className="ht-pin ht-pin-stay" aria-hidden="true">
            <b>02</b>
            {sw ? "Vyumba" : "Guest rooms"}
          </span>
          <span className="ht-pin ht-pin-operations" aria-hidden="true">
            <b>03</b>
            {sw ? "Huduma" : "Operations"}
          </span>
        </div>
        <div className="ht-state ht-state-welcome">
          <strong>
            {sw
              ? "Huduma huanza kabla ya kufika chumbani."
              : "The experience starts before the room."}
          </strong>
          <p>
            {sw
              ? "Geti salama, simu ya mapokezi, Wi-Fi na taa husaidia kupokea wageni kwa utaratibu."
              : "Safe access, reception telephones, Wi-Fi and lighting support a considered arrival."}
          </p>
        </div>
        <div className="ht-state ht-state-stay">
          <strong>
            {sw
              ? "Faragha, mawasiliano na starehe."
              : "Comfort, connection and privacy."}
          </strong>
          <p>
            {sw
              ? "Viyoyozi, mtandao na simu huchaguliwa kwa chumba. Ulinzi wa maeneo ya pamoja hauingilii faragha ya wageni."
              : "Cooling, connectivity and telephones are selected for the room. Shared-area security respects private guest spaces."}
          </p>
        </div>
        <div className="ht-state ht-state-operations">
          <strong>
            {sw
              ? "Mifumo inayowezesha kazi za kila siku."
              : "The systems behind a smooth stay."}
          </strong>
          <p>
            {sw
              ? "Umeme wa akiba, tahadhari ya moto na matengenezo hupangwa kwa vifaa na hatari halisi za eneo."
              : "Backup power, fire protection and maintenance are planned around actual equipment and property risks."}
          </p>
        </div>
      </fieldset>
      <p className="ht-fine">
        {sw
          ? "Kila mfumo una usanifu wake; miunganisho na uoanifu huthibitishwa kwa vifaa halisi."
          : "Each system has its own design; interfaces and compatibility are confirmed for the selected equipment."}
      </p>
    </div>
  );
}
