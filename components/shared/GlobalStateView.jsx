"use client";
import { motion } from "framer-motion";
import { ServerCrash, PackageOpen } from "lucide-react";

export default function GlobalStateView({
  loading,
  error,
  empty,
  emptyText = "No data found.",
  skeletonCount = 6,
  skeletonType = "card",
  children,
}) {
  if (loading) {
    if (skeletonType === "none") return <SpinnerFull />;
    if (skeletonType === "row") return <RowSkeletons count={skeletonCount} />;
    return <CardSkeletons count={skeletonCount} />;
  }
  if (error)
    return (
      <StateBlock
        icon={<ServerCrash size={36} />}
        iconCls="text-(--color-danger)"
        bgCls="bg-(--color-danger)/10"
        title="Something went wrong"
        subtitle={
          typeof error === "string"
            ? error
            : error?.message || "Unable to load data."
        }
      />
    );
  if (empty)
    return (
      <StateBlock
        icon={<PackageOpen size={36} />}
        iconCls="text-(--color-text-muted)"
        bgCls="bg-(--color-bg-elevated)"
        title={emptyText}
        subtitle="Nothing to display here yet."
      />
    );
  return children;
}

function StateBlock({ icon, iconCls, bgCls, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center gap-4"
    >
      <div
        className={`w-20 h-20 rounded-full ${bgCls} flex items-center justify-center ${iconCls}`}
      >
        {icon}
      </div>
      <p className="text-base font-bold text-(--color-text-secondary)">
        {title}
      </p>
      <p className="text-sm text-(--color-text-muted) max-w-xs">{subtitle}</p>
    </motion.div>
  );
}

function SpinnerFull() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 rounded-full border-[3px] border-(--color-border-default) border-t-(--color-primary) animate-spin-slow" />
    </div>
  );
}

function CardSkeletons({ count }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="rounded-xl overflow-hidden">
            <div className="skeleton h-44" />
            <div className="p-3 flex flex-col gap-2">
              <div className="skeleton h-3 w-3/4" />
              <div className="skeleton h-2.5 w-1/2" />
            </div>
          </div>
        ))}
    </div>
  );
}

function RowSkeletons({ count }) {
  return (
    <div className="flex flex-col gap-px">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3.5">
            <div className="skeleton w-11 h-11 rounded-lg flex-shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <div className="skeleton h-3 w-1/2" />
              <div className="skeleton h-2.5 w-1/3" />
            </div>
            <div className="skeleton w-20 h-6 rounded-full" />
          </div>
        ))}
    </div>
  );
}
