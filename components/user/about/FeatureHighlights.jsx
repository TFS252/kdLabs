"use client";

import { Wrench, ShieldCheck, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function SupportHighlightsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="w-full px-4 sm:px-6 lg:px-12 py-10 sm:py-14 flex justify-center"
    >
      <div className="w-full bg-(--color-bg-soft) rounded-lg p-6 sm:p-8 md:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4 max-w-xl"
          >
            <h2 className="text-slate-700 text-2xl sm:text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
              Precision Support for Precision Machinery
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-['Inter']">
              All KD Limited machines come with our signature 24/7 technical
              assistance and an industry-leading 36-month comprehensive warranty
              on all structural components.
            </p>
          </motion.div>

          {/* RIGHT CARDS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { icon: Wrench, label: "Live Tech" },
              { icon: ShieldCheck, label: "Certified" },
              { icon: BookOpen, label: "Manuals" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="flex flex-col items-center justify-center bg-white rounded-md px-6 py-6 shadow-sm hover:shadow-md transition cursor-pointer"
              >
                <item.icon className="w-6 h-6 text-slate-500 mb-2" />
                <span className="text-[11px] font-bold uppercase tracking-wide text-stone-900">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
