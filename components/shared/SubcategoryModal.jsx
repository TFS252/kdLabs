// components/shared/SubcategoryModal.jsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import axios from "axios";
import { X } from "lucide-react";

import { slugify } from "@/lib/utils";
import Modal from "./Modal";
import FormField from "./FormField";
import SafeImage from "./SafeImage";

const EMPTY_SUBCATEGORY = {
  name: "",
  slug: "",
  category_id: "",
  description: "",
  meta_description: "",
  image: "",
  is_active: 1,
};

export default function SubcategoryModal({
  open,
  onClose,
  initialData,
  onSave,
  isSaving,
  categories = [], // array of { id, name }
}) {
  const [form, setForm] = useState(EMPTY_SUBCATEGORY);
  const [uploading, setUploading] = useState(false);
  const [isSlugEdited, setIsSlugEdited] = useState(false);

  // ================= INIT =================
  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          name: initialData.name || "",
          slug: initialData.slug || "",
          category_id: initialData.category_id || "",
          description: initialData.description || "",
          meta_description: initialData.meta_description || "",
          image: initialData.image || "",
          is_active: initialData.is_active ?? 1,
        });
      } else {
        setForm(EMPTY_SUBCATEGORY);
      }
    }
  }, [open, initialData]);

  useEffect(() => {
    if (open) {
      setIsSlugEdited(false);
    }
  }, [open]);

  // ================= IMAGE UPLOAD =================
  async function uploadImage(file) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("type", "subcategories"); // or "subcategory" – adjust as needed

      const res = await axios.post("/api/upload", fd);

      setForm((prev) => ({
        ...prev,
        image: res.data.url,
      }));
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  // ================= SUBMIT =================
  function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Subcategory name is required");
      return;
    }
    if (!form.category_id) {
      toast.error("Please select a parent category");
      return;
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      slug: form.slug || slugify(form.name),
      meta_description: form.meta_description || form.description,
    };

    onSave(payload);
  }

  const title = initialData ? "Edit Subcategory" : "Add Subcategory";

  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth={620}>
      <div className="flex flex-col gap-4">
        {/* PARENT CATEGORY */}
        <FormField
          label="Parent Category"
          required
          type="select"
          value={form.category_id}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              category_id: e.target.value,
            }))
          }
          options={[
            { value: "", label: "Select a category" },
            ...categories.map((cat) => ({
              value: cat.id,
              label: cat.name,
            })),
          ]}
        />

        {/* NAME + SLUG */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            label="Name"
            required
            placeholder="e.g. Excavators"
            value={form.name}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                name: e.target.value,
                slug: isSlugEdited ? f.slug : slugify(e.target.value),
              }))
            }
          />

          <FormField
            label="Slug"
            placeholder="auto-generated"
            value={form.slug}
            onChange={(e) => {
              setIsSlugEdited(true);
              setForm((f) => ({
                ...f,
                slug: e.target.value,
              }));
            }}
          />
        </div>

        {/* DESCRIPTION */}
        <FormField
          label="Description"
          type="textarea"
          rows={3}
          placeholder="Subcategory description..."
          value={form.description || ""}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              description: e.target.value,
            }))
          }
        />

        {/* META DESCRIPTION */}
        <div>
          <FormField
            label="Meta Description"
            type="textarea"
            rows={3}
            placeholder="SEO description (appears in search results)"
            value={form.meta_description || ""}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                meta_description: e.target.value,
              }))
            }
          />
          <p className="text-xs text-(--color-text-muted) mt-1">
            {form.meta_description?.length || 0}/160
          </p>
        </div>

        {/* IMAGE */}
        <div>
          <FormField
            label="Subcategory Image"
            type="file"
            accept="image/*"
            onChange={(e) =>
              e.target.files?.[0] && uploadImage(e.target.files[0])
            }
          />

          {uploading && (
            <p className="text-xs text-(--color-text-muted) mt-1">
              Uploading image...
            </p>
          )}

          {form.image && (
            <div className="relative w-20 h-20 mt-2 rounded-lg overflow-hidden border border-(--color-border-default)">
              <SafeImage
                src={form.image}
                alt="Preview"
                fill
                sizes="80px"
                unoptimized
              />

              <button
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    image: "",
                  }))
                }
                className="absolute top-1 right-1 bg-black/70 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-black transition"
                title="Remove image"
              >
                <X size={12} />
              </button>
            </div>
          )}
        </div>

        {/* STATUS */}
        <FormField
          label="Status"
          type="select"
          value={form.is_active}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              is_active: parseInt(e.target.value),
            }))
          }
          options={[
            { value: 1, label: "Active" },
            { value: 0, label: "Inactive" },
          ]}
        />

        {/* SUBMIT BUTTON */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={
            isSaving || uploading || !form.name.trim() || !form.category_id
          }
          className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50 mt-1"
        >
          {uploading
            ? "Uploading..."
            : isSaving
              ? "Saving..."
              : initialData
                ? "Save Changes"
                : "Add Subcategory"}
        </motion.button>
      </div>
    </Modal>
  );
}
