"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductFilterBar({
  filters = [
    "All Machinery",
    "CNC Centers",
    "Milling",
    "Lathe",
    "Laser Cutting",
  ],
  active = "All Machinery",
  total = 48,
  showing = "1-12",
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full border-b border-(--color-border) pb-4"
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row justify-between gap-4 lg:items-center">
        {/* LEFT FILTERS */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-(--color-text-secondary) text-sm font-semibold mr-2">
            Filter by:
          </span>

          {filters.map((item, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition
                ${
                  active === item
                    ? "bg-(--color-primary) text-white"
                    : "bg-(--color-bg-soft) text-(--color-text-secondary) hover:bg-(--color-border)"
                }
              `}
            >
              {item}
            </motion.button>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 text-sm"
        >
          <span className="text-(--color-text-secondary)">
            Showing {showing} of {total} units
          </span>
          <div className="hidden sm:block w-px h-4 bg-(--color-border)" />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 font-semibold text-(--color-secondary) hover:text-(--color-primary)"
          >
            Sort by Performance
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
