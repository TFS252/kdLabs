"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutHeroSection({
  title = "Industrial Excellence.",
  subtitle = "Precision Engineering Ecosystem",
  description = "Explore our catalog of high-precision CNC machinery and industrial tools designed for the next generation of manufacturing.",
  image = "/images/Overlay+Shadow.png",
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="w-full px-4 sm:px-6 lg:px-10 py-8 sm:py-10 md:py-12 flex justify-center"
    >
      <div className="w-full max-w-6xl bg-linear-to-br from-(--color-primary) to-(--color-secondary) rounded-xl px-5 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8 md:py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center overflow-hidden">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center gap-3 sm:gap-4">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/80 text-[10px] sm:text-xs uppercase tracking-wider"
          >
            {subtitle}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white font-bold font-['Space_Grotesk'] text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight"
          >
            {title.includes(" ") ? (
              <>
                {title.split(" ")[0]} <br />
                {title.split(" ").slice(1).join(" ")}
              </>
            ) : (
              title
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-white/90 text-xs sm:text-sm md:text-base leading-relaxed max-w-sm"
          >
            {description}
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 pt-2 w-full max-w-sm"
          >
            <Link href="/products" className="flex-1">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-white text-[var(--color-primary)] rounded-md font-medium hover:opacity-90 transition text-xs sm:text-sm"
              >
                View New
                <ArrowRight className="w-4 h-4 -rotate-45" />
              </motion.button>
            </Link>
            <Link href="/docs" className="flex-1">
              <motion.button
                whileHover={{
                  scale: 1.03,
                  backgroundColor: "rgba(255,255,255,0.1)",
                }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 border border-white/30 text-white rounded-md font-medium transition text-xs sm:text-sm"
              >
                Docs
                <FileText className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-full h-55 sm:h-65 md:h-75 overflow-hidden rounded-lg"
        >
          <Image
            src={image}
            alt="Industrial Machine"
            fill
            className="object-cover scale-120"
            priority
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
