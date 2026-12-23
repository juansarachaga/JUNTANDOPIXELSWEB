import Image from "next/image";

/** JP, el globo de pixels con ojos. */
export default function Mascot() {
  return (
    <span className="mascot" aria-hidden="true">
      <Image src="/jp.webp" alt="" width={298} height={420} sizes="160px" loading="eager" />
      <svg viewBox="0 0 100 40">
        <g className="eyes">
          <rect x="6" y="2" width="32" height="34" fill="#fff" />
          <rect x="60" y="2" width="32" height="34" fill="#fff" />
          <rect x="18" y="12" width="17" height="19" fill="#0a0d14" />
          <rect x="72" y="12" width="17" height="19" fill="#0a0d14" />
          <rect x="28" y="12" width="7" height="7" fill="#fff" />
          <rect x="82" y="12" width="7" height="7" fill="#fff" />
        </g>
      </svg>
    </span>
  );
}
