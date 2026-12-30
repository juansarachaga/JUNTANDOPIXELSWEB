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
