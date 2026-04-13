"use client";

import { useRef } from "react";
import GlobalStateView from "./GlobalStateView";
import Pagination from "./Pagination";

export default function AdminTable({
  columns,
  data,
  keyExtractor,
  loading,
  emptyText = "No data found.",
  pagination,
  className = "",
  maxHeight = "60vh",
}) {
  // =============================
  // Render cell
  // =============================
  const renderCell = (row, col) => {
    if (col.cell) return col.cell(row);
    if (typeof col.accessor === "function") return col.accessor(row);
    return row[col.accessor];
  };

  // =============================
  // Drag Scroll Logic
  // =============================
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startY = useRef(0);
  const startX = useRef(0);
  const scrollTop = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    scrollRef.current.classList.add("cursor-grabbing");

    startY.current = e.pageY - scrollRef.current.offsetTop;
    startX.current = e.pageX - scrollRef.current.offsetLeft;

    scrollTop.current = scrollRef.current.scrollTop;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    scrollRef.current.classList.remove("cursor-grabbing");
  };

  const handleMouseUp = () => {
    isDown.current = false;
    scrollRef.current.classList.remove("cursor-grabbing");
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();

    const y = e.pageY - scrollRef.current.offsetTop;
    const x = e.pageX - scrollRef.current.offsetLeft;

    const walkY = (y - startY.current) * 1.5;
    const walkX = (x - startX.current) * 1.5;

    scrollRef.current.scrollTop = scrollTop.current - walkY;
    scrollRef.current.scrollLeft = scrollLeft.current - walkX;
  };

  return (
    <div
      className={`bg-(--color-bg-card) border border-(--color-border-subtle) rounded-2xl overflow-hidden shadow-card ${className}`}
    >
      {/* SCROLL CONTAINER */}
      <div
        ref={scrollRef}
        className="overflow-auto w-full cursor-grab"
        style={{ maxHeight }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        <GlobalStateView
          loading={loading}
          empty={!loading && data.length === 0}
          emptyText={emptyText}
          skeletonType="row"
        >
          <table className="g-table min-w-max border-separate border-spacing-y-2">
            {/* HEADER */}
            <thead className="sticky top-0 bg-(--color-bg-card) z-10">
              <tr>
                {columns.map((col, idx) => (
                  <th
                    key={idx}
                    className={`
                      px-4 py-3 text-left text-xs font-semibold
                      min-w-[120px]
                      ${idx === 0 ? "sticky left-0 z-20 bg-(--color-bg-card)" : ""}
                      ${col.className || ""}
                    `}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {data.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className="bg-(--color-bg-elevated) shadow-sm"
                >
                  {columns.map((col, idx) => (
                    <td
                      key={idx}
                      className={`
                        px-4 py-3 text-sm
                        min-w-[120px]
                        ${idx === 0 ? "sticky left-0 bg-(--color-bg-elevated) z-10" : ""}
                        ${idx === 0 ? "rounded-l-xl" : ""}
                        ${idx === columns.length - 1 ? "rounded-r-xl" : ""}
                        ${col.className || ""}
                      `}
                    >
                      {renderCell(row, col)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </GlobalStateView>
      </div>

      {/* PAGINATION */}
      {pagination && pagination.totalPages > 1 && (
        <div className="p-4">
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            total={pagination.total}
            limit={pagination.limit}
            onChange={pagination.onChange}
            showInfo
          />
        </div>
      )}
    </div>
  );
}
