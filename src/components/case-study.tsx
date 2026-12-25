import { IconX } from "@tabler/icons-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { SpaceLink } from "@/components/spaces";
import { avatar, projects } from "@/constant/const";

export function Chapter({ label, title, children, figures }: { label: string; title: string; children: ReactNode; figures?: ReactNode }) {
  return (
    <section className="mt-28 md:mt-36">
      <Reveal className="mx-auto grid max-w-[644px] gap-x-0 gap-y-4 sm:grid-cols-[204px_minmax(0,1fr)]">
        <h2 className="text-sm font-medium leading-7">{label}</h2>
        <div>
          <p className="text-balance text-[22px] font-medium leading-7 tracking-[-0.02em]">{title}</p>
          <div className="mt-4 space-y-5 leading-6 text-soft">{children}</div>
        </div>
      </Reveal>
      {figures}
    </section>
  );
}

export function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <Reveal className="mt-14">
      <figure>
        {children}
        <figcaption className="mt-3 text-balance text-center text-sm text-soft">{caption}</figcaption>
      </figure>
    </Reveal>
  );
}

export function Stack({ names }: { names: string[] }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2 pt-2">
      {names.map((name) => (
        <li key={name} className="rounded-full bg-chip px-3 py-1 text-sm font-medium text-fg">
          {name}
        </li>
      ))}
    </ul>
  );
}

export function Results({ rows }: { rows: { number: string; text: string }[] }) {
  return (
    <dl>
      {rows.map(({ number, text }) => (
        <div key={number} className="grid grid-cols-[112px_minmax(0,1fr)] items-baseline border-b border-line py-4 last:border-0">
          <dt className="text-[22px] font-medium tracking-[-0.02em] text-fg">{number}</dt>
          <dd className="text-sm">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A project's own page: what it is, its film, then the chapters. */
export function CaseStudy({
  name,
  icon,
  title,
  intro,
  facts,
  teammate,
  film,
  note,
  children,
}: {
  name: string;
  icon: ReactNode;
  title: string;
  intro: string;
  facts: { label: string; value: string }[];
  /** Who worked on it besides Faiz. */
  teammate?: ReactNode;
  film: ReactNode;
  note: string;
  children: ReactNode;
}) {
  const next = projects[(projects.findIndex((project) => project.name === name) + 1) % projects.length];
  return (
    <main className="case mx-auto max-w-[1132px] px-4 pt-[120px] md:pt-[160px]">
      <SpaceLink href="/work" aria-label="Close and go back to Work" className="panel stays-close fixed left-4 top-4 z-50 grid size-9 place-items-center rounded-full">
        <IconX size={17} />
      </SpaceLink>

      <Reveal>
        <p className="flex w-fit items-center gap-2 rounded-lg bg-chip px-2.5 py-1.5 text-sm font-medium">
          {icon}
          {name}
        </p>
        <div className="mt-6 flex justify-between gap-x-10 gap-y-6 max-md:flex-col md:items-end">
          <h1 className="max-w-[620px] text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.035em] md:text-[48px]">
            {title}
          </h1>
          <p className="max-w-[351px] leading-6 text-soft">{intro}</p>
        </div>
        <dl className="mt-12 flex flex-wrap gap-x-6 gap-y-5 text-sm">
          {facts.map(({ label, value }) => (
            <div key={label} className="border-line sm:border-r sm:pr-6">
              <dt className="text-soft">{label}</dt>
              <dd className="mt-1 font-medium leading-7">{value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-soft">Team</dt>
            <dd className="mt-1 flex items-center">
              <Image src={avatar} alt="Faiz" width={28} height={28} className="rounded-full" />
              {teammate}
            </dd>
          </div>
        </dl>
      </Reveal>

      <Reveal delay={0.08} className="mt-12">
        <figure>
          {film}
          <figcaption className="mt-3 text-balance text-center text-sm text-soft">{note}</figcaption>
        </figure>
      </Reveal>

      {children}

      <Reveal className="mt-24 flex flex-wrap justify-center gap-3">
        <SpaceLink href="/work" className="cta">
          See all work
        </SpaceLink>
        <SpaceLink href={next.href} className="cta">
          Next: {next.name}
        </SpaceLink>
      </Reveal>
    </main>
  );
}
