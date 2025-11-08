import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (token && token !== "null" && token !== "undefined") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
