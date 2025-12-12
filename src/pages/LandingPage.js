import { useNavigate } from "react-router-dom";


const LandingPage = () => {
  const navigate = useNavigate();

  const handleAccess = () => {
    navigate("/dashboard");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f8f9fa" }}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm p-3">
        <div className="container">
          <span className="navbar-brand fs-3 fw-bold text-primary">Immo Invest</span>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  style={{ cursor: "pointer", fontWeight: "500" }}
                  onClick={() => navigate("/")}
                >
                  Home
                </span>
              </li>
              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  style={{ cursor: "pointer", fontWeight: "500" }}
                  onClick={() => navigate("/dashboard")}
                >
                  Dashboard
                </span>
              </li>
              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  style={{ cursor: "pointer", fontWeight: "500" }}
                  onClick={() => navigate("/proprietes")}
                >
                  Propriétés
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header
        className="text-center d-flex flex-column justify-content-center align-items-center"
        style={{
          height: "60vh",
          background: "linear-gradient(to right, #6a11cb, #2575fc)",
          color: "#fff",
          padding: "0 20px",
        }}
      >
        <h1 className="display-4 fw-bold mb-3">Bienvenue sur Immo Invest</h1>
        <p className="lead mb-4" style={{ maxWidth: "600px" }}>
          Gérez vos propriétés à Casablanca et Rabat facilement et suivez vos loyers et votre rentabilité en temps réel.
        </p>
        <button className="btn btn-light btn-lg fw-bold" onClick={handleAccess}>
          Accéder à l'application
        </button>
      </header>

      {/* Section Équipe */}
      <section className="team-section text-center p-5">
        <h2 className="mb-4" style={{ color: "#343a40" }}>Notre Équipe</h2>
        <div className="d-flex justify-content-center flex-wrap">
          {/* Carte 1 */}
          <div
            className="card text-center m-3 shadow-sm"
            style={{ width: "180px", borderRadius: "15px", overflow: "hidden" }}
          >
            <div className="card-body bg-white">
              <h5 className="card-title fw-bold">Aicha Mahboubi</h5>
              <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>Développeur Front-End</p>
            </div>
          </div>

          {/* Carte 2 */}
          <div
            className="card text-center m-3 shadow-sm"
            style={{ width: "180px", borderRadius: "15px", overflow: "hidden" }}
          >
            <div className="card-body bg-white">
              <h5 className="card-title fw-bold">Widad Zakri</h5>
              <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>Développeuse Front-End</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-center p-3 mt-5"
        style={{ backgroundColor: "#343a40", color: "#fff" }}
      >
        &copy; 2025 Immo Invest. Tous droits réservés.
      </footer>
    </div>
  );
};

export default LandingPage;
