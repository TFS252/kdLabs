"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

export default function Hero({
  tag = "Established 1984 — Excellence in Motion",
  titleTop = "Precision Engineering for",
  titleHighlight = "a Modern World.",
  description = "KD Limited delivers industry-leading mechanical solutions where micron-level accuracy meets structural endurance. We redefine the boundaries of what machinery can achieve.",
  stats = [
    {
      label: "Current Output",
      value: "99.98%",
      sub: "Operational Precision Rating",
    },
    {
      label: "Global Support",
      value: "24/7",
      sub: "Certified Engineering Response",
    },
  ],
}) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-100px" }}
      className="relative w-full overflow-hidden bg-(--color-bg-soft)"
    >
      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 bg-linear-to-br from-(--color-bg-base) via-(--color-bg-soft) to-(--color-primary)/40" />

      {/* MAIN GRID */}
      <div className="relative mx-auto px-4 sm:px-6 lg:px-12 py-15 md:py-15 lg:py-15 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-center">
        {/* LEFT CONTENT */}
        <motion.div variants={staggerContainer} className="flex flex-col gap-6">
          <motion.p
            variants={fadeInUp}
            className="text-(--color-primary) text-xs sm:text-sm font-bold uppercase tracking-[2px]"
          >
            {tag}
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="font-['Space_Grotesk'] font-bold leading-tight text-(--color-text-primary) text-3xl sm:text-4xl md:text-5xl lg:text-7xl"
          >
            {titleTop} <br />
            <span className="text-(--color-secondary)">{titleHighlight}</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-(--color-text-secondary) text-sm sm:text-base md:text-lg leading-relaxed max-w-150"
          >
            {description}
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 w-full sm:w-auto max-w-sm mx-auto sm:mx-0 px-5 sm:px-7 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-md bg-(--color-primary) text-white text-sm sm:text-base font-medium transition hover:opacity-90"
            >
              Explore Catalog
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto max-w-sm mx-auto sm:mx-0 px-5 sm:px-7 md:px-10 py-2.5 sm:py-3 md:py-4 rounded-md bg-(--color-border) text-(--color-text-primary) text-sm sm:text-base font-medium transition hover:opacity-90"
            >
              Technical Specs
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT STATS CARD */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-85 bg-(--color-card) shadow-(--shadow-card) border-l-4 border-(--color-primary) p-6 sm:p-8 flex flex-col gap-6">
            {stats.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="text-[10px] uppercase tracking-wide text-(--color-text-secondary)">
                  {item.label}
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-(--color-primary)">
                  {item.value}
                </span>
                <span className="text-xs text-(--color-text-secondary)">
                  {item.sub}
                </span>
                {i !== stats.length - 1 && (
                  <div className="mt-4 h-px bg-(--color-border)" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
