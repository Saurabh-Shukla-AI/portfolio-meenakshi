import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PremiumLoaderProps {
  onComplete: () => void;
}

export default function PremiumLoader({ onComplete }: PremiumLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Premium feeling loading speed: fast then slow
      const increment = current < 30 ? 4 : current < 70 ? 25 : current < 90 ? 1.5 : 0.8;
      current = Math.min(current + increment, 100);
      setProgress(Math.floor(current));

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Allow exit animations to finish
        }, 400);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#050816] p-8 md:p-16 select-none"
        >
          {/* Background mesh decoration inside loader */}
          <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-blue-500/5 filter blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] rounded-full bg-purple-500/5 filter blur-[100px] pointer-events-none" />
          <div className="absolute inset-0 dynamic-grid-overlay opacity-10 pointer-events-none" />

          {/* Top metadata */}
          <div className="w-full flex justify-between items-center text-xs md:text-sm font-subheading tracking-widest text-slate-400 uppercase opacity-60 z-10">
            <div>Creative Strategy // Paid Media</div>
            <div>Ghaziabad, UP, IN</div>
          </div>

          {/* Center Morphing Circle and Percentage */}
          <div className="relative flex flex-col items-center justify-center z-10">
            {/* Morphing Liquid SVG */}
            <svg
              className="w-64 h-64 md:w-80 md:h-80 text-blue-500/10 fill-current filter blur-xl animate-pulse"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                animate={{
                  d: [
                    "M40,-68.8C51.7,-61.7,61.1,-50.2,68,-37.2C74.9,-24.1,79.3,-9.4,78.5,4.9C77.7,19.2,71.7,33.1,62.8,44.7C53.8,56.3,42,65.6,28.8,71.2C15.6,76.8,1.1,78.6,-13.7,76.2C-28.5,73.7,-43.6,67.1,-54.6,56.5C-65.7,46,-72.7,31.6,-76,16.2C-79.3,0.7,-78.9,-15.8,-73.4,-29.9C-67.9,-44,-57.2,-55.8,-44.5,-62.5C-31.8,-69.1,-15.9,-70.7,-0.3,-70.2C15.3,-69.7,30.6,-67,40,-68.8Z",
                    "M44.7,-76.3C57.6,-71.4,67.6,-59.5,74.7,-46.1C81.8,-32.8,85.9,-18.1,85.5,-3.5C85.1,11,80.2,25.4,72.6,37.6C65,49.8,54.7,59.8,42.5,67.2C30.2,74.6,16.1,79.3,1.4,77.3C-13.3,75.3,-26.6,66.6,-38,57.7C-49.4,48.8,-58.9,39.6,-66.3,28.2C-73.6,16.8,-78.8,3.2,-78.5,-10.4C-78.2,-24,-72.4,-37.7,-63.3,-48.5C-54.2,-59.3,-41.8,-67.2,-28.9,-72.2C-16.1,-77.2,-2.7,-79.3,10.6,-77.5C24,-75.7,31.7,-81.1,44.7,-76.3Z",
                    "M38.8,-65C48.6,-59.4,53.8,-45.5,59.6,-32C65.5,-18.5,71.9,-5.3,71.3,7.5C70.6,20.3,62.8,32.8,53.4,43.2C44.1,53.6,33.2,62,20.7,66.5C8.2,71.1,-5.9,71.7,-19.9,67.8C-33.8,63.9,-47.5,55.5,-57.8,43.8C-68,32.1,-74.8,17.2,-75.7,1.8C-76.6,-13.5,-71.7,-29.3,-62.4,-41C-53.1,-52.7,-39.4,-60.2,-25.9,-65C-12.4,-69.8,0.9,-71.9,13.6,-69.7C26.3,-67.5,29.1,-70.6,38.8,-65Z"
                  ]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
                transform="translate(100, 100)"
              />
            </svg>

            {/* Glowing Text Count */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-numbers text-7xl md:text-8xl font-black text-white tracking-tighter filter drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                {progress}%
              </span>
              <span className="font-subheading text-[10px] md:text-xs tracking-[0.3em] uppercase text-blue-400 font-bold mt-2 animate-pulse">
                INITIALIZING PORTFOLIO
              </span>
            </div>
          </div>

          {/* Bottom Loading Bar and Status */}
          <div className="w-full max-w-md flex flex-col gap-3 z-10">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-numbers uppercase tracking-widest text-slate-500">
              <div>STAGING V1.0.0</div>
              <div>STRATEGY & PERFORMANCE</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
