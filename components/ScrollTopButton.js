"use client";

import { useEffect, useState } from "react";

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={`fixed bottom-7 right-7 z-40 w-12 h-12 rounded-full bg-accent text-[#05060a] flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-1 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{ boxShadow: "0 12px 28px rgba(249,115,22,0.35)" }}
    >
      <i className="fa-solid fa-arrow-up" />
    </button>
  );
}
