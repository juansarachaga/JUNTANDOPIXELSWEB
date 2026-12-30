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

const balloonWidths = [5, 9, 11, 13, 13, 13, 13, 13, 11, 9, 7, 5];
const rainbow = "bbggyyyoooppv";

/** El globo de la marca, pixel por pixel, con el lugar desde donde llega cada uno. */
export const balloonPixels = [
  ...balloonWidths.flatMap((width, y) =>
    Array.from({ length: width }, (_, index) => {
      const x = (13 - width) / 2 + index;
      const eye = (y === 4 || y === 5 || y === 6) && ((x > 2 && x < 6) || (x > 6 && x < 10));
      const pupil = (y === 5 || y === 6) && (x === 4 || x === 5 || x === 8 || x === 9);
      return { x, y, color: pupil ? "k" : eye ? "w" : rainbow[Math.min(12, x)] };
    })
  ),
  ...[4, 8].flatMap((x) => [12, 13].map((y) => ({ x, y, color: "m" }))),
  ...[14, 15, 16].flatMap((y) =>
    [4, 5, 6, 7, 8].map((x) => ({ x, y, color: (x + y) % 2 ? "m" : "n" }))
  )
].map((pixel, index) => ({
  ...pixel,
  fill: colors[pixel.color],
  fromX: ((index * 37) % 23) - 11,
  fromY: ((index * 53) % 19) - 9,
  delay: (index * 29) % 700
}));
