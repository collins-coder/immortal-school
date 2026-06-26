import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import "../styles/cta.css";

function CTASection() {
  return (
    <section className="cta-section">

      <div className="container">

        <div className="cta-card">

          <span className="cta-badge">
            Admissions Open
          </span>

          <h2>
            Give Your Child The Best Start
            <br />
            For A Successful Future
          </h2>

          <p>
            Join a school that combines academic excellence,
            character development, technology and co-curricular
            activities to nurture confident, responsible and
            innovative future leaders.
          </p>

          <div className="cta-buttons">

            <Link
              to="/admissions/process"
              className="cta-btn-primary"
            >
              Apply Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="cta-btn-secondary"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CTASection;