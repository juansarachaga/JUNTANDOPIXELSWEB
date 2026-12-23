"use client";

import { useEffect, useRef } from "react";
import { Menu } from "lucide-react";

type MobileMenuProps = {
  items: { label: string; href: string }[];
};

export default function MobileMenu({ items }: MobileMenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  function close() {
    if (ref.current) {
      ref.current.open = false;
    }
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) {
        close();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && ref.current?.open) {
        close();
        ref.current.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details className="mobileMenu" ref={ref}>
      <summary aria-label="Menú">
        <Menu size={26} aria-hidden="true" />
      </summary>
      <nav className="mobileMenuPanel" aria-label="Navegación móvil">
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
