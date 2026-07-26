// ==========================================================
// APP ROUTES
// Khai báo tất cả các đường dẫn của website
// ==========================================================

import { Routes, Route } from "react-router-dom";

// Layout
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// Pages
import Home from "../pages/Home/Home";

import Services from "../pages/Services/Services";
import ServiceDetail from "../pages/Services/ServiceDetail";

import Branches from "../pages/Branches/Branches";
import BranchDetail from "../pages/Branches/BranchDetail";

import Booking from "../pages/Booking/Booking";
import BookingSuccess from "../pages/Booking/BookingSuccess";
import BookingLookup from "../pages/Booking/BookingLookup";

import Favorites from "../pages/Favorites/Favorites";

import Articles from "../pages/Articles/Articles";
import ArticleDetail from "../pages/Articles/ArticleDetail";

import NotFound from "../pages/NotFound/NotFound";

function AppRoutes() {
  return (
    <>
      {/* Header hiển thị trên tất cả các trang */}
      <Header />

      {/* Nội dung từng trang */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />

          <Route path="/branches" element={<Branches />} />
          <Route path="/branches/:id" element={<BranchDetail />} />

          <Route path="/booking/:serviceId" element={<Booking />} />
          <Route
            path="/booking-success/:bookingCode"
            element={<BookingSuccess />}
          />
          <Route
            path="/booking-lookup"
            element={<BookingLookup />}
          />

          <Route path="/favorites" element={<Favorites />} />

          <Route path="/articles" element={<Articles />} />
          <Route
            path="/articles/:id"
            element={<ArticleDetail />}
          />

          {/* Trang 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer hiển thị trên tất cả các trang */}
      <Footer />
    </>
  );
}

export default AppRoutes;