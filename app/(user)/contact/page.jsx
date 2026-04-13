"use client";

import { motion } from "framer-motion";
import { Construction, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-(--color-bg-base) flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl"
      >
        {/* Animated icon */}
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-(--color-primary)/10 mb-6"
        >
          <Construction className="w-12 h-12 text-(--color-primary)" />
        </motion.div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] text-(--color-text-primary) mb-4">
          Contact Us
        </h1>

        <div className="inline-block px-4 py-1.5 rounded-full bg-(--color-accent)/20 text-(--color-accent) text-sm font-semibold uppercase tracking-wider mb-6">
          Page Under Construction
        </div>

        <p className="text-(--color-text-secondary) text-base sm:text-lg leading-relaxed mb-8">
          We&apos;re setting up our contact systems. Please check back soon or reach
          us via email at{" "}
          <a
            href="mailto:info@kdlabtech.com"
            className="text-(--color-primary) hover:underline"
          >
            info@kdlabtech.com
          </a>
          .
        </p>

        {/* Decorative elements */}
        <div className="flex items-center justify-center gap-6 text-(--color-muted)">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">
              Coming Soon
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-(--color-border)" />
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">Stay Tuned</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="max-w-xs mx-auto mt-10">
          <div className="h-1 bg-(--color-border) rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "45%" }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="h-full bg-(--color-primary) rounded-full"
            />
          </div>
          <p className="text-xs text-(--color-text-secondary) mt-2">
            Progress: 45% complete
          </p>
        </div>
      </motion.div>
    </div>
  );
}
