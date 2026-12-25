import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { NameCheck } from "@/components/name-check";
import { SoftsellFilm } from "@/components/softsell-film";

export const metadata: Metadata = {
  title: "Softsell, affiliate links told as stories — Faiz Marzuki",
  description: "Softsell turns an affiliate link and a true story into five connected Threads posts.",
};

export default function Softsell() {
  return (
    <CaseStudy
      name="Softsell"
      icon={<Image src="/work/softsell/mascot.svg" alt="" width={22} height={22} />}
      title="Your affiliate link, told as a story"
      intro="Softsell takes a link and a few honest lines about what happened, and writes five connected Threads posts that sound like you."
      facts={[
        { label: "Role", value: "Product, brand, build" },
        { label: "Year", value: "2026" },
        { label: "Status", value: "In development" },
      ]}
      film={<SoftsellFilm />}
      note="Softsell’s own screens, played live in code. The story is one it really wrote, in everyday Malay; Aina and the link are examples."
    >
      <Chapter label="Context" title="For people who share links for a living">
        <p>
          Affiliates earn a commission when someone buys through their link. In Malaysia a lot of that happens on
          Threads, where people come for stories and scroll past anything that looks like an advert.
        </p>
        <p>I designed and built Softsell on my own: the name, the paper mascot, the app and the server behind it.</p>
      </Chapter>

      <Chapter label="Problem" title="Nobody stops for “best shoe rack, link below”">
        <p>
          The posts that work read like something a friend would tell you. Writing one takes time, and writing one every
          day is where most people give up or start sounding like a shop.
        </p>
      </Chapter>

      <Chapter
        label="Approach"
        title="Let the story do the selling"
        figures={
          <Figure caption="Try the switch. Naming the product turns a story back into an advert, so Softsell leaves the name out.">
            <NameCheck />
          </Figure>
        }
      >
        <p>
          <strong className="font-medium text-fg">Start from something true.</strong> You type what happened the way
          you’d text it. Softsell builds on that story.
        </p>
        <p>
          <strong className="font-medium text-fg">Give every post a job.</strong> The hook, the mess, the fix, what it’s
          like, and the link. Each one carries on from the last.
        </p>
        <p>
          <strong className="font-medium text-fg">Be open about the ad.</strong> The link comes last, always after #ad.
        </p>
      </Chapter>

      <Chapter label="Solution" title="Write, tidy up, copy, paste">
        <p>
          You describe yourself once, so every story comes out in your voice. Each finished post can be edited, and
          the next one to copy is always highlighted, so you don’t lose your place while pasting.
        </p>
        <p>Stories are paid for with tokens. If one doesn’t finish, the tokens come back.</p>
      </Chapter>

      <Chapter label="Build" title="Small on purpose">
        <p>
          The app is plain JavaScript with no framework, on a Node server and a SQLite database. AI writes the draft,
          and the server handles sign-in, tokens, plans and an admin area.
        </p>
        <Stack names={["JavaScript", "Node.js", "SQLite", "Google sign-in", "Apple sign-in", "AI writing"]} />
      </Chapter>

      <Chapter label="So far" title="Working on my Mac, getting ready to go online">
        <Results
          rows={[
            { number: "5", text: "posts in every story, with the link in the last one" },
            { number: "10 sec", text: "is about how long a story usually takes" },
            { number: "100", text: "free tokens to start with" },
          ]}
        />
      </Chapter>
    </CaseStudy>
  );
}
