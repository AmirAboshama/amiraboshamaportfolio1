function BrowserBar() {
  return (
    <div className="browser-bar">
      <span />
      <span />
      <span />
    </div>
  );
}

function CaseStudy({ num, reversed, image, name, lead, problem, role, features, tags, impact, href }) {
  const visual = (
    <div className={reversed ? "md:order-2" : "md:order-1"}>
      <div className="browser-mock mb-6">
        <BrowserBar />
        <div className="aspect-[16/10] relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={name} className="w-full h-full object-cover object-top" />
        </div>
      </div>
      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-faint mb-3">
        Tech Stack
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
      <div className="impact-box !mb-0">
        <b>Impact</b>
        {impact}
      </div>
    </div>
  );

  const text = (
    <div className={reversed ? "md:order-1" : "md:order-2"}>
      <h3 className="text-2xl font-extrabold mb-3.5">{name}</h3>
      <p className="text-muted text-[15px] mb-5">{lead}</p>

      <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-accent mb-1.5">
        Problem
      </p>
      <p className="text-muted text-[14.5px] mb-4">{problem}</p>

      <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-accent mb-1.5">
        My Role
      </p>
      <p className="text-muted text-[14.5px] mb-4">{role}</p>

      <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-accent mb-1.5">
        Key Features
      </p>
      <ul className="mb-5">
        {features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-[#cfd3e8] mb-2">
            <span className="text-accent font-bold">✓</span>
            {f}
          </li>
        ))}
      </ul>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent font-bold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
      >
        Live Demo <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
      </a>
    </div>
  );

  return (
    <div className="reveal mb-16">
      <div className="flex items-center gap-4 mb-5">
        <span className="text-[44px] md:text-[56px] font-extrabold text-white/[0.1] leading-none">
          {num}
        </span>
        <span className="pill-tag">Production</span>
        <span className="text-[12.5px] text-faint">2025</span>
      </div>
      <div className="bg-surface border border-line rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {visual}
        {text}
      </div>
    </div>
  );
}

const repos = [
  {
    n: 3,
    image: "/images/projects/savor.jpg",
    name: "Savor — Restaurant & Meal Planning",
    desc: "Full-stack restaurant platform with dynamic API integration, secure auth, and a premium UI/UX.",
    tags: ["Next.js 14", "TypeScript", "MongoDB"],
    callout: "Full JWT auth flow built on a Next.js 14 app router backend.",
    href: "https://savor-restaurant-zeta.vercel.app",
  },
  {
    n: 4,
    image: "/images/projects/devevent.jpg",
    name: "Dev Event — Event Platform",
    desc: "Full-stack events app demonstrating routing, server-side data fetching and API routes.",
    tags: ["Next.js", "App Router"],
    callout: "Built to show real command of the Next.js App Router data model.",
    href: "https://dev-event-next-16.vercel.app",
  },
  {
    n: 5,
    image: "/images/projects/ember-oak.jpg",
    name: "Ember & Oak — Restaurant Website",
    desc: "Fully responsive restaurant landing page with live menu data from TheMealDB API.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS"],
    callout: "Real external API data instead of static menu content.",
    href: "https://ember-oak-fyah.vercel.app",
  },
  {
    n: 6,
    image: "/images/projects/la-belle.jpg",
    name: "La Belle Boulangerie — Bakery Website",
    desc: "Elegant bakery landing page with clean design and smooth animations.",
    tags: ["Next.js 14", "Tailwind CSS"],
    callout: "Focused on motion polish and visual craft over complex logic.",
    href: "https://la-belle-boulangerie.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-[120px]">
      <div className="wrap">
        <p className="eyebrow-num reveal">
          <b>01</b> / FEATURED WORK
        </p>
        <h2 className="h-big reveal">Featured Work</h2>

        <CaseStudy
          num="01"
          image="/images/projects/markethub.jpg"
          name="MarketHub — E-Commerce Platform"
          lead="A full-stack store with a real backend, not a static template — products, cart and orders all backed by a working API."
          problem="Wanted to move past static UI clones and ship a store where the cart and checkout actually persist data."
          role="Solo full-stack developer — built the React frontend, the Node.js/Express API and the data layer end to end."
          features={[
            "Product catalog with real API integration",
            "Cart and checkout flow backed by persistent orders",
            "Node.js/Express REST API",
          ]}
          tags={["React.js", "Tailwind CSS", "Node.js", "Express"]}
          impact="A fully working e-commerce flow, deployed and live on Vercel."
          href="https://market-hub-steel.vercel.app"
        />

        <CaseStudy
          num="02"
          reversed
          image="/images/projects/gamevault.jpg"
          name="GameVault — Game Review Platform"
          lead="A review platform that lives or dies on trust — real accounts and a real review system, not placeholder content."
          problem="Needed secure, working authentication before any review content could be trusted."
          role="Full-stack developer — authentication, data modeling and the browsing/review UI."
          features={[
            "JWT-based authentication",
            "Game browsing and detail pages",
            "User review system on a MongoDB data layer",
          ]}
          tags={["Next.js 14", "MongoDB", "JWT Auth"]}
          impact="Live production app with secure authentication working end to end."
          href="https://gamevault-nr2ubot7h-amirs-projects-baa46880.vercel.app"
        />

        {/* Repo cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {repos.map((p) => (
            <a
              key={p.n}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal block bg-surface border border-line rounded-2xl overflow-hidden hover:-translate-y-1.5 hover:border-accent/40 transition-all duration-300"
            >
              <div className="browser-mock flat">
                <BrowserBar />
                <div className="aspect-[16/8] relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[11px] text-faint uppercase tracking-[0.05em]">
                    Personal · 2025
                  </span>
                  <span className="flex gap-2.5 text-muted text-[13px]">
                    <i className="fa-brands fa-github" />
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                  </span>
                </div>
                <h4 className="text-[17px] font-extrabold mb-2">{p.name}</h4>
                <p className="text-muted text-sm mb-3.5">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-3.5">
                  {p.tags.map((t) => (
                    <span key={t} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-[12.5px] text-accent bg-accent-soft px-3.5 py-2.5 rounded-lg">
                  {p.callout}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <a
            href="https://github.com/AmirAboshama"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted text-sm font-semibold inline-flex items-center gap-2 hover:text-accent hover:gap-3 transition-all"
          >
            View all repositories on GitHub <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
