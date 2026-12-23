import Image from "next/image";

/** JP, el globo de pixels. Mira hacia donde indican --look-x y --look-y (de -1 a 1). */
export default function Mascot({ happy = false }: { happy?: boolean }) {
  return (
    <span className={`mascot${happy ? " happy" : ""}`} aria-hidden="true">
      <Image src="/jp-globo.webp" alt="" width={560} height={926} sizes="190px" quality={90} loading="eager" />
      <svg viewBox="0 0 100 165.36">
        {happy ? (
          <path d="M22.5 56h4v4.5h-4z M26.5 52h4v4.5h-4z M30.5 48h4v4.5h-4z M34.5 52h4v4.5h-4z M38.5 56h4v4.5h-4z M49.5 56h4v4.5h-4z M53.5 52h4v4.5h-4z M57.5 48h4v4.5h-4z M61.5 52h4v4.5h-4z M65.5 56h4v4.5h-4z" fill="#0a0d14" />
        ) : (
          <g className="eyes">
            <path d="M23 43h19v20h-19z M50 43h19v20h-19z" fill="#fff" />
            <g className="pupils">
              <path d="M27.5 47.5h10v11h-10z M54.5 47.5h10v11h-10z" fill="#0a0d14" />
              <path d="M33.5 47.5h4v4h-4z M60.5 47.5h4v4h-4z" fill="#fff" />
            </g>
          </g>
        )}
        <path d="M35.8 71h3.4v3.4h-3.4z M39.2 74.4h13.6v3.4h-13.6z M52.8 71h3.4v3.4h-3.4z" fill="#0a0d14" />
      </svg>
    </span>
  );
}
