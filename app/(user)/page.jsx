// app/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Hero from "@/components/user/home/hero";
import ProductCategories from "@/components/user/home/categories";
import StandardSection from "@/components/user/home/standardSection";
import CTASection from "@/components/user/home/ctaSection";

export default function HomePage() {
  // Fetch only active categories, limit 4
  const { data, isLoading, error } = useQuery({
    queryKey: ["home-categories"],
    queryFn: async () => {
      const res = await axios.get("/api/categories", {
        params: {
          page: 1,
          limit: 4,
          is_active: true,
        },
      });
      return res.data.data; // array of categories
    },
  });

  return (
    <>
      <Hero />
      <ProductCategories
        categories={data || []}
        isLoading={isLoading}
        error={error}
      />
      <StandardSection />
      <CTASection />
    </>
  );
}
