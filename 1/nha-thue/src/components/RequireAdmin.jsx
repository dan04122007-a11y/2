import { Navigate, useLocation } from "react-router-dom";
import { ADMIN_SESSION_KEY } from "../auth";

export default function RequireAdmin({ children }) {
  const location = useLocation();

  if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== "authenticated") {
    return <Navigate to="/dang-nhap" replace state={{ from: location }} />;
  }

  return children;
}
