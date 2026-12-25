
import EducationTimeline from "../app/features/education/components/EducationTimeline";

export default function Education() {
  return (
    <section
      id="education"
      className="
        relative isolate
        w-full
        scroll-mt-20
        border-t border-border/30
        px-6 py-28
        sm:px-10 sm:py-32
        lg:px-14 lg:py-36
        xl:px-20
      "
    >
      <div className="
        mx-auto w-full
        max-w-[var(--content-max-width)]
      ">
        <EducationTimeline />
      </div>
    </section>
  );
}
