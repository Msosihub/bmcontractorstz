import type { Language } from "@/lib/i18n/config";

export const storagePath = "/equipment/wd-purple";
export const storageGuide = "how-many-days-of-cctv-recording";

// Decimal nameplate capacity in GB. References are examples, never inventory.
export const drives = [
  { gb: 500, family: "WD Purple", model: "WD05PURX" },
  { gb: 1000, family: "WD Purple", model: "WD11PURZ" },
  { gb: 2000, family: "WD Purple", model: "WD23PURZ" },
  { gb: 4000, family: "WD Purple", model: "WD43PURZ" },
  { gb: 6000, family: "WD Purple", model: "WD64PURZ" },
  { gb: 8000, family: "WD Purple", model: "WD85PURZ" },
  { gb: 10000, family: "WD Purple Pro", model: "WD102PURP" },
  { gb: 12000, family: "WD Purple Pro", model: "WD122PURP" },
  { gb: 20000, family: "WD Purple Pro", model: "PR20" },
  { gb: 22000, family: "WD Purple Pro", model: "WD221PURP" },
];
export const cameraCounts = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 24, 32, 48, 64,
];
export const bitrates = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16];
export type StorageParams = {
  lang?: string;
  gb?: string;
  cameras?: string;
  mbps?: string;
};

export function selection(query: StorageParams) {
  const drive = drives.find((d) => String(d.gb) === query.gb) ?? drives[2];
  const cameras = cameraCounts.find((n) => String(n) === query.cameras) ?? 4;
  const mbps = bitrates.find((n) => String(n) === query.mbps) ?? 2;
  return { drive, cameras, mbps };
}

export function sizeLabel(gb: number) {
  return gb < 1000 ? gb + " GB" : gb / 1000 + " TB";
}

export function retention(
  gb: number,
  cameras: number,
  mbps: number,
  lang: Language,
) {
  // 1 megabit/s × 86,400 seconds ÷ 8 = 10.8 decimal GB per day.
  const days = gb / (cameras * mbps * 10.8);
  const hours = days < 1;
  const time = Number((hours ? days * 24 : days).toFixed(1));
  if (lang === "sw") return (hours ? "Saa " : "Siku ") + time;
  return time + (hours ? " hour" : " day") + (time === 1 ? "" : "s");
}

export function storageLinks(lang: Language, drive?: (typeof drives)[number]) {
  const sw = lang === "sw";
  const item = drive ? drive.family + " " + sizeLabel(drive.gb) : "WD Purple";
  const request = (scope: string, brief: string, survey = false) => {
    const key = survey ? "service" : "subject";
    return (
      (survey ? "/request-site-survey?" : "/contact?") +
      new URLSearchParams({
        lang,
        [key]: "CCTV · " + item + " · " + scope,
        brief,
      })
    );
  };
  return {
    supply: request(
      sw ? "Diski pekee" : "Drive only",
      sw
        ? `Naomba bei na upatikanaji wa ${item} kwa CCTV. Tafadhali thibitisha modeli, hali ya diski na dhamana inayotumika Tanzania.\nIdadi ya diski: \nModeli ya DVR/NVR: `
        : `Please quote for ${item} for CCTV. Please confirm the model, condition, availability and warranty terms in Tanzania.\nQuantity: \nDVR/NVR model: `,
    ),
    install: request(
      sw ? "Diski na ufungaji" : "Supply & installation",
      sw
        ? `Naomba gharama ya ${item}, ufungaji na majaribio ya kurekodi na kutazama video.\nModeli ya DVR/NVR: \nIdadi ya kamera: \nSiku ninazotaka kuhifadhi video: `
        : `Please quote for ${item}, installation and a recording and playback check.\nDVR/NVR model: \nNumber of cameras: \nDays of footage needed: `,
    ),
    survey: request(
      sw ? "Ukaguzi wa mfumo" : "Recorder assessment",
      sw
        ? "Naomba mkague kinasa video changu cha CCTV na kunishauri kuhusu diski inayofaa.\nTatizo au hitaji: \nJe, kuna video za kuhifadhi kabla ya kubadili diski? "
        : "Please check my CCTV recorder and advise on a suitable drive.\nIssue or upgrade needed: \nFootage to preserve before any replacement: ",
      true,
    ),
    whatsapp:
      "/whatsapp?" +
      new URLSearchParams({
        text: sw
          ? `Habari BM, naomba bei na ushauri kuhusu ${item} kwa CCTV. Modeli ya DVR/NVR yangu ni `
          : `Hello BM, please advise on price and compatibility for ${item} for CCTV. My DVR/NVR model is `,
      }),
  };
}
