import { IconCircleX, IconGitPullRequest } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import { BrowserCompare } from "@/components/browser-compare";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { EddyFace } from "@/components/eddy-face";
import { FlowtFilm } from "@/components/flowt-film";

export const metadata: Metadata = {
  title: "Flowt, browser tests in plain English — Faiz Marzuki",
  description: "Flowt turns a sentence into a browser test, runs it and shows the step that broke.",
};

const results = [
  { number: "94 / 100", text: "made-up test requests Eddy got right" },
  { number: "11 / 12", text: "requests right on Ladle, a real site kept out of the training" },
  { number: "3", text: "browser engines compared side by side: Chromium, Firefox and WebKit" },
];

export default function Flowt() {
  return (
    <CaseStudy
      name="Flowt"
      icon={
        <span
          aria-hidden
          className="size-5 bg-[#6200d9] dark:bg-[#b388ff]"
          style={{ mask: "url(/team/eddy.svg) center / contain no-repeat" }}
        />
      }
      title="Tests you write by saying what should work"
      intro="Flowt turns a plain sentence into a browser test, runs it, and shows you the step that broke. I designed it and built it, front to back."
      facts={[
        { label: "Role", value: "Product, design, build" },
        { label: "Year", value: "2025–26" },
        { label: "Status", value: "In development" },
      ]}
      teammate={
        <span role="img" aria-label="Eddy, the AI tester" className="-ml-1.5 grid size-7 place-items-center rounded-full bg-[#f0e2ff] ring-2 ring-bg">
          <EddyFace className="size-5" />
        </span>
      }
      film={<FlowtFilm />}
      note="Flowt’s own screens, played live in code. Tidewater is a sample shop, and its runs are sample data."
    >
      <Chapter label="Context" title="A tester for people who don’t have one">
        <p>
          I started Flowt in December 2025. You give it the address of a web app, on your own computer or online, and it
          opens the app in a real browser next to a chat.
        </p>
        <p>It’s my own product, so I do all of it: the idea, the interface, the API, the database and the AI model.</p>
      </Chapter>

      <Chapter label="Problem" title="Small changes break things nobody checked">
        <p>
          You rename a button, and checkout stops working. A browser test would catch it, but someone has to write that
          test in code, and then fix it every time the page changes. So it gets skipped.
        </p>
        <p>When a test does fail, “failed” isn’t enough. You need to know which step, what the page looked like, and why.</p>
      </Chapter>

      <Chapter label="Approach" title="Show the evidence, then ask">
        <p>
          <strong className="font-medium text-fg">Say it once.</strong> You describe a flow the way you’d explain it to a
          friend. Flowt writes the steps, then tries them in a fresh browser that isn’t allowed to submit anything.
        </p>
        <p>
          <strong className="font-medium text-fg">Never guess in silence.</strong> Every failure comes with its step, a
          screenshot and a reason. If a renamed button broke the test, Flowt finds the button again and replays the
          test, but you decide if it changes.
        </p>
        <p>
          <strong className="font-medium text-fg">Leave production alone.</strong> By default the live site is checked
          from a saved snapshot, so your real users never meet a test.
        </p>
      </Chapter>

      <Chapter
        label="Solution"
        title="One sentence, checked everywhere"
        figures={
          <>
            <Figure caption="One test on a phone screen in three browsers. The buy button is missing in WebKit; the switch shows where.">
              <BrowserCompare />
            </Figure>
            <Figure caption="On a pull request, Flowt builds the old and new versions and points to the line behind the failure.">
              <div className="relative isolate overflow-hidden rounded-2xl px-4 py-10 sm:py-16">
                <Image src="/work/flowt/coast.webp" alt="" fill sizes="1100px" className="-z-10 object-cover" />
                <div className="mx-auto max-w-[600px] overflow-hidden rounded-2xl bg-white text-sm text-neutral-900 shadow-2xl">
                  <p className="flex flex-wrap items-center gap-2 border-b border-neutral-200 p-4">
                    <IconGitPullRequest size={18} className="text-green-700" />
                    <strong className="text-base font-semibold">Tidy up the mobile buy bar</strong>
                    <span className="text-neutral-500">#214</span>
                  </p>
                  <div className="space-y-3 p-4 sm:p-5">
                    <p className="border-b border-neutral-200 pb-2 text-lg font-semibold">Flowt · Regression reproduced</p>
                    <p>The base passed. Two independent PR builds failed the same checks.</p>
                    <p>
                      <strong className="font-semibold">Likely cause</strong> ·{" "}
                      <span className="break-all text-[#1d4ed8]">src/components/BuyBar.tsx line 41</span>
                    </p>
                    <p>Restoring just this UI line made every configured check pass in two separate builds.</p>
                    <p className="rounded-md bg-neutral-100 p-3 font-mono text-[13px]">className=&quot;buy-bar&quot;</p>
                  </div>
                  <p className="flex items-center gap-3 border-t border-neutral-200 p-4">
                    <IconCircleX size={20} className="shrink-0 text-red-600" />
                    <span>
                      <strong className="font-semibold">Flowt PR verification</strong>{" "}
                      <span className="text-neutral-500">Failing</span>
                    </span>
                  </p>
                </div>
              </div>
            </Figure>
          </>
        }
      >
        <p>
          A saved test runs in three browsers and any screen size, on your computer, on staging, or inside a pull request.
          The report stays the same everywhere: what passed, what broke, and the proof.
        </p>
      </Chapter>

      <Chapter label="Build" title="Then I taught my own model to write the tests">
        <p>
          The interface is React. Behind it, a Python API drives real browsers with Playwright and streams the page back
          while the test runs.
        </p>
        <p>
          At first every test was written by a paid AI model, and the cost added up. So I trained a small one that runs
          on my own Mac. It’s based on the open Qwen3.5-2B, and I named it Eddy.
        </p>
        <Stack names={["React", "TanStack Start", "Tailwind", "FastAPI", "PostgreSQL", "Playwright", "Qwen3.5-2B"]} />
      </Chapter>

      <Chapter label="So far" title="Still in development, and already testing my own work">
        <Results rows={results} />
      </Chapter>
    </CaseStudy>
  );
}
