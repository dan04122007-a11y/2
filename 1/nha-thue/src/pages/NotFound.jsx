import { Link } from "react-router-dom";
import { Button, Container, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Container sx={{ py: 10, textAlign: "center" }}>
      <Typography variant="h3" component="h1" sx={{ mb: 1 }}>Không tìm thấy trang</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Đường dẫn bạn mở không tồn tại.</Typography>
      <Button component={Link} to="/" variant="contained">Về trang chủ</Button>
    </Container>
  );
}
