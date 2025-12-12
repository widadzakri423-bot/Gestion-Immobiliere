import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard"; 
import Proprietes from "./pages/Proprietes";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/Dashboard" element={<Dashboard />} /> 
         <Route path="/Proprietes" element={<Proprietes />} />
      </Routes>
    </Router>
  );
}

export default App;
