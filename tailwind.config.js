/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./providers/**/*.{js,jsx}",
  ],
  // theme: {
  //   extend: {
  //     // ── Fonts ─────────────────────────────────────────────
  //     fontFamily: {
  //       sora: ["Sora", "sans-serif"],
  //       mono: ["JetBrains Mono", "monospace"],
  //     },

  //     // ── Colors ────────────────────────────────────────────
  //     // Usage: bg-primary  text-primary  text-primary-light
  //     colors: {
  //       primary: { DEFAULT: "#ef4444", dark: "#b91c1c", light: "#f87171" }, // 🔴 RED
  //       accent: { DEFAULT: "#22c55e", dark: "#15803d" }, // 🟢 GREEN

  //       success: "#10b981",
  //       warning: "#f59e0b",
  //       danger: "#dc2626",
  //       info: "#8b5cf6",

  //       base: "#15803d", // darker background
  //       surface: "#111111",
  //       card: "#1a1a1a",
  //       elevated: "#262626",
  //       input: "#333333",
  //       sidebar: "#050505",
  //     },

  //     // ── Borders ───────────────────────────────────────────
  //     // Usage: border-DEFAULT  border-subtle  border-strong
  //     borderColor: {
  //       DEFAULT: "rgba(59,130,246,0.15)",
  //       subtle: "rgba(59,130,246,0.10)",
  //       strong: "rgba(59,130,246,0.35)",
  //     },

  //     // ── Shadows ───────────────────────────────────────────
  //     // Usage: shadow-card  shadow-primary  shadow-modal  shadow-glow
  //     boxShadow: {
  //       card: "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(59,130,246,0.08) inset",
  //       primary: "0 8px 32px rgba(59,130,246,0.35)",
  //       modal: "0 32px 80px rgba(0,0,0,0.6)",
  //       glow: "0 0 40px rgba(59,130,246,0.3)",
  //     },

  //     // ── Gradients ─────────────────────────────────────────
  //     // Usage: bg-primary-gradient  bg-accent-gradient
  //     backgroundImage: {
  //       "primary-gradient": "linear-gradient(135deg, #3b82f6, #1d4ed8)",
  //       "accent-gradient": "linear-gradient(135deg, #3b82f6, #06b6d4)",
  //     },
  //   },
  // },
  plugins: [],
};
