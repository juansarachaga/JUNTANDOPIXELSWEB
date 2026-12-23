"use client";

import { useEffect, useState } from "react";
import Mascot from "./Mascot";

const idleTime = 30000;
const activity = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"];

type IdleBalloonProps = {
  paused: boolean;
  onFlying: (flying: boolean) => void;
};

/** Tras 30 segundos sin actividad, JP sale de su esquina, da una vuelta y regresa. */
export default function IdleBalloon({ paused, onFlying }: IdleBalloonProps) {
  const [flying, setFlying] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [flight, setFlight] = useState(0);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
  }, [flight, paused, onFlying]);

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
            setFlight((current) => current + 1);
          }
        }}
      >
        <Mascot />
      </div>
    </div>
  );
}
