
import ResearchGrid from "../app/features/research/components/ResearchGrid";

export default function Research() {
  return (
    <section
      id="research"
      className="
        relative isolate
        w-full
        scroll-mt-20
        border-t border-border/30
        bg-transparent
      "
    >
      <ResearchGrid />
    </section>
  );
}
