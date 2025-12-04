import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { logout, getCurrentUser } from "../services/authServiceApi";
import { clearCart } from "../services/cartService"; 

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "Invitado", role: "CLIENTE" });

  // 1. Ocultar en Login/Registro y Landing
  if (location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register") return null;

  // 2. Cargar usuario
  useEffect(() => {
    const u = getCurrentUser();
    if (u) setUser(u);
    else navigate("/");
  }, []);

  const handleLogout = () => {
    clearCart(); 
    logout();    
    navigate("/");
  };

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  // --- DEFINICIÓN DE MENÚS POR ROL ---
  
  // A. MENÚ CLIENTE
  const menuCliente = (
    <>
      <li className="nav-item"><NavLink to="/menu" className={linkClass}><i className="bi bi-house-door me-2" /> Inicio</NavLink></li>
      <li className="nav-item"><NavLink to="/tiendas" className={linkClass}><i className="bi bi-shop me-2" /> Explorar tiendas</NavLink></li>
      <li className="nav-item"><NavLink to="/agendar" className={linkClass}><i className="bi bi-calendar-plus me-2" /> Agendar Cita</NavLink></li>
      <li className="nav-item"><NavLink to="/mis-citas" className={linkClass}><i className="bi bi-calendar-check me-2" /> Mis Citas</NavLink></li>
      {/* SE ELIMINÓ "MIS PUNTOS" DE AQUÍ */}
      <li className="nav-item"><NavLink to="/carrito" className={linkClass}><i className="bi bi-cart3 me-2" /> Carrito</NavLink></li>
    </>
  );

  // B. MENÚ EMPLEADO
  const menuEmpleado = (
    <>
      <li className="nav-item"><div className="text-uppercase small text-white-50 fw-bold mt-2 mb-1 px-3">Gestión</div></li>
      
      <li className="nav-item">
        <NavLink to="/employee-dashboard" className={linkClass}><i className="bi bi-calendar-day me-2" /> Mi Agenda</NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/mis-servicios" className={linkClass}><i className="bi bi-scissors me-2" /> Mis Servicios</NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/mi-disponibilidad" className={linkClass}><i className="bi bi-clock-history me-2" /> Mi Horario</NavLink>
      </li>
    </>
  );

  // C. MENÚ ADMIN / DUEÑO
  const menuAdmin = (
    <>
      <li className="nav-item"><div className="text-uppercase small text-white-50 fw-bold mt-2 mb-1 px-3">Negocio</div></li>
      
      <li className="nav-item">
        <NavLink to="/admin-dashboard" className={linkClass}><i className="bi bi-speedometer2 me-2" /> Dashboard</NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/mi-tienda" className={linkClass}><i className="bi bi-shop-window me-2" /> Datos Tienda</NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/gestion-empleados" className={linkClass}><i className="bi bi-people me-2" /> Empleados</NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/gestion-catalogo" className={linkClass}><i className="bi bi-tags me-2" /> Productos</NavLink>
      </li>
      {/* SE AGREGÓ ESTE ENLACE NUEVO */}
      <li className="nav-item">
        <NavLink to="/gestion-recompensas" className={linkClass}><i className="bi bi-gift me-2" /> Catálogo de Puntos</NavLink>
      </li>
    </>
  );

  return (
    <aside className="offcanvas offcanvas-start sidebar d-lg-block" tabIndex="-1" id="menuLateral">
      <div className="offcanvas-header d-lg-none">
        <h5 className="offcanvas-title text-white">Menú</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
      </div>

      <div className="offcanvas-body p-0">
        <div className="sidebar-header">
          <div className="user-greet">
            <span className="hello">Hola,</span>
            <span className="username d-block text-truncate"> {user?.name || "Usuario"} </span>
            <span className={`badge mt-1 ${user?.role === 'ADMIN' ? 'bg-danger' : user?.role === 'EMPLEADO' ? 'bg-warning text-dark' : 'bg-success'}`}>
              {user?.role || "CLIENTE"}
            </span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav flex-column">
            
            {/* RENDERIZADO CONDICIONAL SEGÚN ROL */}
            {user?.role === 'CLIENTE' && menuCliente}
            {user?.role === 'EMPLEADO' && menuEmpleado}
            {user?.role === 'ADMIN' && menuAdmin}

            <li className="nav-item mt-3"><hr className="sidebar-sep" /></li>

            {/* COMUNES */}
            <li className="nav-item">
              <NavLink to="/perfil" className={linkClass}><i className="bi bi-person-circle me-2" /> Mi Perfil</NavLink>
            </li>
            
            <li className="nav-item">
              <button className="btn btn-link nav-link text-danger w-100 text-start" onClick={handleLogout}>
                <i className="bi bi-box-arrow-right me-2" /> Cerrar sesión
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}