import React from "react";
import "../styles/contact.css";

import {
  Mail,
  Phone,
  MapPin
} from "lucide-react";

function Contact() {
  return (
    <>
      {/* HERO */}

      <section className="contact-hero">

        <div className="container">

          <span className="page-badge">
            CONTACT US
          </span>

          <h1>
            Get In Touch
          </h1>

          <p>
            We are always ready to assist parents, students,
            and visitors. Reach out to us through any of the channels below.
          </p>

        </div>

      </section>

      {/* CONTACT INFO */}

      <section className="contact-section">

        <div className="container">

          <div className="section-header">

            <h2>
              School Contact Information
            </h2>

            <p>
              Use the details below to reach our administration office.
            </p>

          </div>

          <div className="contact-grid">

            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={30} />
              </div>
              <h4>Email Address</h4>
              <p>info@immortalschool.ac.ke</p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={30} />
              </div>
              <h4>Phone Number</h4>
              <p>+254 723 453 289</p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={30} />
              </div>
              <h4>Location</h4>
              <p>Nairobi, Kenya</p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Contact;