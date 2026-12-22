import {
  AirVent, BatteryCharging, Building2, Camera, Cable, CircuitBoard,
  ClipboardList, DoorOpen, Fence, Flame, House, KeyRound, Lightbulb,
  PackageSearch, PanelsTopLeft, Phone, Radio, School, ShieldCheck, SolarPanel,
  Truck, Wrench, Zap,
} from "lucide-react";

type Text = { en: string; sw: string };
type Entry = {
  id: string;
  title: Text;
  description: Text;
  icon: typeof Camera;
};
const entry = (id: string, icon: Entry["icon"], en: string, sw: string, descriptionEn: string, descriptionSw: string): Entry => ({
  id, icon, title: { en, sw }, description: { en: descriptionEn, sw: descriptionSw },
});

export const directoryGroups = [
  {
    id: "security", icon: ShieldCheck, tone: "green",
    title: { en: "Security & Automation", sw: "Ulinzi na Mifumo ya Kiotomatiki" },
    short: { en: "Security", sw: "Ulinzi" },
    summary: { en: "Protect the perimeter, monitor the property and control who comes in.", sw: "Linda mipaka, fuatilia eneo na dhibiti wanaoingia." },
    entries: [
      entry("cctv", Camera, "CCTV Installation", "Ufungaji wa CCTV", "Compare 4, 8 and 16-camera packages for homes, shops and larger sites.", "Linganisha vifurushi vya kamera 4, 8 na 16 kwa nyumba, maduka na maeneo makubwa."),
      entry("electric-fence", Fence, "Electric Fencing", "Uzio wa Umeme", "Get a quote for a new fence or repairs to an existing perimeter.", "Omba makadirio ya kufunga uzio mpya au kukarabati uliopo."),
      entry("gate-motors", DoorOpen, "Gate Automation", "Mageti ya Kiotomatiki", "Sliding and swing gate motors, access controls and servicing.", "Motors za mageti ya kuteleza au kufunguka kwa bawaba, vifaa vya udhibiti na matengenezo."),
      entry("access-control", KeyRound, "Access Control & Attendance", "Udhibiti wa Kuingia na Mahudhurio", "Manage doors, staff attendance and smart locks.", "Dhibiti milango, rekodi mahudhurio ya wafanyakazi na tumia kufuli janja."),
      entry("video-intercom", Radio, "Video Intercom", "Intercom ya Video", "See and speak to visitors at gates, doors and reception points.", "Waone na uzungumze na wageni kwenye mageti, milango na mapokezi."),
      entry("hikvision", PanelsTopLeft, "Hikvision Building Security", "Ulinzi wa Majengo wa Hikvision", "Plan CCTV, access control and intercom together for your building.", "Panga CCTV, udhibiti wa kuingia na intercom kwa pamoja kulingana na jengo lako."),
    ],
  },
  {
    id: "fire-safety", icon: Flame, tone: "bronze",
    title: { en: "Fire & Safety", sw: "Usalama wa Moto" },
    short: { en: "Fire safety", sw: "Usalama wa moto" },
    summary: { en: "Plan early warning and practical fire readiness for your premises.", sw: "Panga tahadhari za mapema na maandalizi ya kukabiliana na moto." },
    entries: [
      entry("fire-alarm-systems", Flame, "Fire Detection, Alarms & Safety", "Vitambuzi, Kengele na Usalama wa Moto", "Detection, alarms, extinguishers, emergency lighting and readiness support.", "Vitambuzi, kengele, vizima moto, taa za dharura na msaada wa kujiandaa."),
    ],
  },
  {
    id: "electrical", icon: Zap, tone: "stone",
    title: { en: "Electrical Engineering", sw: "Uhandisi wa Umeme" },
    short: { en: "Electrical", sw: "Umeme" },
    summary: { en: "From building installations to industrial distribution.", sw: "Kuanzia ufungaji wa umeme majengoni hadi usambazaji viwandani." },
    entries: [
      entry("electrical-contracting", CircuitBoard, "Electrical Contracting", "Kazi za Ufungaji wa Umeme", "Commercial and industrial installations, distribution boards, protection and testing.", "Ufungaji wa umeme wa biashara na viwanda, bodi za usambazaji, kinga na vipimo."),
    ],
  },
  {
    id: "power", icon: BatteryCharging, tone: "green",
    title: { en: "Energy & Power Solutions", sw: "Nishati na Mifumo ya Umeme" },
    short: { en: "Energy & power", sw: "Nishati na umeme" },
    summary: { en: "Choose how to generate power and keep essential equipment running.", sw: "Chagua jinsi ya kuzalisha umeme na kuendelea kutumia vifaa muhimu." },
    entries: [
      entry("generators", Zap, "Generator Engineering", "Uhandisi wa Jenereta", "Generator supply, installation, automatic transfer and maintenance.", "Ugavi, ufungaji, uhamishaji wa umeme kiotomatiki na matengenezo ya jenereta."),
      entry("solar-panel-systems", SolarPanel, "Solar Engineering", "Uhandisi wa Nishati ya Jua", "Solar generation, hybrid systems and pumping matched to your site.", "Uzalishaji wa umeme wa jua, mifumo mseto na pampu kulingana na eneo lako."),
      entry("power-backup", BatteryCharging, "Backup & Critical Power", "Umeme wa Akiba kwa Mifumo Muhimu", "UPS, batteries and backup design for security, offices and critical equipment.", "UPS, betri na mipango ya umeme wa akiba kwa ulinzi, ofisi na vifaa muhimu."),
      entry("solar-street-lights", Lightbulb, "Solar Street Lighting", "Taa za Nje za Sola", "Solar lighting for paths, parking areas, gates and compounds.", "Taa za sola kwa njia, maegesho, mageti na maeneo ya nje."),
    ],
  },
  {
    id: "ict", icon: Cable, tone: "blue",
    title: { en: "ICT & Communications", sw: "TEHAMA na Mawasiliano" },
    short: { en: "ICT & communications", sw: "TEHAMA na mawasiliano" },
    summary: { en: "Link the people, rooms and equipment that need to work together.", sw: "Unganisha watu, vyumba na vifaa vinavyotegemeana katika kazi." },
    entries: [
      entry("networking", Cable, "Networking & Fibre", "Mitandao na Nyaya za Fibre", "Structured cabling, fibre links, Wi-Fi and network equipment.", "Mpangilio wa nyaya, miunganisho ya fibre, Wi-Fi na vifaa vya mtandao."),
      entry("telephone-systems", Phone, "Business Telephony & PBX", "Simu za Biashara na PBX", "Phone systems for offices, hotel rooms, reception desks and institutions.", "Mifumo ya simu kwa ofisi, vyumba vya hoteli, mapokezi na taasisi."),
      entry("pa-sound-systems", Radio, "PA & Sound Systems", "Mifumo ya Matangazo na Sauti", "Clear speech and announcements for schools, places of worship and halls.", "Sauti na matangazo yanayosikika wazi shuleni, sehemu za ibada na kumbi."),
    ],
  },
  {
    id: "climate", icon: AirVent, tone: "blue",
    title: { en: "Air Conditioning & HVAC", sw: "Viyoyozi na Udhibiti wa Hewa" },
    short: { en: "Air conditioning", sw: "Viyoyozi" },
    summary: { en: "Size and install cooling around the way people use the space.", sw: "Chagua na funga mfumo unaolingana na matumizi ya jengo." },
    entries: [
      entry("air-conditioners", AirVent, "AC Sales & Installation", "Mauzo na Ufungaji wa Viyoyozi", "Choose an air conditioner for your office or home, with optional installation.", "Chagua kiyoyozi cha ofisini au nyumbani. Ulizia bei ya kifaa pekee au pamoja na ufungaji."),
    ],
  },
  {
    id: "maintenance", icon: Wrench, tone: "green",
    title: { en: "Maintenance & Technical Support", sw: "Matengenezo na Msaada wa Kiufundi" },
    short: { en: "Maintenance", sw: "Matengenezo" },
    summary: { en: "Get help with a fault or plan the upkeep of an existing system.", sw: "Pata msaada wa kutatua hitilafu au kupanga utunzaji wa mfumo uliopo." },
    entries: [
      entry("maintenance-support", Wrench, "Repairs & Maintenance Contracts", "Marekebisho na Mikataba ya Matengenezo", "Fault diagnosis, planned servicing and tailored maintenance agreements.", "Uchunguzi wa hitilafu, huduma za ratiba na mikataba kulingana na mahitaji yako."),
    ],
  },
  {
    id: "supply", icon: Truck, tone: "bronze",
    title: { en: "Equipment Supply & Institutional Procurement", sw: "Ugavi wa Vifaa na Ununuzi wa Taasisi" },
    short: { en: "Equipment & supply", sw: "Vifaa na ugavi" },
    summary: { en: "Find equipment for a single job, a trade enquiry or a formal procurement brief.", sw: "Tafuta vifaa kwa kazi moja, mahitaji ya biashara au ombi rasmi la ununuzi." },
    entries: [
      entry("institutional-procurement", ClipboardList, "Institutional Procurement", "Ununuzi wa Vifaa kwa Taasisi", "Submit an RFQ, specification or bill of quantities for review.", "Tuma ombi la bei, vipimo vya kiufundi au orodha ya vifaa (BOQ) kwa mapitio."),
      entry("ladders", Wrench, "Ladders & Access Equipment", "Ngazi na Vifaa vya Kufikia Juu", "Compare ladder types, materials and configurations for your task.", "Linganisha aina za ngazi, nyenzo na mipangilio kulingana na kazi yako."),
      entry("equipment", PackageSearch, "Equipment Directory", "Orodha ya Vifaa", "Explore technical equipment, brands and model guides.", "Angalia vifaa vya kiufundi, chapa na miongozo ya modeli."),
      entry("trade", Truck, "Trade Supply", "Ugavi kwa Mafundi na Wauzaji", "Discuss equipment sourcing for installations, repeat orders or resale.", "Jadili upatikanaji wa vifaa kwa kazi za ufungaji, oda za mara kwa mara au kuuza tena."),
    ],
  },
] as const;

