import HeroText from "../features/home/components/HeroText";
import HeroScene from "../features/home/components/HeroScene";

export default function Home() {
  return (
    <section id="home" className="relative h-screen w-full bg-[var(--color-canvas)] overflow-hidden">
      <div className="relative z-10 flex h-full w-full px-12">
        {/* Left: information — 75% width */}
        <div className="flex-1 flex items-center justify-center">
          <HeroText />
        </div>

        {/* Right: 3D background art — 20–25% width */}
        <div className="w-[22%] flex items-center justify-center hidden md:block">
          <div className="w-full h-[60%] max-h-[420px]">
            <HeroScene />
          </div>
        </div>
      </div>
    </section>
  );
}
