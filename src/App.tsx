// App.tsx
import { useState, useEffect } from "react";
import HeroSequence from "./components/HeroSequence";
import MemoriesSection from "./components/MemoriesSection";
import WishSection from "./components/WishSection";

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

export default function App() {
  const [phase, setPhase] = useState<HeroPhase>("intro");
  const scrollEnabled = phase === "release";

  useEffect(() => {
    document.body.style.overflow = scrollEnabled ? "auto" : "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [scrollEnabled]);

  return (
    <div>
      <HeroSequence phase={phase} setPhase={setPhase} />
      {scrollEnabled && (
        <>
          <MemoriesSection />
          <WishSection />
        </>
      )}
    </div>
  );
}
