"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

// A contour drawing also serves as the poster before the WebGL chunk arrives.
const contours = Array.from({ length: 18 }, (_, i) => {
  const points = Array.from({ length: 150 }, (_, j) => {
    const a = j * Math.PI / 50 + i * .04;
    return `${(78 * Math.cos(a) * (i % 2 ? 1 : -1)).toFixed(2)},${(j - 75)*2.5}`;
  });
  return `M${points.join("L")}`;
});

export function Sculpture({ caption, roles, zh }: {
  caption: RefObject<HTMLSpanElement | null>;
  roles: readonly string[];
  zh: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let disposed = false;
    let release: (() => void) | undefined;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const load = async () => {
      release?.();
      release = undefined;
      setReady(false);
      if (caption.current) caption.current.textContent = roles[0];
      if (media.matches) return;
      const { mount } = await import("./particle-knot");
      if (disposed || media.matches || release) return;
      release = mount(node, (stage, fraction) => {
        const label = roles[stage % roles.length];
        const next = label.slice(0, Math.round(label.length * fraction));
        if (caption.current && caption.current.textContent !== next) caption.current.textContent = next;
      });
      setReady(Boolean(release));
    };
    const start = () => void load().catch(() => setReady(false));
    start();
    media.addEventListener("change", start);
    return () => {
      disposed = true;
      media.removeEventListener("change", start);
      release?.();
    };
  }, [caption, roles]);

  return (
    <button type="button" disabled={!ready} aria-label={zh ? "切换粒子形态" : "Show next particle formation"}
      className="relative order-2 mx-auto aspect-square w-[min(88vw,38svh,23rem)] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-signal disabled:cursor-default md:absolute md:left-[50%] md:top-1/2 md:w-[min(53%,80svh)] md:-translate-y-1/2">
      {!ready && <svg aria-hidden="true" viewBox="-240 -240 480 480" fill="none" stroke="currentColor" strokeDasharray="2 3" className="absolute inset-0 size-full rotate-30 text-signal opacity-65">
        {contours.map(path => <path key={path} d={path} />)}
      </svg>}
      <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute -inset-[22%] size-[144%] max-w-none ${ready ? "" : "invisible"}`} />
    </button>
  );
}
