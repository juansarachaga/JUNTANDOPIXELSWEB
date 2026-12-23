"use client";

import { PointerEvent, useCallback, useEffect, useRef } from "react";

const colors = ["#ff7a14", "#22b460", "#6b35b0", "#ffffff", "#ffc91f"];
const seed = [
  [0, 0, 0], [1, 0, 3], [0, 1, 2], [2, 1, 1], [0, 2, 4], [1, 3, 0], [3, 0, 2], [0, 4, 1]
];

function cellSize() {
  return window.innerWidth < 700 ? 44 : 76;
}

/** Pizarra decorativa: al pasar el puntero o el dedo, se pintan pixels. */
export default function PixelBoard() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cells = useRef(new Map<string, number>());
  const last = useRef("");

  const draw = useCallback(() => {
    const board = canvas.current;
    const context = board?.getContext("2d");
    if (!board || !context) {
      return;
    }

    const size = cellSize();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = board.clientWidth;
    const height = board.clientHeight;
    board.width = width * ratio;
    board.height = height * ratio;
    context.scale(ratio, ratio);
    // Se ancla a la derecha para que el dibujo inicial quede lejos del texto.
    cells.current.forEach((color, key) => {
      const [column, row] = key.split(",").map(Number);
      context.fillStyle = colors[color];
      context.fillRect(width - (column + 1) * size, row * size, size, size);
    });
  }, []);

  useEffect(() => {
    seed.forEach(([column, row, color]) => cells.current.set(`${column},${row}`, color));
    draw();
    const observer = new ResizeObserver(draw);
    if (canvas.current) {
      observer.observe(canvas.current);
    }
    return () => observer.disconnect();
  }, [draw]);

  function paint(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const size = cellSize();
    const key = `${Math.floor((box.right - event.clientX) / size)},${Math.floor(
      (event.clientY - box.top) / size
    )}`;
    if (key === last.current) {
      return;
    }

    last.current = key;
    if (cells.current.has(key)) {
      cells.current.delete(key);
    } else {
      cells.current.set(key, Math.floor(Math.random() * colors.length));
    }
    draw();
  }

  return (
    <canvas
      ref={canvas}
      className="pixelBoard"
      aria-hidden="true"
      onPointerMove={paint}
      onPointerDown={paint}
      onPointerLeave={() => {
        last.current = "";
      }}
    />
  );
}
