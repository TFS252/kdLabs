"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";
import Modal from "@/components/shared/Modal";
import FormField from "@/components/shared/FormField";
import GlobalStateView from "@/components/shared/GlobalStateView";

const EMPTY = { title: "", slug: "", content: "", image: "", is_published: 1 };

export default function AdminBlogsPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [pubF, setPubF] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const { data, isLoading } = useQuery({
    queryKey: ["blogs-admin"],
    queryFn: () => axios.get("/api/blogs").then((r) => r.data),
  });
  const blogs = (data?.data || []).filter(
    (b) =>
      (!search || b.title.toLowerCase().includes(search.toLowerCase())) &&
      (pubF === "" || String(b.is_published) === pubF),
  );

  const add = useMutation({
    mutationFn: (b) => axios.post("/api/blogs", b),
    onSuccess: () => {
      qc.invalidateQueries(["blogs-admin"]);
      toast.success("Added!");
      setModal(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });
  const edit = useMutation({
    mutationFn: ({ id, ...b }) => axios.put("/api/blog/" + id, b),
    onSuccess: () => {
      qc.invalidateQueries(["blogs-admin"]);
      toast.success("Updated!");
      setModal(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });
  const del = useMutation({
    mutationFn: (id) => axios.delete("/api/blog/" + id),
    onSuccess: () => {
      qc.invalidateQueries(["blogs-admin"]);
      toast.success("Deleted!");
    },
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-extrabold text-text-primary">Blogs</h1>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setForm(EMPTY);
            setModal("add");
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-primary rounded-xl text-white text-sm font-bold shadow-primary hover:shadow-glow hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Plus size={15} /> Add Blog
        </motion.button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[180px]">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
          />
          <input
            className="w-full pl-9 pr-3 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-primary text-sm outline-none placeholder:text-text-muted focus:border-primary transition-all"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="min-w-[140px] px-3 py-2.5 bg-bg-input border border-border-default rounded-xl text-text-primary text-sm outline-none focus:border-primary cursor-pointer"
          value={pubF}
          onChange={(e) => setPubF(e.target.value)}
        >
          <option value="">All</option>
          <option value="1">Published</option>
          <option value="0">Draft</option>
        </select>
        {(search || pubF) && (
          <button
            onClick={() => {
              setSearch("");
              setPubF("");
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-bg-elevated border border-border-default rounded-xl text-text-secondary text-xs font-semibold hover:border-border-strong transition-all cursor-pointer"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden shadow-card">
        <GlobalStateView
          loading={isLoading}
          empty={!isLoading && !blogs.length}
          emptyText="No blogs yet."
          skeletonType="row"
          skeletonCount={6}
        >
          <table className="g-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((b) => (
                <tr key={b.id}>
                  <td className="text-text-primary font-semibold max-w-[300px]">
                    <span className="clamp-1">{b.title}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${b.is_published ? "badge-active" : "badge-inactive"}`}
                    >
                      {b.is_published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="text-xs text-text-muted">
                    {new Date(b.created_at).toLocaleDateString("en-IN")}
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setForm(b);
                          setModal(b);
                        }}
                        className="flex items-center px-2.5 py-1.5 bg-primary/10 text-primary-light border border-primary/20 rounded-lg text-xs hover:bg-primary/20 transition-all cursor-pointer"
                      >
                        <Pencil size={12} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("Delete?")) del.mutate(b.id);
                        }}
                        className="flex items-center px-2.5 py-1.5 bg-danger/10 text-danger border border-danger/20 rounded-lg text-xs hover:bg-danger/20 transition-all cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlobalStateView>
      </div>

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Add Blog" : "Edit Blog"}
        maxWidth={560}
      >
        <div className="flex flex-col gap-4">
          <FormField
            label="Title"
            required
            placeholder="Blog title"
            value={form.title}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                title: e.target.value,
                slug: slugify(e.target.value),
              }))
            }
          />
          <FormField
            label="Slug"
            placeholder="auto-generated"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
          />
          <FormField
            label="Image URL"
            placeholder="https://..."
            value={form.image || ""}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
          />
          <FormField
            label="Content (HTML supported)"
            type="textarea"
            rows={7}
            placeholder="Write blog content..."
            value={form.content || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, content: e.target.value }))
            }
          />
          <FormField
            label="Status"
            type="select"
            value={form.is_published}
            onChange={(e) =>
              setForm((f) => ({ ...f, is_published: parseInt(e.target.value) }))
            }
            options={[
              { value: 1, label: "Published" },
              { value: 0, label: "Draft" },
            ]}
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (!form.title.trim()) {
                toast.error("Title required");
                return;
              }
              const p = { ...form, slug: form.slug || slugify(form.title) };
              modal === "add"
                ? add.mutate(p)
                : edit.mutate({ id: modal.id, ...p });
            }}
            disabled={add.isPending || edit.isPending}
            className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50 mt-1"
          >
            {add.isPending || edit.isPending ? "Saving…" : "Save Blog"}
          </motion.button>
        </div>
      </Modal>
    </div>
  );
}
