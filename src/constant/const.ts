export const avatar =
  "https://avatars.githubusercontent.com/u/67745594?s=400&v=4";

export const email = "faizz.marzukii@gmail.com";
export const LinkedIn = "https://www.linkedin.com/in/faizzmarzuki/";
export const Twitter = "https://x.com/0x4ca";
export const Github = "https://github.com/faizzmarzuki";

/** Intro text, and what Faiz's cursor retypes it into, line for line. */
export type Copy = {
  claim: string;
  paragraphs: string[];
  short: { claim: string; paragraphs: string[] };
};

export const homeIntro: Copy = {
  claim: "I build software front to back, and I’m going deeper into finance.",
  paragraphs: [
    "Software engineer based in Kuala Lumpur. I care about the interface people touch, the API behind it, and the database that has to be right.",
    "By day I support banking software at Silverlake Axis. After hours I build my own products, and client work as Aztech IT Solutions.",
  ],
  short: {
    claim: "Full stack, going deep into finance.",
    paragraphs: [
      "Software engineer based in Kuala Lumpur.",
      "Banking software by day, my own products by night.",
    ],
  },
};

/** Shown on Home and Work, in the order the project pages link to each other. Covers are 1200x750 in public/work. */
export const projects: { name: string; role: string; cover: string; note: string; href: string }[] = [
  { name: "Flowt", role: "Product · Full stack · AI testing", cover: "/work/flowt.webp", note: "2025–26", href: "/work/flowt" },
  { name: "Softsell", role: "Product · Full stack · AI product posts", cover: "/work/softsell.webp", note: "2026", href: "/work/softsell" },
  { name: "Ladle", role: "Product · Full stack · Recipes", cover: "/work/ladle.webp", note: "2026", href: "/work/ladle" },
  { name: "everdays.co", role: "Website · 3D · Wedding films", cover: "/work/everdays-logo.webp", note: "2026", href: "/work/everdays" },
  { name: "Foodify", role: "Mobile · Food delivery", cover: "/work/foodify.webp", note: "2022–26", href: "/work/foodify" },
  { name: "Codex Continue", role: "Mac app · Menu bar · AI coding", cover: "/work/codex-continue.webp", note: "2026", href: "/work/codex-continue" },
];

export const intro: Copy = {
  claim: "Software Engineer — Full Stack & Finance.",
  paragraphs: [
    "I have an eye for the full stack: the interface people touch, the API behind it, and the database that has to be right.",
    "I got here through online games and my first paid tech job, an AR learning project built in Unity. Before that I was the typical StackOverflow explorer, fixing PHP and HTML with almost no coding background.",
    "Since then I’ve built for companies, and for clients under my own name, Aztech IT Solutions. Now I’m going deeper into the financial domain, supporting banking software at Silverlake Axis.",
  ],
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

type Job = {
  logo: string;
  /** Easter egg: where a click on the logo goes. */
  secret?: string;
  company: string;
  role: string;
  years: string;
  body: string;
};

export const experience: Job[] = [
  {
    logo: "/logos/silverlake-axis.png",
    company: "Silverlake Axis",
    role: "Application Support Consultant",
    years: "2026–Now",
    body: "Supporting financial applications, and learning how banking systems work from the inside.",
  },
  {
    logo: "/aztech/icon-192.png",
    secret: "/aztech",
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

type Member = {
  /** A photo, or a one-colour icon drawn in `ink`: light theme first, then dark. */
  photo: string;
  ink?: [string, string];
  name: string;
  role: string;
  expertise: string;
  body: string;
};

export const team: Member[] = [
  {
    photo: avatar,
    name: "Faiz",
    role: "Software Engineer",
    expertise: "Everything",
    body: "Front end, back end, database, support. If something ships broken, that’s on me. If it works, also me.",
  },
  {
    photo: "/team/eddy.svg",
    ink: ["#6200d9", "#b388ff"],
    name: "Eddy",
    role: "AI QA Engineer at Flowt",
    expertise: "Testing",
    body: "Clicks through web apps in a real browser, writes test plans, and works out why a test failed before a release goes out.",
  },
  {
    photo: "/team/lou.svg",
    ink: ["#0d0d0d", "#ffffff"],
    name: "Lou",
    role: "AI Kitchen Helper at Ladle",
    expertise: "Cooking",
    body: "Writes recipes, finds swaps for missing ingredients, and answers cooking questions. Won’t talk about anything but food.",
  },
  {
    photo: "/team/pal.svg",
    ink: ["#ff471b", "#ff6a45"],
    name: "Pal",
    role: "AI Storyteller at Softsell",
    expertise: "Stories",
    body: "Turns an affiliate link and a true story into five connected Threads posts, and saves the link for last. Made of paper.",
  },
];

/** What Eddy's and Lou's cursors say while they wander: some about their job, some about nothing. */
export const chatter = [
  {
    name: "Eddy",
    color: "#17834a",
    lines: [
      "“Works on my machine” is not a test result.",
      "A flaky test is a bug with good timing.",
      "I clicked every button here. Twice.",
      "Test the sad path. Users live there.",
      "No bug report is complete without the steps.",
      "Friday deploys build character.",
      "If nobody tested it, it’s a rumour.",
      "I resized this window 40 times. You’re welcome.",
      "Tabs or spaces? I only judge the output.",
      "Lamps are underrated.",
      "Dark mode feels like home.",
    ],
  },
  {
    name: "Lou",
    color: "#b4490a",
    lines: [
      "Salt early, taste often.",
      "Rest your meat. Rest yourself too.",
      "Garlic amounts are a suggestion. Double it.",
      "A sharp knife is safer than a dull one.",
      "Cold pan, cold oil? Be patient.",
      "Read the whole recipe first. Please.",
      "Leftover rice makes the best fried rice.",
      "Soup is a hug you can spill.",
      "Forks get too much credit.",
      "This page could use some sambal.",
      "Is anyone else hungry?",
    ],
  },
  {
    name: "Pal",
    color: "#cf3208",
    lines: [
      "Tell a story first. Sell later.",
      "Nobody shares an advert. They share a feeling.",
      "Five short posts beat one long one.",
      "If the first line is boring, there is no second line.",
      "Write like you’re texting a friend.",
      "The link goes last. Always last.",
      "I’m made of paper. Please, no water.",
      "“Buy now” is not a personality.",
      "One honest flaw sells better than ten claims.",
      "I read this page out loud. Good flow.",
      "Soft sell, hard work.",
    ],
  },
];

/** Faiz's cursor tells these in turn. */
export const facts = [
  "I was born in Johor.",
  "I’m a descendant of Javanese people.",
  "I loved drawing as a child.",
  "I dreamed of becoming an architect.",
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
