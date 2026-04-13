"use client";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";
import GlobalStateView from "@/components/shared/GlobalStateView";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ["blog", slug], queryFn: () => axios.get("/api/blog/" + slug).then((r) => r.data) });
  const blog = data?.data;

  if (isLoading || error || !blog) {
    return (
      <div className="bg-bg-base min-h-screen">
        <GlobalStateView loading={isLoading} error={error?.message} empty={!isLoading && !blog} emptyText="Blog not found." skeletonType="none" />
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen pt-12 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary text-sm no-underline mb-8 transition-colors">
          <ArrowLeft size={14} /> Back to Blog
        </Link>
        {blog.image && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl overflow-hidden mb-10 h-64 sm:h-80">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </motion.div>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 text-text-muted text-sm mb-4"><Calendar size={13} /> {formatDate(blog.created_at)}</div>
          <h1 className="text-4xl font-extrabold text-text-primary leading-tight mb-8">{blog.title}</h1>
          <div className="text-text-secondary text-base leading-[1.9]" dangerouslySetInnerHTML={{ __html: blog.content }} />
        </motion.div>
      </div>
    </div>
  );
}
