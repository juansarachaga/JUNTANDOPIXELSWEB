"use client";

import { useEffect, useRef, useState } from "react";
import Mascot from "./Mascot";

const idleTime = 30000;
const activity = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"];

type IdleBalloonProps = {
  paused: boolean;
  onFlying: (flying: boolean) => void;
};

/** Tras 30 segundos sin actividad, JP da una vuelta y regresa. Una sola vez por visita. */
export default function IdleBalloon({ paused, onFlying }: IdleBalloonProps) {
  const [flying, setFlying] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const flown = useRef(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timer = 0;

    function wait() {
      window.clearTimeout(timer);
      if (flown.current) {
        return;
      }
      timer = window.setTimeout(() => {
        if (document.hidden) {
          wait();
          return;
        }
        flown.current = true;
        setLeaving(false);
        setFlying(true);
        onFlying(true);
      }, idleTime);
    }

    function onActivity() {
      setLeaving(true);
      onFlying(false);
      wait();
    }

    wait();
    activity.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));

    return () => {
      window.clearTimeout(timer);
      activity.forEach((name) => window.removeEventListener(name, onActivity));
    };
  }, [paused, onFlying]);

  if (!flying) {
    return null;
  }

  return (
    <div
      className={`idleSky${leaving ? " leaving" : ""}`}
      aria-hidden="true"
      onTransitionEnd={(event) => event.target === event.currentTarget && setFlying(false)}
    >
      <div
        className="idleBalloon"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) {
            setFlying(false);
            onFlying(false);
          }
        }}
      >
        <Mascot />
      </div>
    </div>
  );
}
