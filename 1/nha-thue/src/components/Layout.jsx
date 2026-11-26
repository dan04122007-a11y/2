import { Link, NavLink, Outlet } from "react-router-dom";
import { AppBar, Badge, Box, Button, Container, IconButton, Toolbar, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CottageIcon from "@mui/icons-material/Cottage";
import AddIcon from "@mui/icons-material/Add";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useFavorites } from "../context/FavoritesContext";
import ErrorBoundary from "./ErrorBoundary";
import Footer from "./Footer";
import { ADMIN_SESSION_KEY } from "../auth";

const navLinks = [
  { to: "/", label: "Trang chủ", end: true },
  { to: "/phong", label: "Tìm nhà" },
  { to: "/dang-tin", label: "Đăng tin" },
];

export default function Layout() {
  const { favorites } = useFavorites();
  const isAdmin = sessionStorage.getItem(ADMIN_SESSION_KEY) === "authenticated";

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ bgcolor: "background.paper", color: "primary.dark", borderBottom: "1px solid #e8dfd3" }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1, minHeight: { xs: 68, md: 76 } }}>
            <Typography
              component={Link}
              to="/"
              variant="h6"
              sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: 800, textDecoration: "none", mr: 3, flexGrow: { xs: 1, md: 0 } }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: "primary.light",
                }}
              >
                <CottageIcon sx={{ color: "secondary.main", fontSize: 25 }} />
              </Box>
              <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>NhàThuê Việt Nam</Box>
              <Box component="span" sx={{ display: { xs: "inline", sm: "none" } }}>NhàThuê</Box>
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, flexGrow: 1 }}>
              {navLinks.map((l) => (
                <Button
                  key={l.to}
                  component={NavLink}
                  to={l.to}
                  end={l.end}
                  color="inherit"
                  sx={{ px: 1.5, "&.active": { bgcolor: "primary.light", color: "primary.dark" } }}
                >
                  {l.label}
                </Button>
              ))}
            </Box>

            <IconButton component={NavLink} to="/yeu-thich" color="inherit" aria-label="Phòng yêu thích">
              <Badge badgeContent={favorites.length} color="secondary">
                <FavoriteIcon />
              </Badge>
            </IconButton>
            <Button
              component={NavLink}
              to="/quanly"
              variant="outlined"
              color="primary"
              startIcon={<AdminPanelSettingsIcon />}
              sx={{ display: { xs: "none", md: "inline-flex" } }}
            >
              {isAdmin ? "Quản lý" : "Đăng nhập"}
            </Button>
            <IconButton
              component={NavLink}
              to="/quanly"
              color="inherit"
              aria-label={isAdmin ? "Trang quản lý" : "Đăng nhập quản lý"}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <AdminPanelSettingsIcon />
            </IconButton>
            <Button component={NavLink} to="/dang-tin" variant="contained" color="secondary" startIcon={<AddIcon />} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              Đăng tin
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </Box>

      <Footer />
    </Box>
  );
}
