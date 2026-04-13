"use client";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Save } from "lucide-react";
import FormField from "@/components/shared/FormField";

export default function AdminSettingsPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    site_name: "",
    logo: "",
    meta_title: "",
    meta_description: "",
    keywords: "",
  });
  const { data } = useQuery({
    queryKey: ["settings"],
    queryFn: () => axios.get("/api/settings").then((r) => r.data),
    onSuccess: (responseData) => {
      if (responseData?.data) setForm(responseData.data);
    },
  });
  const mutation = useMutation({
    mutationFn: (b) => axios.put("/api/settings", b),
    onSuccess: () => {
      qc.invalidateQueries(["settings"]);
      toast.success("Settings saved!");
    },
    onError: () => toast.error("Error saving"),
  });
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-text-primary mb-7">
        Settings
      </h1>
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-6 sm:p-8 max-w-xl shadow-card">
        <div className="flex flex-col gap-5">
          <FormField
            label="Site Name"
            placeholder="MachineReq"
            value={form.site_name || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, site_name: e.target.value }))
            }
          />
          <FormField
            label="Logo URL"
            placeholder="https://..."
            value={form.logo || ""}
            onChange={(e) => setForm((f) => ({ ...f, logo: e.target.value }))}
          />
          <FormField
            label="Meta Title"
            placeholder="SEO title"
            value={form.meta_title || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, meta_title: e.target.value }))
            }
          />
          <FormField
            label="Meta Description"
            type="textarea"
            rows={3}
            placeholder="SEO description..."
            value={form.meta_description || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, meta_description: e.target.value }))
            }
          />
          <FormField
            label="Keywords"
            placeholder="machine, industrial, CNC..."
            value={form.keywords || ""}
            onChange={(e) =>
              setForm((f) => ({ ...f, keywords: e.target.value }))
            }
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => mutation.mutate(form)}
            disabled={mutation.isPending}
            className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50"
          >
            <Save size={16} />{" "}
            {mutation.isPending ? "Saving…" : "Save Settings"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
