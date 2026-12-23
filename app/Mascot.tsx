import Image from "next/image";

/** JP, el globo de pixels. Mira hacia donde indican --look-x y --look-y (de -1 a 1). */
export default function Mascot({ happy = false }: { happy?: boolean }) {
  return (
    <span className={`mascot${happy ? " happy" : ""}`} aria-hidden="true">
      <Image src="/jp.webp" alt="" width={298} height={420} sizes="160px" loading="eager" />
      <svg viewBox="0 0 100 40">
        {happy ? (
          <path
            d="M6 26h8v-8h8v-8h8v8h8v8h8v8h-8v-8h-8v-8h-8v8h-8v8h-8z M56 26h8v-8h8v-8h8v8h8v8h8v8h-8v-8h-8v-8h-8v8h-8v8h-8z"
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
