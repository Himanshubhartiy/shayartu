// Footer.jsx
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-4 mt-5">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">ShayarTu</h5>
            <p>
              Ek aisa platform jaha aap apni Shayari, Kavita, Kahani, aur Ghazal
              share kar sakte ho aur duniya ke dil ko chhoo sakte ho.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3 text-center">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shayaris"
                  className="text-light text-decoration-none"
                >
                  Explore
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-light text-decoration-none">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-light text-decoration-none">
                  Signup
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold text-center">Follow Us</h5>
            <div className="d-flex gap-3 justify-content-center">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="bi bi-facebook"
                  style={{ fontSize: "2rem", color: "#1877F2" }}
                ></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="bi bi-twitter"
                  style={{ fontSize: "2rem", color: "#1DA1F2" }}
                ></i>
              </a>
              <a
                href="https://www.instagram.com/shayartu_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="bi bi-instagram"
                  style={{ fontSize: "2rem", color: "#C13584" }}
                ></i>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="bi bi-youtube"
                  style={{ fontSize: "2rem", color: "#FF0000" }}
                ></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light" />
        <p className="text-center mb-0 pb-3">
          © {new Date().getFullYear()} ShayarTu. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
