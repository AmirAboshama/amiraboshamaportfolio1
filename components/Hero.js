export default function Hero() {
  return (
    <section id="home" className="pt-[70px] pb-[100px]">
      <div className="wrap grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div>
          <p className="reveal text-accent text-[15px] font-semibold mb-2.5">Hi, I&apos;m</p>
          <h1 className="reveal text-[38px] md:text-[64px] font-extrabold tracking-tight leading-[1.05] mb-4">
            Amir <span className="text-accent">Aboshama</span>
          </h1>
          <p className="reveal text-[#a7b0d8] text-lg font-semibold mb-5">
            <b className="text-ink">Full-Stack Developer</b> — React · Next.js · Node.js
          </p>
          <p className="reveal text-muted max-w-[52ch] mb-8 text-[15.5px]">
            Building complete MERN web applications — real APIs, JWT authentication, and
            clean UI — plus AI-powered automation with n8n and the Gemini API. Currently
            shipping shipment-tracking interfaces at MC Shippers.
          </p>
          <div className="reveal flex gap-3.5 flex-wrap mb-6">
            <a href="#projects" className="btn-solid">
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1htx6rFyfnCWCA3ggGDtalkOpIdpgixuR/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Resume <i className="fa-solid fa-arrow-up-right-from-square text-[12px]" />
            </a>
          </div>
          <div className="reveal flex gap-3">
            <a
              href="https://github.com/AmirAboshama"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted hover:text-accent hover:border-accent hover:-translate-y-1 transition-all"
            >
              <i className="fa-brands fa-github" />
            </a>
            <a
              href="https://www.linkedin.com/in/amir-aboshama"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted hover:text-accent hover:border-accent hover:-translate-y-1 transition-all"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a
              href="mailto:amiraboshama09@gmail.com"
              aria-label="Email"
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted hover:text-accent hover:border-accent hover:-translate-y-1 transition-all"
            >
              <i className="fa-solid fa-envelope" />
            </a>
          </div>
        </div>

        <div className="reveal flex justify-center relative">
          <div
            className="w-[min(320px,70vw)] aspect-square rounded-full p-2.5 animate-glow-pulse"
            style={{ background: "#f2f0ea" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/profile-about.jpg"
              alt="Amir Aboshama"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
