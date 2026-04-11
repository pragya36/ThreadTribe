"use client";

import React, { useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./FilamentBackground.module.css";

const FilamentBackground = () => {
  const { scrollYProgress } = useScroll();

  // Create some random positions for filament lines
  const lines = useMemo(() => [
    { top: "15%", left: "10%", delay: 0 },
    { top: "45%", left: "60%", delay: 0.5 },
    { top: "85%", left: "20%", delay: 1 },
    { top: "30%", left: "80%", delay: 1.5 },
    { top: "70%", left: "40%", delay: 2 },
  ], []);

  const verticalLines = useMemo(() => [
    { left: "15%", top: "10%", delay: 0.2 },
    { left: "45%", top: "50%", delay: 0.7 },
    { left: "85%", top: "30%", delay: 1.2 },
  ], []);

  return (
    <div className={styles.container}>
      {lines.map((line, i) => (
        <motion.div
          key={`h-${i}`}
          className={styles.line}
          style={{ top: line.top, left: line.left }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 0.8, opacity: 0.15 }}
          transition={{ duration: 2, delay: line.delay, ease: "easeInOut" }}
        />
      ))}

      {verticalLines.map((line, i) => (
        <motion.div
          key={`v-${i}`}
          className={styles.verticalLine}
          style={{ left: line.left, top: line.top }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 0.8, opacity: 0.15 }}
          transition={{ duration: 2, delay: line.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Decorative large path */}
      <motion.svg
        viewBox="0 0 100 100"
        className={styles.container}
        style={{ opacity: 0.05 }}
      >
        <motion.path
          d="M 10 90 Q 50 10 90 90"
          fill="transparent"
          stroke="var(--primary)"
          strokeWidth="0.1"
          pathLength={1}
          style={{ pathLength: scrollYProgress }}
        />
      </motion.svg>
    </div>
  );
};

export default FilamentBackground;
