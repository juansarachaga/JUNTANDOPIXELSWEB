import Image from "next/image";

/** JP, el globo de pixels. Mira hacia donde indican --look-x y --look-y (de -1 a 1). */
export default function Mascot({ happy = false }: { happy?: boolean }) {
  return (
    <span className={`mascot${happy ? " happy" : ""}`} aria-hidden="true">
      <Image src="/jp-globo.webp" alt="" width={560} height={926} sizes="190px" quality={90} loading="eager" />
      <svg viewBox="0 0 100 165.36">
        {happy ? (
          <path d="M20.5 63h4.6v5h-4.6z M25.1 58.5h4.6v5h-4.6z M29.7 54h4.6v5h-4.6z M34.3 58.5h4.6v5h-4.6z M38.9 63h4.6v5h-4.6z M48.5 63h4.6v5h-4.6z M53.1 58.5h4.6v5h-4.6z M57.7 54h4.6v5h-4.6z M62.3 58.5h4.6v5h-4.6z M66.9 63h4.6v5h-4.6z" fill="#0a0d14" />
        ) : (
          <g className="eyes">
            <path d="M20.5 49h22.5v23.5h-22.5z M49 49h22.5v23.5h-22.5z" fill="#fff" />
            <g className="pupils">
              <path d="M25.75 54.25h12v13h-12z M54.25 54.25h12v13h-12z" fill="#0a0d14" />
              <path d="M33 54.25h4.75v4.75h-4.75z M61.5 54.25h4.75v4.75h-4.75z" fill="#fff" />
            </g>
          </g>
        )}
      </svg>
    </span>
  );
}
