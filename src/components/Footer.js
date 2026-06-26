import React from "react";
import "../styles/footer.css";
import {
  MapPin,
  Phone,
  Mail
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="container">

        <div className="row">

          {/* SCHOOL INFO */}

          <div className="col-lg-4 mb-4">

            <div className="footer-logo">

              <div className="logo-circle">
                IS
              </div>

              <div>
                <h4>IMMORTAL SCHOOL</h4>
                <span>Knowledge • Discipline • Excellence</span>
              </div>

            </div>

            <p className="footer-text">
              Providing quality education that empowers
              learners to become responsible, innovative
              and successful future leaders.
            </p>

          </div>

          {/* QUICK LINKS */}

          <div className="col-lg-4 mb-4">

            <h5 className="footer-heading">
              Quick Links
            </h5>

            <ul className="footer-links">

              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <a href="/about/overview">
                  About Us
                </a>
              </li>

              <li>
                <a href="/programmes/primary">
                  Programmes
                </a>
              </li>

              <li>
                <a href="/admissions/process">
                  Admissions
                </a>
              </li>

              <li>
                <a href="/news">
                  News & Events
                </a>
              </li>

            </ul>

          </div>

          {/* CONTACT */}

          <div className="col-lg-4 mb-4">

            <h5 className="footer-heading">
              Contact Us
            </h5>

            <p className="footer-text d-flex align-items-center gap-2">
              <MapPin size={18} />
              Nairobi, Kenya
            </p>

            <p className="footer-text d-flex align-items-center gap-2">
              <Phone size={18} />
              +254 700 000 000
            </p>

            <p className="footer-text d-flex align-items-center gap-2">
              <Mail size={18} />
              info@immortalschool.ac.ke
            </p>

          </div>

        </div>

        <hr className="footer-line" />

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Immortal School.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;