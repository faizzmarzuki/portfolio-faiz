import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { LadleFilm } from "@/components/ladle-film";
import { Servings } from "@/components/servings";

export const metadata: Metadata = {
  title: "Ladle, recipes worth sharing — Faiz Marzuki",
  description: "Ladle is a place to share recipes and cook them one step at a time, with a helper called Lou.",
};

export default function Ladle() {
  return (
    <CaseStudy
      name="Ladle"
      icon={
        <>
          <Image src="/work/ladle/logo-black.svg" alt="" width={22} height={22} className="dark:hidden" />
          <Image src="/work/ladle/logo-white.svg" alt="" width={22} height={22} className="hidden dark:block" />
        </>
      }
      title="Recipes that stay with you while you cook"
      intro="Ladle is a place to share recipes and actually cook them: one step at a time, with timers and a helper called Lou."
      facts={[
        { label: "Role", value: "Product, design, build" },
        { label: "Year", value: "2026" },
        { label: "Status", value: "In development" },
      ]}
      teammate={
        <span role="img" aria-label="Lou, the AI kitchen helper" className="-ml-1.5 grid size-7 place-items-center rounded-full bg-[#f5cf8e] ring-2 ring-bg">
          <Image src="/work/ladle/lou-hello.svg" alt="" width={22} height={22} />
        </span>
      }
      film={<LadleFilm />}
      note="Ladle’s own screens, played live in code. The recipes and cooks are its built-in samples, and Lou’s answer is an example."
    >
      <Chapter label="Context" title="A recipe is read with messy hands">
        <p>
          I wanted a recipe site that’s as useful at the stove as it is on the sofa. Ladle has a feed, profiles, likes and
          comments, but the part I care about most starts when you press Cook.
        </p>
      </Chapter>

      <Chapter label="Problem" title="Recipe pages are made for reading, not cooking">
        <p>
          You scroll up for the amounts, down for the step, then leave to set a timer. If it’s written for two and you’re
          feeding four, you do the maths yourself. And the best recipes are often stuck inside a video.
        </p>
      </Chapter>

      <Chapter
        label="Approach"
        title="Put everything the step needs on the step"
        figures={
          <Figure caption="Change the servings. These are the amounts Ladle works out, fractions included.">
            <Servings />
          </Figure>
        }
      >
        <p>
          <strong className="font-medium text-fg">One step, one screen.</strong> A photo or clip, a sentence and a timer.
          The ingredients are one tap away.
        </p>
        <p>
          <strong className="font-medium text-fg">Let the amounts follow.</strong> Pick how many people are eating and the
          whole list changes with you.
        </p>
        <p>
          <strong className="font-medium text-fg">Keep Lou on topic.</strong> Lou finds swaps, writes recipes and answers
          cooking questions. Ask about anything else and Lou won’t bite.
        </p>
      </Chapter>

      <Chapter label="Solution" title="From a cooking video to a recipe you can follow">
        <p>
          Give Ladle a cooking video and it listens to the person talking, writes the ingredients and steps, and cuts a
          short clip for each step. You check the draft before anyone else sees it.
        </p>
        <p>
          That runs on the same computer as Ladle. The video isn’t sent to another company, and it’s deleted straight
          after.
        </p>
      </Chapter>

      <Chapter label="Build" title="One small server, one small model">
        <p>
          The site is plain JavaScript and CSS on a Node server with SQLite. The video reader uses SEA-LION, an open
          model made for Southeast Asia that is small enough for a laptop.
        </p>
        <p>
          Lou runs on OpenAI with each person’s own key. The key stays in their browser and never passes through Ladle’s
          server.
        </p>
        <Stack names={["JavaScript", "Node.js", "SQLite", "SEA-LION v5", "llama.cpp", "ffmpeg", "OpenAI"]} />
      </Chapter>

      <Chapter label="So far" title="Running on my Mac, and Flowt’s favourite test subject">
        <Results
          rows={[
            { number: "1", text: "package installed to run the whole server" },
            { number: "20 min", text: "is the longest video it will turn into a recipe" },
            { number: "< $0.01", text: "is the most a message to Lou is set up to cost" },
          ]}
        />
      </Chapter>
    </CaseStudy>
  );
}
