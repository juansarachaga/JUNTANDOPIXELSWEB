"use client";

import { useEffect, useRef, useState } from "react";

const letters = {
  p: "####.|#...#|#...#|####.|#....|#....|#....",
  i: "###|.#.|.#.|.#.|.#.|.#.|###",
  x: "#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",
  e: "#####|#....|#....|####.|#....|#....|#####",
  l: "#....|#....|#....|#....|#....|#....|#####",
  s: ".####|#....|#....|.###.|....#|....#|####.",
  accent: ".#|#."
};

function Letter({ shape, fill, x = 0 }: { shape: keyof typeof letters; fill: string; x?: number }) {
  return letters[shape].split("|").flatMap((row, y) =>
    [...row].map((cell, index) =>
      cell === "." ? null : (
        <rect
          key={`${index}-${y}`}
          x={x + index + 0.04}
          y={y + 0.04}
          width="0.92"
          height="0.92"
          fill={fill}
        />
      )
    )
  );
}

/** PÍXELES pierde la tilde y una E, una sola vez, al llegar a la sección. */
export default function FallingLetter() {
  const ref = useRef<SVGSVGElement>(null);
  const [state, setState] = useState<"" | "whole" | "falling">("");

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // Si ya está a la vista, queda como PIXELS.
    if (svg.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    setState("whole");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("falling");
          observer.disconnect();
        }
      },
      { threshold: 0.7 }
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg className={`fallingWord ${state}`} viewBox="0 0 47 7" ref={ref} aria-hidden="true">
      <Letter shape="p" fill="#1d4fd0" />
      <Letter shape="i" fill="#1f9d57" x={6} />
      <Letter shape="x" fill="#f2c84b" x={10} />
      <Letter shape="e" fill="#f07a2c" x={16} />
      <Letter shape="l" fill="#e8436a" x={22} />
      <g className="lastS">
        <Letter shape="s" fill="#7a55e0" />
      </g>
      <g className="fallenE">
        <Letter shape="e" fill="#6d9bd8" />
      </g>
      <g className="fallenAccent">
        <Letter shape="accent" fill="#6d9bd8" />
      </g>
    </svg>
  );
}
