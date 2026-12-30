/** Dibujos de pixels: cada letra es un color y el punto es vacío. */
const colors: Record<string, string> = {
  w: "#f8fafc",
  y: "#f2c84b",
  o: "#f08a3c",
  p: "#f0587a",
  g: "#3fbf75",
  b: "#5b9bff",
  v: "#8b6be8",
  k: "#0a0d14",
  m: "#a8623a",
  n: "#d99a5b"
};

const drawings = {
  equipo: "wwwwwwwwww|wyykkkkkkw|wyykppppkw|wyykkkkkkw|wyykgggkkw|wyykkkkkkw|wwwwwwwwww|....ww....|..wwwwww..",
  reportes: ".......pp.|.......pp.|....yy.pp.|....yy.pp.|.gg.yy.pp.|.gg.yy.pp.|.gg.yy.pp.|.gg.yy.pp.|wwwwwwwwww",
  portal: "..yyyy....|.yy..yy...|.yy..yy...|.yy..yy...|..yyyy....|...yy.....|...yyyy...|...yy.....|...yyyy...",
  turnos: "..w....w..|pppppppppp|pppppppppp|wwwwwwwwww|wggwbbwoow|wwwwwwwwww|wbbwoowggw|wwwwwwwwww",
  rayo: ".....yyy..|....yyy...|...yyy....|..yyyyyy..|.....yyy..|....yyy...|...yyy....|..yyy.....|..yy......",
  cohete: "....ww....|...wwww...|...wbbw...|...wbbw...|...wwww...|..pwwwwp..|.ppwwwwpp.|....oo....|....yy....",
  web: "wwwwwwwwww|wpwywgwwww|bbbbbbbbbb|bwwwwbbbbb|bbbbbbyyyb|bwwwbbyyyb|bbbbbbyyyb|bbbbbbbbbb",
  tienda: "...yyyy...|...y..y...|oooooooooo|oooooooooo|ookooookoo|oooooooooo|ookooookoo|oookkkkooo|oooooooooo",
  lupa: "..gggg....|.gwwwwg...|gwwwwwwg..|gwwwwwwg..|gwwwwwwg..|.gwwwwg...|..gggggg..|.......gg.|........gg",
  servidor: "bbbbbbbbbb|bgbbwwwwwb|bbbbbbbbbb|..........|bbbbbbbbbb|bybbwwwwwb|bbbbbbbbbb|..........|bbbbbbbbbb|bgbbwwwwwb|bbbbbbbbbb",
  lapiz: ".......pp.|......wppp|.....yywp.|....yyyy..|...yyyy...|..yyyy....|.oyyy.....|.ooy......|ko........",
  camara: "...vvvv...|vvvvvvvvyv|vvvwwwwvvv|vvwbbbbwvv|vvwbwbbwvv|vvwbbbbwvv|vvvwwwwvvv|vvvvvvvvvv"
};

export type Drawing = keyof typeof drawings;

export function PixelIcon({ name }: { name: Drawing }) {
  const rows = drawings[name].split("|");
  return (
    <svg
      className="pixelIcon"
      viewBox={`0 0 10 ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((color, x) =>
          color === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[color]} />
          )
        )
      )}
    </svg>
  );
}

const balloonWidths = [
  7, 11, 15, 17, 19, 21, 21, 21, 21, 21, 21, 19, 19, 17, 15, 13, 11, 9, 7
];
const gores = ["#3f7ff0", "#2fae6b", "#a3c94a", "#f2c84b", "#f08a3c", "#f0587a", "#8b6be8"];

/** Aclara (cantidad positiva) u oscurece (negativa) un color. */
function shade(hex: string, amount: number) {
  const target = amount > 0 ? 255 : 0;
  const channels = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16);
    return Math.round(value + (target - value) * Math.abs(amount));
  });
  return `rgb(${channels.join(" ")})`;
}

/** El globo de la marca, pixel por pixel, con el lugar desde donde llega cada uno. */
export const balloonPixels = [
  ...balloonWidths.flatMap((width, y) =>
    Array.from({ length: width }, (_, index) => {
      const x = (21 - width) / 2 + index;
      const gore = Math.floor((index / width) * gores.length);
      // Luz arriba a la izquierda, sombra abajo a la derecha, con algo de grano.
      const light = 0.24 - (x - 4) * 0.018 - (y - 3) * 0.02 + (((x * 7 + y * 13) % 5) - 2) * 0.025;
      return { x, y, fill: shade(gores[gore], Math.max(-0.38, Math.min(0.34, light))) };
    })
  ),
  ...[19, 20, 21].flatMap((y) => [8, 12].map((x) => ({ x, y, fill: "#b98a63" }))),
  ...[22, 23, 24, 25].flatMap((y) =>
    [8, 9, 10, 11, 12].map((x) => ({
      x,
      y,
      fill: y === 22 ? "#e2ad74" : (x + y) % 2 ? "#a8623a" : "#c98750"
    }))
  )
].map((pixel, index) => ({
  ...pixel,
  fromX: ((index * 37) % 47) - 23,
  fromY: ((index * 53) % 31) - 15,
  delay: (index * 29) % 900
}));
