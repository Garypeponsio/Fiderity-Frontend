import React from "react";

const demoItems = [
  { id: 1, title: "Corte clásico", price: "$8.000" },
  { id: 2, title: "Manicure básico", price: "$6.000" },
];

export default function Catalogo() {
  return (
    <div className="container-fluid">
      <h1 className="page-title">Catálogo</h1>
      <div className="row g-3">
        {demoItems.map((it) => (
          <div className="col-12 col-md-6" key={it.id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{it.title}</h5>
                <p className="card-text text-muted">{it.price}</p>
                <button className="btn btn-outline-primary btn-sm">Agregar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
