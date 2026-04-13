"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useMemo, memo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  LayoutDashboard,
  Package,
  Tag,
  MessageSquare,
  FileText,
  List,
  Star,
  Users,
  Settings,
  ChevronDown,
  LogOut,
  Layers,
  FolderTree,
} from "lucide-react";

const NAV = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "products-grp",
    label: "Products",
    icon: Package,
    children: [
      {
        id: "categories",
        label: "Categories",
        href: "/admin/categories",
        icon: Tag,
      },
      {
        id: "subcategories",
        label: "Subcategories",
        href: "/admin/subcategories",
        icon: FolderTree,
      },
      {
        id: "products-list",
        label: "Products",
        href: "/admin/products",
        icon: Layers,
      },
    ],
  },
  {
    id: "requests",
    label: "Requests",
    href: "/admin/requests",
    icon: MessageSquare,
  },
  { id: "blogs", label: "Blogs", href: "/admin/blogs", icon: FileText },
  { id: "content", label: "Content", href: "/admin/content", icon: List },
  { id: "reviews", label: "Reviews", href: "/admin/reviews", icon: Star },
  {
    id: "testimonials",
    label: "Testimonials",
    href: "/admin/testimonials",
    icon: Users,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

const childPaths = [
  "/admin/categories",
  "/admin/subcategories",
  "/admin/products",
];

const NavItem = memo(({ item, collapsed, isOpen, onToggle, hasActive }) => {
  if (!item.children) {
    return (
      <Link
        href={item.href}
        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium no-underline mb-1 transition-all ${
          collapsed ? "justify-center" : ""
        } ${
          item.isActive
            ? "bg-gradient-primary text-white font-bold shadow-primary"
            : "text-(--color-text-muted) hover:text-(--color-text-primary) hover:bg-(--color-primary)/10"
        }`}
      >
        <item.icon size={15} />
        {!collapsed && item.label}
      </Link>
    );
  }

  if (collapsed) {
    return (
      <div className="mb-1">
        <div
          className="flex items-center justify-center px-3 py-2.5 rounded-xl text-(--color-text-muted)"
          title={item.label}
        >
          <item.icon size={15} />
        </div>
      </div>
    );
  }

  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer border-0 bg-transparent text-[13px] font-bold font-sora transition-all ${
          hasActive
            ? "bg-(--color-primary)/10 text-(--color-primary-light)"
            : "text-(--color-text-muted) hover:text-(--color-text-primary) hover:bg-(--color-primary)/10"
        }`}
      >
        <span className="flex items-center gap-2.5">
          <item.icon size={15} /> {item.label}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={13} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="pl-3 pt-1 pb-1">
              <div className="pl-4 border-l border-(--color-border-subtle) flex flex-col gap-0.5">
                {item.children.map((child) => (
                  <Link
                    key={child.id}
                    href={child.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] no-underline transition-all ${
                      child.isActive
                        ? "bg-gradient-primary text-white font-bold shadow-primary"
                        : "text-(--color-text-muted) hover:text-(--color-text-primary) hover:bg-(--color-primary)/10 font-medium"
                    }`}
                  >
                    <child.icon size={13} /> {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
NavItem.displayName = "NavItem";

const Sidebar = memo(function Sidebar({ collapsed }) {
  const pathname = usePathname();
  const router = useRouter();
  const [openGroups, setOpenGroups] = useState(() =>
    childPaths.some((p) => pathname.startsWith(p)) ? ["products-grp"] : [],
  );

  const toggleGroup = useCallback((id) => {
    setOpenGroups((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id],
    );
  }, []);

  const logout = useCallback(async () => {
    await axios.post("/api/auth/logout");
    router.push("/admin-login");
  }, [router]);

  const navItems = useMemo(() => {
    return NAV.map((item) => {
      if (!item.children) {
        return { ...item, isActive: pathname === item.href };
      }
      const isOpen = openGroups.includes(item.id);
      const hasActive = item.children.some((c) => pathname.startsWith(c.href));
      return {
        ...item,
        isOpen,
        hasActive,
        children: item.children.map((child) => ({
          ...child,
          isActive: pathname.startsWith(child.href),
        })),
      };
    });
  }, [pathname, openGroups]);

  return (
    <aside
      className={`min-h-screen bg-(--color-bg-sidebar) border-r border-(--color-border-subtle) flex flex-col flex-shrink-0 transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* ✅ Logo Area — kd.jpg with multiply blend */}
      <div className="flex items-center p-5 border-b border-(--color-border-subtle)">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/kd.jpg"
            alt="KD Labtech"
            style={{
              width: collapsed ? "28px" : "34px",
              height: collapsed ? "28px" : "34px",
              objectFit: "contain",
              mixBlendMode: "multiply",
              flexShrink: 0,
            }}
          />
          {!collapsed && (
            <div className="whitespace-nowrap">
              <div className="font-extrabold text-(--color-text-primary) text-[15px]">
                KD<span className="text-(--color-primary)">Labtech</span>
              </div>
              <div className="text-[9px] text-(--color-text-muted) font-bold tracking-[1.5px] uppercase">
                Admin Panel
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            collapsed={collapsed}
            isOpen={item.isOpen}
            hasActive={item.hasActive}
            onToggle={() => toggleGroup(item.id)}
          />
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-(--color-border-subtle)">
        <button
          onClick={logout}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-(--color-danger)/20 bg-[var(--color-danger)]/10 text-[var(--color-danger)] text-[13px] font-bold font-sora cursor-pointer hover:bg-[var(--color-danger)]/20 transition-all ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut size={14} />
          {!collapsed && "Logout"}
        </button>
      </div>
    </aside>
  );
});

Sidebar.displayName = "Sidebar";
export default Sidebar;
