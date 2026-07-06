export default function Contact() {
  return (
    <section id="contact" className="py-[120px] text-center">
      <div className="wrap">
        <p className="eyebrow-num reveal justify-center flex">
          <b>06</b>&nbsp;/ GET IN TOUCH
        </p>
        <h2 className="h-big center reveal">Let&apos;s Build Something Great</h2>
        <p className="reveal text-muted text-base mb-8 max-w-[50ch] mx-auto">
          Have a project in mind or an opening on your team? I&apos;d love to hear from you.
        </p>
        <a
          href="mailto:amiraboshama09@gmail.com"
          className="reveal inline-flex items-center gap-3 font-extrabold text-xl md:text-[28px] pb-2 border-b-2 border-line hover:border-accent hover:text-accent transition-all"
        >
          amiraboshama09@gmail.com <i className="fa-solid fa-arrow-up-right-from-square text-base" />
        </a>
      </div>
    </section>
  );
}
