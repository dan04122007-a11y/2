import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#218f80", dark: "#176b62", light: "#e2f1ed" },
    secondary: { main: "#238e80", dark: "#176b62" },
    background: { default: "#f6f0e7", paper: "#fffaf3" },
    text: { primary: "#2c3733", secondary: "#67736e" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.035em" },
    h2: { fontWeight: 800, letterSpacing: "-0.025em" },
    h3: { fontWeight: 800, letterSpacing: "-0.02em" },
    h4: { fontWeight: 800, letterSpacing: "-0.02em" },
    h5: { fontWeight: 800, letterSpacing: "-0.015em" },
    h6: { fontWeight: 800 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9, paddingInline: 18, minHeight: 42 } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: "1px solid #e8dfd3", borderRadius: 14 } },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 9, backgroundColor: "#fff" } },
    },
    MuiAppBar: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});

export default theme;
