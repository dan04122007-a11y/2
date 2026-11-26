import { Card, CardContent, Typography } from "@mui/material";

// Thẻ số liệu dùng ở trang chủ và trang quản lý
export default function StatCard({ label, value, hint }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, color: "primary.main", my: 0.5 }}>{value}</Typography>
        {hint && <Typography variant="caption" color="text.secondary">{hint}</Typography>}
      </CardContent>
    </Card>
  );
}
