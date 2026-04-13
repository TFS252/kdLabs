
"use client";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Send, CheckCircle } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import GlobalStateView from "@/components/shared/GlobalStateView";
import FormField from "@/components/shared/FormField";

const EMPTY = { name: "", phone: "", email: "", message: "" };

export default function ProductDetailPage() {
  const { slug }                  = useParams();
  const [form, setForm]           = useState(EMPTY);
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["product", slug],
    queryFn:  () => axios.get("/api/product/" + slug).then((r) => r.data),
  });

  const mutation = useMutation({
    mutationFn: (body) => axios.post("/api/requests", body),
    onSuccess:  () => { toast.success("Enquiry submitted!"); setSubmitted(true); },
    onError:    (e) => toast.error(e.response?.data?.message || "Something went wrong."),
  });

  const product        = data?.data;
  const additionalInfo = product?.additional_info
    ? (typeof product.additional_info === "string"
        ? JSON.parse(product.additional_info)
        : product.additional_info)
    : null;

  function validate() {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^[+\d\s\-(]{7,16}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    setErrors(e);
    return !Object.keys(e).length;
  }

  function handleSubmit() {
    if (!validate()) return;
    mutation.mutate({
      name:       form.name.trim(),
      phone:      form.phone.trim(),
      email:      form.email.trim() || undefined,
      message:    form.message.trim() || undefined,
      product_id: product.id,
    });
  }

  if (isLoading || error || !product) {
    return (
      <div className="bg-bg-base min-h-screen">
        <GlobalStateView loading={isLoading} error={error?.message} empty={!isLoading && !product} emptyText="Product not found." skeletonType="none" />
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen pt-10 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary text-sm no-underline mb-8 transition-colors">
          <ArrowLeft size={14} /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images + Specs */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden aspect-square shadow-card">
              {product.image1
                ? <img src={product.image1} alt={product.name} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-8xl text-text-muted">⚙</div>}
            </div>
            {product.image2 && (
              <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden h-28 mt-3 shadow-card">
                <img src={product.image2} alt={product.name} className="w-full h-full object-cover" />
              </div>
            )}
            {additionalInfo && Object.keys(additionalInfo).length > 0 && (
              <div className="mt-4 bg-bg-card border border-border-subtle rounded-2xl p-5 shadow-card">
                <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted mb-3">Specifications</p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                  {Object.entries(additionalInfo).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-[11px] text-text-muted uppercase tracking-wider">{k}</span>
                      <p className="text-sm font-semibold text-text-primary">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Product Info + Enquiry Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {product.category_name && (
              <span className="bg-primary/15 text-primary-light px-3 py-1 rounded-full text-xs font-semibold">
                {product.category_name}
              </span>
            )}
            <h1 className="text-4xl font-extrabold text-text-primary mt-4 mb-3 leading-tight">{product.name}</h1>
            {product.description && (
              <p className="text-text-muted text-base leading-relaxed mb-8">{product.description}</p>
            )}

            {/* Enquiry Form */}
            <div className="bg-bg-card border border-border-subtle rounded-2xl p-6 shadow-card">
              {submitted ? (
                <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-10">
                  <CheckCircle size={56} className="text-success mx-auto mb-4" />
                  <h3 className="text-text-primary font-extrabold text-xl mb-2">Enquiry Submitted!</h3>
                  <p className="text-text-muted text-sm mb-6">
                    Thank you! Our team has received your enquiry and will contact you shortly.
                  </p>
                  <button
                    onClick={() => { setForm(EMPTY); setErrors({}); setSubmitted(false); }}
                    className="px-5 py-2.5 bg-bg-elevated border border-border-default rounded-xl text-text-secondary text-sm font-semibold hover:border-border-strong hover:text-text-primary transition-all cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-text-primary font-bold text-lg mb-1">Send Enquiry</h3>
                  <p className="text-text-muted text-xs mb-5">Fill in your details and we'll get back to you.</p>
                  <div className="flex flex-col gap-4">
                    <FormField
                      label="Full Name" required
                      placeholder="Your name"
                      value={form.name}
                      error={errors.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                    <FormField
                      label="Phone Number" required type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      error={errors.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    />
                    <FormField
                      label="Email Address" type="email"
                      placeholder="Optional"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                    <FormField
                      label="Message" type="textarea" rows={3}
                      placeholder="Describe your requirement or any specific questions..."
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      disabled={mutation.isPending}
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-primary rounded-xl text-white font-bold text-sm shadow-primary hover:shadow-glow transition-all cursor-pointer disabled:opacity-50"
                    >
                      {mutation.isPending ? "Submitting…" : <><Send size={16} /> Send Enquiry</>}
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
