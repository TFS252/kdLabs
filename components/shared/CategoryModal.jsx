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

const EMPTY_CATEGORY = {
  name: "",
  slug: "",
  description: "",
  meta_description: "",
  image: "",
  is_active: 1,
};

export default function CategoryModal({
  open,
  onClose,
  initialData,
  onSave,
  isSaving,
}) {
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [uploading, setUploading] = useState(false);
  const [isSlugEdited, setIsSlugEdited] = useState(false);

  // ================= INIT =================
  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          name: initialData.name || "",
          slug: initialData.slug || "",
          description: initialData.description || "",
          meta_description: initialData.meta_description || "",
          image: initialData.image || "",
          is_active: initialData.is_active ?? 1,
        });
      } else {
        setForm(EMPTY_CATEGORY);
      }
    }
  }, [open, initialData]);

  // ================= IMAGE UPLOAD =================
  async function uploadImage(file) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("type", "categories");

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

  useEffect(() => {
    if (open) {
      setIsSlugEdited(false); // ✅ reset
    }
  }, [open]);

  // ================= SUBMIT =================
  function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      slug: form.slug || slugify(form.name),

      // ✅ SEO fallback
      meta_description: form.meta_description || form.description,
    };

    onSave(payload);
  }

  const title = initialData ? "Edit Category" : "Add Category";

  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth={620}>
      <div className="flex flex-col gap-4">
        {/* NAME + SLUG */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            label="Title"
            required
            placeholder="e.g. Construction Machines"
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
          placeholder="Category description..."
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
            placeholder="SEO description (Google me dikhega)"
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
            label="Category Image"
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
              {/* IMAGE */}
              <SafeImage
                src={form.image}
                alt="Preview"
                fill
                sizes="80px"
                unoptimized
              />

              {/* ❌ REMOVE BUTTON */}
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

        {/* SUBMIT */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={isSaving || uploading || !form.name.trim()}
          className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50 mt-1"
        >
          {uploading
            ? "Uploading..."
            : isSaving
              ? "Saving..."
              : initialData
                ? "Save Changes"
                : "Add Category"}
        </motion.button>
      </div>
    </Modal>
  );
}
