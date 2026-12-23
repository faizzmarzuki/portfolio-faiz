"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import {
  IconArrowUp,
  IconMessageCircle,
  IconMoon,
  IconPointer,
  IconSun,
} from "@tabler/icons-react";
import Lenis from "lenis";
import { useTheme } from "next-themes";
import { avatar, themeVariables } from "@/constant/const";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Work" },
  { id: "team", label: "Team" },
];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Cursor({ name, color }: { name?: string; color: string }) {
  return (
    <span className="flex items-start drop-shadow-md">
      <svg width="18" height="20" viewBox="0 0 18 20" fill={color} stroke="#fff" strokeWidth="1.5">
        <path d="M1.5 1.5l14 6.2-6 2.1-2.6 6z" strokeLinejoin="round" />
      </svg>
      {name && (
        <span
          className="-ml-1 mt-3.5 rounded-full px-2 py-0.5 text-xs font-medium text-white"
          style={{ background: color }}
        >
          {name}
        </span>
      )}
    </span>
  );
}

/** Replaces the visitor's mouse pointer with one like Faiz's. Touch screens never see it. */
function VisitorCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [shown, setShown] = useState(false);
  const [clickable, setClickable] = useState(false);

  useEffect(() => {
    const page = document.documentElement;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return hide();
      const el = e.target as Element;
      x.set(e.clientX);
      y.set(e.clientY);
      // Text boxes keep the normal text pointer; the Spotify frame draws its own.
      const own = !el.closest?.("input, iframe");
      page.classList.toggle("own-cursor", own);
      setShown(own);
      setClickable(!!el.closest?.("a, button, .selection--resize i, .gear__item"));
    };
    const hide = () => {
      page.classList.remove("own-cursor");
      setShown(false);
    };
    // "over" also fires on entering the iframe, where moves stop arriving.
    addEventListener("pointermove", move);
    addEventListener("pointerover", move);
    page.addEventListener("pointerleave", hide);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", move);
      page.removeEventListener("pointerleave", hide);
      hide();
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden className="visitor-cursor" style={{ x, y }} hidden={!shown}>
      <div className={`origin-top-left transition-transform ${clickable ? "scale-125" : ""}`}>
        <Cursor name="You" color="#1f7ae0" />
      </div>
    </motion.div>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    // A thin band mid-screen; between two tracked sections the last one stays lit.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function VariablesPanel({ target }: { target: "light" | "dark" }) {
  return (
    <motion.div
      aria-hidden
      className="variables panel fixed right-4 top-[60px] z-50 w-[320px] rounded-2xl p-3 text-xs"
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="px-1 pb-2 font-medium">Variables</p>
      <div className="relative">
        <div className="grid grid-cols-3 border-y border-white/10 py-2 text-white/60">
          <span className="px-1">Name</span>
          <span className="px-2">Light</span>
          <span className="px-2">Dark</span>
        </div>
        {themeVariables.map((v) => (
          <div key={v.name} className="grid grid-cols-3 items-center py-1.5">
            <span className="px-1">{v.name}</span>
            {[v.light, v.dark].map((hex, i) => (
              <span key={i} className="flex items-center gap-1.5 px-2 font-mono text-[11px]">
                <span
                  className="h-3.5 w-3.5 rounded ring-1 ring-white/20"
                  style={{ background: hex }}
                />
                {hex.slice(1)}
              </span>
            ))}
          </div>
        ))}
        <motion.span
          className="absolute inset-y-0 w-1/3 rounded-md border-2 border-[#4c9bff]"
          style={{ left: target === "light" ? "33.333%" : "66.666%" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.12 }}
        />
        <motion.span
          className="absolute left-0 top-0"
          initial={{ x: 250, y: 260, opacity: 0 }}
          animate={{ x: target === "light" ? 145 : 243, y: 14, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
        >
          <Cursor color="#8638e5" name="Faiz" />
        </motion.span>
      </div>
    </motion.div>
  );
}

function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [target, setTarget] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    if (!target) return;
    const change = setTimeout(() => setTheme(target), 1100);
    const close = setTimeout(() => setTarget(null), 2400);
    return () => {
      clearTimeout(change);
      clearTimeout(close);
    };
    // setTheme gets a new identity when the theme changes, which would restart the timers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const toggle = useCallback(() => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    if (prefersReducedMotion()) setTheme(next);
    else setTarget((current) => current ?? next);
  }, [resolvedTheme, setTheme]);

  return { target, toggle };
}

