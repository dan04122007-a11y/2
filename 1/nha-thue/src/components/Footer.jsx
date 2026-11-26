import { Link } from "react-router-dom";
import { Box, Container, Stack, Typography } from "@mui/material";
import CottageIcon from "@mui/icons-material/Cottage";

const columns = [
  { title: "Khám phá", links: [["Tìm nhà", "/phong"], ["Tin đã lưu", "/yeu-thich"]] },
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "primary.main", color: "rgba(255,255,255,0.8)", py: 5, mt: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr 1fr" }, gap: 4 }}>
          <Box>
            <Box
              component={Link}
              to="/"
              sx={{ display: "flex", alignItems: "center", gap: 1, width: "fit-content", mb: 1.5, color: "#fff", textDecoration: "none" }}
            >
              <Box sx={{ width: 38, height: 38, display: "grid", placeItems: "center", borderRadius: 2, bgcolor: "rgba(255,255,255,.14)" }}>
                <CottageIcon sx={{ fontSize: 25 }} />
              </Box>
              <Typography variant="h6" sx={{ color: "#fff", fontWeight: 800 }}>NhàThuê Việt Nam</Typography>
            </Box>
            <Typography variant="body2" sx={{ maxWidth: "42ch", lineHeight: 1.7 }}>
              Tìm chỗ ở phù hợp dễ dàng, kết nối trực tiếp với chủ nhà và an tâm bắt đầu hành trình mới.
            </Typography>
          </Box>
          {columns.map((col) => (
            <Box key={col.title}>
              <Typography variant="subtitle2" sx={{ color: "#fff", mb: 1 }}>{col.title}</Typography>
              <Stack spacing={0.75}>
                {col.links.map(([label, to]) => (
                  <Typography key={to} component={Link} to={to} variant="body2" sx={{ textDecoration: "none", "&:hover": { color: "#fff" } }}>
                    {label}
                  </Typography>
                ))}
              </Stack>
            </Box>
          ))}
          <Box>
            <Typography variant="subtitle2" sx={{ color: "#fff", mb: 1 }}>Liên hệ</Typography>
            <Stack spacing={0.75}>
              <Typography
                component="a"
                href="mailto:huudang@gmail.com"
                variant="body2"
                sx={{ textDecoration: "none", "&:hover": { color: "#fff" } }}
              >
                huudang@gmail.com
              </Typography>
              <Typography variant="body2">Thanh Khê, Đà Nẵng</Typography>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
