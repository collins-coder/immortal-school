import React from "react";
import { Link } from "react-router-dom";
import "../styles/hero.css";

import heroImage from "../assets/school-hero.jpg";

import {
  ArrowRight,
  CheckCircle2
} from "lucide-react";

function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-overlay"></div>

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* LEFT CONTENT */}

          <div className="col-lg-6">

            <div className="hero-content">

              <span className="hero-badge">
                Excellence • Discipline • Innovation
              </span>

              <h1 className="hero-title">
                Shaping Tomorrow's Leaders At
                <span> Immortal School</span>
              </h1>

              <p className="hero-text">
                We provide quality education, character
                development and modern learning experiences
                that empower students to thrive academically
                and socially.
              </p>

              <div className="hero-features">

                <div className="hero-feature">
                  <CheckCircle2 size={18} />
                  <span>Competency Based Curriculum (CBC)</span>
                </div>

                <div className="hero-feature">
                  <CheckCircle2 size={18} />
                  <span>ICT Integrated Learning</span>
                </div>

                <div className="hero-feature">
                  <CheckCircle2 size={18} />
                  <span>Sports & Co-Curricular Activities</span>
                </div>

              </div>

              <div className="hero-buttons">

                <Link
                  to="/admissions/process"
                  className="hero-btn-primary"
                >
                  Apply Now
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/about/overview"
                  className="hero-btn-secondary"
                >
                  Learn More
                </Link>

              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="col-lg-6">

            <div className="hero-image-wrapper">

              <img
                src={heroImage}
                alt="Immortal School"
                className="hero-image"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;