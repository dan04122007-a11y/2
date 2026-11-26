import { useEffect, useState } from "react";
import { getListingById, getListings } from "../data/listings";

// Custom Hook: cung cấp dữ liệu tĩnh từ db.json với cùng giao diện fetch cũ
export default function useFetch(url, params) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const paramsKey = JSON.stringify(params ?? {});

  useEffect(() => {
    setLoading(true);
    setError(null);
    const detailMatch = /^\/listings\/(.+)$/.exec(url);
    if (detailMatch) {
      const listing = getListingById(detailMatch[1]);
      setData(listing);
      setError(listing ? null : new Error("Không tìm thấy tin đăng"));
    } else if (url === "/listings") {
      let listings = getListings();
      if (params?._sort === "createdAt" && params?._order === "desc") {
        listings = [...listings].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      }
      const limit = Number(params?._limit);
      setData(limit > 0 ? listings.slice(0, limit) : listings);
    } else {
      setData(null);
      setError(new Error("Không hỗ trợ endpoint dữ liệu này"));
    }
    setLoading(false);
  }, [url, paramsKey]);

  return { data, loading, error };
}
