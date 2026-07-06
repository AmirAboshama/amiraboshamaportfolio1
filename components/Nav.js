"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 py-5 transition-all duration-300 border-b ${
        scrolled ? "bg-bg/85 backdrop-blur-lg border-line" : "border-transparent"
      }`}
    >
      <div className="wrap flex items-center justify-between gap-5">
        <a className="text-xl font-extrabold" href="#home">
          Amir<span className="text-accent">.</span>
        </a>

        <button
          className="md:hidden inline-flex items-center border border-line text-ink rounded-lg px-3 py-2"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <i className="fa-solid fa-bars" />
        </button>

        <nav
          className={`flex flex-col md:flex-row gap-1 md:gap-8 absolute md:static top-full left-0 right-0 md:left-auto md:right-auto bg-bg md:bg-transparent overflow-hidden md:overflow-visible max-h-0 md:max-h-none px-5 md:px-0 transition-all duration-300 ${
            open ? "max-h-96 pb-6 pt-2 border-b border-line" : ""
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[14.5px] text-muted hover:text-ink transition-colors py-2.5 md:py-0 block md:inline"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://drive.google.com/file/d/1htx6rFyfnCWCA3ggGDtalkOpIdpgixuR/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline hidden sm:inline-flex"
        >
          Resume <i className="fa-solid fa-arrow-up-right-from-square text-[11px]" />
        </a>
      </div>
    </header>
  );
}
