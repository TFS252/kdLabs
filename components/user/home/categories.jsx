"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const PLACEHOLDER_IMAGE = "/images/placeholder.jpg"; // Use a local placeholder

const Card = ({ item, index }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.1,
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="relative w-full h-full overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
    >
      {/* Image Container with Zoom Effect */}
      <div className="relative w-full h-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 transition-opacity duration-500 group-hover:via-black/20" />
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Image
            src={item.image || PLACEHOLDER_IMAGE}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            priority={index === 0}
          />
        </motion.div>
        {/* Skeleton Loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
        )}
      </div>

      {/* Content Overlay with Slide-up Animation */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
          className="transform transition-transform duration-300 group-hover:translate-y-[-4px]"
        >
          <span className="text-(--color-accent) text-xs uppercase tracking-widest font-semibold bg-white/20 backdrop-blur-sm px-2 py-1 rounded inline-block">
            {item.label}
          </span>
          <h3 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold font-['Space_Grotesk'] mt-2 leading-tight">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-white/90 text-sm sm:text-base max-w-md leading-relaxed line-clamp-2 mt-2">
              {item.subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

// Enhanced Loading Skeleton with Shimmer
const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {[1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: i * 0.1 }}
        className={`relative overflow-hidden rounded-2xl bg-gray-200 ${
          i === 1 || i === 4 ? "md:col-span-2 h-80" : "md:col-span-1 h-80"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
      </motion.div>
    ))}
  </div>
);

export default function ProductCategories({
  title = "Product Categories",
  description = "Our specialized divisions cater to diverse industrial needs with bespoke engineering excellence.",
  categories = [],
  isLoading = false,
  error = null,
}) {
  const mappedCategories = categories.slice(0, 4).map((cat, idx) => ({
    id: cat.id,
    label: "Featured",
    title: cat.name,
    subtitle: cat.description || null,
    image: cat.image,
    index: idx,
  }));

  const filledSlots = [...mappedCategories];
  while (filledSlots.length < 4) filledSlots.push(null);

  if (error) {
    return (
      <section className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-red-600"
        >
          <p>Failed to load categories.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 text-sm underline"
          >
            Retry
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 bg-(--color-bg-base)">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        {/* HEADER with decorative line */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-(--color-border) pb-6"
        >
          <div className="flex flex-col gap-2 max-w-lg">
            <h2 className="text-(--color-text-primary) text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] tracking-tight">
              {title}
            </h2>
            <p className="text-(--color-text-secondary) text-base sm:text-lg">
              {description}
            </p>
          </div>
          <Link
            href="/products"
            className="group flex items-center gap-2 text-(--color-secondary) font-semibold hover:text-(--color-primary) transition"
          >
            View full inventory
            <ArrowRight className="w-4 h-5 -rotate-45 transition-transform group-hover:translate-x-1 group-hover:-rotate-0" />
          </Link>
        </motion.div>

        {/* GRID with staggered entrance */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px] md:auto-rows-[320px]">
            {/* Slot 1 - Large */}
            <div className="md:col-span-2 row-span-1">
              {filledSlots[0] ? (
                <Card item={filledSlots[0]} index={0} />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-2xl" />
              )}
            </div>

            {/* Slot 2 - Small */}
            <div className="md:col-span-1 row-span-1">
              {filledSlots[1] ? (
                <Card item={filledSlots[1]} index={1} />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-2xl" />
              )}
            </div>

            {/* Slot 3 - Small */}
            <div className="md:col-span-1 row-span-1">
              {filledSlots[2] ? (
                <Card item={filledSlots[2]} index={2} />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-2xl" />
              )}
            </div>

            {/* Slot 4 - Large */}
            <div className="md:col-span-2 row-span-1">
              {filledSlots[3] ? (
                <Card item={filledSlots[3]} index={3} />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-2xl" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add custom shimmer animation keyframes if not already in global CSS */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </section>
  );
}
