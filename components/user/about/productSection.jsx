"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Card = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white rounded-md overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow"
    >
      {/* IMAGE */}
      <div className="relative w-full h-64 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />
        </motion.div>
        {/* BADGE */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="absolute top-4 left-4 px-3 py-1 bg-(--color-secondary) text-white text-[10px] font-bold uppercase tracking-wide rounded"
        >
          {item.badge}
        </motion.div>
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        <h3 className="text-(--color-text-primary) text-xl font-bold font-['Space_Grotesk']">
          {item.title}
        </h3>
        <p className="text-(--color-text-secondary) text-sm leading-6">
          {item.description}
        </p>

        {/* SPECS */}
        <div className="grid grid-cols-2 gap-4 text-sm pt-2">
          {item.specs.map((spec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + index * 0.1 + i * 0.05 }}
            >
              <p className="text-xs uppercase opacity-50 text-(--color-text-primary)">
                {spec.label}
              </p>
              <p className="font-bold text-(--color-primary)">{spec.value}</p>
            </motion.div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="pt-4 mt-auto border-t border-(--color-bg-base)">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 py-3 bg-(--color-highlight) rounded-md font-semibold text-(--color-text-primary) hover:bg-(--color-border) transition"
          >
            Request Quote
            <ArrowRight className="w-4 h-4 -rotate-45" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default function ProductCardsSection({
  products = [
    {
      title: "Titan-X 5000 CNC",
      badge: "Precision Series",
      image: "/images/machine-1.png",
      description:
        "High-performance 5-axis vertical machining center engineered for aerospace-grade precision and extreme durability.",
      specs: [
        { label: "Spindle Speed", value: "15,000 RPM" },
        { label: "Table Size", value: "1200 x 600 mm" },
        { label: "Axis Travel", value: "800/500/550 mm" },
        { label: "Accuracy", value: "±0.003 mm" },
      ],
    },
    {
      title: "Viper Mill V3",
      badge: "Best Seller",
      image: "/images/machine-2.png",
      description:
        "Versatile vertical milling machine designed for rapid prototyping and medium-scale manufacturing runs.",
      specs: [
        { label: "Power", value: "22 kW" },
        { label: "Max Loading", value: "850 kg" },
        { label: "Tool Change", value: "1.8 Sec" },
        { label: "Controller", value: "KD-Logic Pro" },
      ],
    },
    {
      title: "Apex Lathe 80-S",
      badge: "Next Gen",
      image: "/images/machine-3.png",
      description:
        "Precision horizontal lathe featuring advanced vibration dampening and thermal stability for critical component turning.",
      specs: [
        { label: "Max Diameter", value: "450 mm" },
        { label: "Swing over Bed", value: "600 mm" },
        { label: "Spindle Bore", value: "82 mm" },
        { label: "Turret Stations", value: "12 BMT-65" },
      ],
    },
  ],
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.4 }}
      className="w-full px-4 sm:px-6 lg:px-12 py-12"
    >
      <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item, i) => (
          <Card key={i} item={item} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
