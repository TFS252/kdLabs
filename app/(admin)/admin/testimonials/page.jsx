"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import GlobalStateView from "@/components/shared/GlobalStateView";

export default function AdminTestimonialsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["testimonials-admin"], queryFn: () => axios.get("/api/testimonials").then((r) => r.data) });
  const testimonials = data?.data || [];
  const del = useMutation({ mutationFn: (id) => axios.delete("/api/testimonial/" + id), onSuccess: () => { qc.invalidateQueries(["testimonials-admin"]); toast.success("Deleted"); } });
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-text-primary mb-6">Testimonials</h1>
      <GlobalStateView loading={isLoading} empty={!isLoading && !testimonials.length} emptyText="No testimonials yet." skeletonType="none">
        <div className="flex flex-col gap-3">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-bg-card border border-border-subtle rounded-2xl p-4 flex items-center justify-between shadow-card">
              <div className="flex items-center gap-3">
                {t.image ? <img src={t.image} className="w-11 h-11 rounded-full object-cover" /> : <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center text-primary text-sm font-bold">{t.name[0]}</div>}
                <div>
                  <p className="text-text-primary font-semibold">{t.name}</p>
                  <p className="text-text-muted text-sm">{t.message}</p>
                </div>
              </div>
              <button onClick={() => del.mutate(t.id)} className="flex items-center px-2.5 py-1.5 bg-danger/10 text-danger border border-danger/20 rounded-lg text-xs hover:bg-danger/20 transition-all cursor-pointer"><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      </GlobalStateView>
    </div>
  );
}
