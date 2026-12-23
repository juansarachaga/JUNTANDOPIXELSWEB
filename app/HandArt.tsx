import { handPath } from "./hand";

type Pixel = { x: number; y: number; size: number; fill?: string; image?: string };

// La mano del logo juntando pixels: algunos son color y otros, trabajos reales.
const pixels: Pixel[] = [
  { x: 410, y: 214, size: 206, image: "/pixels/sua-catering.jpg" },
  { x: 226, y: 150, size: 160, image: "/pixels/domingo-gonzalez.jpg" },
  { x: 330, y: 4, size: 122, image: "/pixels/grupo-nisen.jpg" },
  { x: 84, y: 62, size: 118, fill: "#6b35b0" },
  { x: 476, y: 74, size: 116, fill: "#fff" },
  { x: 226, y: 48, size: 76, fill: "#22b460" },
  { x: 20, y: 212, size: 62, fill: "#fff" },
  { x: 333, y: 421, size: 99, fill: "#0060cc" }
];

export default function HandArt() {
  return (
    <svg className="handArt" viewBox="0 0 640 860" aria-hidden="true">
      <path d={handPath} transform="translate(0 110) scale(1.5)" fill="#1f2a30" fillRule="evenodd" />
      {pixels.map((pixel, index) => (
        <g key={index} className="pixel" style={{ animationDelay: `${(8 - index) * 70}ms` }}>
          {pixel.image ? (
            <image
              href={pixel.image}
              x={pixel.x}
              y={pixel.y}
              width={pixel.size}
              height={pixel.size}
            />
          ) : (
            <rect x={pixel.x} y={pixel.y} width={pixel.size} height={pixel.size} fill={pixel.fill} />
          )}
        </g>
      ))}
    </svg>
  );
}
