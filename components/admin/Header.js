"use client";
import { memo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Header = memo(function Header({ collapsed, toggleCollapse }) {
  return (
    <header className="bg-(--color-bg-card) border-b border-(--color-border-subtle) px-6 py-3.5 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        {/* Collapse Toggle Button */}
        <button
          onClick={toggleCollapse}
          className="text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        {/* Optional page title – can be dynamic later */}
        <h2 className="text-[15px] font-semibold text-(--color-text-secondary)">
          Admin Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden sm:block text-xs text-(--color-text-muted)">
          Administrator
        </span>
        <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-white text-sm font-bold">
          A
        </div>
      </div>
    </header>
  );
});

Header.displayName = "Header";
export default Header;
