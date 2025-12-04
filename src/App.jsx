import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GestionRecompensas from "./paginas/GestionRecompensas";

// --- PÁGINAS PÚBLICAS (Sin Menú) ---
import Landing from "./paginas/Landing";
import Login from "./paginas/Login";
import Register from "./paginas/Register";

// --- PÁGINAS DEL CLIENTE ---
import Menu from "./paginas/Menu";
import Tiendas from "./paginas/Tiendas";
import DetalleTienda from "./paginas/DetalleTienda";
import Agendar from "./paginas/Agendar";
import MisCitas from "./paginas/MisCitas";
import Carrito from "./paginas/Carrito";
import Puntos from "./paginas/Puntos";
import Catalogo from "./paginas/Catalogo";

// --- PÁGINAS DE GESTIÓN (Admin / Empleado) ---
import AdminDashboard from "./paginas/AdminDashboard";
import EmployeeDashboard from "./paginas/EmployeeDashboard";
import GestionEmpleados from "./paginas/GestionEmpleados";
import MiTienda from "./paginas/MiTienda";
import MisServicios from "./paginas/MisServicios";
import MiDisponibilidad from "./paginas/MiDisponibilidad";
import GestionCatalogo from "./paginas/GestionCatalogo"; // Asegúrate de tener este import si creaste la página

// --- PÁGINAS COMUNES ---
import Perfil from "./paginas/Perfil";

// --- COMPONENTES ESTRUCTURALES ---
import Layout from "./componentes/Layout";
import "./estilos/menu.css";

export default function App() {
  return (
    <Router>
      <Routes>
        
        {/* GRUPO 1: PÚBLICO (Aquí no se ve el sidebar) */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* GRUPO 2: PRIVADO (Aquí SÍ se ve el sidebar) */}
        <Route element={<Layout />}>
          
          {/* Rutas de CLIENTE */}
          <Route path="/menu" element={<Menu />} />
          <Route path="/tiendas" element={<Tiendas />} />
          <Route path="/tiendas/:id" element={<DetalleTienda />} />
          <Route path="/agendar" element={<Agendar />} />
          <Route path="/mis-citas" element={<MisCitas />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/puntos" element={<Puntos />} />
          <Route path="/catalogo" element={<Catalogo />} />
          
          {/* Rutas de ADMINISTRACIÓN */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/gestion-empleados" element={<GestionEmpleados />} />
          <Route path="/mi-tienda" element={<MiTienda />} />
          <Route path="/gestion-catalogo" element={<GestionCatalogo />} />
          <Route path="/gestion-recompensas" element={<GestionRecompensas />} />
          
          {/* Rutas de EMPLEADOS */}
          <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
          <Route path="/mis-servicios" element={<MisServicios />} />
          <Route path="/mi-disponibilidad" element={<MiDisponibilidad />} />

          {/* Rutas COMUNES */}
          <Route path="/perfil" element={<Perfil />} />
          
        </Route>

      </Routes>
    </Router>
  );
}