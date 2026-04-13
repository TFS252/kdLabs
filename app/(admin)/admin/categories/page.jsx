"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, Pencil, Trash2, ToggleRight, ToggleLeft, X } from "lucide-react";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";
import FormField from "@/components/shared/FormField";
import AdminTable from "@/components/shared/AdminTable";
import CategoryModal from "@/components/shared/CategoryModal";
import SafeImage from "@/components/shared/SafeImage";

const PAGE_LIMIT = 8;
const DEBOUNCE_DELAY = 300;

export default function AdminCategoriesPage() {
  const qc = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // ================= Debounce =================
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, DEBOUNCE_DELAY);
    return () => clearTimeout(timer);
  }, [search]);

  // ================= FETCH =================
  const { data, isLoading } = useQuery({
    queryKey: ["cats-admin", page, debouncedSearch, statusFilter],
    queryFn: async () => {
      const params = { page, limit: PAGE_LIMIT };
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter !== "") params.is_active = statusFilter === "1";

      const res = await axios.get("/api/categories", { params });
      return res.data;
    },
  });

  const cats = data?.data || [];
  const pagination = data?.pagination;

  // ================= ADD =================
  const addMut = useMutation({
    mutationFn: (payload) => axios.post("/api/categories", payload),
    onSuccess: () => {
      qc.invalidateQueries(["cats-admin"]);
      toast.success("Category added!");
      setModalOpen(false);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error adding"),
  });

  // ================= EDIT =================
  const editMut = useMutation({
    mutationFn: ({ id, ...payload }) =>
      axios.put(`/api/category/${id}`, payload),
    onSuccess: () => {
      qc.invalidateQueries(["cats-admin"]);
      toast.success("Category updated!");
      setModalOpen(false);
      setEditingCategory(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error updating"),
  });

  // ================= TOGGLE =================
  const toggleMut = useMutation({
    mutationFn: (id) =>
      axios.patch(`/api/category/${id}`, { toggle_active: true }),
    onSuccess: () => {
      qc.invalidateQueries(["cats-admin"]);
      toast.success("Status updated!");
    },
    onError: (e) => toast.error(e.response?.data?.message || "Toggle failed"),
  });

  // ================= DELETE =================
  const deleteMut = useMutation({
    mutationFn: (id) => axios.delete(`/api/category/${id}`),
    onSuccess: () => {
      qc.invalidateQueries(["cats-admin"]);
      toast.success("Category deleted!");
    },
    onError: (e) => toast.error(e.response?.data?.message || "Delete failed"),
  });

  // ================= SAVE =================
  const handleSaveCategory = (formData) => {
    const payload = {
      ...formData,
      slug: formData.slug || slugify(formData.name),
    };

    if (editingCategory) {
      editMut.mutate({ id: editingCategory.id, ...payload });
    } else {
      addMut.mutate(payload);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("");
    setPage(1);
  };

  const hasFilters = search !== "" || statusFilter !== "";

  // ================= TABLE =================
  const columns = [
    {
      header: "Image",
      className: "min-w-[120px]",
      accessor: (row) =>
        row.image ? (
          <div className="relative w-10 h-10 rounded-lg overflow-hidden">
            <SafeImage
              src={row.image}
              alt={row.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-10 h-10 bg-(--color-bg-elevated) rounded-lg flex items-center justify-center">
            📁
          </div>
        ),
    },
    {
      header: "Name",
      accessor: "name",
      className: "min-w-[200px] font-semibold",
    },
    {
      header: "Slug",
      accessor: (row) => (
        <code className="text-xs bg-(--color-bg-elevated) px-2 py-1 rounded">
          {row.slug}
        </code>
      ),
      className: "min-w-[180px]",
    },
    {
      header: "Description",
      accessor: (row) => row.description || "—",
      className: "min-w-[250px]",
    },
    {
      header: "Meta Description",
      accessor: (row) => row.meta_description || "—",
      className: "min-w-[300px]",
    },
    {
      header: "Status",
      accessor: (row) => (
        <span
          className={`badge ${
            row.is_active ? "badge-active" : "badge-inactive"
          }`}
        >
          {row.is_active ? "Active" : "Inactive"}
        </span>
      ),
      className: "min-w-[120px]",
    },
    {
      header: "Actions",
      className: "min-w-[300px]",
      accessor: (row) => (
        <div className="flex items-center gap-4">
          <button onClick={() => toggleMut.mutate(row.id)}>
            {row.is_active ? <ToggleRight /> : <ToggleLeft />}
          </button>

          <button
            onClick={() => {
              setEditingCategory(row);
              setModalOpen(true);
            }}
          >
            <Pencil />
          </button>

          <button
            onClick={() => {
              if (confirm(`Delete "${row.name}"?`)) {
                deleteMut.mutate(row.id);
              }
            }}
          >
            <Trash2 />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold text-(--color-text-primary)">
          Categories
        </h1>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setEditingCategory(null);
            setModalOpen(true);
          }}
          className="px-4 py-2 bg-(--color-primary) text-white rounded-xl w-full max-w-37.5 flex items-center justify-center gap-2 hover:bg-(--color-primary-dark) transition"
        >
          <Plus size={14} /> Add
        </motion.button>
      </div>

      {/* FILTER */}
      <div className="flex gap-3 mb-5">
        <FormField
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <FormField
          type="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: "", label: "All" },
            { value: "1", label: "Active" },
            { value: "0", label: "Inactive" },
          ]}
        />

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-(--color-text-muted) hover:text-(--color-text-primary)"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* TABLE */}
      <AdminTable
        columns={columns}
        data={cats}
        keyExtractor={(row) => row.id}
        loading={isLoading}
        pagination={
          pagination?.totalPages > 1
            ? {
                page,
                totalPages: pagination.totalPages,
                total: pagination.total,
                limit: PAGE_LIMIT,
                onChange: setPage,
              }
            : null
        }
      />

      {/* MODAL */}
      <CategoryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveCategory}
        initialData={editingCategory}
        isSaving={addMut.isPending || editMut.isPending}
      />
    </div>
  );
}
