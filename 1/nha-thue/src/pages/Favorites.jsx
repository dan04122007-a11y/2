import { Container, Typography } from "@mui/material";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import ListingGrid from "../components/ListingGrid";

export default function Favorites() {
  const { favorites } = useFavorites();
  const { data, loading, error } = useFetch("/listings");
  const saved = data?.filter((l) => favorites.includes(l.id));

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>Tin đã lưu</Typography>
      <ListingGrid
        listings={saved} loading={loading} error={error}
        emptyText="Bạn chưa lưu tin nào. Bấm biểu tượng trái tim trên một tin đăng để lưu."
      />
    </Container>
  );
}
