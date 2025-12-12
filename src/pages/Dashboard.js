// src/pages/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  // بيانات تجريبية
  const properties = [
    { type: "Appartement", count: 5, revenu: 12000 },
    { type: "Maison", count: 3, revenu: 9000 },
    { type: "Studio", count: 4, revenu: 7000 },
    { type: "Villa", count: 2, revenu: 15000 },
  ];

  // حسابات سريعة
  const totalRevenu = properties.reduce((sum, p) => sum + p.revenu, 0);
  const totalProperties = properties.reduce((sum, p) => sum + p.count, 0);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm p-3">
        <div className="container">
          <span className="navbar-brand fs-3 fw-bold text-primary" onClick={() => navigate("/")}>Immo Invest</span>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <span className="nav-link" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>Home</span>
              </li>
              <li className="nav-item">
                <span className="nav-link fw-bold">Dashboard</span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center p-4 bg-primary text-white mb-4">
        <h1 className="fw-bold">Dashboard</h1>
        <p>Vue d'ensemble de votre portefeuille immobilier</p>
      </header>

      {/* Statistiques */}
      <section className="d-flex justify-content-around flex-wrap mb-5">
        <div className="card m-3 p-4 shadow-sm text-center" style={{ width: "200px", borderRadius: "15px" }}>
          <h5>Total Properties</h5>
          <p className="fs-3 fw-bold">{totalProperties}</p>
        </div>
        <div className="card m-3 p-4 shadow-sm text-center" style={{ width: "200px", borderRadius: "15px" }}>
          <h5>Total Revenue</h5>
          <p className="fs-3 fw-bold">${totalRevenu}</p>
        </div>
      </section>

      {/* Répartition par type */}
      <section className="container mb-5">
        <h3 className="mb-4 text-center">Répartition par Type</h3>
        <div className="row justify-content-center">
          {properties.map((p, index) => (
            <div className="col-12 col-md-3 m-2">
              <div className="card shadow-sm p-3 text-center" style={{ borderRadius: "15px" }}>
                <h5 className="fw-bold">{p.type}</h5>
                <p>Nombre: {p.count}</p>
                <p>Revenu: ${p.revenu}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
