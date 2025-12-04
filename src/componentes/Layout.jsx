import React from "react";
import { Outlet } from "react-router-dom"; 
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
  return (
    <div className="app-shell">
      {/* Topbar: Visible solo en móvil */}
      <Topbar />
      
      {/* Sidebar: Visible en escritorio */}
      <Sidebar />
      
      {/* AQUÍ se cargan las páginas internas (Menu, Tiendas, etc) */}
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}