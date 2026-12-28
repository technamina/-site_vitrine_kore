"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function IntroScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("kore-intro-seen");
    if (seen) return;
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("kore-intro-seen", "1");
    }, 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}>
          <motion.div className="intro-screen-mark" initial={{ opacity: 0, scale: .82, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, ease: [0.22, 1, .36, 1] }}>
            <span>K</span><small>KÔRÉ · BAMAKO</small>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}