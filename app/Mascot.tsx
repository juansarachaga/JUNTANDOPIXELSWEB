import Image from "next/image";

/** JP, el globo de pixels. Mira hacia donde indican --look-x y --look-y (de -1 a 1). */
export default function Mascot({ happy = false }: { happy?: boolean }) {
  return (
    <span className={`mascot${happy ? " happy" : ""}`} aria-hidden="true">
      <Image src="/jp-globo.webp" alt="" width={560} height={926} sizes="190px" quality={90} loading="eager" />
      <svg viewBox="0 0 100 40">
        {happy ? (
          <path
            d="M4 22h7v8h-7z M11 15h7v8h-7z M18 8h7v8h-7z M25 15h7v8h-7z M32 22h7v8h-7z M58 22h7v8h-7z M65 15h7v8h-7z M72 8h7v8h-7z M79 15h7v8h-7z M86 22h7v8h-7z"
            fill="#0a0d14"
          />
        ) : (
          <g className="eyes">
            <rect x="6" y="2" width="32" height="34" fill="#fff" />
            <rect x="60" y="2" width="32" height="34" fill="#fff" />
            <g className="pupils">
              <rect x="13.5" y="9.5" width="17" height="19" fill="#0a0d14" />
              <rect x="67.5" y="9.5" width="17" height="19" fill="#0a0d14" />
              <rect x="23.5" y="9.5" width="7" height="7" fill="#fff" />
              <rect x="77.5" y="9.5" width="7" height="7" fill="#fff" />
            </g>
          </g>
        )}
      </svg>
    </span>
  );
}
