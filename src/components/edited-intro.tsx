"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Cursor } from "@/components/canvas-tools";
import { Reveal } from "@/components/reveal";
import { avatar, type Copy } from "@/constant/const";
import { clampSize, dragSize, MAX, MIN } from "@/lib/photo-size";

const START = 56;
const END = 88;
const edited = new Set<string>(); // Intros Faiz already shortened this visit.
const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]]; // Same order as the .selection handles.
const glide = { duration: 0.8, ease: [0.65, 0, 0.35, 1] as const };

type Edit = { index: number; typed: string | null }; // null: the old text is selected.

/** Photo, heading and intro text. Faiz's cursor resizes the photo and shortens the text, once per visit. */
export function EditedIntro({
  copy,
  className = "",
  decor,
  children,
}: {
  copy: Copy;
  className?: string;
  decor?: React.ReactNode;
  /** Goes between the photo and the text. */
  children: React.ReactNode;
}) {
  const original = useMemo(() => [copy.claim, ...copy.paragraphs], [copy]);
  const short = useMemo(() => [copy.short.claim, ...copy.short.paragraphs], [copy]);
  const [done] = useState(() => edited.has(copy.claim));
  const root = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);
  const blocks = useRef<(HTMLParagraphElement | null)[]>([]);
  const taken = useRef(false); // The visitor resized the photo, so Faiz leaves it alone.

  const size = useMotionValue(done ? END : START);
  const shiftX = useMotionValue(0);
  const shiftY = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const [here, setHere] = useState(false);
  const [holding, setHolding] = useState(false);
  const [texts, setTexts] = useState(done ? short : original);
  const [edit, setEdit] = useState<Edit | null>(null);

  useMotionValueEvent(size, "change", (v) =>
    slider.current?.setAttribute("aria-valuenow", String(Math.round(v)))
  );

  useEffect(() => {
    if (done) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setTexts(short);

    let gone = false;
    const page = document.documentElement;
    const sleep = (ms: number) =>
      new Promise<void>((done) => setTimeout(() => !gone && done(), ms)); // Never resumes once gone.
    const spot = (r: DOMRect, dx: number, dy: number) => {
      const base = root.current!.getBoundingClientRect();
      return [r.right - base.left + dx, r.bottom - base.top + dy];
    };
    const goTo = async ([toX, toY]: number[]) => {
      // Wait for the movement itself, not a timer: slow devices drop frames.
      await Promise.all([animate(x, toX, glide), animate(y, toY, glide)]);
      await sleep(50);
    };
    const drifting = () => {
      const r = document.querySelector(".faiz-cursor")!.getBoundingClientRect();
      const base = root.current!.getBoundingClientRect();
      // It is not shown on small screens: come and go at the right edge instead.
      return r.width ? [r.left - base.left, r.top - base.top] : [base.width - 60, 0];
    };

    const resize = async () => {
      await goTo(spot(photo.current!.getBoundingClientRect(), 3, 3));
      if (taken.current) return;
      setHolding(true);
      await sleep(250);
      for (const to of [128, END]) {
        if (taken.current) break;
        const [x0, y0, from] = [x.get(), y.get(), size.get()];
        const run = animate(size, to, {
          ...glide,
          onUpdate: (v) => {
            if (taken.current) return run.stop();
            x.set(x0 + v - from);
            y.set(y0 + v - from);
          },
        });
        await run;
        await sleep(200);
      }
      setHolding(false);
    };

    const retype = async (index: number) => {
      const el = blocks.current[index]!;
      await goTo(spot(el.getBoundingClientRect(), -40, -10));
      el.style.height = `${el.offsetHeight}px`; // Hold the page still while the text is gone.
      setEdit({ index, typed: null });
      await sleep(450);
      for (let n = 0; n <= short[index].length; n++) {
        setEdit({ index, typed: short[index].slice(0, n) });
        await sleep(20);
        const [toX, toY] = spot(caret.current!.getBoundingClientRect(), 4, -4);
        x.set(toX);
        y.set(toY);
      }
      setTexts((all) => all.map((t, i) => (i === index ? short[i] : t)));
      setEdit(null);
      await sleep(50);
      const held = el.style.height;
      el.style.height = "auto";
      const height = el.offsetHeight;
      el.style.height = held;
      await animate(el, { height }, { duration: 0.3 });
      await sleep(50);
      el.style.height = "";
    };

    const perform = async () => {
      await sleep(1800); // Let the page finish appearing.
      const [fromX, fromY] = drifting();
      x.set(fromX);
      y.set(fromY);
      page.dataset.faizBusy = "";
      setHere(true);
      if (!taken.current) await resize();
      for (let i = 0; i < short.length; i++) await retype(i);
      edited.add(copy.claim);
      await goTo(drifting());
      setHere(false);
      delete page.dataset.faizBusy;
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      perform();
    });
    observer.observe(photo.current!);
    return () => {
      gone = true;
      observer.disconnect();
      delete page.dataset.faizBusy;
    };
  }, [copy, done, short, size, x, y]);

  const grab = (e: React.PointerEvent, [sx, sy]: number[]) => {
    if (e.button !== 0) return;
    e.preventDefault(); // No text selection or image drag.
    taken.current = true;
    size.stop();
    setHolding(true);
    const start = size.get();
    const { clientX, clientY, pointerId } = e;
    const done = new AbortController();
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      const next = dragSize(start, ev.clientX - clientX, ev.clientY - clientY, sx, sy);
      size.set(next);
      // Pin the opposite corner, so the dragged one stays under the pointer.
      if (sx < 0) shiftX.set(start - next);
      if (sy < 0) shiftY.set(start - next);
    };
    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      done.abort();
      setHolding(false);
      animate(shiftX, 0, { duration: 0.35 });
      animate(shiftY, 0, { duration: 0.35 });
    };
    addEventListener("pointermove", move, { signal: done.signal });
    addEventListener("pointerup", end, { signal: done.signal });
    addEventListener("pointercancel", end, { signal: done.signal });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 8, ArrowUp: 8, ArrowLeft: -8, ArrowDown: -8 }[e.key];
    if (!step) return;
    e.preventDefault();
    taken.current = true;
    size.set(clampSize(size.get() + step));
  };

  const text = (i: number) =>
    edit?.index !== i ? (
      texts[i]
    ) : (
      <>
        <span className="sr-only">{short[i]}</span>
        <span aria-hidden>
          {edit.typed === null ? <mark className="retype">{texts[i]}</mark> : edit.typed}
          <span ref={caret} className="caret" />
        </span>
      </>
    );
  const block = (i: number) => (el: HTMLParagraphElement | null) => {
    blocks.current[i] = el;
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <Reveal className="w-fit">
        <motion.div
          ref={photo}
          className="group relative z-10"
          style={{ width: size, height: size, x: shiftX, y: shiftY }}
        >
          <Image
            src={avatar}
            alt="Faiz Marzuki"
            width={MAX}
            height={MAX}
            priority
            draggable={false}
            className="h-full w-full rounded-full"
          />
          <div
            ref={slider}
            role="slider"
            tabIndex={0}
            aria-label="Photo size"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={done ? END : START}
            onKeyDown={onKey}
            className={`selection selection--green selection--resize transition-opacity duration-200 focus-visible:opacity-100 group-hover:opacity-100 ${holding ? "" : "opacity-0"}`}
          >
            {corners.map((corner, i) => (
              <i key={i} onPointerDown={(e) => grab(e, corner)} />
            ))}
            <b>Image</b>
          </div>
        </motion.div>
      </Reveal>
      {children}
      <Reveal delay={0.1} className="mt-3">
        <p
          ref={block(0)}
          className="text-[22px] font-medium leading-[27.5px] tracking-[-0.02em]"
        >
          {text(0)}
        </p>
      </Reveal>
      {copy.paragraphs.map((_, i) => (
        <Reveal key={i} delay={0.15 + i * 0.05} className="mt-4">
          <p ref={block(i + 1)} className="leading-6 text-soft">
            {text(i + 1)}
          </p>
        </Reveal>
      ))}
      {decor}
      <motion.div
        aria-hidden
        className={`agent-cursor transition-opacity duration-200 ${here ? "" : "opacity-0"}`}
        style={{ x, y }}
      >
        <Cursor name="Faiz" color="#8638e5" />
      </motion.div>
    </div>
  );
}
