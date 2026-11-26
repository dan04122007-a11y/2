import { Component } from "react";
import { Alert, Button, Container } from "@mui/material";

// Bài 4 – Class Component: bắt lỗi render ở các component con
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Lỗi giao diện:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container sx={{ py: 6 }}>
          <Alert
            severity="error"
            action={<Button color="inherit" onClick={() => this.setState({ hasError: false })}>Thử lại</Button>}
          >
            Trang này gặp lỗi khi hiển thị.
          </Alert>
        </Container>
      );
    }
    return this.props.children;
  }
}
