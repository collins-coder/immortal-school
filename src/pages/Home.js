import React from "react";
import CTASection from "../components/CTASection";

import "../styles/home.css";

import {
  GraduationCap,
  BookOpen,
  Laptop,
  Trophy
} from "lucide-react";

function Home() {
  return (
    <>

      {/* HERO SECTION */}

      <section className="home-hero">

        <div className="hero-overlay"></div>

        <div className="container hero-content">

          <span className="hero-badge">
            WELCOME TO IMMORTAL SCHOOL
          </span>

          <h1>
            Building Bright Futures Through Quality Education
          </h1>

          <p>
            At Immortal School, we believe every child deserves a supportive environment where
            learning, leadership, innovation, and discipline thrive together.
          </p>

        </div>

      </section>

      {/* WHY US */}

      <section className="why-us-section">

        <div className="container">

          <div className="section-heading">
            <span>WHY CHOOSE US</span>
            <h2>Excellence Beyond The Classroom</h2>
          </div>

          <div className="why-grid">

            <div className="why-card">
              <GraduationCap size={40} />
              <h4>Quality Education</h4>
              <p>Competency-based learning focused on academic excellence.</p>
            </div>

            <div className="why-card">
              <BookOpen size={40} />
              <h4>Strong Values</h4>
              <p>Character development, discipline and leadership training.</p>
            </div>

            <div className="why-card">
              <Laptop size={40} />
              <h4>ICT Integration</h4>
              <p>Learners gain digital skills for the modern world.</p>
            </div>

            <div className="why-card">
              <Trophy size={40} />
              <h4>Talent Development</h4>
              <p>Sports, clubs and co-curricular activities.</p>
            </div>

          </div>

        </div>

      </section>

      {/* PROGRAMMES */}

      <section className="programmes-section">

        <div className="container">

          <div className="section-heading">
            <span>OUR PROGRAMMES</span>
            <h2>Learning Opportunities For Every Child</h2>
          </div>

          <div className="programme-grid">

            <div className="programme-card">
              <h3>Primary School</h3>
              <p>Building a strong educational foundation.</p>
            </div>

            <div className="programme-card">
              <h3>Junior Secondary</h3>
              <p>Preparing learners for future success.</p>
            </div>

            <div className="programme-card">
              <h3>ICT Programme</h3>
              <p>Technology skills for the digital age.</p>
            </div>

            <div className="programme-card">
              <h3>Activities</h3>
              <p>Sports, clubs and talent development.</p>
            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats-section">

        <div className="container">

          <div className="stats-grid">

            <div className="stat-card">
              <h2>500+</h2>
              <p>Students</p>
            </div>

            <div className="stat-card">
              <h2>30+</h2>
              <p>Teachers</p>
            </div>

            <div className="stat-card">
              <h2>15+</h2>
              <p>Years Experience</p>
            </div>

            <div className="stat-card">
              <h2>100%</h2>
              <p>Commitment</p>
            </div>

          </div>

        </div>

      </section>

      {/* NEWS */}

      <section className="news-section">

        <div className="container">

          <div className="section-heading">
            <span>LATEST NEWS</span>
            <h2>School News & Events</h2>
          </div>

          <div className="news-grid">

            <div className="news-card">
              <h4>Academic Excellence Awards</h4>
              <p>Celebrating top-performing students.</p>
            </div>

            <div className="news-card">
              <h4>Sports Day</h4>
              <p>Encouraging teamwork and sportsmanship.</p>
            </div>

            <div className="news-card">
              <h4>ICT Week</h4>
              <p>Learners showcase innovative projects.</p>
            </div>

          </div>

        </div>

      </section>

      <CTASection />

    </>
  );
}

export default Home;