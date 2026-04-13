"use client";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Package, MessageSquare, Tag, FileText } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const [p, r, c, b] = await Promise.all([
        axios
          .get("/api/products?limit=1&all=1")
          .then((r) => r.data.pagination?.total || 0),
        axios
          .get("/api/requests?limit=1")
          .then((r) => r.data.pagination?.total || 0),
        axios.get("/api/categories").then((r) => r.data.data?.length || 0),
        axios.get("/api/blogs").then((r) => r.data.data?.length || 0),
      ]);
      return { products: p, requests: r, categories: c, blogs: b };
    },
  });
  const { data: recentReqs } = useQuery({
    queryKey: ["recent-reqs"],
    queryFn: () => axios.get("/api/requests?limit=5").then((r) => r.data),
  });

  const cards = [
    {
      label: "Total Products",
      value: data?.products,
      icon: Package,
      colorCls: "text-(--color-primary) bg-(--color-primary)/15",
      href: "/admin/products",
    },
    {
      label: "Requests",
      value: data?.requests,
      icon: MessageSquare,
      colorCls: "text-(--color-success) bg-(--color-success)/15",
      href: "/admin/requests",
    },
    {
      label: "Categories",
      value: data?.categories,
      icon: Tag,
      colorCls: "text-(--color-warning) bg-(--color-warning)/15",
      href: "/admin/categories",
    },
    {
      label: "Blog Posts",
      value: data?.blogs,
      icon: FileText,
      colorCls: "text-(--color-info) bg-(--color-info)/15",
      href: "/admin/blogs",
    },
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-7"
      >
        <h1 className="text-2xl font-extrabold text-(--color-text-primary)">
          Dashboard
        </h1>
        <p className="text-(--color-text-muted) text-sm mt-1">
          Welcome back, Admin
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link href={card.href} className="no-underline block">
              <div className="bg-(--color-bg-card) border border-(--color-border-subtle) rounded-2xl p-6 flex items-center gap-4 shadow-card hover:border-(--color-border-strong) transition-all">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${card.colorCls}`}
                >
                  <card.icon size={22} />
                </div>
                <div>
                  <p className="text-[11px] text-(--color-text-muted) font-bold uppercase tracking-wider mb-1">
                    {card.label}
                  </p>
                  <p className="text-3xl font-extrabold text-(--color-text-primary)">
                    {isLoading ? "…" : card.value}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-(--color-bg-card) border border-(--color-border-subtle) rounded-2xl overflow-hidden shadow-card"
      >
        <div className="px-6 py-4 border-b border-(--color-border-subtle) flex items-center justify-between">
          <h3 className="text-(--color-text-primary) font-bold text-[15px]">
            Recent Requests
          </h3>
          <Link
            href="/admin/requests"
            className="text-(--color-primary) text-sm font-semibold no-underline hover:text-(--color-primary-light) transition-colors"
          >
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="g-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Product</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {(recentReqs?.data || []).map((req) => (
                <tr key={req.id}>
                  <td className="text-(--color-text-primary) font-semibold">
                    {req.name}
                  </td>
                  <td>
                    <a
                      href={`tel:${req.phone}`}
                      className="text-(--color-primary-light) no-underline text-sm"
                    >
                      {req.phone}
                    </a>
                  </td>
                  <td>
                    {req.product_name ? (
                      <span className="text-xs bg-(--color-primary)/10 text-(--color-primary-light) px-2 py-0.5 rounded-full">
                        {req.product_name}
                      </span>
                    ) : (
                      <span className="text-(--color-text-muted)">—</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge badge-${req.status}`}>
                      {req.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="text-xs text-(--color-text-muted)">
                    {new Date(req.created_at).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
              {!recentReqs?.data?.length && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-(--color-text-muted)"
                  >
                    No requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
