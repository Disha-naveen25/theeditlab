
"use client";

import { motion } from "motion/react";

export default function Loading() {
  return (
    <main className="loading-screen">
      <motion.div
        className="loading-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          THEEDITLAB<span>®</span>
        </motion.h1>

        <p>WE CREATE WHAT YOU FEEL.</p>

        <div className="loading-track">
          <motion.div
            className="loading-progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>

        <span className="loading-caption">PREPARING THE EXPERIENCE</span>
      </motion.div>
    </main>
  );
}
