"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  Trash2,
  Search,
  X,
  Eye,
  ChevronDown,
  CheckCircle,
  XCircle,
  Clock,
  StickyNote,
} from "lucide-react";
import toast from "react-hot-toast";
import GlobalStateView from "@/components/shared/GlobalStateView";
import Pagination from "@/components/shared/Pagination";
import Modal from "@/components/shared/Modal";

const PAGE = 20;
const STATUS_META = {
  pending: {
    label: "Pending",
    cls: "badge-new",
    icon: Clock,
    color: "text-warning",
  },
  completed: {
    label: "Completed",
    cls: "badge-replied",
    icon: CheckCircle,
    color: "text-success",
  },
  rejected: {
    label: "Rejected",
    cls: "badge-inactive",
    icon: XCircle,
    color: "text-danger",
  },
};

export default function AdminEnquiriesPage() {
  const qc = useQueryClient();

  // Filters
  const [page, setPage] = useState(1);
  const [statusF, setStatusF] = useState("");
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Detail modal
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["enquiries", page, statusF, search, from, to],
    queryFn: () =>
      axios
        .get("/api/requests", {
          params: {
            page,
            limit: PAGE,
            status: statusF || undefined,
            search: search || undefined,
            from: from || undefined,
            to: to || undefined,
          },
        })
        .then((r) => r.data),
    keepPreviousData: true,
  });

  const reqs = data?.data || [];
  const counts = data?.counts || {};
  const pagination = data?.pagination || {};

  // Update status + notes
  const updateMut = useMutation({
    mutationFn: ({ id, status, admin_notes }) =>
      axios.put("/api/request/" + id, { status, admin_notes }),
    onSuccess: () => {
      qc.invalidateQueries(["enquiries"]);
      toast.success("Enquiry updated!");
      setSelected(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Update failed"),
  });

  // Soft delete
  const deleteMut = useMutation({
    mutationFn: (id) => axios.delete("/api/request/" + id),
    onSuccess: () => {
      qc.invalidateQueries(["enquiries"]);
      toast.success("Enquiry deleted!");
    },
    onError: () => toast.error("Delete failed"),
  });

  // Quick status change (inline dropdown)
  const quickStatusMut = useMutation({
    mutationFn: ({ id, status }) => axios.put("/api/request/" + id, { status }),
    onSuccess: () => qc.invalidateQueries(["enquiries"]),
  });

  function openDetail(req) {
    setSelected(req);
    setNotes(req.admin_notes || "");
    setNewStatus(req.status);
  }

  function handleUpdate() {
    if (!selected) return;
    updateMut.mutate({
      id: selected.id,
      status: newStatus,
      admin_notes: notes,
    });
  }

  function clearFilters() {
    setSearch("");
    setStatusF("");
    setFrom("");
    setTo("");
    setPage(1);
  }
  const hasFilters = search || statusF || from || to;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">
            Enquiries
          </h1>
          <p className="text-xs text-text-muted mt-1">
            {pagination.total ?? "…"} total enquiries
          </p>
        </div>
        {/* Status count badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {[
            { key: "", label: "All", val: counts.total ?? 0 },
            { key: "pending", label: "Pending", val: counts.pending ?? 0 },
            {
              key: "completed",
              label: "Completed",
              val: counts.completed ?? 0,
            },
            { key: "rejected", label: "Rejected", val: counts.rejected ?? 0 },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => {
                setStatusF(s.key);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                statusF === s.key
                  ? "bg-primary text-white border-primary shadow-primary"
                  : "bg-bg-elevated text-text-muted border-border-subtle hover:border-border-default"
              }`}
            >
              {s.label} ({s.val})
            </button>
          ))}
        </div>
      </div>

      {/* Filter bar */}
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-4 mb-5 flex flex-col sm:flex-row gap-3 flex-wrap items-center shadow-card">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
          />
          <input
            className="w-full pl-9 pr-3 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-primary text-sm outline-none placeholder:text-text-muted focus:border-primary transition-all"
            placeholder="Search name, phone, email…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        {/* Date from */}
        <input
          type="date"
          className="px-3 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-secondary text-sm outline-none focus:border-primary cursor-pointer min-w-[140px]"
          value={from}
          onChange={(e) => {
            setFrom(e.target.value);
            setPage(1);
          }}
          title="From date"
        />
        {/* Date to */}
        <input
          type="date"
          className="px-3 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-secondary text-sm outline-none focus:border-primary cursor-pointer min-w-[140px]"
          value={to}
          onChange={(e) => {
            setTo(e.target.value);
            setPage(1);
          }}
          title="To date"
        />
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 px-3 py-2 bg-bg-elevated border border-border-default rounded-xl text-text-secondary text-xs font-semibold hover:border-border-strong transition-all cursor-pointer"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <GlobalStateView
            loading={isLoading}
            empty={!isLoading && !reqs.length}
            emptyText="No enquiries found."
            skeletonType="row"
            skeletonCount={PAGE}
          >
            <table className="g-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Product</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reqs.map((req, i) => {
                  const sm = STATUS_META[req.status] || STATUS_META.pending;
                  return (
                    <tr key={req.id}>
                      <td className="text-text-muted text-xs">
                        {(page - 1) * PAGE + i + 1}
                      </td>
                      <td className="text-text-primary font-semibold whitespace-nowrap">
                        {req.name}
                      </td>
                      <td>
                        <a
                          href={`tel:${req.phone}`}
                          className="text-primary-light no-underline text-sm whitespace-nowrap"
                        >
                          {req.phone}
                        </a>
                      </td>
                      <td className="text-sm text-text-secondary">
                        {req.email || (
                          <span className="text-text-muted">—</span>
                        )}
                      </td>
                      <td>
                        {req.product_name ? (
                          <span className="text-xs bg-primary/10 text-primary-light px-2 py-0.5 rounded-full whitespace-nowrap">
                            {req.product_name}
                          </span>
                        ) : (
                          <span className="text-text-muted">—</span>
                        )}
                      </td>
                      <td className="max-w-[180px] text-sm text-text-secondary">
                        <span className="clamp-2" title={req.message}>
                          {req.message || (
                            <span className="text-text-muted">—</span>
                          )}
                        </span>
                      </td>
                      <td>
                        {/* Quick inline status change */}
                        <select
                          value={req.status}
                          onChange={(e) =>
                            quickStatusMut.mutate({
                              id: req.id,
                              status: e.target.value,
                            })
                          }
                          className={`badge ${sm.cls} border-0 cursor-pointer bg-transparent outline-none font-sora text-[11px] font-bold`}
                        >
                          <option value="pending">PENDING</option>
                          <option value="completed">COMPLETED</option>
                          <option value="rejected">REJECTED</option>
                        </select>
                      </td>
                      <td className="text-xs text-text-muted whitespace-nowrap">
                        {new Date(req.created_at).toLocaleDateString("en-IN")}
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          {/* View/Edit detail */}
                          <button
                            onClick={() => openDetail(req)}
                            className="flex items-center px-2.5 py-1.5 bg-primary/10 text-primary-light border border-primary/20 rounded-lg text-xs hover:bg-primary/20 transition-all cursor-pointer"
                            title="View & Edit"
                          >
                            <Eye size={12} />
                          </button>
                          {/* Soft delete */}
                          <button
                            onClick={() => {
                              if (confirm("Delete this enquiry?"))
                                deleteMut.mutate(req.id);
                            }}
                            className="flex items-center px-2.5 py-1.5 bg-danger/10 text-danger border border-danger/20 rounded-lg text-xs hover:bg-danger/20 transition-all cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </GlobalStateView>
        </div>
        {pagination.totalPages > 1 && (
          <div className="p-4">
            <Pagination
              page={page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              limit={PAGE}
              onChange={setPage}
              showInfo
            />
          </div>
        )}
      </div>

      {/* Detail / Edit Modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="Enquiry Details"
        maxWidth={540}
      >
        {selected && (
          <div className="flex flex-col gap-5">
            {/* Enquiry info */}
            <div className="bg-bg-elevated rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Name", selected.name],
                ["Phone", selected.phone],
                ["Email", selected.email || "—"],
                ["Product", selected.product_name || "—"],
                [
                  "Submitted",
                  new Date(selected.created_at).toLocaleString("en-IN"),
                ],
                [
                  "Last Updated",
                  selected.admin_updated_at
                    ? new Date(selected.admin_updated_at).toLocaleString(
                        "en-IN",
                      )
                    : "—",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[11px] text-text-muted uppercase tracking-wider font-bold mb-0.5">
                    {label}
                  </p>
                  <p className="text-text-primary font-semibold">{value}</p>
                </div>
              ))}
            </div>

            {/* User message */}
            {selected.message && (
              <div className="bg-bg-elevated rounded-xl p-4">
                <p className="text-[11px] text-text-muted uppercase tracking-wider font-bold mb-2">
                  User Message
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {selected.message}
                </p>
              </div>
            )}

            {/* Status change */}
            <div>
              <label className="text-[11px] text-text-muted uppercase tracking-wider font-bold block mb-2">
                Update Status
              </label>
              <div className="flex gap-2">
                {["pending", "completed", "rejected"].map((s) => {
                  const sm = STATUS_META[s];
                  const Icon = sm.icon;
                  return (
                    <button
                      key={s}
                      onClick={() => setNewStatus(s)}
                      className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        newStatus === s
                          ? s === "pending"
                            ? "bg-warning/20  border-warning/50  text-warning"
                            : s === "completed"
                              ? "bg-success/20  border-success/50  text-success"
                              : "bg-danger/20   border-danger/50   text-danger"
                          : "bg-bg-elevated border-border-subtle text-text-muted hover:border-border-default"
                      }`}
                    >
                      <Icon size={16} />
                      {sm.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Admin notes */}
            <div>
              <label className="text-[11px] text-text-muted uppercase tracking-wider font-bold block mb-2">
                Admin Notes{" "}
                <span className="normal-case text-text-muted font-normal">
                  (internal only, for future reference)
                </span>
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about action taken on this enquiry…"
                className="w-full px-3.5 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-primary text-sm outline-none resize-y transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Existing notes (readonly display if any) */}
            {selected.admin_notes && selected.admin_notes !== notes && (
              <div className="bg-info/10 border border-info/20 rounded-xl p-3">
                <p className="text-[11px] text-info uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5">
                  <StickyNote size={11} /> Previously Saved Notes
                </p>
                <p className="text-text-secondary text-xs leading-relaxed">
                  {selected.admin_notes}
                </p>
              </div>
            )}

            {/* Save button */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleUpdate}
              disabled={updateMut.isPending}
              className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50"
            >
              {updateMut.isPending ? "Saving…" : "Save Changes"}
            </motion.button>
          </div>
        )}
      </Modal>
    </div>
  );
}
