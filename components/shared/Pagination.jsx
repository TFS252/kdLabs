"use client";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  page = 1,
  totalPages = 1,
  total,
  limit,
  onChange,
  showInfo = false,
}) {
  if (totalPages <= 1) return null;
  const pages = buildPages(page, totalPages);
  const from = limit ? (page - 1) * limit + 1 : null;
  const to = limit ? Math.min(page * limit, total) : null;

  return (
    <div className="flex flex-col items-center gap-3 mt-10">
      {showInfo && total != null && (
        <p className="text-xs text-(--color-text-muted)">
          Showing{" "}
          <strong className="text-(--color-text-secondary)">
            {from}–{to}
          </strong>{" "}
          of <strong className="text-(--color-text-secondary">{total}</strong>
        </p>
      )}
      <div className="pagination">
        <motion.button
          className="page-btn"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          whileTap={{ scale: 0.92 }}
        >
          <ChevronLeft size={14} />
        </motion.button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`e${i}`}
              className="text-(--color-text-muted) text-sm px-1"
            >
              …
            </span>
          ) : (
            <motion.button
              key={p}
              className={`page-btn ${p === page ? "active" : ""}`}
              onClick={() => p !== page && onChange(p)}
              whileTap={{ scale: 0.92 }}
            >
              {p}
            </motion.button>
          ),
        )}

        <motion.button
          className="page-btn"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          whileTap={{ scale: 0.92 }}
        >
          <ChevronRight size={14} />
        </motion.button>
      </div>
    </div>
  );
}

function buildPages(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 4) pages.push("...");
  for (
    let i = Math.max(2, current - 2);
    i <= Math.min(total - 1, current + 2);
    i++
  )
    pages.push(i);
  if (current < total - 3) pages.push("...");
  pages.push(total);
  return pages;
}
