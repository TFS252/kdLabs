import "./styles/global.css";

import QueryProvider from "@/providers/QueryProvider";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "MachineReq",
  description: "Industrial Machine Procurement Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <QueryProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "var(--color-bg-card)",
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-border-default)",
                fontFamily: "var(--font-sora)",
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
