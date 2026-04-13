"use client";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useState } from "react";

export default function QueryProvider({ children }) {
  const [qc] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 60000, retry: 1 } } })
  );
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
