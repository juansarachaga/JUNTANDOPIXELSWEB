"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import IdleBalloon from "./IdleBalloon";
import Mascot from "./Mascot";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  Answers,
  ending,
  greeting,
  priceAnswer,
  priceQuestion,
  projects,
  summary,
  timeQuestion,
  times,
  undecided
} from "./guideFlow";
import { whatsappGreeting, whatsappHref } from "./site";
import { track } from "./track";
import { useLook } from "./useLook";

type Message = { from: "jp" | "visita"; text: string };
type Step = "project" | "detail" | "time" | "end";

const firstMessage: Message = { from: "jp", text: greeting };
const seenKey = "jp-saludo";

export default function Guide() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [hello, setHello] = useState(false);
  const [happy, setHappy] = useState(false);
  const [step, setStep] = useState<Step>("project");
  const [answers, setAnswers] = useState<Answers>({});
  const [messages, setMessages] = useState<Message[]>([firstMessage]);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const happyTimer = useRef(0);

  useLook(launcher);

  useEffect(() => () => window.clearTimeout(happyTimer.current), []);

  // Saluda una sola vez por visitante.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(seenKey)) {
        return;
      }
    } catch {
      return;
    }

    const show = window.setTimeout(() => {
      setHello(true);
      try {
        window.localStorage.setItem(seenKey, "1");
      } catch {}
    }, 6000);
    const hide = window.setTimeout(() => setHello(false), 16000);

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (open) {
      panel.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, open]);

  function openGuide() {
    setHello(false);
    setOpen(true);
    celebrate(1200);
    track("guia_abierta");
  }

  function close() {
    setOpen(false);
    // El botón está oculto hasta el próximo cuadro.
    window.requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  function celebrate(time: number) {
    setHappy(true);
    window.clearTimeout(happyTimer.current);
    happyTimer.current = window.setTimeout(() => setHappy(false), time);
  }

  function say(visita: string, jp: string) {
    setMessages((current) => [
      ...current,
      { from: "visita", text: visita },
      { from: "jp", text: jp }
    ]);
    // La opción tocada desaparece: el foco vuelve al panel.
    panel.current?.focus({ preventScroll: true });
  }

  function choose(option: string) {
    if (step === "project") {
      if (option === priceQuestion) {
        say(option, priceAnswer);
        return;
      }

      const project = projects.find((item) => item.label === option);
      setAnswers({ project: option });
      celebrate(900);
      if (project?.question) {
        say(option, project.question);
        setStep("detail");
      } else {
        say(option, undecided + timeQuestion);
        setStep("time");
      }
    } else if (step === "detail") {
      setAnswers((current) => ({ ...current, detail: option }));
      say(option, timeQuestion);
      setStep("time");
    } else {
      setAnswers((current) => ({ ...current, time: option }));
      say(option, ending);
      celebrate(3000);
      setStep("end");
      track("guia_completada", { proyecto: answers.project || "" });
    }
  }

  function restart() {
    setAnswers({});
    setMessages([firstMessage]);
    setStep("project");
    panel.current?.focus({ preventScroll: true });
  }

  const askedPrice = messages.some((message) => message.text === priceQuestion);
  const options = {
    project: [...projects.map((item) => item.label), ...(askedPrice ? [] : [priceQuestion])],
    detail: projects.find((item) => item.label === answers.project)?.answers ?? [],
    time: times,
    end: []
  }[step];

  return (
    <>
      <IdleBalloon paused={open} onFlying={setAway} />

      {open ? (
        <div
          className="guide"
          role="dialog"
          aria-label="JP, guía de Juntando Pixels"
          tabIndex={-1}
          ref={panel}
          onKeyDown={(event) => event.key === "Escape" && close()}
        >
          <div className="guideTop">
            <Mascot happy={happy} />
            <p>
              <strong>JP</strong>
              Guía de Juntando Pixels
            </p>
            <button type="button" onClick={close} aria-label="Cerrar">
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="guideLog" ref={log} role="log">
            {messages.map((message, index) => (
              <p key={index} className={message.from}>
                {message.text}
              </p>
            ))}
          </div>

          {step === "end" ? (
            <div className="guideEnd">
              <a
                className="button primary"
                href={whatsappHref(summary(answers))}
                target="_blank"
                rel="noreferrer"
                data-origen="jp"
              >
                <WhatsAppIcon />
                Mandar por WhatsApp
              </a>
              <Link className="button secondary" href="/consulta">
                Ir al formulario
              </Link>
              <button className="guideLink" type="button" onClick={restart}>
                Empezar de nuevo
              </button>
            </div>
          ) : (
            <div className="guideOptions">
              {options.map((option) => (
                <button key={option} type="button" onClick={() => choose(option)}>
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : null}

      <div className={`guideDock${open ? " hidden" : ""}`}>
        {hello ? (
          <button className="guideHello" type="button" onClick={openGuide}>
            ¿Qué estás pensando armar?
          </button>
        ) : null}
        <a
          className="guideWhatsapp"
          href={whatsappHref(whatsappGreeting)}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribinos por WhatsApp"
          data-origen="flotante"
        >
          <WhatsAppIcon size={24} />
        </a>
        <button
          className={`guideLauncher${away ? " away" : ""}`}
          type="button"
          ref={launcher}
          onClick={openGuide}
          aria-label="Abrir a JP, la guía de Juntando Pixels"
        >
          <Mascot happy={hello} />
        </button>
      </div>
    </>
  );
}
