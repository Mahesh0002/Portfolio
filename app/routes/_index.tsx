export default function Home() {
  return (
    <section id="home" className="py-24 min-h-[calc(100vh-16rem)] flex flex-col justify-center">
      <div className="max-w-[64ch]">
        <h1 className="text-display mb-4">
          <span className="accent-letter">M</span>ahesh
        </h1>
        <p className="text-section text-secondary mb-6">
          Creative engineer building interactive, spatial and systems software.
        </p>
        <p className="text-body text-secondary mb-8">
          This portfolio shows selected work across web-interactive, creative
          coding and research. First project opens by default; navigate with the
          left rail or arrow keys.
        </p>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface-raised text-primary font-medium hover:bg-surface-inset transition-colors focus-visible:outline-accent"
        >
          Open projects
        </a>
      </div>
    </section>
  );
}
