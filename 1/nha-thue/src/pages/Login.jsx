import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Card, CardContent, Container, Stack, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { ADMIN_SESSION_KEY, DEMO_ADMIN } from "../auth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username !== DEMO_ADMIN.username || password !== DEMO_ADMIN.password) {
      setError("Tên đăng nhập hoặc mật khẩu không đúng.");
      return;
    }

    sessionStorage.setItem(ADMIN_SESSION_KEY, "authenticated");
    const destination = location.state?.from?.pathname;
    navigate(destination?.startsWith("/") && !destination.startsWith("//") ? destination : "/quanly", { replace: true });
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 9 } }}>
      <Card sx={{ maxWidth: 460, mx: "auto", boxShadow: "0 16px 48px rgba(33,103,91,.1)" }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Box sx={{ width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 2, bgcolor: "primary.light", color: "primary.main", mb: 2 }}>
            <LockOutlinedIcon />
          </Box>
          <Typography component="h1" variant="h4">Đăng nhập quản lý</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            Đăng nhập để quản lý các tin cho thuê.
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              {error && <Alert severity="error">{error}</Alert>}
              <TextField
                label="Tên đăng nhập"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
                autoFocus
                fullWidth
              />
              <TextField
                label="Mật khẩu"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                fullWidth
              />
              <Button type="submit" variant="contained" size="large">Đăng nhập</Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
