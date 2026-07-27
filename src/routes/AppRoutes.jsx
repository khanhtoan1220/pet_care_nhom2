import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";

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
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/branches/:id" element={<BranchDetail />} />
        <Route path="/booking/:serviceId" element={<Booking />} />
        <Route path="/booking-success/:bookingCode" element={<BookingSuccess />} />
        <Route path="/booking-lookup" element={<BookingLookup />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;