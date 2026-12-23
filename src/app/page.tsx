import Image from "next/image";
import { unstable_cache } from "next/cache";
import { IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { CanvasTools } from "@/components/canvas-tools";
import { ChaosButton } from "@/components/chaos-button";
import { LastPlayed } from "@/components/last-played";
import { NowCard } from "@/components/now-card";
import { Reveal } from "@/components/reveal";
import { RunningGear } from "@/components/running-gear";
import { Selection } from "@/components/selection";
import { ToolkitFolder } from "@/components/toolkit-folder";
import {
  avatar,
  email,
  experience,
  Github,
  intro,
  LinkedIn,
  offTheClock,
  Twitter,
} from "@/constant/const";
import { getLastPlayed } from "@/lib/spotify";

const socials = [
  { name: "LinkedIn", href: LinkedIn, Icon: IconBrandLinkedin },
  { name: "GitHub", href: Github, Icon: IconBrandGithub },
  { name: "X", href: Twitter, Icon: IconBrandX },
];

// One answer for every visitor for 5 minutes, to stay inside Spotify's request limit.
const lastPlayed = unstable_cache(getLastPlayed, ["last-played"], { revalidate: 300 });

async function getWeather() {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=3.139&longitude=101.687&current=temperature_2m,weather_code",
      { next: { revalidate: 1800 }, signal: AbortSignal.timeout(3000) }
    );
    if (!res.ok) return null;
    const { temperature_2m: temp, weather_code: code } = (await res.json()).current;
    const sky =
      code === 0 ? "clear sky"
      : code <= 3 ? "some clouds"
      : code <= 48 ? "fog"
      : code >= 95 ? "a thunderstorm"
      : "rain";
    return `${Math.round(temp)}°C with ${sky} right now`;
  } catch {
    return null; // The card simply drops the line.
  }
}

function Row({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="row mt-[125px] scroll-mt-24">
      <Reveal>
        <h2 className="text-sm font-medium leading-6">{label}</h2>
      </Reveal>
      <Reveal delay={0.06}>{children}</Reveal>
    </section>
  );
}

export default async function Home() {
  const [weather, track] = await Promise.all([getWeather(), lastPlayed()]);

  return (
    <div className="relative overflow-x-clip">
      <main className="mx-auto w-full max-w-[597px] px-4 pt-[100px]">
        <section id="about" className="row">
          <div className="max-sm:hidden" />
          <div>
            <Reveal className="relative w-fit">
              <Image
                src={avatar}
                alt="Faiz Marzuki"
                width={56}
                height={56}
                priority
                className="rounded-full"
              />
              <Selection label="Image" className="selection--green" />
            </Reveal>
            <Reveal delay={0.05} className="mt-8">
              <h1 className="w-fit rounded-full bg-chip px-2.5 py-1 text-sm font-medium">
                About
              </h1>
            </Reveal>
            <Reveal delay={0.1} className="mt-3">
              <p className="text-[22px] font-medium leading-[27.5px] tracking-[-0.02em]">
                {intro.claim}
              </p>
            </Reveal>
            {intro.paragraphs.map((text, i) => (
              <Reveal key={text} delay={0.15 + i * 0.05} className="mt-4">
                <p className="leading-6 text-soft">{text}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="mt-7">
              <a href={`mailto:${email}`} className="cta">
                Email me
              </a>
            </Reveal>
          </div>
        </section>

        <Row label="Now">
          <NowCard weather={weather} />
          {track && <LastPlayed track={track} />}
        </Row>

        <Row label="Toolkit">
          <div className="flex justify-center pt-[110px]">
            <ToolkitFolder />
          </div>
        </Row>

        <Row id="experience" label="Experience">
          <ul className="space-y-8">
            {experience.map((job) => (
              <li key={job.company} className="flex gap-3">
                <Image
                  src={job.logo}
                  alt={`${job.company} logo`}
                  width={32}
                  height={32}
                  className="mt-0.5 h-8 w-8 shrink-0 rounded-lg ring-1 ring-line"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium leading-5">{job.company}</h3>
                    <span className="h-px flex-1 bg-line" />
                    <span className="text-sm tabular-nums">{job.years}</span>
                  </div>
                  <p className="mt-1 leading-6 text-soft">{job.role}</p>
                  <p className="mt-1.5 text-sm leading-[21px] text-soft">{job.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Row>

        <div className="relative">
          <Row label="Off the clock">
            <p className="leading-8 text-soft">
              {offTheClock.map((part) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <span key={part.word} className="pop dotted-word" tabIndex={0}>
                    {part.word}
                    <span aria-hidden className="pop__emoji">{part.emoji}</span>
                  </span>
                )
              )}
            </p>
          </Row>
          <RunningGear />
        </div>

        <Row id="team" label="Team">
          <article className="surface group relative flex gap-3 p-4">
            <Image
              src={avatar}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-medium leading-6">Faiz</h3>
                <span className="rounded-full bg-chip px-2 py-0.5 text-xs font-medium">
                  Everything
                </span>
              </div>
              <p className="text-sm text-soft">Software Engineer</p>
              <p className="mt-2 text-sm leading-[21px] text-soft">
                Front end, back end, database, support. If something ships broken,
                that’s on me. If it works, also me.
              </p>
            </div>
            <Selection
              label="Card"
              className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </article>
        </Row>
      </main>

      <footer className="mx-auto max-w-[1360px] px-4 pb-36 pt-40 sm:px-6">
        <Reveal className="relative mx-2">
          <p className="footer-name">Faiz Marzuki</p>
          <Selection label="Frame 1999" className="selection--purple" />
        </Reveal>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-3">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="cta cta--round"
              >
                <Icon size={20} stroke={1.8} />
              </a>
            ))}
          </div>
          <p className="text-sm text-soft">
            © {new Date().getFullYear()} Faiz Marzuki. <ChaosButton />
          </p>
        </div>
      </footer>

      <CanvasTools />
    </div>
  );
}
