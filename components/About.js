export default function About() {
  return (
    <section id="about" className="py-[120px]">
      <div className="wrap grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
        <div>
          <p className="eyebrow-num reveal">
            <b>02</b> / ABOUT ME
          </p>
          <h2 className="reveal text-[26px] md:text-[38px] font-extrabold tracking-tight mt-2 mb-5">
            Full-Stack Developer <span className="text-[#a7b0d8]">building with React &amp; Next.js</span>
          </h2>
          <p className="reveal text-muted text-[15px] mb-4 max-w-[58ch]">
            Full-Stack (MERN) developer with production experience shipping responsive
            interfaces at MC Shippers — React, Next.js and TypeScript for a live
            shipment-tracking platform.
          </p>
          <p className="reveal text-muted text-[15px] mb-4 max-w-[58ch]">
            Route Academy graduate based in Cairo, Egypt, focused on building complete
            products end to end: database design, REST APIs, authentication, and a clean,
            accessible UI — plus AI automation with n8n and the Gemini API when it saves real
            time. Before development, I spent time in banking operations at the National Bank
            of Egypt — that background is why I build software that maps to how a business
            actually runs.
          </p>
          <a
            href="https://drive.google.com/file/d/1htx6rFyfnCWCA3ggGDtalkOpIdpgixuR/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost reveal"
          >
            View Resume <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
          </a>
        </div>

        <div>
          <div className="status-card reveal">
            <p className="lbl">Status</p>
            <ul>
              {[
                "Frontend Developer · MC Shippers (Remote, KSA)",
                "Cairo, Egypt",
                "Route Academy Graduate",
              ].map((s) => (
                <li key={s} className="flex gap-2.5 text-sm text-[#cfd3e8] mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal grid grid-cols-2 gap-3">
            {[
              "Full-Stack Delivery",
              "REST API Design",
              "JWT Authentication",
              "AI Automation (n8n)",
              "Responsive UI",
              "Reusable Components",
            ].map((h) => (
              <div key={h} className="highlight-item">
                {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