export const directoryJourneys = [
  entry("schools", School, "Schools & Boarding Schools", "Shule na Mabweni", "Safety, connectivity and dependable systems across the campus.", "Usalama, mawasiliano na mifumo inayotegemewa katika eneo la shule."),
  entry("hospitality", Building2, "Hotels, Lodges & Hospitality", "Hoteli, Lodge na Malazi", "Plan for guest comfort and reliable operations.", "Panga mifumo kwa faraja ya wageni na uendeshaji wa kila siku."),
  entry("electrical-industrial", Zap, "Commercial & Industrial Properties", "Majengo ya Biashara na Viwanda", "Start with electrical demands, distribution and essential operations.", "Anza na mahitaji ya umeme, usambazaji na shughuli muhimu."),
  entry("cctv", House, "Homes & Residential Properties", "Nyumba na Maeneo ya Makazi", "Start with the entrances, grounds and areas you want to monitor.", "Anza na milango, viwanja na sehemu unazotaka kufuatilia."),
  entry("maintenance-support", Wrench, "Maintenance Contracts", "Mikataba ya Matengenezo", "Agree on regular visits and the systems your plan should cover.", "Kubalianeni ratiba ya ziara na mifumo itakayohudumiwa."),
  entry("trade", Truck, "Technicians & Trade Buyers", "Mafundi na Wanunuzi wa Biashara", "Share your equipment list, quantities and job requirements.", "Tuma orodha ya vifaa, idadi na mahitaji ya kazi yako."),
];
