export const avatar =
  "https://avatars.githubusercontent.com/u/67745594?s=400&v=4";

export const email = "faizz.marzukii@gmail.com";
export const LinkedIn = "https://www.linkedin.com/in/faizzmarzuki/";
export const Twitter = "https://x.com/0x4ca";
export const Github = "https://github.com/faizzmarzuki";

export const intro = {
  claim: "Software Engineer — Full Stack & Finance.",
  paragraphs: [
    "I have an eye for the full stack: the interface people touch, the API behind it, and the database that has to be right.",
    "I got here through online games and my first paid tech job, an AR learning project built in Unity. Before that I was the typical StackOverflow explorer, fixing PHP and HTML with almost no coding background.",
    "Since then I’ve built for companies, and for clients under my own name, Aztech IT Solutions. Now I’m going deeper into the financial domain, supporting banking software at Silverlake Axis.",
  ],
  /** What Faiz's cursor retypes the text above into, line for line. */
  short: {
    claim: "Full Stack & Finance Engineer.",
    paragraphs: [
      "I care about the whole stack: interface, API and database.",
      "Online games got me into this. My first paid tech job was an AR project in Unity.",
      "Now I support banking software at Silverlake Axis, and build for clients as Aztech IT Solutions.",
    ],
  },
};

export const album = {
  name: "Charm",
  artist: "Clairo",
  cover: "https://i.scdn.co/image/ab67616d0000b273193c2fafdce8f116b5ca0a78",
};

export const experience = [
  {
    logo: "/logos/silverlake-axis.png",
    company: "Silverlake Axis",
    role: "Application Support Consultant",
    years: "2026–Now",
    body: "Supporting financial applications, and learning how banking systems work from the inside.",
  },
  {
    logo: "/logos/aztech.png",
    company: "Aztech IT Solutions",
    role: "Founder & Freelance Software Engineer",
    years: "2023–Now",
    body: "My own company. I design, build and ship software for clients, front to back.",
  },
  {
    logo: "/logos/workerzdirect.png",
    company: "WorkerzDirect",
    role: "Frontend Developer",
    years: "2024–2026",
    body: "Built the product’s interfaces, from layout to working feature.",
  },
  {
    logo: "/logos/auronex.png",
    company: "Auronex Sdn Bhd",
    role: "Software Engineer",
    years: "2023",
    body: "My first software engineering role after two internships.",
  },
];

type PopPicture = {
  kind: "photo" | "cutout" | "logo";
  src: string;
  /** Unmoving version of a GIF, for visitors who turned animations off. */
  still?: string;
  width: number;
  height: number;
};

/** Strings are plain text; objects are the dotted words that pop a picture. */
export const offTheClock: (string | ({ word: string } & PopPicture))[] = [
  "Outside work, I’m ",
  {
    word: "always running",
    kind: "photo",
    src: "https://media.giphy.com/media/l0HlFCT4uNTArsbu0/200w.webp",
    still: "https://media.giphy.com/media/l0HlFCT4uNTArsbu0/200w_s.gif",
    width: 200,
    height: 120,
  },
  " in my ",
  {
    word: "ASICS Metaspeed Sky Tokyo",
    kind: "cutout",
    src: "/running/shoe-cutout.webp",
    width: 934,
    height: 468,
  },
  ", with ",
  {
    word: "Clairo",
    kind: "photo",
    src: "https://media.giphy.com/media/2imDCtfW4Sov6V74Qu/200w.webp",
    still: "https://media.giphy.com/media/2imDCtfW4Sov6V74Qu/200w_s.gif",
    width: 200,
    height: 120,
  },
  " on repeat. I still blame ",
  {
    word: "Blackshot",
    kind: "logo",
    src: "https://cdn.cloudflare.steamstatic.com/steam/apps/433350/logo.png",
    width: 640,
    height: 360,
  },
  " for getting me into computers.",
];

/** Rows of the "Variables" panel; keep in step with globals.css. */
export const themeVariables = [
  { name: "color/bg", light: "#FFFFFF", dark: "#0E0E10" },
  { name: "color/text", light: "#0D0D0D", dark: "#F2F2F3" },
  { name: "color/muted", light: "#666666", dark: "#9A9A9A" },
  { name: "color/card", light: "#FFFFFF", dark: "#1B1B1F" },
  { name: "color/line", light: "#ECECEC", dark: "#232328" },
  { name: "color/accent", light: "#8638E5", dark: "#B088FF" },
];
