"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Globe, Wrench, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { memo, useMemo } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Footer = memo(function Footer() {
  // Memoize static arrays to avoid recreation
  const machineryItems = useMemo(
    () => ["Heavy Duty", "Precision Robotics", "Custom Solutions"],
    [],
  );

  const resourceItems = useMemo(
    () => [
      { name: "Technical Support", href: "/support" },
      { name: "Certifications", href: "/certifications" },
      { name: "Careers", href: "/careers" },
    ],
    [],
  );

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-50px" }}
      className="bg-(--color-bg-soft) border-t border-(--color-border)"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1 - Brand */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                style={{
                  height: "52px",
                  width: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images/kd.jpg"
                  alt="KD Labtech Logo"
                  style={{
                    height: "100%",
                    width: "100%",
                    objectFit: "cover",
                    objectPosition: "center 10%",
                    display: "block",
                    mixBlendMode: "multiply",
                  }}
                />
              </div>
              <h2
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  lineHeight: 1.25,
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                K D Labtech Limited
              </h2>
            </div>
            <div
              style={{
                display: "inline-block",
                border: "1px solid var(--color-border)",
                borderRadius: "5px",
                padding: "3px 9px",
              }}
            >
              <span
                style={{
                  fontSize: "0.63rem",
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                ISO 9001:2015 &amp; NABL Certified
              </span>
            </div>
          </motion.div>

          {/* Column 2 - Machinery */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-(--color-secondary) font-semibold text-sm uppercase tracking-wider">
              Machinery
            </h3>
            <ul className="space-y-2">
              {machineryItems.map((item) => (
                <li key={item}>
                  <Link
                    href={`/products/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-(--color-text-secondary) text-sm hover:text-(--color-primary) transition flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Resources */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-(--color-secondary) font-semibold text-sm uppercase tracking-wider">
              Resources
            </h3>
            <ul className="space-y-2">
              {resourceItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-(--color-text-secondary) text-sm hover:text-(--color-primary) transition flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Contact */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-(--color-primary)" />
              <h3 className="text-(--color-secondary) font-semibold text-sm uppercase tracking-wider">
                Contact
              </h3>
            </div>
            <div className="space-y-1.5 text-xs text-(--color-text-secondary)">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-(--color-primary)" />
                <span>
                  306, Moti Nagar, Shiv Colony, Vaishali Nagar, Jaipur – 302021
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-(--color-primary)" />
                <span>+91-95499 09097, +91-87660 66060</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-(--color-primary)" />
                <span>0141-4588099</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-(--color-primary)" />
                <a
                  href="mailto:info@kdlabtech.com"
                  className="hover:text-(--color-primary) transition"
                >
                  info@kdlabtech.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-(--color-primary)" />
                <a
                  href="https://www.kdlabtech.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-(--color-primary) transition"
                >
                  www.kdlabtech.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* After‑Sales row */}
        <motion.div
          variants={fadeInUp}
          className="mt-10 pt-6 border-t border-(--color-border) flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3 sm:items-center">
            <Wrench className="w-5 h-5 text-(--color-primary) flex-shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <h3 className="text-(--color-secondary) font-semibold text-sm uppercase tracking-wider">
                After‑Sales Support
              </h3>
              <p className="text-(--color-text-secondary) text-xs leading-relaxed max-w-2xl">
                We provide most important after‑sales services like{" "}
                <span className="font-medium text-(--color-primary)">AMC</span>{" "}
                &amp;{" "}
                <span className="font-medium text-(--color-primary)">
                  One‑time service
                </span>{" "}
                with Calibration &amp; Certification.
              </p>
              <p className="text-[11px] text-(--color-accent) italic mt-1">
                NOTE: Options are available as per requirement.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tagline row */}
        <motion.div
          variants={fadeInUp}
          className="mt-4 text-center sm:text-left text-(--color-text-secondary) text-sm italic border-b border-(--color-border) pb-6"
        >
          <p className="max-w-3xl mx-auto sm:mx-0">
            Setting the global benchmark for industrial precision and
            engineering excellence since 1984.
          </p>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-(--color-text-secondary)">
          <p>© 2024 KD Labtech Limited. Precision Engineered.</p>
          <div className="flex gap-5">
            <Link
              href="/privacy"
              className="hover:text-(--color-primary) transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-(--color-primary) transition"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
});

export default Footer;
