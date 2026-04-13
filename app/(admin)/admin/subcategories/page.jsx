// app/admin/subcategories/page.jsx (or your route)
"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, ToggleRight, ToggleLeft, X } from "lucide-react";
import { motion } from "framer-motion";

import AdminTable from "@/components/shared/AdminTable";
import SubcategoryModal from "@/components/shared/SubcategoryModal";
import FormField from "@/components/shared/FormField";
import { slugify } from "@/lib/utils";
import SafeImage from "@/components/shared/SafeImage";

const PAGE_LIMIT = 10;

export default function AdminSubcategoriesPage() {
  const qc = useQueryClient();

  // Filters & Pagination
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // 1. Fetch categories for filter dropdown + modal
  const { data: categoriesData } = useQuery({
    queryKey: ["admin-categories-for-filter"],
    queryFn: async () => {
      const res = await axios.get("/api/categories", {
        params: { limit: 100 },
      });
      return res.data.data || [];
    },
  });
  const categories = categoriesData || [];

  // 2. Fetch subcategories (admin)
  const { data, isLoading } = useQuery({
    queryKey: [
      "subs-admin",
      page,
      debouncedSearch,
      categoryFilter,
      statusFilter,
    ],
    queryFn: async () => {
      const params = {
        page,
        limit: PAGE_LIMIT,
      };
      if (debouncedSearch) params.search = debouncedSearch;
      if (categoryFilter) params.category_id = categoryFilter;
      if (statusFilter !== "") params.is_active = statusFilter === "1";

      const res = await axios.get("/api/subcategories", { params });
      return res.data;
    },
  });

  const subcategories = data?.data || [];
  const pagination = data?.pagination;

  // Mutations
  const addMut = useMutation({
    mutationFn: (payload) => axios.post("/api/subcategories", payload),
    onSuccess: () => {
      qc.invalidateQueries(["subs-admin"]);
      toast.success("Subcategory added!");
      setModalOpen(false);
    },
    onError: (err) => toast.error(err.response?.data?.message || "Add failed"),
  });

  const editMut = useMutation({
    mutationFn: ({ id, ...payload }) =>
      axios.put(`/api/subcategory/${id}`, payload),
    onSuccess: () => {
      qc.invalidateQueries(["subs-admin"]);
      toast.success("Subcategory updated!");
      setModalOpen(false);
      setEditingSub(null);
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Update failed"),
  });

  const toggleMut = useMutation({
    mutationFn: (id) =>
      axios.patch(`/api/subcategory/${id}`, { toggle_active: true }),
    onSuccess: () => {
      qc.invalidateQueries(["subs-admin"]);
      toast.success("Status toggled");
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Toggle failed"),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => axios.delete(`/api/subcategory/${id}`),
    onSuccess: () => {
      qc.invalidateQueries(["subs-admin"]);
      toast.success("Subcategory deleted");
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Delete failed"),
  });

  // Save handler (create/update)
  const handleSave = (formData) => {
    const payload = {
      ...formData,
      slug: formData.slug || slugify(formData.name),
    };
    if (editingSub) {
      editMut.mutate({ id: editingSub.id, ...payload });
    } else {
      addMut.mutate(payload);
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setCategoryFilter("");
    setStatusFilter("");
    setPage(1);
  };
  const hasFilters =
    search !== "" || categoryFilter !== "" || statusFilter !== "";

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
          <div className="w-10 h-10 bg-bg-elevated rounded-lg flex items-center justify-center">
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
      header: "Parent Category",
      accessor: (row) => row.category_name || "—",
      className: "min-w-[180px]",
    },
    {
      header: "Slug",
      accessor: (row) => (
        <code className="text-xs bg-bg-elevated px-2 py-1 rounded">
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
              setEditingSub(row);
              setModalOpen(true);
            }}
          >
            <Pencil />
          </button>

          <button
            onClick={() => {
              if (confirm(`Delete subcategory "${row.name}"?`)) {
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
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Subcategories</h1>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setEditingSub(null);
            setModalOpen(true);
          }}
          className="px-4 py-2 bg-primary text-white rounded-xl flex items-center gap-2 hover:bg-primary-dark transition"
        >
          <Plus size={16} /> Add Subcategory
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <FormField
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64"
        />

        <FormField
          type="select"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All Categories" },
            ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
          ]}
          className="w-56"
        />

        <FormField
          type="select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          options={[
            { value: "", label: "All Status" },
            { value: "1", label: "Active" },
            { value: "0", label: "Inactive" },
          ]}
          className="w-40"
        />

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-text-muted hover:text-text"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Table */}
      <AdminTable
        columns={columns}
        data={subcategories}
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

      {/* Modal */}
      <SubcategoryModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingSub(null);
        }}
        onSave={handleSave}
        initialData={editingSub}
        isSaving={addMut.isPending || editMut.isPending}
        categories={categories}
      />
    </div>
  );
}