// x is measured from the page centre so pins stay put when the window resizes.
type Point = { x: number; y: number };
type Draft = Point & { boxX: number; boxY: number };
const at = ({ x, y }: Point) => ({ left: `calc(50% + ${x}px)`, top: y });

function Comments({ active, onDone }: { active: boolean; onDone: () => void }) {
  // shortcut: comments live in memory, add a backend to keep or share them.
  const [pins, setPins] = useState<(Point & { text: string })[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);

  useEffect(() => {
    if (!active) setDraft(null);
  }, [active]);

  const place = (e: React.MouseEvent) => {
    const { clientWidth: width, clientHeight: height } = document.documentElement;
    const keyboard = e.detail === 0;
    const x = keyboard ? width / 2 : e.clientX;
    const y = keyboard ? height / 2 : e.clientY;
    setDraft({
      x: x - width / 2,
      y: y + window.scrollY,
      boxX: Math.max(12, Math.min(x + 12, width - 292)) - width / 2,
      boxY: Math.min(y + 8, height - 90) + window.scrollY,
    });
  };

  const submit = (form: FormData) => {
    const text = String(form.get("comment")).trim();
    if (!text || !draft) return;
    setPins([...pins, { x: draft.x, y: draft.y, text }]);
    onDone();
  };

  return (
    <>
      {pins.map((pin, i) => (
        <motion.button
          key={i}
          type="button"
          className="group absolute z-30 text-left"
          style={at(pin)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          aria-label={`Your comment: ${pin.text}`}
        >
          <Pin />
          <span className="panel absolute left-2 top-1 hidden w-max max-w-[220px] break-words rounded-xl px-3 py-2 text-sm group-hover:block group-focus:block">
            {pin.text}
          </span>
        </motion.button>
      ))}

      {active && (
        <button
          type="button"
          autoFocus
          aria-label="Place a comment"
          className="fixed inset-0 z-40 cursor-crosshair focus-visible:-outline-offset-4"
          onClick={place}
        />
      )}

      {active && draft && (
        <>
          <span className="absolute z-50" style={at(draft)}>
            <Pin />
          </span>
          <motion.form
            key={`${draft.x},${draft.y}`}
            className="panel absolute z-50 w-[280px] rounded-2xl p-2 ring-2 ring-[#4c9bff]"
            style={at({ x: draft.boxX, y: draft.boxY })}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onSubmit={(e) => {
              e.preventDefault();
              submit(new FormData(e.currentTarget));
            }}
          >
            <div className="flex items-center gap-2">
              <input
                name="comment"
                autoFocus
                required
                maxLength={200}
                autoComplete="off"
                placeholder="Add a comment"
                aria-label="Comment"
                className="min-w-0 flex-1 bg-transparent px-2 text-base focus-visible:outline-none placeholder:text-white/60"
              />
              <button
                type="submit"
                aria-label="Post comment"
                className="grid h-7 w-7 place-items-center rounded-full bg-[#1f7ae0] text-white"
              >
                <IconArrowUp size={16} />
              </button>
            </div>
            <p className="px-2 pt-1 text-[11px] text-white/60">Only you can see this.</p>
          </motion.form>
        </>
      )}
    </>
  );
}

function Pin() {
  return (
    <span className="grid h-7 w-7 -translate-y-full place-items-center rounded-full rounded-bl-none bg-[#8638e5] text-xs font-medium text-white ring-2 ring-white">
      Y
    </span>
  );
}

/** Bends the page behind the bar's edges like a lens. Only Chromium can filter a backdrop through SVG. */
function GlassLens() {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    if (!("userAgentData" in navigator)) return; // Elsewhere the CSS blur stands in.
    const el = ref.current!;
    const observer = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Red shifts sideways, blue shifts vertically; the blurred grey middle leaves the page undistorted.
  const map =
    size &&
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size.w}" height="${size.h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="7" y="7" width="${size.w - 14}" height="${size.h - 14}" rx="${size.h / 2 - 7}" fill="#800080" style="filter:blur(5px)"/></svg>`;

  return (
    <>
      {size && map && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="glass-lens" colorInterpolationFilters="sRGB">
            <feImage
              href={`data:image/svg+xml,${encodeURIComponent(map)}`}
              x="0"
              y="0"
              width={size.w}
              height={size.h}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="-46"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </svg>
      )}
      <span ref={ref} aria-hidden className="glass__lens" data-refract={size ? "" : undefined} />
    </>
  );
}

export function CanvasTools() {
  const active = useActiveSection();
  const { target, toggle } = useThemeSwitch();
  const [commenting, setCommenting] = useState(false);
  const stopCommenting = useCallback(() => setCommenting(false), []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setCommenting(false);
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if ((e.target as HTMLElement).closest?.("input, textarea")) return;
      const key = e.key.toLowerCase();
      if (key === "v") setCommenting(false);
      if (key === "c") {
        e.preventDefault(); // Or the letter lands in the comment box.
        setCommenting(true);
      }
      if (key === "d") toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return (
    <>
      <div aria-hidden className="faiz-cursor max-[999px]:hidden">
        {/* The panel has its own Faiz cursor; never show two. */}
        <div className={`transition-opacity duration-200 ${target ? "opacity-0" : ""}`}>
          <Cursor name="Faiz" color="#8638e5" />
        </div>
      </div>

      <VisitorCursor />

      <div className="fixed right-4 top-4 z-50 flex gap-2">
        <div aria-hidden className="panel flex h-9 items-center rounded-full px-1.5">
          <Image src={avatar} alt="" width={24} height={24} className="rounded-full" />
          <span className="-ml-1.5 grid h-6 place-items-center rounded-full bg-[#1f7ae0] px-2 text-[11px] font-medium ring-2 ring-[#2c2c2c]">
            You
          </span>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label="Switch theme"
          title="Switch theme (D)"
          className="panel grid h-9 w-9 place-items-center rounded-full"
        >
          <IconSun size={17} className="hidden dark:block" />
          <IconMoon size={17} className="dark:hidden" />
        </button>
      </div>
      <AnimatePresence>{target && <VariablesPanel target={target} />}</AnimatePresence>

      <Comments active={commenting} onDone={stopCommenting} />

      <motion.nav
        layoutRoot
        aria-label="Page"
        className="glass fixed inset-x-0 bottom-5 z-50 mx-auto flex w-fit items-center gap-0.5 p-[5px]"
      >
        <GlassLens />
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="dock-item"
            aria-current={active === id ? "location" : undefined}
          >
            {active === id && (
              <motion.span
                layoutId="dock-ink"
                className="glass__pill absolute inset-0"
                style={{ borderRadius: 999 }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{label}</span>
          </a>
        ))}
        <span className="mx-1 h-5 w-px bg-current opacity-15" />
        <button
          type="button"
          className="dock-item"
          aria-label="Pointer"
          aria-pressed={!commenting}
          onClick={stopCommenting}
        >
          <IconPointer size={16} />
          <kbd className="font-sans opacity-70 max-sm:hidden">V</kbd>
        </button>
        <button
          type="button"
          className="dock-item"
          aria-label="Comment"
          aria-pressed={commenting}
          onClick={() => setCommenting(true)}
        >
          <IconMessageCircle size={16} />
          <kbd className="font-sans opacity-70 max-sm:hidden">C</kbd>
        </button>
      </motion.nav>
    </>
  );
}
