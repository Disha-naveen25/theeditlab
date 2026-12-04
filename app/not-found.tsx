
"use client";

import { motion } from "motion/react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <motion.div
        className="not-found-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <a href="/" className="not-found-logo">
          THEEDITLAB<span>®</span>
        </a>

        <p className="section-label">ERROR — 404</p>

        <h1>
          LOST
          <br />
          <span>IN FRAME.</span>
        </h1>

        <p className="not-found-description">
          Looks like this page didn't make the final cut.
          Let's get you back to where the stories are.
        </p>

        <a href="/" className="not-found-button">
          BACK TO HOMEPAGE ↗
        </a>

        <div className="not-found-footer">
          <span>THEEDITLAB®</span>
          <span>EVERY FRAME HAS A STORY.</span>
        </div>
      </motion.div>
    </main>
  );
}
