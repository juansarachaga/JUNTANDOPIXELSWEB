import { handPath } from "./hand";

const colors = {
  o: "#ff7a14",
  y: "#ffc91f",
  g: "#2fd074",
  w: "#ffffff",
  c: "#2f8dff",
  v: "#9a63e8"
};

type Color = keyof typeof colors;

// [columna, fila, color] desde el pixel que sostiene la mano: sueltos arriba,
// cada vez más juntos al llegar a los dedos.
const pixels: [number, number, Color][] = [
  [0, 1, "y"], [1, 1, "g"], [2, 1, "w"],
  [-1, 2, "g"], [0, 2, "v"], [1, 2, "w"], [2, 2, "y"], [3, 2, "o"],
  [-1, 3, "w"], [0, 3, "o"], [2, 3, "c"], [3, 3, "g"],
  [-2, 4, "y"], [1, 4, "y"], [3, 4, "v"], [4, 4, "w"],
  [-1, 5, "c"], [1, 5, "g"], [4, 5, "o"],
  [-4, 6, "g"], [0, 6, "w"], [2, 6, "o"], [5, 6, "y"],
  [-2, 7, "o"], [3, 7, "w"],
  [-5, 8, "v"], [0, 8, "y"], [5, 8, "g"]
];

const unit = 49.5;

export default function HandArt() {
  return (
    <svg className="handArt" viewBox="0 0 640 860" aria-hidden="true">
      <path d={handPath} transform="translate(0 110) scale(1.5)" fill="#fff" fillRule="evenodd" />
      <rect className="pixel" x="333" y="421" width="99" height="99" fill={colors.o} />
      {pixels.map(([column, row, color]) => (
        <rect
          key={`${column},${row}`}
          className="pixel"
          style={{ animationDelay: `${row * 85 + (column + 5) * 14}ms` }}
          x={333 + column * unit}
          y={421 - row * unit}
          width={unit + 0.4}
          height={unit + 0.4}
          fill={colors[color]}
        />
      ))}
    </svg>
  );
}
