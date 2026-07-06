const jobs = [
  {
    idx: "01",
    date: "Dec 2024 — Present",
    title: "Frontend Developer",
    company: "MC Shippers, INC · Saudi Arabia",
    desc:
      "Contributing to the front-end development of MCSPower and MCShipper, using React, Next.js and TypeScript to build responsive, scalable interfaces. Improving shipment tracking workflows and operational efficiency by developing reusable components and optimizing data handling.",
  },
  {
    idx: "02",
    date: "Nov 2023 — Present",
    title: "Operations Specialist",
    company: "National Bank of Egypt (NBE) · New Cairo",
    desc:
      "Reduced transaction processing time by 40% through digital transformation. Created a centralized customer service hub, cutting wait times by 50% and improving satisfaction by 30%. Led an expansion project enabling 15 new branches in six months — all while pursuing frontend and backend development through parallel study.",
  },
  {
    idx: "03",
    date: "Nov 2024 — Oct 2025",
    title: "Web Developer",
    company: "Aruba Egypt · Cairo, Egypt",
    desc:
      "Designed, developed and customized the corporate website using WordPress and Hostinger. Implemented custom PHP features, layout enhancements and functional improvements. Built fully responsive pages, optimized SEO and configured multilingual options for wider reach.",
  },
  {
    idx: "04",
    date: "May 2022 — June 2023",
    title: "Front-End Developer",
    company: "Mac DMCC · Dubai, UAE",
    desc:
      "Led front-end feature development and optimization for Matic Home Cleaning Services. Managed the development → QA → deployment release cycle, delivered a full UI/UX redesign to improve usability and branding, and refactored legacy modules to improve state management and responsiveness.",
  },
];

const education = [
  {
    icon: "fa-solid fa-graduation-cap",
    h: "Assiut University",
    p: "Bachelor of Commerce (BCom), Accounting — English Section · Jul 2016 – Aug 2020",
  },
  {
    icon: "fa-solid fa-certificate",
    h: "Route Academy",
    p: "Frontend & Backend Development Diplomas",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-[120px]">
      <div className="wrap grid grid-cols-1 md:grid-cols-[0.85fr_1.4fr] gap-14 items-start">
        <div className="md:sticky md:top-[110px]">
          <div className="reveal bg-surface border border-line rounded-2xl px-8 py-10">
            <p className="text-accent text-[15px] font-semibold mb-2.5">Hi, I&apos;m</p>
            <h3 className="text-[34px] font-extrabold leading-tight mb-4">
              Amir
              <br />
              Aboshama
            </h3>
            <p className="text-muted text-[14.5px] mb-5">
              Full-Stack Developer
              <br />
              Cairo, Egypt
            </p>
            <a href="mailto:amiraboshama09@gmail.com" className="btn-solid !px-5 !py-2.5 !text-[13.5px]">
              Let&apos;s talk
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow-num reveal">
            <b>04</b> / EXPERIENCE
          </p>
          <h2 className="h-big reveal">Journey Through the Stack</h2>

          {jobs.map((j, i) => (
            <div
              key={j.idx}
              className={`reveal flex gap-6 py-7 border-t border-line ${
                i === jobs.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="text-[15px] font-bold text-faint flex-shrink-0 w-[34px]">{j.idx}</span>
              <div>
                <span className="text-[12.5px] text-accent font-semibold tracking-[0.03em]">{j.date}</span>
                <h3 className="text-[21px] font-extrabold mt-2 mb-1">{j.title}</h3>
                <p className="text-muted font-medium text-sm mb-2.5">{j.company}</p>
                <p className="text-muted text-[14.5px] max-w-[60ch]">{j.desc}</p>
              </div>
            </div>
          ))}

          <p className="eyebrow-num reveal mt-20">
            <b>05</b> / EDUCATION
          </p>
          <h2 className="h-big reveal">Enlightened the Pathways</h2>

          {education.map((e, i) => (
            <div
              key={e.h}
              className={`reveal flex gap-5 items-start py-5.5 border-t border-line ${
                i === education.length - 1 ? "border-b" : ""
              }`}
            >
              <i className={`${e.icon} text-accent text-xl mt-0.5`} />
              <div>
                <h4 className="text-[17px] font-extrabold mb-1">{e.h}</h4>
                <p className="text-muted text-sm">{e.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
