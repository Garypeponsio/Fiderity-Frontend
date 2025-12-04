import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getCurrentUser } from "../services/authServiceApi";

export default function Topbar() {
  const location = useLocation();
  const [user, setUser] = useState({ name: "" });

  // Ocultar en Login
  if (location.pathname === "/" || location.pathname === "/register") {
    return null;
  }

  useEffect(() => {
    const u = getCurrentUser();
    if (u) setUser(u);
  }, []);

  return (
    // d-lg-none asegura que SOLO se vea en móvil/tablet
    <header className="topbar d-flex align-items-center justify-content-between px-3 py-2 shadow-sm bg-white d-lg-none">
      <div className="d-flex align-items-center">
        {/* BOTÓN HAMBURGUESA: Abre el sidebar */}
        <button
          className="btn btn-light me-2"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#menuLateral" 
          aria-controls="menuLateral"
        >
          <i className="bi bi-list fs-4" />
        </button>
        
        <div className="brand d-flex align-items-center text-success">
          <strong className="fs-5" style={{color: '#3f8d78'}}>Fiderity</strong>
        </div>
      </div>

      <div className="d-flex align-items-center">
        <span className="small fw-bold me-2">{user.name}</span>
        <i className="bi bi-person-circle fs-4 text-secondary"></i>
      </div>
    </header>
  );
}