import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "react-lottie";
import animationData from "../../public/Fireworks.json";
import CameoPrompt from "./CameoPrompt";
import CelebrationScene from "./CelebrationScene";
import BirthdayMessage from "./BirthdayMessage";
import ScrollRelease from "./ScrollRelease";

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

interface HeroSequenceProps {
  phase: HeroPhase;
  setPhase: (phase: HeroPhase) => void;
}

export default function HeroSequence({ phase, setPhase }: HeroSequenceProps) {
  const showCelebration =
    phase === "celebration" || phase === "message" || phase === "release";
  const showFireworks = phase === "reveal" || showCelebration;

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black ">
      {/* 3D Celebration Scene (background layer) */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <CelebrationScene
              setPhase={setPhase}
              persist={phase !== "celebration"}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fireworks overlay */}
      <AnimatePresence>
        {showFireworks && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 pointer-events-none z-20"
            style={{ mixBlendMode: "screen" }}
          >
            <Lottie options={defaultOptions} height="100%" width="100%" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content layer */}
      <div className="relative z-30 h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <CameoPrompt setPhase={setPhase} />
            </motion.div>
          )}

          {phase === "reveal" && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <CameoPrompt setPhase={setPhase} />
            </motion.div>
          )}

          {phase === "message" && (
            <motion.div
              key="message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <BirthdayMessage setPhase={setPhase} />
            </motion.div>
          )}

          {phase === "release" && (
            <motion.div
              key="release"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <ScrollRelease />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
