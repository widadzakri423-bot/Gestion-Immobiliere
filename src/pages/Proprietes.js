// src/pages/Properties.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Proprietes = () => {
  const navigate = useNavigate();

  // بيانات تجريبية للعقارات
  const [proprietes, setProprietes] = useState([
    {
      id: 1,
      adresse: "Casablanca, Bd. Mohammed V",
      type: "Appartement",
      surface: 80,
      loyer: 500,
      statut: "Libre",
      locataire: "-",
      prix: 80000,
    },
    {
      id: 2,
      adresse: "Rabat, Rue des Fleurs",
      type: "Maison",
      surface: 120,
      loyer: 900,
      statut: "Occupé",
      locataire: "M. Ahmed",
      prix: 150000,
    },
    {
      id: 3,
      adresse: "Casablanca, Hay Mohammadi",
      type: "Studio",
      surface: 50,
      loyer: 300,
      statut: "Libre",
      locataire: "-",
      prix: 50000,
    },
  ]);

  // حذف عقار
  const handleDelete = (id) => {
    const confirm = window.confirm("Voulez-vous vraiment supprimer cet propriété ?");
    if (confirm) {
      setProprietes(proprietes.filter((p) => p.id !== id));
    }
  };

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
                <span className="nav-link" style={{ cursor: "pointer" }} onClick={() => navigate("/dashboard")}>Dashboard</span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center p-4 bg-primary text-white mb-4">
        <h1 className="fw-bold">Liste des Propriétés</h1>
        <p>Visualisez et gérez toutes vos propriétés</p>
      </header>

      {/* Bouton Ajouter */}
      <div className="text-center mb-4">
        <button
          className="btn btn-success"
          onClick={() => navigate("/proprietes/ajouter")}
        >
          Ajouter une Propriété
        </button>
      </div>

      {/* Liste des propriétés */}
      <div className="container">
        <div className="row">
          {proprietes.map((p) => (
            <div className="col-12 col-md-4 mb-3" key={p.id}>
              <div className="card shadow-sm p-3" style={{ borderRadius: "15px" }}>
                <h5 className="fw-bold">{p.type}</h5>
                <p><strong>Adresse:</strong> {p.adresse}</p>
                <p><strong>Surface:</strong> {p.surface} m²</p>
                <p><strong>Loyer:</strong> ${p.loyer}/mois</p>
                <p><strong>Statut:</strong> {p.statut}</p>
                <p><strong>Locataire:</strong> {p.locataire}</p>
                <p><strong>Prix acquisition:</strong> ${p.prix}</p>
                <p><strong>Rendement:</strong> {((p.loyer * 12) / p.prix * 100).toFixed(2)}%</p>
                <div className="d-flex justify-content-between mt-3">
                  <button className="btn btn-primary btn-sm" onClick={() => navigate(`/proprietes/modifier/${p.id}`)}>Modifier</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Supprimer</button>
                  <button className="btn btn-info btn-sm" onClick={() => navigate(`/proprietes/${p.id}`)}>Voir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Proprietes;
