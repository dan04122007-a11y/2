import { Routes, Route, Navigate } from "react-router-dom";
import RequireAdmin from "./components/RequireAdmin";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Listings from "./pages/Listings";
import ListingDetail from "./pages/ListingDetail";
import Favorites from "./pages/Favorites";
import PostListing from "./pages/PostListing";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Bài 8–9 – React Router DOM: nested route + route có tham số
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="phong" element={<Listings />} />
        <Route path="phong/:id" element={<ListingDetail />} />
        <Route path="yeu-thich" element={<Favorites />} />
        <Route path="dang-tin" element={<PostListing />} />
        <Route path="dang-nhap" element={<Login />} />
        <Route path="quanly" element={<RequireAdmin><Dashboard /></RequireAdmin>} />
        <Route path="quan-ly" element={<Navigate to="/quanly" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
