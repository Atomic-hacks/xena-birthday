import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WishSection() {
  const [wish, setWish] = useState("");
  const [savedWishes, setSavedWishes] = useState<string[]>(() => {
    const stored = localStorage.getItem("birthdayWishes");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [e];
      }
    }
    return [];
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setWish(e.target.value);
  };

  const handleSubmit = () => {
    if (!wish.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newWishes = [...savedWishes, wish];
      setSavedWishes(newWishes);
      localStorage.setItem("birthdayWishes", JSON.stringify(newWishes));
      setWish("");
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="min-h-screen mb-20 flex items-center justify-center px-6 py-20 bg-black">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/5 via-transparent to-black" />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extralight text-white tracking-tight mb-4">
            Make a Wish
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-purple-500/60 to-transparent"
          />
          <p className="text-gray-500 text-sm tracking-wider uppercase mt-6 font-light">
            What do you hope for this year?
          </p>
        </motion.div>

        {/* Input area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/20 to-black/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <textarea
              value={wish}
              onChange={handleChange}
              placeholder="Write your wish here..."
              className="relative w-full h-48 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-5 text-gray-300 placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-all duration-300 resize-none font-light text-lg leading-relaxed"
            />
          </div>

          <motion.button
            onClick={handleSubmit}
            disabled={!wish.trim() || isSubmitting}
            whileHover={{ scale: wish.trim() ? 1.02 : 1 }}
            whileTap={{ scale: wish.trim() ? 0.98 : 1 }}
            className="relative mt-6 w-full group disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-black rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            <div className="relative px-8 py-4 bg-gradient-to-r from-purple-600 to-black rounded-full hover:from-purple-500 hover:to-black transition-all duration-300">
              <span className="text-white font-light text-sm tracking-wider uppercase">
                {isSubmitting ? "Sending wish..." : "Send Wish"}
              </span>
            </div>
          </motion.button>
        </motion.div>

        {/* Saved wishes */}
        <AnimatePresence mode="popLayout">
          {savedWishes.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="space-y-4"
            >
              <p className="text-gray-600 text-xs tracking-widest uppercase font-light text-center mb-6">
                Your Wishes
              </p>

              <div className="space-y-3">
                {savedWishes.map((savedWish, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: index * 0.1,
                    }}
                    className="relative group"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-black/10 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-4">
                      <p className="text-gray-400 text-sm font-light leading-relaxed">
                        {savedWish}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
