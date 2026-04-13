"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ArrowRight, Menu, X } from "lucide-react";
import { useState, useEffect, useCallback, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = memo(function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Memoize navLinks so it doesn't get recreated on every render
  const navLinks = useMemo(
    () => [
      { name: "Home", href: "/" },
      { name: "Products", href: "/products" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
    [],
  );

  const closeSidebar = useCallback(() => setOpen(false), []);

  // Memoize the effect callbacks to avoid re-running unnecessarily
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeSidebar();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [closeSidebar]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full sticky top-0 z-40 bg-(--color-bg-base) backdrop-blur-md shadow-sm"
      >
        {/* ... same JSX as before ... */}
        <div className="mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6 lg:gap-10">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="md:hidden p-2 rounded-md hover:bg-(--color-primary)/10 transition"
            >
              <Menu className="w-6 h-6 text-(--color-primary)" />
            </motion.button>

            <Link href="/" className="flex items-center gap-2">
              <div className="hidden md:block">
                <img
                  src="/images/kd_full.jpg"
                  alt="K D Labtech Limited"
                  className="h-10 w-auto object-contain"
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>
              <div className="md:hidden">
                <img
                  src="/images/kd.jpg"
                  alt="K D Labtech"
                  className="h-8 w-8 object-contain rounded-full"
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>
            </Link>

            <nav className="hidden md:flex gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex flex-col"
                  >
                    <span
                      className={`text-sm font-medium transition ${
                        isActive
                          ? "text-(--color-primary)"
                          : "text-(--color-text-secondary) group-hover:text-(--color-primary)"
                      }`}
                    >
                      {link.name}
                    </span>
                    <motion.span
                      initial={false}
                      animate={{ width: isActive ? "100%" : "0%" }}
                      className="h-[2px] mt-1 rounded-full bg-(--color-primary)"
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-md hover:bg-(--color-primary)/10 transition"
            >
              <Search className="w-5 h-5 text-(--color-primary)" />
            </motion.button>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-(--color-primary) text-white rounded-md text-sm font-medium shadow-sm hover:shadow-md transition"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50"
          >
            <div
              onClick={closeSidebar}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 h-full w-[280px] bg-(--color-bg-soft) shadow-xl"
            >
              {/* sidebar content same as before */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-(--color-border)">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/kd.jpg"
                    alt="K D Labtech"
                    className="h-10 w-10 object-contain rounded-full"
                    style={{ mixBlendMode: "multiply" }}
                  />
                  <div className="flex flex-col">
                    <span className="text-(--color-text-primary) font-bold text-sm font-['Space_Grotesk']">
                      K D Labtech
                    </span>
                    <span className="text-[9px] text-(--color-accent) uppercase tracking-wider">
                      ISO 9001:2015 • NABL
                    </span>
                  </div>
                </div>
                <button
                  onClick={closeSidebar}
                  aria-label="Close menu"
                  className="p-1.5 rounded-md hover:bg-(--color-primary)/10 transition"
                >
                  <X className="w-5 h-5 text-(--color-text-secondary)" />
                </button>
              </div>

              <nav className="flex flex-col px-4 py-4 gap-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeSidebar}
                      className={`px-3 py-2.5 rounded-lg text-[15px] transition ${
                        isActive
                          ? "bg-(--color-primary)/15 text-(--color-primary) font-medium"
                          : "text-(--color-text-secondary) hover:bg-(--color-primary)/10 hover:text-(--color-primary)"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="px-4 mt-4">
                <Link href="/contact" onClick={closeSidebar}>
                  <button className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-(--color-primary) text-white rounded-md text-sm font-medium">
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default Header;
