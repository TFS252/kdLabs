"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Lock, User, Eye, EyeOff, AlertCircle } from "lucide-react";
import "../styles/admin.css";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  async function handleLogin() {
    if (!form.username || !form.password) {
      setError("Fill all fields");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await axios.post("/api/auth/login", form);
      router.push("/admin/dashboard");
    } catch (e) {
      setError(e.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen admin bg-(--color-bg-base) flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[400px] bg-(--color-bg-surface) rounded-2xl border border-(--color-border-subtle) shadow-card"
      >
        <div className="p-8 sm:p-10">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="/images/kd.jpg"
              alt="KD Labtech"
              style={{
                width: "80px",
                height: "80px",
                objectFit: "contain",
                mixBlendMode: "multiply",
              }}
            />
          </div>

          <h1 className="text-xl font-bold text-(--color-text-primary) text-center mb-1">
            Admin Login
          </h1>
          <p className="text-(--color-text-muted) text-sm text-center mb-8">
            KD Labtech Admin Panel
          </p>

          {error && (
            <div className="flex items-center gap-2 bg-danger/10 border border-danger/20 text-danger rounded-xl px-4 py-3 text-sm mb-5">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div className="relative">
              <User
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-(--color-text-muted) pointer-events-none"
              />
              <input
                type="text"
                placeholder="Username"
                value={form.username}
                onChange={(e) =>
                  setForm((f) => ({ ...f, username: e.target.value }))
                }
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full pl-10 pr-4 py-3 bg-(--color-bg-input) border border-(--color-border-default) rounded-xl text-(--color-text-primary) text-sm outline-none transition-all placeholder:text-(--color-text-muted) focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-(--color-text-muted) pointer-events-none"
              />
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  setForm((f) => ({ ...f, password: e.target.value }))
                }
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full pl-10 pr-11 py-3 bg-(--color-bg-input) border border-(--color-border-default) rounded-xl text-(--color-text-primary) text-sm outline-none transition-all placeholder:text-(--color-text-muted) focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
              <button
                onClick={() => setShowPass((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-(--color-text-muted) hover:text-(--color-text-secondary) transition"
                type="button"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 bg-gradient-primary rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-60 mt-1 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </div>

          <p className="text-center text-(--color-text-muted) text-xs mt-6">
            Default: admin / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
}
