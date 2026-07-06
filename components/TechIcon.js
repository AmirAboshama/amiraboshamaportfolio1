const BADGES = {
  "React.js": { type: "fa", icon: "fa-brands fa-react", color: "#61dafb" },
  "Next.js": { type: "badge", text: "N", bg: "#000000", fg: "#ffffff" },
  TypeScript: { type: "badge", text: "TS", bg: "#3178c6", fg: "#ffffff" },
  Redux: { type: "badge", text: "Rx", bg: "#764abc", fg: "#ffffff" },
  "Tailwind CSS": { type: "fa", icon: "fa-solid fa-wind", color: "#38bdf8" },
  HTML5: { type: "fa", icon: "fa-brands fa-html5", color: "#e34f26" },
  CSS3: { type: "fa", icon: "fa-brands fa-css3-alt", color: "#1572b6" },
  "Node.js": { type: "fa", icon: "fa-brands fa-node-js", color: "#339933" },
  "Express.js": { type: "badge", text: "Ex", bg: "#1a1a1a", fg: "#ffffff" },
  MongoDB: { type: "fa", icon: "fa-solid fa-leaf", color: "#47a248" },
  "REST APIs": { type: "fa", icon: "fa-solid fa-diagram-project", color: "#f97316" },
  n8n: { type: "badge", text: "n8n", bg: "#ea4b71", fg: "#ffffff", wide: true },
  "Gemini API": { type: "fa", icon: "fa-solid fa-star-of-life", color: "#8ab4f8" },
  Git: { type: "fa", icon: "fa-brands fa-git-alt", color: "#f05033" },
  GitHub: { type: "fa", icon: "fa-brands fa-github", color: "#e6e6e6" },
  Vercel: { type: "fa", icon: "fa-solid fa-play", color: "#ffffff", rotate: -90 },
};

export function TechIcon({ name, size = 22 }) {
  const b = BADGES[name];
  if (!b) return null;

  if (b.type === "fa") {
    return (
      <i
        className={b.icon}
        style={{ color: b.color, fontSize: size, transform: b.rotate ? `rotate(${b.rotate}deg)` : undefined }}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md font-extrabold ${b.wide ? "px-1.5" : ""}`}
      style={{
        background: b.bg,
        color: b.fg,
        width: b.wide ? "auto" : size,
        height: size,
        fontSize: size * 0.42,
        lineHeight: 1,
      }}
    >
      {b.text}
    </span>
  );
}

export const TECH_NAMES = Object.keys(BADGES);
