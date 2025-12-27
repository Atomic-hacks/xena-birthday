import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MemoriesSection() {
  const [images, setImages] = useState<string[]>(() => {
    const stored = localStorage.getItem("birthdayMemories");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [e];
      }
    }
    return [];
  });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    const readers = Array.from(files).map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      const newImages = [...images, ...results];
      setImages(newImages);
      localStorage.setItem("birthdayMemories", JSON.stringify(newImages));
      setIsUploading(false);
    });
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen  flex flex-col items-center justify-center px-6 py-20 bg-black">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-900/5 via-transparent to-black" />

      <div className="relative z-10 w-full max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extralight text-white tracking-tight mb-4">
            Memories
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-black/60 to-transparent"
          />
          <p className="text-gray-500 text-sm tracking-wider uppercase mt-6 font-light">
            Moments worth keeping
          </p>
        </motion.div>

        {/* Upload button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-16"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={handleButtonClick}
            disabled={isUploading}
            className="relative group disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black to-purple-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            <div className="relative px-10 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300">
              <span className="text-white font-light text-sm tracking-wider uppercase">
                {isUploading ? "Uploading..." : "+ Add Photos"}
              </span>
            </div>
          </button>
        </motion.div>

        {/* Gallery grid */}
        <AnimatePresence mode="popLayout">
          {images.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {images.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.05,
                  }}
                  className="relative group aspect-square overflow-hidden rounded-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={src}
                    alt={`Memory ${i + 1}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {images.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-600 text-sm font-light">
              No memories yet. Add your first photo to begin.
            </p>
          </motion.div>
        )}
      </div>
      <div className="absolute bottom-5 left-5">
        <iframe
          data-testid="embed-iframe"
          src="https://open.spotify.com/embed/track/5hff5RQeE84pznOt8WEWeO?utm_source=generator"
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
