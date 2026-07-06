import { TechIcon, TECH_NAMES } from "./TechIcon";

const cols = [
  { h: "Core Frontend", items: ["React.js", "Next.js", "TypeScript", "Redux"] },
  { h: "UI & Styling", items: ["Tailwind CSS", "HTML5", "CSS3"] },
  { h: "Data & APIs", items: ["Node.js", "Express.js", "MongoDB", "REST APIs"] },
  { h: "AI & Automation", items: ["n8n", "Gemini API"] },
  { h: "Tools", items: ["Git", "GitHub", "Vercel"] },
];

export default function Skills() {
  const marqueeItems = [...TECH_NAMES, ...TECH_NAMES];

  return (
    <section id="skills" className="py-[120px]">
      <div className="wrap">
        <p className="eyebrow-num reveal">
          <b>03</b> / TECHNOLOGIES
        </p>
        <h2 className="h-big reveal">Skills &amp; Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-5 mb-16">
          {cols.map((c) => (
            <div key={c.h} className="reveal bg-surface border border-line rounded-2xl px-5 py-6">
              <h5 className="text-xs font-bold uppercase tracking-[0.05em] text-faint mb-4">
                {c.h}
              </h5>
              <ul className="flex flex-col gap-3">
                {c.items.map((i) => (
                  <li key={i} className="text-[13.5px] text-[#cfd3e8] flex items-center gap-2.5">
                    <TechIcon name={i} size={20} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="reveal relative overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-bg to-transparent" />
        <div className="marquee-track flex gap-6 w-max">
          {marqueeItems.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-line flex-shrink-0"
              title={name}
            >
              <TechIcon name={name} size={30} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
