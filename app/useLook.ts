"use client";

import { RefObject, useEffect } from "react";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** JP sigue con la mirada el mouse, el dedo y el desplazamiento de la página. */
export function useLook(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const root = document.documentElement.style;
    let frame = 0;
    let rest = 0;
    let lastScroll = window.scrollY;

    function look(x: number, y: number) {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        root.setProperty("--look-x", clamp(x).toFixed(2));
        root.setProperty("--look-y", clamp(y).toFixed(2));
      });
      window.clearTimeout(rest);
      rest = window.setTimeout(() => {
        root.removeProperty("--look-x");
        root.removeProperty("--look-y");
      }, 2500);
    }

    function onPointer(event: PointerEvent) {
      const box = target.current?.getBoundingClientRect();
      if (box) {
        look(
          (event.clientX - box.left - box.width / 2) / 220,
          (event.clientY - box.top - box.height / 3) / 220
        );
      }
    }

    function onScroll() {
      const down = window.scrollY > lastScroll;
      lastScroll = window.scrollY;
      look(-0.4, down ? 1 : -1);
    }

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
      root.removeProperty("--look-x");
      root.removeProperty("--look-y");
    };
  }, [target]);
}
