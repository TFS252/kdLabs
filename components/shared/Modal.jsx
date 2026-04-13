"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

export default function Modal({
  open,
  onClose,
  title,
  maxWidth = 520,
  children,
}) {
  // ✅ ESC key se close
  useEffect(() => {
    if (!open) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  // ❌ agar open nahi hai to render hi mat karo
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* MODAL BOX */}
        <motion.div
          className="w-full bg-(--color-bg-card) border border-(--color-border-default) rounded-2xl shadow-modal overflow-hidden relative"
          style={{ maxWidth, maxHeight: "90vh", overflowY: "auto" }}
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()} 
        >
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-(--color-border-subtle)">
            <h3 className="text-[17px] font-extrabold text-(--color-text-primary)">
              {title}
            </h3>

            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg border border-(--color-border-default) bg-(--color-bg-elevated) text-(--color-text-muted) hover:text-(--color-text-primary) hover:border-(--color-border-strong) transition-all flex items-center justify-center cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* BODY */}
          <div className="p-6">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
