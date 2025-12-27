import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type HeroPhase = "intro" | "reveal" | "celebration" | "message" | "release";

interface CameoPromptProps {
  setPhase: (phase: HeroPhase) => void;
}

export default function CameoPrompt({ setPhase }: CameoPromptProps) {
  const [showReveal, setShowReveal] = useState(false);

  const handleClick = () => {
    if (!showReveal) {
      setShowReveal(true);
    } else {
      setPhase("celebration");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-black to-black" />

      <AnimatePresence mode="wait">
        {!showReveal ? (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-12"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-gray-400 text-lg tracking-widest uppercase font-light"
            >
              Click for a birthday surprise
            </motion.p>

            <motion.button
              onClick={handleClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-black rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative px-12 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300">
                <span className="text-white font-light text-sm tracking-wider uppercase">
                  Reveal
                </span>
              </div>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-16"
          >
            {/* Title with cinematic entrance */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h1 className="text-7xl font-light text-white tracking-tight mb-4">
                Happy 21st
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.6,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent"
              />
              <p className="text-gray-500 text-sm tracking-widest uppercase mt-4 font-light">
                Birthday
              </p>
              <p className="text-gray-500 text-lg tracking-widest uppercase mt-4 font-light">
                Xena
              </p>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex items-center gap-6"
            >
              <button onClick={handleClick} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-black rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative px-10 py-3 bg-gradient-to-r from-purple-600 to-black rounded-full hover:from-purple-500 hover:to-black transition-all duration-300">
                  <span className="text-white font-light text-xs tracking-wider uppercase">
                    Continue →
                  </span>
                </div>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-5 left-5">
        <iframe
          data-testid="embed-iframe"
          src="https://open.spotify.com/embed/track/5hff5RQeE84pznOt8WEWeO?utm_source=generator&theme=0"
          className="w-full h-40 md:w-96 "
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
