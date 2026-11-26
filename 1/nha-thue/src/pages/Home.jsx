import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, Button, Container, MenuItem, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import useFetch from "../hooks/useFetch";
import ListingGrid from "../components/ListingGrid";
import { PROVINCES, PRICE_OPTIONS, TYPES } from "../constants";

const STEPS = [
  ["Lọc theo quận và giá", "Chọn khu vực, loại hình và mức giá phù hợp để thu hẹp danh sách."],
  ["Liên hệ và xem nhà", "Gọi chủ nhà từ trang chi tiết, hẹn giờ xem nhà trực tiếp."],
  ["Ký hợp đồng", "Thống nhất tiền cọc, điện nước và thời hạn thuê, ghi rõ trong hợp đồng."],
];

export default function Home() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ province: "", type: "", maxPrice: "" });
  const { data, loading, error } = useFetch("/listings", { _sort: "createdAt", _order: "desc", _limit: 6 });

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    navigate(params.toString() ? `/phong?${params.toString()}` : "/phong");
  };

  const field = (name, label, options) => (
    <TextField
      select
      label={label}
      value={form[name]}
      size="small"
      onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
    >
      <MenuItem value="">Tất cả</MenuItem>
      {options.map((option) => (
        <MenuItem key={option.value ?? option} value={option.value ?? option}>
          {option.label ?? option}
        </MenuItem>
      ))}
    </TextField>
  );

  return (
    <>
      <section className="hero">
        <video className="hero-video" autoPlay loop muted playsInline preload="metadata" aria-hidden="true">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </section>

      <Container maxWidth="lg" sx={{ mt: 1.5, position: "relative", zIndex: 2 }}>
        <form className="search-card" onSubmit={handleSearch}>
          {field("province", "Tỉnh / thành", PROVINCES)}
          {field("type", "Loại hình", TYPES)}
          {field("maxPrice", "Mức giá", PRICE_OPTIONS)}
          <Button type="submit" variant="contained" color="secondary" startIcon={<SearchIcon />}>
            Tìm nhà
          </Button>
        </form>
      </Container>

      <Container maxWidth="lg" sx={{ mt: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 2 }}>
          <Typography variant="h5" component="h2">Tin mới đăng</Typography>
          <Button component={Link} to="/phong">Xem tất cả</Button>
        </Box>
        <ListingGrid listings={data} loading={loading} error={error} />
      </Container>

      <Container maxWidth="lg" sx={{ mt: 8 }}>
        <Typography variant="h5" component="h2" sx={{ mb: 2 }}>Thuê nhà qua 3 bước</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
          {STEPS.map(([title, text], i) => (
            <Box key={title} sx={{ borderLeft: "3px solid", borderColor: "secondary.main", pl: 2 }}>
              <Typography sx={{ fontWeight: 700 }}>{i + 1}. {title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.7 }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Container>

    </>
  );
}
