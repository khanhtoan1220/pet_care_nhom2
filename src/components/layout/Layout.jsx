// src/components/layout/Layout.jsx

import { Outlet } from "react-router-dom";

import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      {/* Header */}
      <Header />

      {/* Thanh điều hướng */}
      <Navbar />

      {/* Nội dung của từng trang */}
      <main className="min-h-screen">{/* minheight:100vh*/}
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Layout;