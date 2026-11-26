import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Box, Button, Card, CardContent, Container, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import { viVN } from "@mui/x-data-grid/locales";
import { BarChart } from "@mui/x-charts/BarChart";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import LogoutIcon from "@mui/icons-material/Logout";
import api from "../api/client";
import useFetch from "../hooks/useFetch";
import StatCard from "../components/StatCard";
import { PROVINCES } from "../constants";
import { ADMIN_SESSION_KEY } from "../auth";

// Tham khảo: MUI X Data Grid (sắp xếp, lọc, phân trang, xuất CSV)
// và bố cục "thẻ số liệu + biểu đồ + bảng" của các trang quản trị Telerik / Syncfusion.
const avg = (list, key) => (list.length ? list.reduce((s, x) => s + x[key], 0) / list.length : 0);

export default function Dashboard() {
  const navigate = useNavigate();
  const { data, loading, error } = useFetch("/listings");
  const [rows, setRows] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => { if (data) setRows(data); }, [data]);

  const chart = useMemo(() => {
    const labels = PROVINCES.filter((province) => rows.some((row) => row.province === province));
    const values = labels.map((province) => {
      const inProvince = rows.filter((row) => row.province === province);
      return Math.round((avg(inProvince, "price") / 1_000_000) * 10) / 10;
    });
    return { labels, values };
  }, [rows]);
  const confirmDelete = async () => {
    try {
      await api.delete(`/listings/${deleteId}`);
      setRows((prev) => prev.filter((r) => r.id !== deleteId));
      setActionError("");
    } catch {
      setActionError("Không xóa được tin. Kiểm tra API rồi thử lại.");
    }
    setDeleteId(null);
  };

  const logout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    navigate("/", { replace: true });
  };

  const columns = [
    { field: "id", headerName: "Mã", width: 70 },
    { field: "title", headerName: "Tiêu đề", flex: 1, minWidth: 260 },
    { field: "type", headerName: "Loại hình", width: 140 },
    { field: "province", headerName: "Tỉnh / thành", width: 180 },
    { field: "district", headerName: "Quận / huyện", width: 160 },
    { field: "price", headerName: "Giá thuê", type: "number", width: 140, valueFormatter: (value) => `${Number(value).toLocaleString("vi-VN")} đ` },
    { field: "area", headerName: "Diện tích (m²)", type: "number", width: 130 },
    { field: "createdAt", headerName: "Ngày đăng", type: "date", width: 120, valueGetter: (value) => new Date(value) },
    {
      field: "actions", type: "actions", headerName: "", width: 90,
      getActions: ({ id }) => [
        <GridActionsCellItem key="view" icon={<VisibilityIcon />} label="Xem tin" onClick={() => navigate(`/phong/${id}`)} />,
        <GridActionsCellItem key="del" icon={<DeleteIcon />} label="Xóa tin" onClick={() => setDeleteId(id)} />,
      ],
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">Quản lý tin đăng</Typography>
        <Button startIcon={<LogoutIcon />} onClick={logout}>Đăng xuất</Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>Không tải được dữ liệu. Hãy chạy <code>npm run api</code>.</Alert>}
      {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2, mb: 3 }}>
        <StatCard label="Tổng số tin" value={rows.length} />
        <StatCard label="Giá trung bình" value={`${(avg(rows, "price") / 1_000_000).toFixed(1)} tr`} hint="mỗi tháng" />
        <StatCard label="Diện tích trung bình" value={`${Math.round(avg(rows, "area"))} m²`} />
        <StatCard label="Tỉnh / thành có tin" value={chart.labels.length} hint={`trên ${PROVINCES.length} tỉnh / thành`} />
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Giá thuê trung bình theo tỉnh / thành</Typography>
          <Typography variant="body2" color="text.secondary">Đơn vị: triệu đồng mỗi tháng</Typography>
          {chart.labels.length > 0 && (
            <Box sx={{ maxHeight: 480, overflowY: "auto", mt: 2 }}>
              <BarChart
                height={Math.max(300, chart.labels.length * 36)}
                layout="horizontal"
                xAxis={[{ label: "Giá trung bình (triệu đồng)" }]}
                yAxis={[{ scaleType: "band", data: chart.labels, width: 190 }]}
                series={[{ data: chart.values, label: "Giá trung bình", color: "#218f80" }]}
                margin={{ left: 8, right: 24, top: 12, bottom: 40 }}
              />
            </Box>
          )}
        </CardContent>
      </Card>

      <Card>
        <Box sx={{ height: 520 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            showToolbar
            disableRowSelectionOnClick
            pageSizeOptions={[5, 10, 25]}
            initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
            localeText={viVN.components.MuiDataGrid.defaultProps.localeText}
            sx={{ border: 0 }}
          />
        </Box>
      </Card>

      <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <DialogTitle>Xóa tin đăng?</DialogTitle>
        <DialogContent>
          <Typography>Tin này sẽ bị xóa khỏi danh sách và không thể khôi phục.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Hủy</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>Xóa tin</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
