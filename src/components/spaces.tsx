"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ComponentProps, useCallback, useEffect } from "react";
import { createSwipe } from "@/lib/swipe";

/** The pages, left to right, like desktops on a Mac. */
export const spaces = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

/** Where a path sits in `spaces`. Pages inside one, like /work/flowt, count as that space. */
export const spaceOf = (path: string) =>
  spaces.findIndex(({ href }) => path === href || (href !== "/" && path.startsWith(`${href}/`)));

/** True once the visitor has switched page: the next one slides in complete, without fading in. */
export const journey = { moved: false };

let landed: (() => void) | null = null; // Set while the next page is loading.
let latest: ViewTransition | null = null;

function useSwitchSpace() {
  const router = useRouter();
  const path = usePathname();

  return useCallback(
    (href: string) => {
      if (landed) return;
      if (href === path) return scrollTo({ top: 0, behavior: "smooth" });
      journey.moved = true;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (still || !document.startViewTransition) return router.push(href);

      const page = document.documentElement;
      const by = spaceOf(href) - spaceOf(path);
      page.dataset.swipe = by > 0 ? "next" : by < 0 ? "previous" : href === spaces[spaceOf(href)]?.href ? "close" : path === spaces[spaceOf(path)]?.href ? "open" : "next";
      // Starting one while another still slides cuts that one short, so quick clicks all count.
      const slide = (latest = document.startViewTransition(
        () =>
          new Promise<void>((done) => {
            landed = done;
            router.push(href);
          })
      ));
      slide.ready.catch(() => {}); // Skipped (hidden tab, slow network): the page still changes.
      slide.updateCallbackDone.catch(() => {});
      slide.finished
        .catch(() => {})
        .finally(() => {
          if (slide !== latest) return;
          landed = null; // Also when the page never came.
          delete page.dataset.swipe;
        });
    },
    [path, router]
  );
}

export function SpaceLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const go = useSwitchSpace();
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // New tab or window.
        e.preventDefault();
        go(href);
      }}
    />
  );
}

/** Two fingers sideways on a trackpad, or one on a touch screen, changes page. macOS keeps three-finger swipes to itself. */
export function SpaceSwipe() {
  const go = useSwitchSpace();
  const path = usePathname();

  useEffect(() => {
    landed?.();
    landed = null;
  }, [path]);

  useEffect(() => {
    const step = (by: number) => {
      if (!by) return;
      const here = spaceOf(path);
      // Swiping back from a project closes it.
      const next = by < 0 && spaces[here]?.href !== path ? spaces[here] : spaces[here + by];
      if (next) go(next.href);
    };
    const swipe = createSwipe();
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey) step(swipe(e.deltaX, e.deltaY, e.timeStamp)); // Ctrl means pinch to zoom.
    };

    let from: Touch | null = null;
    const start = (e: TouchEvent) => {
      const own = (e.target as Element).closest?.(".selection--resize, input");
      from = e.touches.length === 1 && !own ? e.touches[0] : null;
    };
    const end = (e: TouchEvent) => {
      if (!from) return;
      const dx = from.clientX - e.changedTouches[0].clientX;
      const dy = from.clientY - e.changedTouches[0].clientY;
      from = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) step(Math.sign(dx));
    };

    addEventListener("wheel", wheel, { passive: true });
    addEventListener("touchstart", start, { passive: true });
    addEventListener("touchend", end, { passive: true });
    return () => {
      removeEventListener("wheel", wheel);
      removeEventListener("touchstart", start);
      removeEventListener("touchend", end);
    };
  }, [go, path]);

  return null;
}
