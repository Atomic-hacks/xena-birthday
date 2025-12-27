import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

interface BirthdayMessageProps {
  setPhase: (phase: HeroPhase) => void;
}

export default function BirthdayMessage({ setPhase }: BirthdayMessageProps) {
  const [showLines, setShowLines] = useState(0);
  const lines = [
    "Hey Xena… happy birthday!",
    "I know we haven't been super close lately but…",
    "I just wanna say I'm really happy to have you as a friend.",
    "You're… amazing in so many ways,",
    "and I hope this year brings you even a fraction of the good you give out.",
    "Keep being… you.",
    "Keep going, keep shining, even when it feels hard.",
    "keep expanding your Ambition",
    "Have the best day, seriously.",
  ];

  const lineDurations = [2500, 3000, 3500, 3000, 4000, 2000, 3500, 2500, 3000];

  useEffect(() => {
    let cumulativeTime = 0;
    const timers = lines.map((_, i) => {
      const timer = setTimeout(() => setShowLines(i + 1), cumulativeTime);
      cumulativeTime += lineDurations[i];
      return timer;
    });

    const finalTimer = setTimeout(
      () => setPhase("release"),
      cumulativeTime + 2000
    );

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finalTimer);
    };
  }, [setPhase]);

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      {/* Deep gradient background - creates depth without competing */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-purple-950/70 to-black/80 backdrop-blur-xs" />

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/5 via-transparent to-transparent" />

      {/* Message container - centered with breathing room */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto px-8"
      >
        <div className="space-y-8">
          {lines.map((line, i) => (
            <AnimatePresence key={i}>
              {showLines > i && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-gray-300 text-lg md:text-2xl font-light leading-relaxed text-center tracking-wide"
                  style={{
                    textShadow: "0 2px 20px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {line}
                </motion.p>
              )}
            </AnimatePresence>
          ))}
        </div>
      </motion.div>

      {/* Bottom vignette - subtle depth */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
}
