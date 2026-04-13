"use client";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import GlobalStateView from "@/components/shared/GlobalStateView";

export default function BlogPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["blogs"], queryFn: () => axios.get("/api/blogs?published=1").then((r) => r.data) });
  const blogs = data?.data || [];

  return (
    <div className="bg-bg-base min-h-screen pt-16 pb-20 px-4">
      <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-5xl font-extrabold text-text-primary mb-3">Blog</h1>
          <p className="text-text-muted text-base">Insights from the industrial machinery world</p>
        </motion.div>
        <GlobalStateView loading={isLoading} error={error?.message} empty={!isLoading && !blogs.length} emptyText="No blog posts yet." skeletonCount={6} skeletonType="card">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, i) => (
              <motion.div key={blog.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -6 }}>
                <Link href={"/blog/" + blog.slug} className="no-underline block h-full">
                  <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden h-full hover:border-border-strong transition-all shadow-card">
                    {blog.image && <div className="h-44 overflow-hidden"><img src={blog.image} alt={blog.title} className="w-full h-full object-cover" /></div>}
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-text-muted text-xs mb-2.5"><Calendar size={12} /> {formatDate(blog.created_at)}</div>
                      <h3 className="text-text-primary font-bold text-base leading-[1.4] mb-3 clamp-2">{blog.title}</h3>
                      <span className="text-primary text-xs font-semibold flex items-center gap-1">Read more <ArrowRight size={12} /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </GlobalStateView>
      </div>
    </div>
  );
}
