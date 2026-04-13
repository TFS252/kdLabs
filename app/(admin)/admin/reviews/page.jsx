"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Trash2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import GlobalStateView from "@/components/shared/GlobalStateView";

export default function AdminReviewsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["reviews-admin"], queryFn: () => axios.get("/api/reviews").then((r) => r.data) });
  const reviews = data?.data || [];
  const del    = useMutation({ mutationFn: (id) => axios.delete("/api/review/" + id),                          onSuccess: () => { qc.invalidateQueries(["reviews-admin"]); toast.success("Deleted"); } });
  const toggle = useMutation({ mutationFn: ({ id, is_active }) => axios.put("/api/review/" + id, { is_active }), onSuccess: () => qc.invalidateQueries(["reviews-admin"]) });
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-text-primary mb-6">Reviews</h1>
      <GlobalStateView loading={isLoading} empty={!isLoading && !reviews.length} emptyText="No reviews yet." skeletonType="none">
        <div className="flex flex-col gap-3">
          {reviews.map((r) => (
            <div key={r.id} className="bg-bg-card border border-border-subtle rounded-2xl p-4 flex items-center justify-between shadow-card">
              <div>
                <p className="text-text-primary font-semibold">{r.name} <span className="text-warning">{"★".repeat(r.rating)}</span></p>
                <p className="text-text-muted text-sm mt-1">{r.comment}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggle.mutate({ id: r.id, is_active: r.is_active ? 0 : 1 })} className="flex items-center px-2.5 py-1.5 bg-primary/10 text-primary-light border border-primary/20 rounded-lg text-xs hover:bg-primary/20 transition-all cursor-pointer">{r.is_active ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                <button onClick={() => del.mutate(r.id)} className="flex items-center px-2.5 py-1.5 bg-danger/10 text-danger border border-danger/20 rounded-lg text-xs hover:bg-danger/20 transition-all cursor-pointer"><Trash2 size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      </GlobalStateView>
    </div>
  );
}
