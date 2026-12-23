"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const idleTime = 30000;
const activity = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"];

/** Tras 30 segundos sin actividad, el globo cruza la pantalla. */
export default function IdleBalloon() {
  const [flying, setFlying] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [flight, setFlight] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timer = 0;

    function wait() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.hidden) {
          wait();
          return;
        }
        setLeaving(false);
        setFlying(true);
      }, idleTime);
    }

    function onActivity() {
      setLeaving(true);
      wait();
    }

    wait();
    activity.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      activity.forEach((name) => window.removeEventListener(name, onActivity));
    };
  }, [flight]);

  if (!flying) {
    return null;
  }

  return (
    <div
      className={`idleSky${flight % 2 ? " back" : ""}${leaving ? " leaving" : ""}`}
      aria-hidden="true"
      onTransitionEnd={() => setFlying(false)}
    >
      <div
        className="idleBalloon"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) {
            setFlying(false);
            setFlight((current) => current + 1);
          }
        }}
      >
        <Image src="/globo-pixels.webp" alt="" width={1100} height={1250} sizes="230px" loading="eager" />
      </div>
    </div>
  );
}
