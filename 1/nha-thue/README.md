# NhàThuê Đà Nẵng – Web cho thuê nhà bằng ReactJS

## Chạy dự án
```bash
npm install
npm start        # chạy cùng lúc API (cổng 3001) và web (cổng 5173)
```
Hoặc chạy riêng: `npm run api` (json-server đọc `db.json`) và `npm run dev`.
Muốn đổi địa chỉ API, tạo file `.env` với dòng `VITE_API_URL=http://localhost:3001`.

## Đăng nhập quản lý
Truy cập `/quanly`; ứng dụng sẽ chuyển đến `/dang-nhap` nếu chưa đăng nhập.
Tài khoản demo: `admin` / `admin123`. Phiên đăng nhập được giữ đến khi đóng tab hoặc bấm **Đăng xuất**.

Lưu ý: đây là cơ chế đăng nhập phía giao diện để dùng cho bài tập/demo, không bảo vệ API khỏi truy cập trực tiếp. Không dùng tài khoản này cho môi trường có dữ liệu nhạy cảm hoặc triển khai công khai.

## Kiến thức từ từng bài đã dùng ở đâu
| Bài | Nội dung | File |
|---|---|---|
| 2 | JSX, Component | toàn bộ `src/components`, `src/pages` |
| 3 | Props, State | `ListingCard.jsx` (props), `Home.jsx` (`useState`) |
| 4 | Class Component | `components/ErrorBoundary.jsx` |
| 5–6 | Function Component, Hooks | `useState`, `useEffect`, custom hook `hooks/useFetch.js` |
| 7 | Context API | `context/FavoritesContext.jsx` (+ `useReducer`) |
| 8–9 | React Router DOM | `App.jsx`, `Layout.jsx` (`NavLink`, `Outlet`), `Listings.jsx` (`useSearchParams`), `ListingDetail.jsx` (`useParams`) |
| 10 | Styling | `index.css` (CSS thường) + `sx` của MUI |
| 11 | Material UI | `theme.js`, mọi component giao diện |
| 12 | Form | `PostListing.jsx` (React Hook Form + Yup), `FilterBar.jsx` (controlled input) |
| Mở rộng | MUI X Data Grid, MUI X Charts | `pages/Dashboard.jsx` (bảng sắp xếp/lọc/phân trang/xuất CSV, biểu đồ cột, xóa tin) |
| 13 | Call API | `api/client.js` (axios), `useFetch` (GET), `PostListing.jsx` (POST) |

## Tài liệu tham khảo đã dùng
- MUI X Data Grid (bản Community, miễn phí MIT) cho bảng quản lý.
- Telerik và Syncfusion chỉ tham khảo cách bố cục (thẻ số liệu, biểu đồ, bảng, FAQ, footer nhiều cột). Hai thư viện này có phí bản quyền nên không dùng code của họ.

## Gợi ý mở rộng
- Thêm trang đăng nhập (Protected Route theo bài Router).
- Thêm nút sửa/xóa tin (`axios.put`, `axios.delete`).
- Thêm ảnh cho tin đăng (trường `images` trong `db.json`).
