import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Alert, Box, Button, Container, MenuItem, Stack, TextField, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import api from "../api/client";
import { PROVINCES, TYPES } from "../constants";

// Bài 12 – React Hook Form + Yup: khai báo luật kiểm tra dữ liệu
const schema = yup.object({
  title: yup.string().trim().min(10, "Tiêu đề tối thiểu 10 ký tự").required("Nhập tiêu đề"),
  type: yup.string().oneOf(TYPES, "Chọn loại hình").required("Chọn loại hình"),
  district: yup.string().trim().required("Nhập quận / huyện"),
  province: yup.string().oneOf(PROVINCES, "Chọn tỉnh / thành").required("Chọn tỉnh / thành"),
  address: yup.string().trim().required("Nhập địa chỉ"),
  price: yup.number().typeError("Nhập giá bằng số").min(500000, "Giá tối thiểu 500.000đ").required(),
  area: yup.number().typeError("Nhập diện tích bằng số").min(10, "Tối thiểu 10 m²").required(),
  bedrooms: yup.number().typeError("Nhập số phòng ngủ").integer("Phải là số nguyên").min(0).required(),
  bathrooms: yup.number().typeError("Nhập số phòng tắm").integer("Phải là số nguyên").min(1, "Tối thiểu 1").required(),
  description: yup.string().trim().min(30, "Mô tả tối thiểu 30 ký tự").required("Nhập mô tả"),
  amenities: yup.string(),
  ownerName: yup.string().trim().required("Nhập tên người liên hệ"),
  phone: yup.string().matches(/^(0|\+84)\d{9,10}$/, "Số điện thoại không hợp lệ").required("Nhập số điện thoại"),
});

const defaults = {
  title: "", type: "", province: "", district: "", address: "", price: "", area: "",
  bedrooms: "", bathrooms: "", description: "", amenities: "", ownerName: "", phone: "",
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export default function PostListing() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [serverError, setServerError] = useState("");
  const [image, setImage] = useState("");
  const [imageError, setImageError] = useState("");
  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaults,
  });

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!IMAGE_TYPES.includes(file.type)) {
      setImageError("Chọn ảnh định dạng JPG, PNG, WEBP hoặc GIF.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Ảnh vượt quá 5 MB. Vui lòng chọn ảnh nhỏ hơn.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setImageError("Không đọc được ảnh này. Vui lòng thử lại.");
        return;
      }
      setImage(reader.result);
      setImageError("");
    };
    reader.onerror = () => setImageError("Không đọc được ảnh này. Vui lòng thử lại.");
    reader.readAsDataURL(file);
  };

  // Bài 13: gửi dữ liệu bằng axios.post
  const onSubmit = async (values) => {
    setServerError("");
    try {
      const payload = {
        ...values,
        ...(image ? { image } : {}),
        amenities: values.amenities.split(",").map((s) => s.trim()).filter(Boolean),
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const res = await api.post("/listings", payload);
      navigate(`/phong/${res.data.id}`);
    } catch {
      setServerError("Không đăng được tin. Kiểm tra API (npm run api) rồi thử lại.");
    }
  };

  const field = (name, label, props = {}) => (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field} label={label} fullWidth size="small"
          error={!!fieldState.error} helperText={fieldState.error?.message}
          {...props}
        />
      )}
    />
  );

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>Đăng tin cho thuê</Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={2}>
          {serverError && <Alert severity="error">{serverError}</Alert>}
          {field("title", "Tiêu đề tin đăng")}

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {field("type", "Loại hình", { select: true, children: TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>) })}
            {field("province", "Tỉnh / thành", { select: true, children: PROVINCES.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>) })}
            {field("district", "Quận / huyện")}
          </Box>

          {field("address", "Địa chỉ (số nhà, đường)")}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>Ảnh chỗ ở (không bắt buộc)</Typography>
            {image ? (
              <Box sx={{ position: "relative", maxWidth: 480 }}>
                <Box
                  component="img"
                  src={image}
                  alt="Ảnh chỗ ở đã chọn"
                  sx={{ display: "block", width: "100%", maxHeight: 280, objectFit: "cover", borderRadius: 2 }}
                />
                <Button
                  variant="contained"
                  color="inherit"
                  size="small"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => { setImage(""); setImageError(""); }}
                  sx={{ position: "absolute", top: 10, right: 10, bgcolor: "white" }}
                >
                  Xóa ảnh
                </Button>
              </Box>
            ) : (
              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                sx={{ minHeight: 76, width: "100%", maxWidth: 480, borderStyle: "dashed", justifyContent: "flex-start", px: 2 }}
              >
                Chọn ảnh từ thiết bị
                <input
                  ref={fileInputRef}
                  hidden
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange}
                />
              </Button>
            )}
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.75 }}>
              JPG, PNG, WEBP hoặc GIF · tối đa 5 MB
            </Typography>
            {imageError && <Typography role="alert" variant="body2" color="error" sx={{ mt: 0.5 }}>{imageError}</Typography>}
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 2 }}>
            {field("price", "Giá thuê (đ/tháng)", { type: "number" })}
            {field("area", "Diện tích (m²)", { type: "number" })}
            {field("bedrooms", "Phòng ngủ", { type: "number" })}
            {field("bathrooms", "Phòng tắm", { type: "number" })}
          </Box>

          {field("description", "Mô tả", { multiline: true, minRows: 4 })}
          {field("amenities", "Tiện nghi (cách nhau bằng dấu phẩy)", { placeholder: "Điều hòa, Wifi, Chỗ để xe" })}

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            {field("ownerName", "Tên người liên hệ")}
            {field("phone", "Số điện thoại")}
          </Box>

          <Button type="submit" variant="contained" size="large" disabled={isSubmitting} sx={{ alignSelf: "flex-start" }}>
            {isSubmitting ? "Đang đăng..." : "Đăng tin"}
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
