export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        w-full
        scroll-mt-20
        border-t border-border/30
        px-6 py-24
        sm:px-10 sm:py-28
        lg:px-14 lg:py-32
        xl:px-20
      "
    >
      <div className="mx-auto w-full max-w-[var(--content-max-width)]">
        <div className="max-w-2xl">
          <h2 className="text-section mb-8">
            <span className="accent-letter">C</span>ontact
          </h2>

          <p className="text-body leading-relaxed text-secondary mb-10">
            Email is the best way to reach me. I'm also on GitHub and LinkedIn.
          </p>

          <ul className="space-y-4">
            <li>
              <a
                href="mailto:maheshganji057@gmail.com"
                className="text-primary hover:text-accent transition-colors"
              >
                maheshganji057@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Mahesh0002"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-colors"
              >
                GitHub — Mahesh0002
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/mahesh-ganji"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-colors"
              >
                LinkedIn — mahesh-ganji
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
