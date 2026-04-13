"use client";

import { ShieldCheck, FlaskConical, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const defaultData = {
  title: "The KD Standard",
  description:
    "Engineering at KD Limited isn't just about building machines; it's about the relentless pursuit of perfection. Every component that leaves our facility undergoes rigorous thermal, structural, and mechanical stress tests.",
  features: [
    {
      title: "Zero-Tolerance Quality",
      description:
        "Our QA protocols reject any part with a deviation greater than 0.002mm.",
      iconName: "ShieldCheck",
    },
    {
      title: "Advanced Material Science",
      description:
        "We utilize proprietary alloys developed in collaboration with leading technical universities.",
      iconName: "FlaskConical",
    },
    {
      title: "Lifetime Support",
      description:
        "KD machines are built to last decades, backed by our 24/7 technical assistance.",
      iconName: "Headphones",
    },
  ],
  specModel: "Technical Readout: Model KD-750X",
  specList: [
    { label: "Max Rotational Speed", value: "12,500 RPM" },
    { label: "Peak Operational Torque", value: "4,850 Nm" },
    { label: "Thermal Variance Tolerance", value: "± 0.01%" },
    { label: "Cycle Reliability (MTBF)", value: "85,000 hrs" },
    { label: "Energy Efficiency Class", value: "IE5+ Ultra" },
  ],
  specFootnote: "SPECIFICATIONS SUBJECT TO CUSTOM CONFIGURATION",
};

const iconMap = { ShieldCheck, FlaskConical, Headphones };

export default function KDStandard({ data = {} }) {
  const {
    title = defaultData.title,
    description = defaultData.description,
    features = defaultData.features,
    specModel = defaultData.specModel,
    specList = defaultData.specList,
    specFootnote = defaultData.specFootnote,
  } = data;

  return (
    <section className="w-full bg-(--color-bg-soft) py-16 lg:py-24 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <h2 className="text-(--color-text-primary) text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk']">
            {title}
          </h2>
          <p className="text-(--color-text-secondary) text-sm sm:text-base leading-relaxed max-w-[500px]">
            {description}
          </p>
          <div className="flex flex-col gap-8">
            {features.map((feature, idx) => {
              const IconComponent = iconMap[feature.iconName] || ShieldCheck;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-(--color-accent)/20 rounded-md flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-(--color-text-primary) font-bold text-lg">
                      {feature.title}
                    </h3>
                    <p className="text-(--color-text-secondary) text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-(--color-bg-base) p-6 sm:p-8 rounded-xl shadow-(--shadow-card) flex flex-col gap-6"
        >
          <p className="text-(--color-secondary) text-xs uppercase tracking-widest font-bold">
            {specModel}
          </p>
          <div className="flex flex-col divide-y divide-(--color-border)">
            {specList.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="flex justify-between py-3"
              >
                <span className="text-(--color-text-secondary) text-sm">
                  {item.label}
                </span>
                <span className="text-(--color-primary) font-bold text-lg">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-(--color-text-secondary)">
            {specFootnote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
