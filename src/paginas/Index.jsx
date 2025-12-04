import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/authService";

export default function IndexPage() {
  const user = getCurrentUser();
  return user ? <Navigate to="/menu" replace /> : <Navigate to="/login" replace />;
}
