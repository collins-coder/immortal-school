import React from "react";
import "../styles/news.css";


function News() {
  return (
    <>
      {/* HERO */}

      <section className="news-hero">

        <div className="container">

          <span className="page-badge">
            SCHOOL NEWS
          </span>

          <h1>
            Latest News & Updates
          </h1>

          <p>
            Stay informed with announcements, events,
            academic updates, and achievements from our school community.
          </p>

        </div>

      </section>

      {/* NEWS GRID */}

      <section className="news-section">

        <div className="container">

          <div className="section-header">

            <h2>
              Recent Updates
            </h2>

            <p>
              Important happenings and highlights from school life.
            </p>

          </div>

          <div className="news-grid">

            <div className="news-card">
              <span className="news-tag">Exams</span>
              <h4>Mid-Term Examinations Released</h4>
              <p>
                Students are advised to check the official timetable and prepare adequately for upcoming assessments.
              </p>
            </div>

            <div className="news-card">
              <span className="news-tag">Achievements</span>
              <h4>Science Fair Winners Announced</h4>
              <p>
                Our students excelled in innovation projects focusing on renewable energy solutions.
              </p>
            </div>

            <div className="news-card">
              <span className="news-tag">Facilities</span>
              <h4>New Computer Lab Opened</h4>
              <p>
                The school has launched a modern ICT lab to enhance digital learning.
              </p>
            </div>

            <div className="news-card">
              <span className="news-tag">Sports</span>
              <h4>Annual Sports Day Highlights</h4>
              <p>
                Record-breaking performances were witnessed during this year’s sports competition.
              </p>
            </div>

            <div className="news-card">
              <span className="news-tag">Admissions</span>
              <h4>New Student Intake Ongoing</h4>
              <p>
                Applications are still open for new learners joining next term.
              </p>
            </div>

            <div className="news-card">
              <span className="news-tag">Academics</span>
              <h4>Term Opening Announcement</h4>
              <p>
                The school has officially opened for the new academic term with orientation activities.
              </p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default News;