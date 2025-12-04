import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCart, removeFromCart, getTotalPrice, clearCart } from "../services/cartService";

export default function Carrito() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // Al cargar la página, leemos el carrito de la memoria
  useEffect(() => {
    actualizarDatos();
  }, []);

  const actualizarDatos = () => {
    setCartItems(getCart());
    setTotal(getTotalPrice());
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    actualizarDatos(); // Refrescamos la vista
  };

  const handlePagar = () => {
    if (window.confirm(`¿Confirmar pago por $${total.toLocaleString("es-CL")}?`)) {
      clearCart();
      actualizarDatos();
      alert("¡Pago realizado con éxito! Gracias por tu compra.");
    }
  };

  return (
    <div className="container p-4">
      <h2 className="mb-4 fw-bold">🛒 Tu Carrito</h2>

      {cartItems.length === 0 ? (
        <div className="text-center p-5 bg-light rounded shadow-sm">
          <h3>Tu carrito está vacío 😢</h3>
          <p className="text-muted">¡Agrega cortes o productos para continuar!</p>
          <Link to="/tiendas" className="btn btn-primary mt-3">Ir a Explorar Tiendas</Link>
        </div>
      ) : (
        <div className="row">
          {/* LISTA DE PRODUCTOS */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-0">
                {cartItems.map((item) => (
                  <div key={item.id} className="d-flex align-items-center p-3 border-bottom">
                    {/* Imagen */}
                    <img 
                      src={item.imagenUrl || "https://via.placeholder.com/80"} 
                      alt={item.nombre} 
                      style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px" }}
                      className="me-3"
                    />
                    
                    {/* Texto */}
                    <div className="flex-grow-1">
                      <h5 className="mb-1 fw-bold">{item.nombre}</h5>
                      <span className="badge bg-secondary">{item.categoria}</span>
                      <p className="text-muted small mb-0 mt-1">{item.tienda?.nombre}</p>
                    </div>

                    {/* Precio y Botón */}
                    <div className="text-end">
                      <h5 className="fw-bold text-primary mb-2">
                        ${item.precio.toLocaleString("es-CL")}
                      </h5>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemove(item.id)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RESUMEN DE PAGO */}
          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="card border-0 shadow bg-light">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Resumen</h4>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>${total.toLocaleString("es-CL")}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 text-success">
                  <span>Descuento</span>
                  <span>$0</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <span className="h4 fw-bold">Total</span>
                  <span className="h4 fw-bold text-dark">${total.toLocaleString("es-CL")}</span>
                </div>

                <button 
                  className="btn btn-success w-100 py-3 fw-bold shadow-sm"
                  onClick={handlePagar}
                >
                  PAGAR AHORA 💳
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}