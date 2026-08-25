"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type GlobalHeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
};

export default function GlobalHeader({ cartCount, onCartOpen }: GlobalHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Luminoire home">LUMINOIRE</Link>
        <nav aria-label="Main navigation">
          <Link href="/products/autocare">The AutoCare</Link>
          <Link href="/#technology">Technology</Link>
          <Link href="/#story">Our Story</Link>
        </nav>
        <div className="header-actions">
          <button className="bag-button" type="button" onClick={onCartOpen} aria-label={`Open bag with ${cartCount} items`}>Bag <span>{cartCount}</span></button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "Close" : "Menu"}</button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/products/autocare" onClick={closeMenu}>The AutoCare</Link>
          <Link href="/#technology" onClick={closeMenu}>Technology</Link>
          <Link href="/#story" onClick={closeMenu}>Our Story</Link>
          <button type="button" onClick={() => { closeMenu(); onCartOpen(); }}>Bag <span>{cartCount}</span></button>
        </nav>
      )}
    </>
  );
}
