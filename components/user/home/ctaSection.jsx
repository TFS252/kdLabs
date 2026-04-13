"use client";

import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection({
  title = "Ready to Engineer the Future?",
  description = "Connect with our senior technical consultants to discuss how KD Limited can elevate your operational precision.",
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 flex justify-center"
    >
      <div className="w-full max-w-3xl flex flex-col items-center text-center gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-(--color-text-primary) text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] leading-tight"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-(--color-text-secondary) text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4"
        >
          <Link href="/contact" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:min-w-[220px] flex items-center justify-center gap-2 px-6 py-3 sm:py-4 bg-(--color-primary) text-white rounded-md font-semibold whitespace-nowrap hover:opacity-90 transition"
            >
              Start a Project
              <ArrowRight className="w-4 h-4 rotate-[-45deg]" />
            </motion.button>
          </Link>

          <Link href="/portfolio" className="w-full sm:w-auto">
            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(98, 87, 140, 0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:min-w-55 flex items-center justify-center gap-2 px-6 py-3 sm:py-4 border border-(--color-primary) text-(--color-primary) rounded-md font-semibold whitespace-nowrap transition"
            >
              Download Portfolio
              <Download className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
