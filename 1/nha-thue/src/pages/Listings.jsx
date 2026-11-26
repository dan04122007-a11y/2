import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Container, Typography } from "@mui/material";
import useFetch from "../hooks/useFetch";
import FilterBar from "../components/FilterBar";
import ListingGrid from "../components/ListingGrid";

// Bài 8–9: bộ lọc lưu trên URL (?district=...&type=...) nên có thể chia sẻ link
export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");

  const values = {
    q: keyword,
    district: searchParams.get("district") ?? "",
    province: searchParams.get("province") ?? "",
    type: searchParams.get("type") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    sort: searchParams.get("sort") ?? "newest",
  };

  const handleChange = (key, value) => {
    if (key === "q") {
      setKeyword(value);
      return;
    }
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const normalize = (value) =>
    String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g)
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();

  const { data, loading, error } = useFetch("/listings");

  const filteredData = useMemo(() => {
    if (!data) return data;

    const query = normalize(values.q.trim());
    const result = data.filter((listing) => {
      if (values.province && listing.province !== values.province) return false;
      if (values.district && listing.district !== values.district) return false;
      if (values.type && listing.type !== values.type) return false;
      if (values.maxPrice && Number(listing.price) > Number(values.maxPrice)) return false;

      if (query) {
        const searchable = [
          listing.title,
          listing.address,
          listing.district,
          listing.province,
          listing.type,
          listing.description,
          ...(listing.amenities ?? []),
        ].map(normalize).join(" ");
        return searchable.includes(query);
      }
      return true;
    });

    if (values.sort === "price_asc") {
      return [...result].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (values.sort === "price_desc") {
      return [...result].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return [...result].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  }, [data, values.q, values.district, values.province, values.type, values.maxPrice, values.sort]);

  return (
    <>
      <Box className="page-heading">
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "secondary.main", fontWeight: 800, letterSpacing: "0.16em" }}>
            Khám phá toàn quốc
          </Typography>
          <Typography variant="h3" component="h1" sx={{ mt: 0.5 }}>Tìm nhà cho thuê</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {filteredData?.length ?? 0} lựa chọn đang có sẵn theo khu vực của bạn
          </Typography>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box className="filter-panel">
          <FilterBar values={values} onChange={handleChange} />
        </Box>
        <ListingGrid
          listings={filteredData} loading={loading} error={error}
          emptyText="Không có tin nào khớp bộ lọc. Thử bỏ bớt điều kiện."
        />
      </Container>
    </>
  );
}
