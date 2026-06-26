import React from "react";
import "../../styles/juniorSecondary.css";

import {
  GraduationCap,
  Lightbulb,
  Microscope,
  Laptop,
  Users,
  Target
} from "lucide-react";

function JuniorSecondary() {
  return (
    <>
      {/* HERO */}

      <section className="js-hero">

        <div className="container">

          <span className="page-badge">
            JUNIOR SECONDARY SCHOOL
          </span>

          <h1>
            Preparing Learners For Senior School & Future Careers
          </h1>

          <p>
            Our Junior Secondary programme equips learners with
            knowledge, practical competencies, leadership skills,
            innovation and career awareness under the Competency
            Based Curriculum (CBC).
          </p>

        </div>

      </section>

      {/* INTRO */}

      <section className="js-intro">

        <div className="container">

          <div className="section-header">

            <h2>Programme Overview</h2>

            <p>
              Junior Secondary provides a smooth transition from
              Primary School by strengthening academic abilities,
              nurturing talents and preparing learners for Senior
              Secondary education.
            </p>

          </div>

          <div className="intro-grid">

            <div className="intro-card">
              <GraduationCap size={42} />
              <h4>Grades Offered</h4>
              <p>Grade 7, Grade 8 and Grade 9.</p>
            </div>

            <div className="intro-card">
              <Laptop size={42} />
              <h4>Digital Learning</h4>
              <p>ICT integration across learning areas.</p>
            </div>

            <div className="intro-card">
              <Lightbulb size={42} />
              <h4>Innovation</h4>
              <p>Project-based learning and creativity.</p>
            </div>

          </div>

        </div>

      </section>

      {/* LEARNING AREAS */}

      <section className="subjects-section">

        <div className="container">

          <div className="section-header">

            <h2>Learning Areas</h2>

            <p>
              Learners receive balanced academic and practical
              education that prepares them for future pathways.
            </p>

          </div>

          <div className="subjects-grid">

            <div className="subject-card">
              Mathematics
            </div>

            <div className="subject-card">
              English
            </div>

            <div className="subject-card">
              Kiswahili
            </div>

            <div className="subject-card">
              Integrated Science
            </div>

            <div className="subject-card">
              Social Studies
            </div>

            <div className="subject-card">
              Pre-Technical Studies
            </div>

            <div className="subject-card">
              Agriculture & Nutrition
            </div>

            <div className="subject-card">
              Creative Arts & Sports
            </div>

            <div className="subject-card">
              Computer Studies
            </div>

          </div>

        </div>

      </section>

      {/* DEVELOPMENT */}

      <section className="development-section">

        <div className="container">

          <div className="section-header">

            <h2>Holistic Development</h2>

          </div>

          <div className="development-grid">

            <div className="development-card">
              <Users size={42} />
              <h4>Leadership</h4>
              <p>
                Learners develop responsibility through prefectship,
                clubs and mentoring programmes.
              </p>
            </div>

            <div className="development-card">
              <Microscope size={42} />
              <h4>Practical Learning</h4>
              <p>
                Hands-on projects encourage creativity,
                research and innovation.
              </p>
            </div>

            <div className="development-card">
              <Target size={42} />
              <h4>Career Guidance</h4>
              <p>
                Learners begin exploring interests and future
                career pathways.
              </p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default JuniorSecondary;