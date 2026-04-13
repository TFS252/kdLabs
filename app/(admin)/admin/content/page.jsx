"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";
import Modal from "@/components/shared/Modal";
import FormField from "@/components/shared/FormField";
import GlobalStateView from "@/components/shared/GlobalStateView";

const EMPTY = { title: "", slug: "", description: "" };

export default function AdminContentPage() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState(EMPTY);
  const { data, isLoading } = useQuery({ queryKey: ["content-admin"], queryFn: () => axios.get("/api/content").then((r) => r.data) });
  const contents = data?.data || [];
  const add  = useMutation({ mutationFn: (b) => axios.post("/api/content", b),               onSuccess: () => { qc.invalidateQueries(["content-admin"]); toast.success("Added!"); setModal(null); },   onError: (e) => toast.error(e.response?.data?.message || "Error") });
  const edit = useMutation({ mutationFn: ({ id, ...b }) => axios.put("/api/content/" + id, b), onSuccess: () => { qc.invalidateQueries(["content-admin"]); toast.success("Updated!"); setModal(null); }, onError: (e) => toast.error(e.response?.data?.message || "Error") });
  const del  = useMutation({ mutationFn: (id) => axios.delete("/api/content/" + id),         onSuccess: () => { qc.invalidateQueries(["content-admin"]); toast.success("Deleted!"); } });
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-extrabold text-text-primary">Content Pages</h1>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setForm(EMPTY); setModal("add"); }} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-primary rounded-xl text-white text-sm font-bold shadow-primary hover:shadow-glow transition-all cursor-pointer"><Plus size={15} /> Add Content</motion.button>
      </div>
      <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden shadow-card">
        <GlobalStateView loading={isLoading} empty={!isLoading && !contents.length} emptyText="No content yet." skeletonType="row" skeletonCount={6}>
          <table className="g-table">
            <thead><tr><th>Title</th><th>Slug</th><th>Actions</th></tr></thead>
            <tbody>
              {contents.map((c) => (
                <tr key={c.id}>
                  <td className="text-text-primary font-semibold">{c.title}</td>
                  <td><code className="text-xs text-text-muted bg-bg-elevated px-2 py-0.5 rounded">{c.slug}</code></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setForm(c); setModal(c); }} className="flex items-center px-2.5 py-1.5 bg-primary/10 text-primary-light border border-primary/20 rounded-lg text-xs hover:bg-primary/20 transition-all cursor-pointer"><Pencil size={12} /></button>
                      <button onClick={() => { if (confirm("Delete?")) del.mutate(c.id); }} className="flex items-center px-2.5 py-1.5 bg-danger/10 text-danger border border-danger/20 rounded-lg text-xs hover:bg-danger/20 transition-all cursor-pointer"><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlobalStateView>
      </div>
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === "add" ? "Add Content" : "Edit Content"} maxWidth={500}>
        <div className="flex flex-col gap-4">
          <FormField label="Title" required placeholder="Page title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: slugify(e.target.value) }))} />
          <FormField label="Slug" placeholder="auto-generated" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} />
          <FormField label="Content (HTML)" type="textarea" rows={6} value={form.description || ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { if (!form.title.trim()) { toast.error("Title required"); return; } const p = { ...form, slug: form.slug || slugify(form.title) }; modal === "add" ? add.mutate(p) : edit.mutate({ id: modal.id, ...p }); }} disabled={add.isPending || edit.isPending} className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50 mt-1">
            {add.isPending || edit.isPending ? "Saving…" : "Save"}
          </motion.button>
        </div>
      </Modal>
    </div>
  );
}
