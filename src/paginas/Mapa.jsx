import React from "react";

export default function Mapa() {
  return (
    <div className="container-fluid">
      <h1 className="page-title">Mapa</h1>
      <div className="map-placeholder">
        <img src="/img/mapaDeTiendas.png" alt="Mapa de tiendas" style={{ maxWidth: "100%" }} />
      </div>
    </div>
  );
}
