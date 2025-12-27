// App.tsx
import React, { useState, useEffect } from 'react';
import HeroSequence from './components/HeroSequence';
import MemoriesSection from './components/MemoriesSection';
import WishSection from './components/WishSection';

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

export default function App() {
  const [phase, setPhase] = useState<HeroPhase>("intro");
  const [scrollEnabled, setScrollEnabled] = useState(false);

  useEffect(() => {
    if (phase === "release") {
      setScrollEnabled(true);
      document.body.style.overflow = 'auto';
    } else {
      setScrollEnabled(false);
      document.body.style.overflow = 'hidden';
    }
  }, [phase]);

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