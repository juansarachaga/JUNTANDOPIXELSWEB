import { handPath } from "./hand";

const colors = {
  o: "#ff7a14",
  y: "#ffc91f",
  g: "#22b460",
  w: "#ffffff",
  b: "#2f8dff",
  v: "#8a4fe0"
};

type Color = keyof typeof colors;

const unit = 49.5;

// El bloque ya armado que sostiene la mano, de arriba hacia abajo.
const block = ["yob", "gvw", "obg"];

// Pixels que van llegando: [x, y, tamaño, color], en unidades de la grilla y
// medidos desde la esquina superior izquierda del bloque.
const loose: [number, number, number, Color][] = [
  [0, -1.25, 1, "g"], [1.25, -1.5, 1, "w"], [2.5, -1.25, 1, "y"],
  [-1.25, -1.75, 0.75, "o"], [3.9, -2, 0.75, "b"],
  [0.25, -2.75, 0.75, "v"], [2.25, -3, 0.75, "o"],
  [-2.5, -2.9, 0.5, "w"], [-0.9, -3.6, 0.5, "y"], [1.3, -3.9, 0.5, "b"], [3.6, -3.6, 0.5, "g"],
  [5.1, -3.3, 0.5, "w"],
  [-3.9, -4.3, 0.36, "b"], [-2.2, -4.7, 0.36, "g"], [0.1, -5, 0.36, "o"], [2.6, -4.9, 0.36, "w"],
  [4.6, -4.8, 0.36, "y"], [-5.4, -3.2, 0.36, "v"],
  [-5, -5.7, 0.24, "y"], [-3.2, -6.1, 0.24, "w"], [-1, -6.3, 0.24, "b"], [1.5, -6.2, 0.24, "g"],
  [3.6, -6.2, 0.24, "o"], [5.5, -5.8, 0.24, "b"]
];

const originX = 333;
const originY = 371.5;

export default function HandArt() {
  return (
    <svg className="handArt" viewBox="0 0 640 860" aria-hidden="true">
      <path d={handPath} transform="translate(0 110) scale(1.5)" fill="#fff" fillRule="evenodd" />
      {block.flatMap((line, row) =>
        [...line].map((color, column) => (
          <rect
            key={`${column},${row}`}
            className="pixel"
            style={{ animationDelay: `${(2 - row) * 120 + column * 50}ms` }}
            x={originX + column * unit}
            y={originY + row * unit}
            width={unit + 0.4}
            height={unit + 0.4}
            fill={colors[color as Color]}
          />
        ))
      )}
      {loose.map(([x, y, size, color], index) => (
        <g key={index} className="pixel" style={{ animationDelay: `${420 + index * 32}ms` }}>
          <rect
            className="drift"
            style={{ animationDelay: `${-index * 0.7}s` }}
            x={originX + x * unit}
            y={originY + y * unit}
            width={size * unit}
            height={size * unit}
            fill={colors[color]}
          />
        </g>
      ))}
    </svg>
  );
}
