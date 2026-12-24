import type { Metadata } from "next";
import Image from "next/image";
import { unstable_cache } from "next/cache";
import { EditedIntro } from "@/components/edited-intro";
import { LastPlayed } from "@/components/last-played";
import { NowCard } from "@/components/now-card";
import { Reveal } from "@/components/reveal";
import { RunningGear } from "@/components/running-gear";
import { Selection } from "@/components/selection";
import { ToolkitFolder } from "@/components/toolkit-folder";
import {
  email,
  experience,
  intro,
  offTheClock,
  team,
} from "@/constant/const";
import { getLastPlayed } from "@/lib/spotify";

export const metadata: Metadata = { title: "About — Faiz Marzuki" };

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

export default async function About() {
  const [weather, track] = await Promise.all([getWeather(), lastPlayed()]);

  return (
    <main className="mx-auto w-full max-w-[597px] px-4 pt-[100px]">
      <section id="about" className="row relative">
        <div className="sm:col-start-2">
          <EditedIntro copy={intro} className="about-intro" decor={<RunningGear />}>
            <Reveal delay={0.05} className="mt-8">
              <h1 className="w-fit rounded-full bg-chip px-2.5 py-1 text-sm font-medium">
                About
              </h1>
            </Reveal>
          </EditedIntro>
          <Reveal delay={0.3} className="relative z-10 mt-7">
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

      <Row label="Off the clock">
        <p className="relative leading-8 text-soft">
          {offTheClock.map((part) =>
            typeof part === "string" ? (
              part
            ) : (
              <span key={part.word} className="pop dotted-word" tabIndex={0}>
                {part.word}
                <picture aria-hidden className={`pop__picture pop__picture--${part.kind}`}>
                  {part.still && (
                    <source media="(prefers-reduced-motion: reduce)" srcSet={part.still} />
                  )}
                  <img src={part.src} alt="" width={part.width} height={part.height} loading="lazy" />
                </picture>
              </span>
            )
          )}
        </p>
      </Row>

      <Row id="team" label="Team">
        <div className="space-y-3">
          {team.map((member) => (
            <article key={member.name} className="surface group relative flex gap-3 p-4">
              {member.ink ? (
                <span
                  aria-hidden
                  className="h-11 w-11 shrink-0 bg-[var(--light)] dark:bg-[var(--dark)]"
                  style={
                    {
                      "--light": member.ink[0],
                      "--dark": member.ink[1],
                      mask: `url(${member.photo}) center / contain no-repeat`,
                    } as React.CSSProperties
                  }
                />
              ) : (
                <Image
                  src={member.photo}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-full"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium leading-6">{member.name}</h3>
                  <span className="rounded-full bg-chip px-2 py-0.5 text-xs font-medium">
                    {member.expertise}
                  </span>
                </div>
                <p className="text-sm text-soft">{member.role}</p>
                <p className="mt-2 text-sm leading-[21px] text-soft">{member.body}</p>
              </div>
              <Selection
                label="Card"
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </article>
          ))}
        </div>
      </Row>
    </main>
  );
}
