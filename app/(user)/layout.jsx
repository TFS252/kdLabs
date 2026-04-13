import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import "../styles/user.css";
import { memo } from "react";

const UserLayout = memo(function UserLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen user bg-(--color-bg-base)">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
});

export default UserLayout;
