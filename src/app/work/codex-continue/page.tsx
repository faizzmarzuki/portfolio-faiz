import type { Metadata } from "next";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { CodexContinueFilm } from "@/components/codex-continue-film";
import { Dash, DashStates } from "@/components/dash";

export const metadata: Metadata = {
  title: "Codex Continue, for when the limit resets at 2am — Faiz Marzuki",
  description: "A small Mac app that picks your Codex chats back up when the usage limit resets.",
};

export default function CodexContinue() {
  return (
    <CaseStudy
      name="Codex Continue"
      icon={<Dash className="size-5 text-[#0c9148] dark:text-[#3fe08a]" />}
      title="Your limit resets at 2am. You don’t have to"
      intro="Codex Continue is a small Mac app. When a Codex chat stops on its usage limit, it waits for the reset and tells the chat to carry on."
      facts={[
        { label: "Role", value: "Product, design, build" },
        { label: "Year", value: "2026" },
        { label: "Status", value: "Running on my Mac" },
      ]}
      film={<CodexContinueFilm />}
      note="The app’s own panel, played live in code. The chat and times are examples. An independent project, not made by OpenAI."
    >
      <Chapter label="Context" title="I kept waiting for a clock">
        <p>
          I build most of my projects after work, with Codex doing long jobs beside me. Codex has a five-hour limit and a
          weekly one, and a big job can run into either.
        </p>
        <p>
          When that happens the chat stops halfway. All it needs is one word, “continue”, but only after the limit has
          reset, which is often when I’m asleep or at my day job.
        </p>
      </Chapter>

      <Chapter label="Problem" title="Hours lost to one missing word">
        <p>
          A limit that resets at 2am and a person who wakes up at 7 means five hours where nothing happens. The other
          choice is an alarm, and nobody should get up at night to type one word.
        </p>
      </Chapter>

      <Chapter
        label="Approach"
        title="Wait properly, then get out of the way"
        figures={
          <Figure caption="This is Dash, the menu bar icon. Flip the switch to see what happens when the limit resets.">
            <DashStates />
          </Figure>
        }
      >
        <p>
          <strong className="font-medium text-fg">Respect the limit.</strong> It doesn’t get around anything. It asks Codex
          if you’re allowed to carry on, and waits until the answer is yes.
        </p>
        <p>
          <strong className="font-medium text-fg">Only wake what stopped.</strong> Chats you finished or cancelled yourself
          are left alone.
        </p>
        <p>
          <strong className="font-medium text-fg">Tell you with the icon.</strong> Dash blinks while it waits, runs when it
          sends, and closes its eyes when the app is off.
        </p>
      </Chapter>

      <Chapter label="Use case" title="Start a long job, then go to bed">
        <p>
          Leave it on overnight or while you’re at work. It keeps the Mac from going to sleep on its own, and stopped
          chats start again within about two minutes of the reset.
        </p>
        <p>
          You can also queue what comes next. Pick a chat, write the prompt, and it goes in when that chat is free. Each
          chat gets one at a time, so a new limit can’t swallow the whole queue.
        </p>
      </Chapter>

      <Chapter label="Build" title="A small panel over a small script">
        <p>
          The menu bar app is SwiftUI. The watching is one Python script that reads Codex’s own chat logs and asks its
          local server about the limit, so checking uses none of your allowance.
        </p>
        <p>There’s no account to make, and no server of mine between you and Codex.</p>
        <Stack names={["Swift", "SwiftUI", "AppKit", "Python", "Codex CLI"]} />
      </Chapter>

      <Chapter label="So far" title="Already doing the waiting on my Mac">
        <Results
          rows={[
            { number: "2 min", text: "between checks" },
            { number: "0", text: "Codex usage spent on checking" },
            { number: "0", text: "extra packages to install" },
          ]}
        />
      </Chapter>
    </CaseStudy>
  );
}
