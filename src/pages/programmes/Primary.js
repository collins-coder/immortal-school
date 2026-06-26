import React from "react";
import "../../styles/primary.css";

import {
  GraduationCap,
  BookOpen,
  School,
  Users,
  Trophy,
  Laptop,
  CheckCircle2,
  HeartHandshake
} from "lucide-react";

function Primary() {
  return (
    <>
      {/* HEADER */}

      <section className="primary-header">

        <div className="container">

          <span className="page-tag">
            PRIMARY SCHOOL
          </span>

          <h1>
            Primary Education Programme
          </h1>

          <p>
            Our Primary School provides learners with a
            strong academic foundation while nurturing
            creativity, discipline, confidence and
            lifelong learning skills through the
            Competency Based Curriculum (CBC).
          </p>

        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="primary-intro">

        <div className="container">

          <div className="section-title">

            <span>ABOUT THE PROGRAMME</span>

            <h2>
              Building Strong Foundations
            </h2>

          </div>

          <div className="intro-card">

            <p>
              The Primary School programme focuses on
              holistic child development by combining
              academic excellence, character formation,
              creativity and practical learning. Learners
              are equipped with knowledge, skills and
              values that prepare them for Junior School
              and future success.
            </p>

          </div>

        </div>

      </section>

      {/* SUBJECTS */}

      <section className="subjects-section">

        <div className="container">

          <div className="section-title">

            <span>LEARNING AREAS</span>

            <h2>
              Subjects Offered
            </h2>

          </div>

          <div className="subjects-grid">

            <div className="subject-card">
              <BookOpen size={40}/>
              <h4>English</h4>
            </div>

            <div className="subject-card">
              <BookOpen size={40}/>
              <h4>Kiswahili</h4>
            </div>

            <div className="subject-card">
              <GraduationCap size={40}/>
              <h4>Mathematics</h4>
            </div>

            <div className="subject-card">
              <School size={40}/>
              <h4>Science & Technology</h4>
            </div>

            <div className="subject-card">
              <Laptop size={40}/>
              <h4>ICT Integration</h4>
            </div>

            <div className="subject-card">
              <HeartHandshake size={40}/>
              <h4>Creative Arts</h4>
            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features-section">

        <div className="container">

          <div className="section-title">

            <span>WHY CHOOSE US</span>

            <h2>
              What Learners Benefit From
            </h2>

          </div>

          <div className="features-grid">

            <div className="feature-box">

              <CheckCircle2 size={35}/>

              <h4>Qualified Teachers</h4>

              <p>
                Experienced educators committed to learner
                success.
              </p>

            </div>

            <div className="feature-box">

              <Users size={35}/>

              <h4>Small Class Sizes</h4>

              <p>
                Personalized attention for every learner.
              </p>

            </div>

            <div className="feature-box">

              <Laptop size={35}/>

              <h4>Modern Learning</h4>

              <p>
                Technology integrated into classroom
                learning.
              </p>

            </div>

            <div className="feature-box">

              <Trophy size={35}/>

              <h4>Talent Development</h4>

              <p>
                Sports, music, clubs and leadership
                programmes.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* OBJECTIVES */}

      <section className="objectives-section">

        <div className="container">

          <div className="section-title">

            <span>OUR OBJECTIVES</span>

            <h2>
              Primary School Goals
            </h2>

          </div>

          <div className="objectives-card">

            <ul>

              <li>
                Provide quality Competency Based Education.
              </li>

              <li>
                Develop literacy and numeracy skills.
              </li>

              <li>
                Promote discipline and good character.
              </li>

              <li>
                Encourage innovation and creativity.
              </li>

              <li>
                Build confidence and leadership skills.
              </li>

              <li>
                Prepare learners for Junior School.
              </li>

            </ul>

          </div>

        </div>

      </section>

    </>
  );
}

export default Primary;