"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { balloonPixels } from "./PixelArt";

/** Los pixels sueltos se juntan y forman el globo, una sola vez, al llegar a la sección. */
export default function JoiningPixels() {
  const ref = useRef<SVGSVGElement>(null);
  const [loose, setLoose] = useState(false);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // Si ya está a la vista, queda armado.
    if (svg.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    setLoose(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoose(false);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      className={`joining${loose ? " loose" : ""}`}
      viewBox="0 0 21 26"
      ref={ref}
      aria-hidden="true"
    >
      {balloonPixels.map((pixel) => (
        <rect
          key={`${pixel.x}-${pixel.y}`}
          x={pixel.x + 0.04}
          y={pixel.y + 0.04}
          width="0.92"
          height="0.92"
          fill={pixel.fill}
          style={
            {
              "--x": `${pixel.fromX}px`,
              "--y": `${pixel.fromY}px`,
              transitionDelay: `${pixel.delay}ms`
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}
