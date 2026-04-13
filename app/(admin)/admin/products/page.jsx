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
import Pagination from "@/components/shared/Pagination";

const PAGE = 20;
const EMPTY = {
  name: "",
  slug: "",
  category_id: "",
  subcategory_id: "",
  description: "",
  image1: "",
  image2: "",
  meta_title: "",
  is_active: 1,
};

export default function AdminProductsPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [catF, setCatF] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [extras, setExtras] = useState(
    Array(5)
      .fill(null)
      .map(() => ({ key: "", value: "" })),
  );

  const { data, isLoading } = useQuery({
    queryKey: ["admin-products", page, search, catF],
    queryFn: () =>
      axios
        .get("/api/products", {
          params: {
            page,
            limit: PAGE,
            search,
            category_id: catF || undefined,
            all: 1,
          },
        })
        .then((r) => r.data),
    keepPreviousData: true,
  });
  const { data: catData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => axios.get("/api/categories").then((r) => r.data),
  });
  const { data: subData } = useQuery({
    queryKey: ["subs-form", form.category_id],
    queryFn: () =>
      axios
        .get("/api/subcategories", {
          params: { category_id: form.category_id },
        })
        .then((r) => r.data),
    enabled: !!form.category_id,
  });

  const products = data?.data || [];
  const pagination = data?.pagination;
  const categories = catData?.data || [];
  const subs = subData?.data || [];

  const addMut = useMutation({
    mutationFn: (b) => axios.post("/api/products", b),
    onSuccess: () => {
      qc.invalidateQueries(["admin-products"]);
      toast.success("Added!");
      setModal(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });
  const editMut = useMutation({
    mutationFn: ({ id, ...b }) => axios.put("/api/product/" + id, b),
    onSuccess: () => {
      qc.invalidateQueries(["admin-products"]);
      toast.success("Updated!");
      setModal(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });
  const delMut = useMutation({
    mutationFn: (id) => axios.delete("/api/product/" + id),
    onSuccess: () => {
      qc.invalidateQueries(["admin-products"]);
      toast.success("Deleted!");
    },
  });

  async function uploadImg(file, field) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await axios.post("/api/upload", fd);
      setForm((f) => ({ ...f, [field]: res.data.url }));
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function openModal(mode, row = null) {
    if (mode === "add") {
      setForm(EMPTY);
      setExtras(
        Array(5)
          .fill(null)
          .map(() => ({ key: "", value: "" })),
      );
    } else {
      setForm({
        ...row,
        category_id: row.category_id || "",
        subcategory_id: row.subcategory_id || "",
      });
      const info =
        typeof row.additional_info === "string"
          ? JSON.parse(row.additional_info || "{}")
          : row.additional_info || {};
      const entries = Object.entries(info);
      setExtras(
        Array(5)
          .fill(null)
          .map((_, i) => ({
            key: entries[i]?.[0] || "",
            value: entries[i]?.[1] || "",
          })),
      );
    }
    setModal(mode === "add" ? "add" : row);
  }

  function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Name required");
      return;
    }
    const extra = {};
    extras.forEach((f) => {
      if (f.key.trim()) extra[f.key.trim()] = f.value;
    });
    const payload = {
      ...form,
      slug: form.slug || slugify(form.name),
      additional_info: Object.keys(extra).length ? extra : null,
    };
    if (modal === "add") addMut.mutate(payload);
    else editMut.mutate({ id: modal.id, ...payload });
  }

  const catFormOpts = [
    { value: "", label: "Select Category" },
    ...categories.map((c) => ({ value: c.id, label: c.name })),
  ];
  const subFormOpts = [
    { value: "", label: "Select Subcategory" },
    ...subs.map((s) => ({ value: s.id, label: s.name })),
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-(--color-text-primary)">
            Products
          </h1>
          {pagination && (
            <p className="text-xs text-(--color-text-muted) mt-1">
              {pagination.total} total
            </p>
          )}
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => openModal("add")}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-primary rounded-xl text-white text-sm font-bold shadow-primary hover:shadow-glow hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Plus size={15} /> Add Product
        </motion.button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[180px]">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-muted) pointer-events-none"
          />
          <input
            className="w-full pl-9 pr-3 py-2.5 bg-(--color-bg-input) border border-(--color-border-default) rounded-xl text-(--color-text-primary) text-sm outline-none placeholder:text-(--color-text-muted) focus:border-(--color-primary) transition-all"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <select
          className="flex-1 min-w-[150px] px-3 py-2.5 bg-(--color-bg-input) border border-(--color-border-default) rounded-xl text-(--color-text-primary) text-sm outline-none focus:border-(--color-primary) cursor-pointer"
          value={catF}
          onChange={(e) => {
            setCatF(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option
              key={c.id}
              value={c.id}
              className="bg-(--color-bg-elevated)"
            >
              {c.name}
            </option>
          ))}
        </select>
        {(search || catF) && (
          <button
            onClick={() => {
              setSearch("");
              setCatF("");
              setPage(1);
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-(--color-bg-elevated) border border-(--color-border-default) rounded-xl text-(--color-text-secondary) text-xs font-semibold hover:border-(--color-border-strong) transition-all cursor-pointer"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="bg-(--color-bg-card) border border-(--color-border-subtle) rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <GlobalStateView
            loading={isLoading}
            empty={!isLoading && !products.length}
            emptyText="No products found."
            skeletonType="row"
            skeletonCount={PAGE}
          >
            <table className="g-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.image1 ? (
                        <img
                          src={p.image1}
                          alt={p.name}
                          className="w-11 h-11 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-11 h-11 bg-(--color-bg-elevated) rounded-lg flex items-center justify-center text-xl">
                          📦
                        </div>
                      )}
                    </td>
                    <td className="text-(--color-text-primary) font-semibold max-w-[220px]">
                      <span className="clamp-1">{p.name}</span>
                    </td>
                    <td>
                      {p.category_name || (
                        <span className="text-(--color-text-muted)">—</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${p.is_active ? "badge-active" : "badge-inactive"}`}
                      >
                        {p.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal("edit", p)}
                          className="flex items-center px-2.5 py-1.5 bg-(--color-primary)/10 text-(--color-primary-light) border border-(--color-primary)/20 rounded-lg text-xs font-semibold hover:bg-(--color-primary)/20 transition-all cursor-pointer"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Delete?")) delMut.mutate(p.id);
                          }}
                          className="flex items-center px-2.5 py-1.5 bg-(--color-danger)/10 text-(--color-danger) border border-(--color-danger)/20 rounded-lg text-xs font-semibold hover:bg-(--color-danger)/20 transition-all cursor-pointer"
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
        {pagination?.totalPages > 1 && (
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

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Add Product" : "Edit Product"}
        maxWidth={620}
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField
              label="Product Name"
              required
              placeholder="e.g. CNC Lathe"
              value={form.name}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  name: e.target.value,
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
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField
              label="Category"
              type="select"
              value={form.category_id}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  category_id: e.target.value,
                  subcategory_id: "",
                }))
              }
              options={catFormOpts}
            />
            <FormField
              label="Subcategory"
              type="select"
              value={form.subcategory_id}
              onChange={(e) =>
                setForm((f) => ({ ...f, subcategory_id: e.target.value }))
              }
              options={subFormOpts}
              disabled={!form.category_id}
            />
          </div>
          <FormField
            label="Description"
            type="textarea"
            rows={3}
            placeholder="Product description..."
            value={form.description || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <FormField
                label="Image 1"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files[0] && uploadImg(e.target.files[0], "image1")
                }
              />
              {form.image1 && (
                <img
                  src={form.image1}
                  className="w-16 h-16 object-cover rounded-lg mt-2"
                />
              )}
            </div>
            <div>
              <FormField
                label="Image 2"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files[0] && uploadImg(e.target.files[0], "image2")
                }
              />
              {form.image2 && (
                <img
                  src={form.image2}
                  className="w-16 h-16 object-cover rounded-lg mt-2"
                />
              )}
            </div>
          </div>

          {/* 5 custom additional fields */}
          <div className="border border-(--color-border-default) rounded-xl p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-(--color-text-muted) mb-3">
              Additional Info (up to 5 custom fields)
            </p>
            <div className="flex flex-col gap-2">
              {extras.map((f, i) => (
                <div key={i} className="grid grid-cols-2 gap-2">
                  <input
                    className="px-3 py-2 bg-(--color-bg-input) border border-(--color-border-default) rounded-lg text-(--color-text-primary) text-xs outline-none focus:border-(--color-primary) placeholder:text-(--color-text-muted)"
                    placeholder={`Field ${i + 1} name (e.g. Power)`}
                    value={f.key}
                    onChange={(e) =>
                      setExtras((p) =>
                        p.map((x, j) =>
                          j === i ? { ...x, key: e.target.value } : x,
                        ),
                      )
                    }
                  />
                  <input
                    className="px-3 py-2 bg-(--color-bg-input) border border-(--color-border-default) rounded-lg text-(--color-text-primary) text-xs outline-none focus:border-(--color-primary) placeholder:text-(--color-text-muted)"
                    placeholder="Value"
                    value={f.value}
                    onChange={(e) =>
                      setExtras((p) =>
                        p.map((x, j) =>
                          j === i ? { ...x, value: e.target.value } : x,
                        ),
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField
              label="Meta Title"
              placeholder="SEO title"
              value={form.meta_title || ""}
              onChange={(e) =>
                setForm((f) => ({ ...f, meta_title: e.target.value }))
              }
            />
            <FormField
              label="Status"
              type="select"
              value={form.is_active}
              onChange={(e) =>
                setForm((f) => ({ ...f, is_active: parseInt(e.target.value) }))
              }
              options={[
                { value: 1, label: "Active" },
                { value: 0, label: "Inactive" },
              ]}
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={addMut.isPending || editMut.isPending || uploading}
            className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50 mt-1"
          >
            {uploading
              ? "Uploading…"
              : addMut.isPending || editMut.isPending
                ? "Saving…"
                : modal === "add"
                  ? "Add Product"
                  : "Save Changes"}
          </motion.button>
        </div>
      </Modal>
    </div>
  );
}
