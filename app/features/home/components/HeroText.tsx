export default function HeroText() {
  return (
    <div className="flex flex-col justify-center items-start h-full w-full pl-24">
      <div className="max-w-[48ch]">
        <h1 className="text-hero-name mb-4 tracking-tighter">
          <span className="accent-letter">M</span>ahesh
        </h1>
        <p className="text-hero-role text-secondary mb-6 leading-none font-light">
          CS undergraduate
        </p>
        <p className="text-hero-intro text-secondary leading-snug">
          I build interactive, spatial, and systems software.<br />
          Currently exploring creative coding and engineering research.
        </p>
      </div>
    </div>
  );
}
