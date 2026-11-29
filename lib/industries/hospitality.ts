import type { Language } from "@/lib/i18n/config";
export const hospitalityPath = "/industries/hospitality";
export const hospitalityMeta = {
  en: [
    "Hotel & Lodge Engineering Solutions Tanzania | BM Contractors",
    "Hotel Wi-Fi, telephones, CCTV, air conditioning, fire safety and reliable power. Integrated engineering, installation and maintenance for Tanzania’s hospitality properties.",
  ],
  sw: [
    "Mifumo ya Uhandisi kwa Hoteli na Lodge Tanzania | BM Contractors",
    "Wi-Fi, simu, CCTV, viyoyozi, tahadhari ya moto na umeme wa akiba kwa hoteli na lodge. Tathmini, ufungaji na matengenezo kulingana na mahitaji ya eneo lako.",
  ],
} satisfies Record<Language, [string, string]>;
/** Reuse the existing intake fields, with an editable hospitality brief. No new data authority. */
export function hospitalityLinks(lang: Language, scope?: string, product = "") {
  const sw = lang === "sw",
    requirement =
      scope ||
      (sw ? "Mifumo ya hoteli na lodge" : "Hotel & lodge engineering systems");
  const brief = sw
    ? `Hitaji: ${requirement}\nJina la hoteli / eneo la malazi:\nMahali:\nAina: hoteli / lodge / resort / nyumba ya wageni / apartments:\nIdadi ya vyumba (takriban):\nMradi mpya / uboreshaji / matengenezo:\nMifumo inayohitajika:\nVifaa na miundombinu iliyopo:\nMahitaji mengine ya kiufundi:\nNjia ya mawasiliano unayopendelea:`
    : `Requirement: ${requirement}\nProperty name:\nLocation:\nType: hotel / lodge / resort / guesthouse / serviced apartments:\nApproximate number of guest rooms:\nNew project / upgrade / maintenance:\nRequired engineering systems:\nExisting equipment and infrastructure:\nAdditional technical requirements:\nPreferred contact method:`;
  return {
    quote:
      "/contact?" +
      new URLSearchParams({
        lang,
        subject: requirement,
        brief,
        ...(product ? { product } : {}),
      }),
    survey:
      "/request-site-survey?" +
      new URLSearchParams({
        lang,
        service: requirement,
        brief,
        ...(product ? { product } : {}),
      }),
    whatsapp:
      "/whatsapp?" +
      new URLSearchParams({
        lang,
        text:
          (sw
            ? "Habari BM, naomba tathmini na makadirio: "
            : "Hello BM, please assess and quote for ") +
          requirement +
          (sw ? ". Jina na eneo la hoteli: " : ". Property and location: "),
      }),
    call: "tel:+255760111880",
  };
}
export const hospitalityAreas = [
  {
    id: "arrival",
    title: ["Entrance & parking", "Lango na maegesho"],
    text: [
      "A welcoming arrival, with assessed gate safety, intercoms, external lighting and CCTV views of shared spaces.",
      "Mapokezi mazuri, pamoja na usalama wa geti, intercom, taa za nje na CCTV katika maeneo ya pamoja.",
    ],
    services: ["gate-motors", "hikvision", "cctv"],
  },
  {
    id: "reception",
    title: ["Reception & administration", "Mapokezi na utawala"],
    text: [
      "Reception telephones, staff networks, access permissions and power protection for the systems that keep check-in moving.",
      "Simu za mapokezi, mtandao wa wafanyakazi, ruhusa za kuingia na umeme wa akiba kwa vifaa vya kazi.",
    ],
    services: [
      "telephone-systems",
      "networking",
      "access-control",
      "power-backup",
    ],
  },
  {
    id: "rooms",
    title: ["Guest rooms & corridors", "Vyumba na korido"],
    text: [
      "Comfortable cooling, useful Wi-Fi, room telephones and suitable fire detection. Cameras stay out of guest rooms and private bathrooms.",
      "Viyoyozi, Wi-Fi, simu za vyumbani na utambuzi wa moto unaofaa. Kamera haziwekwi ndani ya vyumba vya wageni au bafu binafsi.",
    ],
    services: ["air-conditioners", "telephone-systems", "fire-alarm-systems"],
  },
  {
    id: "dining",
    title: ["Restaurants & lounges", "Migahawa na sehemu za kupumzika"],
    text: [
      "Discreet background audio, connectivity and cooling planned around conversation, occupancy and the character of the space.",
      "Muziki wa taratibu, mtandao na viyoyozi vinavyopangwa kwa mazungumzo, idadi ya watu na matumizi ya eneo.",
    ],
    services: ["pa-sound-systems", "air-conditioners", "networking"],
  },
  {
    id: "events",
    title: ["Conference & event rooms", "Vyumba vya mikutano na hafla"],
    text: [
      "Speech clarity, microphones, event connectivity and assessed cooling loads. Ordinary PA is not a certified emergency voice-alarm system.",
      "Sauti inayoeleweka, vipaza sauti, mtandao wa mikutano na tathmini ya viyoyozi. PA ya kawaida si mfumo uliothibitishwa wa tahadhari ya dharura kwa sauti.",
    ],
    services: ["pa-sound-systems", "networking", "air-conditioners"],
  },
  {
    id: "grounds",
    title: ["Outdoor areas & perimeter", "Maeneo ya nje na mipaka"],
    text: [
      "Lighting, outdoor-rated networking, appropriate CCTV and assessed fencing, with guest circulation and safe separation in mind.",
      "Taa, vifaa vya mtandao vinavyofaa nje, CCTV na tathmini ya uzio, tukizingatia njia za wageni na nafasi salama.",
    ],
    services: ["cctv", "electric-fence", "networking"],
  },
  {
    id: "service",
    title: ["Kitchens & service areas", "Jikoni na maeneo ya huduma"],
    text: [
      "Fire protection matched to cooking and electrical risks, staff communications and safe electrical distribution.",
      "Kinga ya moto kulingana na hatari za upishi na umeme, mawasiliano ya wafanyakazi na usambazaji salama wa umeme.",
    ],
    services: [
      "fire-alarm-systems",
      "electrical-contracting",
      "telephone-systems",
    ],
  },
  {
    id: "plant",
    title: [
      "ICT, electrical & plant rooms",
      "Vyumba vya TEHAMA, umeme na mitambo",
    ],
    text: [
      "Restricted access, organized cabling, UPS-protected networks, generator changeover and documented maintenance access.",
      "Udhibiti wa kuingia, nyaya zilizopangwa, UPS kwa mtandao, kubadilisha chanzo cha umeme na mpango wa kufikia vifaa kwa matengenezo.",
    ],
    services: ["access-control", "networking", "generators", "power-backup"],
  },
] as const;
