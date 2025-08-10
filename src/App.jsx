import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // still okay to keep
import { useState } from "react";
import ShayariForm from "./components/ShayariForm";
import ShayariList from "./components/ShayariList";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Profile from "./components/Profile";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import logo from "./assets/logo.png";
import Footer from "./components/Footer";
import About from "./components/about";

function Navbar() {
  const { currentUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        {/* Logo */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center"
          onClick={closeMenu}
        >
          <img src={logo} alt="logo" width="160" height="40" className="me-2" />
        </Link>

        {/* Toggle button */}
        <button className="navbar-toggler" type="button" onClick={handleToggle}>
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a
                className="nav-link text-decoration-none"
                href="#post__section"
                onClick={closeMenu}
              >
                Post
              </a>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/shayaris" className="nav-link" onClick={closeMenu}>
                Explore
              </Link>
            </li>

            {!currentUser ? (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link" onClick={closeMenu}>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/signup" className="nav-link" onClick={closeMenu}>
                    Signup
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link to="/profile" className="nav-link" onClick={closeMenu}>
                  Profile
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<ShayariForm />} />
            <Route path="/shayaris" element={<ShayariList />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
