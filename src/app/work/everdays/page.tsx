import { IconMovie } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { DayNight } from "@/components/day-night";
import { EverdaysFilm } from "@/components/everdays-film";

export const metadata: Metadata = {
  title: "everdays.co, a film studio you can walk into — Faiz Marzuki",
  description: "The website of a wedding film studio, built as a 3D room you can look around.",
};

export default function Everdays() {
  return (
    <CaseStudy
      name="everdays.co"
      icon={<IconMovie size={20} />}
      title="A website you walk into, not scroll"
      intro="everdays.co makes wedding and event films. Its website is their studio: a 3D room where the films play and every object is a page."
      facts={[
        { label: "Role", value: "Design, 3D, build" },
        { label: "Year", value: "2026" },
        { label: "Status", value: "In development" },
      ]}
      film={<EverdaysFilm />}
      note="Captured from the real 3D room, with the camera moves added in code. Prices are from the studio’s 2027 guide."
    >
      <Chapter label="Context" title="A studio that sells a feeling">
        <p>
          everdays.co films weddings and events. Couples choose a filmmaker by how the work makes them feel, long before
          they compare packages.
        </p>
      </Chapter>

      <Chapter label="Problem" title="Every wedding film site looks the same">
        <p>
          A big video, a grid of couples, a contact form. They all say “cinematic”, and an hour later you can’t remember
          which one you were on.
        </p>
      </Chapter>

      <Chapter
        label="Approach"
        title="Make the room do the talking"
        figures={
          <Figure caption="The room follows the clock in Malaysia. In the daytime, light comes through the blinds.">
            <DayNight />
          </Figure>
        }
      >
        <p>
          <strong className="font-medium text-fg">Every object is a page.</strong> The projector is the showreel, the
          typewriter is the price list and the pinboard is About.
        </p>
        <p>
          <strong className="font-medium text-fg">Let things take a moment.</strong> Pick a film and someone gets up,
          takes the reel from the shelf and threads it. It’s slower than a play button, and that’s the point.
        </p>
        <p>
          <strong className="font-medium text-fg">Always leave a door.</strong> Home, Services, Showcase and About stay
          at the top, and visitors who turn animations off go straight there.
        </p>
      </Chapter>

      <Chapter
        label="Solution"
        title="Small things you’d tell a friend about"
        figures={
          <Figure caption="Prices and photos are held in your hands, so they’re read one at a time.">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["price", "A paper price list held in two hands"],
                ["photo", "A printed photo and a yellow note held in two hands"],
              ].map(([name, alt]) => (
                <div key={name} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black">
                  <Image src={`/work/everdays/${name}.webp`} alt={alt} fill sizes="(min-width: 640px) 760px, 640px" className="object-cover" />
                </div>
              ))}
            </div>
          </Figure>
        }
      >
        <p>
          The people in the room answer questions and lead you to the right place. The calendar on the wall shows which
          dates are free. While everything loads, the room is sketched in white lines, so waiting is part of the show.
        </p>
      </Chapter>

      <Chapter label="Build" title="A whole room in one file">
        <p>
          The room runs in the browser with Three.js. The lights, film grain and paper are drawn in code, the hands turn
          the pages, and the films are shown in black and white while they play.
        </p>
        <p>Everything is packed into a single web page, films included, so there’s nothing else to host.</p>
        <Stack names={["Three.js", "WebGL", "JavaScript", "3D animation"]} />
      </Chapter>

      <Chapter label="So far" title="The room is built. Next, it opens">
        <Results
          rows={[
            { number: "1", text: "file holds the whole site" },
            { number: "6", text: "sheets of paper in the price list" },
            { number: "2", text: "people in the room who talk back" },
          ]}
        />
      </Chapter>
    </CaseStudy>
  );
}
