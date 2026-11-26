import { useEffect, useRef, useState } from "react";
import { Box, IconButton, InputAdornment, MenuItem, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { PROVINCES, PRICE_OPTIONS, TYPES } from "../constants";

// Bài 12 – Form (controlled input): giá trị lấy từ props, đổi giá trị gọi onChange
export default function FilterBar({ values, onChange }) {
  const inputRef = useRef(null);
  const [keyword, setKeyword] = useState(values.q);
  const composingRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setKeyword(values.q);
    if (inputRef.current && inputRef.current.value !== values.q) {
      inputRef.current.value = values.q;
    }
  }, [values.q]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const updateKeyword = (nextValue) => {
    setKeyword(nextValue);
    if (composingRef.current) return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange("q", nextValue), 180);
  };

  const clearKeyword = () => {
    clearTimeout(timerRef.current);
    setKeyword("");
    if (inputRef.current) inputRef.current.value = "";
    onChange("q", "");
  };

  const select = (name, label, options) => (
    <TextField
      select size="small" label={label} value={values[name]}
      onChange={(e) => onChange(name, e.target.value)}
      sx={{ flex: "1 1 150px", bgcolor: "#fff" }}
    >
      <MenuItem value="">Tất cả</MenuItem>
      {options.map((o) => (
        <MenuItem key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</MenuItem>
      ))}
    </TextField>
  );

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25, alignItems: "center" }}>
      <TextField
        size="small" label="Tìm theo từ khóa"
        defaultValue={keyword}
        inputRef={inputRef}
        onInput={(e) => updateKeyword(e.target.value)}
        onCompositionStart={() => { composingRef.current = true; }}
        onCompositionEnd={(e) => {
          composingRef.current = false;
          updateKeyword(e.target.value);
        }}
        placeholder="Tên, địa chỉ..."
        sx={{ flex: "2 1 220px", bgcolor: "#fff" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ mr: 0.5, color: "text.secondary", fontSize: 20 }} />
            </InputAdornment>
          ),
          endAdornment: keyword ? (
            <InputAdornment position="end">
              <IconButton
                size="small"
                edge="end"
                aria-label="Xóa từ khóa"
                onClick={clearKeyword}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
      />
      {select("province", "Tỉnh / thành", PROVINCES)}
      {select("type", "Loại hình", TYPES)}
      {select("maxPrice", "Mức giá", PRICE_OPTIONS)}
      <TextField
        select size="small" label="Sắp xếp" value={values.sort}
        onChange={(e) => onChange("sort", e.target.value)}
        sx={{ flex: "1 1 150px", bgcolor: "#fff" }}
      >
        <MenuItem value="newest">Mới nhất</MenuItem>
        <MenuItem value="price_asc">Giá tăng dần</MenuItem>
        <MenuItem value="price_desc">Giá giảm dần</MenuItem>
      </TextField>
    </Box>
  );
}
