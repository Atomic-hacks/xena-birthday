import React from "react";
import { motion } from "framer-motion";

export default function ScrollRelease() {
  return (
    <div className="fixed inset-0 flex items-end justify-center  overflow-hidden pointer-events-none">
      {/* Subtle bottom glow */}
      <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-purple-900/10 via-transparent to-transparent" />

      {/* Content container at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.5,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.5,
        }}
        className="relative z-10 pb-16 text-center"
      >
        {/* Main message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-gray-400 text-sm tracking-widest uppercase font-light mb-8"
        >
        CELEBRATE
        </motion.p>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="text-gray-500 text-xs tracking-widest uppercase font-light"
          >
            Scroll to continue
          </motion.p>

          {/* Animated scroll icon */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [0, 12, 12, 24],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
            className="w-6 h-10 border border-gray-600 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-gray-500 rounded-full" />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade - ensures contrast against any background */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent" />
    </div>
  );
}
