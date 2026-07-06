export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 border-t border-line">
      <div className="wrap flex justify-between items-center flex-wrap gap-3">
        <p className="text-faint text-[13px]">© {year} Amir Aboshama</p>
        <div className="flex gap-5">
          <a
            href="https://github.com/AmirAboshama"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted text-[13px] hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/amir-aboshama"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted text-[13px] hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
