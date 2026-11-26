import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Alert, Box, Breadcrumbs, Button, Card, CardContent, Chip, CircularProgress, Container,
  Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ApartmentIcon from "@mui/icons-material/Apartment";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import BedIcon from "@mui/icons-material/Bed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { formatPrice } from "../utils/format";

const DETAIL_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
];

export default function ListingDetail() {
  const { id } = useParams(); // Bài 8–9: lấy tham số từ URL
  const { data: l, loading, error } = useFetch(`/listings/${id}`);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [open, setOpen] = useState(false);

  if (loading) return <Box sx={{ display: "grid", placeItems: "center", py: 10 }}><CircularProgress /></Box>;
  if (error) {
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="warning" action={<Button component={Link} to="/phong" color="inherit">Về danh sách</Button>}>
          Không tìm thấy tin đăng này.
        </Alert>
      </Container>
    );
  }

  const fav = isFavorite(l.id);
  const detailImage = l.image ?? DETAIL_IMAGES[(Number(l.id) - 1) % DETAIL_IMAGES.length];
  return (
    <>
      <Box sx={{ bgcolor: "#f3eadc", borderBottom: "1px solid #e8dfd3", py: 2 }}>
        <Container maxWidth="lg">
          <Breadcrumbs>
            <Link to="/">Trang chủ</Link>
            <Link to="/phong">Tìm nhà</Link>
            <Typography color="text.primary">{l.district}</Typography>
          </Breadcrumbs>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{
          height: { xs: 220, md: 360 }, borderRadius: 4, mb: 3,
          bgcolor: "#e2f1ed",
          position: "relative", overflow: "hidden",
        }}>
          <Box
            component="img"
            src={detailImage}
            alt={l.title}
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <Chip label={l.type} sx={{ position: "absolute", left: 18, top: 18, bgcolor: "rgba(255,255,255,.92)", fontWeight: 800 }} />
        </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 3, alignItems: "start" }}>
        <Box>
          <Typography variant="h3" component="h1" sx={{ mb: 1.25 }}>{l.title}</Typography>
          <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: "text.secondary", mb: 3 }}>
            <LocationOnIcon fontSize="small" />
            <Typography variant="body1">{l.address}{l.province ? `, ${l.province}` : ", Việt Nam"}</Typography>
          </Stack>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" }, gap: 1.5, mb: 3 }}>
            {[
              [SquareFootIcon, "Diện tích", `${l.area} m²`],
              [BedIcon, "Phòng ngủ", l.bedrooms],
              [BathtubIcon, "Phòng tắm", l.bathrooms],
              [CalendarMonthIcon, "Đăng ngày", new Date(l.createdAt).toLocaleDateString("vi-VN")],
            ].map(([Icon, label, value]) => (
              <Card key={label}>
                <CardContent sx={{ "&:last-child": { pb: 2 } }}>
                  <Icon sx={{ color: "secondary.main", mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">{label}</Typography>
                  <Typography variant="h6" sx={{ mt: 0.25 }}>{value}</Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Typography variant="h5" sx={{ mb: 1.25 }}>Mô tả</Typography>
          <Typography sx={{ lineHeight: 1.85, mb: 3, maxWidth: "70ch", color: "text.secondary" }}>{l.description}</Typography>

          {l.amenities?.length > 0 && (
            <>
              <Typography variant="h5" sx={{ mb: 1.25 }}>Tiện nghi</Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {l.amenities.map((a) => <Chip key={a} label={a} variant="outlined" sx={{ height: 38, px: 0.5, bgcolor: "#fff" }} />)}
              </Stack>
            </>
          )}
        </Box>

        <Card sx={{ position: { md: "sticky" }, top: { md: 96 }, boxShadow: "0 14px 36px rgba(33,103,91,.08)" }}>
          <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>Giá thuê tháng</Typography>
            <Typography variant="h4" sx={{ color: "primary.main", mb: 2.5 }}>
              {formatPrice(l.price)}
            </Typography>
            <Button fullWidth variant="contained" color="secondary" startIcon={<PhoneIcon />} onClick={() => setOpen(true)} sx={{ mb: 1 }}>
              Liên hệ chủ nhà
            </Button>
            <Button
              fullWidth variant="outlined"
              startIcon={fav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              onClick={() => toggleFavorite(l.id)}
            >
              {fav ? "Đã lưu" : "Lưu tin này"}
            </Button>
          </CardContent>
        </Card>
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Liên hệ {l.ownerName}</DialogTitle>
        <DialogContent>
          <Typography>Số điện thoại: <strong>{l.phone}</strong></Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Đóng</Button>
          <Button variant="contained" href={`tel:${l.phone}`}>Gọi ngay</Button>
        </DialogActions>
      </Dialog>
      </Container>
    </>
  );
}
