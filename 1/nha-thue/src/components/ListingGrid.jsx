import { Alert, Card, Skeleton } from "@mui/material";
import ListingCard from "./ListingCard";

// Hiển thị 3 trạng thái: đang tải / lỗi / danh sách (kể cả rỗng)
export default function ListingGrid({ listings, loading, error, emptyText }) {
  if (loading) {
    return (
      <div className="listing-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} sx={{ p: 2 }}>
            <Skeleton variant="rectangular" height={100} />
            <Skeleton width="40%" sx={{ mt: 2 }} />
            <Skeleton />
            <Skeleton width="60%" />
          </Card>
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <Alert severity="error">
        Không tải được dữ liệu. Hãy chạy API bằng lệnh <code>npm run api</code> rồi tải lại trang.
      </Alert>
    );
  }
  if (!listings?.length) {
    return <Alert severity="info">{emptyText ?? "Chưa có tin đăng nào."}</Alert>;
  }
  return (
    <div className="listing-grid">
      {listings.map((l) => <ListingCard key={l.id} listing={l} />)}
    </div>
  );
}
