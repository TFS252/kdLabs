// app/(admin)/admin/layout.jsx (or wherever AdminLayout is defined)
"use client";
import { useState, useEffect, useCallback, useMemo, memo } from "react";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import "../../styles/admin.css";

const AdminLayout = memo(function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false); // ← server and first client render match
  const [isHydrated, setIsHydrated] = useState(false); // optional, to avoid flash

  // After mount, read stored state and apply window resize
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    const initialCollapsed = saved === "true";

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCollapsed(true);
      } else {
        setCollapsed(saved === "true");
      }
    };

    // Set initial state
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCollapsed(initialCollapsed);
    setIsHydrated(true);

    // Listen for resize
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCollapse = useCallback(() => {
    setCollapsed((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebar-collapsed", newState.toString());
      return newState;
    });
  }, []);

  const memoizedChildren = useMemo(() => children, [children]);

  return (
    <div className="admin flex min-h-screen bg-(--color-bg-base)">
      <Sidebar collapsed={collapsed} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header collapsed={collapsed} toggleCollapse={toggleCollapse} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {memoizedChildren}
        </main>
      </div>
    </div>
  );
});

export default AdminLayout;
