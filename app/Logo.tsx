import Image from "next/image";

/** Logo original en versión clara, para fondos oscuros. */
export default function Logo() {
  return (
    <Image
      className="logo"
      src="/juntando-pixels-logo-light.png"
      alt="Juntando Pixels"
      width={574}
      height={314}
      sizes="150px"
      priority
    />
  );
}
