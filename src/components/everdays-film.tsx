"use client";

import { Film, type Shot } from "@/components/film";

const SHOTS = {
  outline: { length: 1700, screen: "outline", look: "window", pad: 44, max: 1, cursor: "projector", caption: "The room draws itself while it loads" },
  room: { length: 2300, screen: "night", look: "window", pad: 44, max: 1, cursor: "projector", caption: "Then the lights come on" },
  projector: { length: 2600, screen: "night", look: "projector", pad: 50, max: 2, cursor: "projector", caption: "The studio’s own films play on the wall" },
  seat: { length: 1500, screen: "night", look: "seat", pad: 110, max: 2, cursor: "seat", click: true, caption: "Click the people to talk to them" },
  talk: { length: 1900, screen: "talk", look: "window", pad: 44, max: 1, cursor: "chat", caption: "Click the people to talk to them" },
  ask: { length: 1900, screen: "talk", look: "chat", pad: 36, max: 2, cursor: "answer", click: true, caption: "Click the people to talk to them" },
  price: { length: 3200, screen: "price", look: "paper", pad: 6, max: 1.7, cursor: "corner", click: true, caption: "The price list is a stack of paper you hold" },
  page: { length: 2600, screen: "price2", look: "paper", pad: 6, max: 1.7, cursor: "corner", caption: "Turn the page for each package" },
  board: { length: 2300, screen: "board", look: "window", pad: 44, max: 1, cursor: "pinned", click: true, caption: "The About page is a pinboard" },
  photo: { length: 2800, screen: "photo", look: "held", pad: 20, max: 1.6, cursor: "note", caption: "Take a photo down to read its note" },
  day: { length: 3000, screen: "day", look: "light", pad: 60, max: 2, cursor: "light", caption: "When it’s day in Malaysia, it’s day in the room" },
} satisfies Record<string, Shot & { screen: string }>;

const screens = [...new Set(Object.values(SHOTS).map(({ screen }) => screen))];

/** Where things sit in the captures, in percent: left, top, width, height. */
const spots = {
  projector: [23.6, 25, 17.6, 35],
  seat: [48, 53, 7, 25],
  chat: [55, 42, 40.5, 43],
  answer: [57, 61, 20, 4],
  paper: [29.5, 9, 42, 85],
  corner: [58, 70, 8, 8],
  pinned: [28, 42, 11, 14],
  held: [17, 16, 63, 64],
  note: [60, 40, 18, 28],
  light: [44, 36, 18, 38],
};

export function EverdaysFilm() {
  return (
    <Film
      shots={SHOTS}
      still="room"
      scene="radial-gradient(circle at 50% 20%, #7a3b17, #1a0c06 75%)"
      label="The everdays.co website: a 3D film studio where the projector plays, the people answer questions, prices are read from sheets of paper, and photos come off a pinboard."
    >
      {(name) => (
        <div data-film="window" className="relative h-[640px] overflow-hidden rounded-2xl bg-black shadow-2xl">
          {screens.map((screen) => (
            // eslint-disable-next-line @next/next/no-img-element -- the camera enlarges these, so they must arrive at full size.
            <img
              key={screen}
              src={`/work/everdays/${screen}.webp`}
              alt=""
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${screen === SHOTS[name].screen ? "" : "opacity-0"}`}
            />
          ))}
          {Object.entries(spots).map(([spot, [left, top, width, height]]) => (
            <span key={spot} data-film={spot} className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />
          ))}
        </div>
      )}
    </Film>
  );
}
