import { Link } from "react-router-dom";
import { Box, Card, CardActionArea, CardContent, Chip, IconButton, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ApartmentIcon from "@mui/icons-material/Apartment";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import HouseIcon from "@mui/icons-material/House";
import BedIcon from "@mui/icons-material/Bed";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useFavorites } from "../context/FavoritesContext";
import { formatPrice } from "../utils/format";

const LISTING_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82",
];

// Bài 3 – Props: nhận dữ liệu 1 tin đăng từ component cha
const TYPE_STYLE = {
  "Phòng trọ": { Icon: MeetingRoomIcon, bg: "linear-gradient(135deg, #e2f1ed 0%, #b8ddd3 100%)", accent: "#218f80" },
  "Căn hộ": { Icon: ApartmentIcon, bg: "linear-gradient(135deg, #eff7f4 0%, #c9e6de 100%)", accent: "#397d72" },
  "Nhà nguyên căn": { Icon: HouseIcon, bg: "linear-gradient(135deg, #f3eadb 0%, #d9c4a1 100%)", accent: "#7a6341" },
};

export default function ListingCard({ listing }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { Icon, bg, accent } = TYPE_STYLE[listing.type] ?? TYPE_STYLE["Phòng trọ"];
  const fav = isFavorite(listing.id);
  const image = listing.image ?? LISTING_IMAGES[(Number(listing.id) - 1) % LISTING_IMAGES.length];

  return (
    <Card className="listing-card" sx={{ position: "relative" }}>
      <CardActionArea component={Link} to={`/phong/${listing.id}`}>
        <Box className="listing-card-media">
          <Box
            className="listing-card-visual"
            component="img"
            src={image}
            alt={listing.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              background: bg,
            }}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement.classList.add("image-fallback");
            }}
          />
          <Box className="listing-card-fallback" sx={{ position: "absolute", inset: 0, display: "none", placeItems: "center", background: bg, color: accent }}>
            <Icon sx={{ fontSize: 72 }} />
          </Box>
          <Chip
            size="small"
            label={listing.type}
            sx={{ position: "absolute", left: 12, top: 12, bgcolor: "rgba(255,255,255,.92)", fontWeight: 700 }}
          />
        </Box>
        <CardContent sx={{ p: 2.25 }}>
          <Typography variant="h6" sx={{ lineHeight: 1.35, minHeight: "2.7em", pr: 1 }}>
            {listing.title}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: "text.secondary", mt: 1.25, mb: 1.5 }}>
            <LocationOnIcon fontSize="small" />
            <Typography variant="body2" noWrap>{listing.district ? `${listing.district}, ` : ""}{listing.province ?? "Việt Nam"}</Typography>
          </Stack>
          <Typography variant="h5" sx={{ color: "primary.main", mb: 1.5 }}>
            {formatPrice(listing.price)}
          </Typography>
          <Stack direction="row" spacing={2.5} sx={{ color: "text.secondary", borderTop: "1px solid #edf0ed", pt: 1.5 }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <SquareFootIcon fontSize="small" /><Typography variant="body2">{listing.area} m²</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <BedIcon fontSize="small" /><Typography variant="body2">{listing.bedrooms} PN</Typography>
            </Stack>
            <ArrowOutwardIcon sx={{ ml: "auto!important", fontSize: 18, color: "secondary.main" }} />
          </Stack>
        </CardContent>
      </CardActionArea>

      <IconButton
        onClick={() => toggleFavorite(listing.id)}
        aria-label={fav ? "Bỏ yêu thích" : "Lưu vào yêu thích"}
        sx={{ position: "absolute", top: 8, right: 8, bgcolor: "#fff", "&:hover": { bgcolor: "#fff" } }}
        color={fav ? "secondary" : "default"}
      >
        {fav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>
    </Card>
  );
}
