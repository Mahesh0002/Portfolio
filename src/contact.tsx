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

          <p className="text-body leading-relaxed text-secondary">
            Contact details coming soon.
          </p>
        </div>
      </div>
    </section>
  );
}
