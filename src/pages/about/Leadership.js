import React from "react";
import "../../styles/leadership.css";

import {
  Users,
  Briefcase,
  ShieldCheck,
  GraduationCap,
  UserRound,
  BookOpen,
  Star,
  Award,
  HeartHandshake,
  BadgeCheck
} from "lucide-react";

function Leadership() {
  return (
    <>
      {/* HERO */}

      <section className="leadership-hero">

        <div className="container">

          <span className="hero-tag">
            LEADERSHIP
          </span>

          <h1>
            School Leadership
          </h1>

          <p>
            Our leadership team is committed to providing
            quality education, strategic direction and a
            supportive environment where every learner
            succeeds.
          </p>

        </div>

      </section>

      {/* INTRO */}

      <section className="leadership-intro">

        <div className="container">

          <div className="section-title">

            <span>OUR COMMITMENT</span>

            <h2>
              Leading With Vision. Serving With Purpose.
            </h2>

            <p>
              We believe that strong leadership creates a
              thriving school community built on excellence,
              integrity, innovation and accountability.
            </p>

          </div>

        </div>

      </section>

      {/* BOARD */}

      <section className="leadership-section">

        <div className="container">

          <div className="leadership-heading">

            <Users size={40} />

            <div>

              <h2>Board Of Management</h2>

              <p>
                Provides strategic leadership and ensures
                effective governance of the school.
              </p>

            </div>

          </div>

          <div className="leadership-grid">

            <div className="leader-card">

              <Briefcase size={38} />

              <h4>Policy & Governance</h4>

              <p>
                Ensures compliance with educational policies
                and strategic direction.
              </p>

            </div>

            <div className="leader-card">

              <ShieldCheck size={38} />

              <h4>Resource Management</h4>

              <p>
                Oversees finances, infrastructure and school
                development.
              </p>

            </div>

            <div className="leader-card">

              <HeartHandshake size={38} />

              <h4>Community Partnership</h4>

              <p>
                Strengthens collaboration between parents,
                staff and stakeholders.
              </p>

            </div>

            <div className="leader-card">

              <Award size={38} />

              <h4>Strategic Planning</h4>

              <p>
                Guides long-term academic growth and
                institutional excellence.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* PRINCIPAL */}

      <section className="leadership-section light">

        <div className="container">

          <div className="leadership-heading">

            <UserRound size={40} />

            <div>

              <h2>Principal</h2>

              <p>
                Provides academic leadership and oversees the
                daily management of the school.
              </p>

            </div>

          </div>

          <div className="principal-box">

            <div>

              <ul>

                <li>
                  <BadgeCheck size={18}/>
                  Leads with integrity and professionalism
                </li>

                <li>
                  <BadgeCheck size={18}/>
                  Promotes academic excellence
                </li>

                <li>
                  <BadgeCheck size={18}/>
                  Supports learners and staff
                </li>

                <li>
                  <BadgeCheck size={18}/>
                  Builds partnerships with parents
                </li>

              </ul>

            </div>

            <blockquote>

              "Our mission is to nurture every learner's
              potential and prepare them to become
              responsible, confident and successful
              future leaders."

            </blockquote>

          </div>

        </div>

      </section>

      {/* TEACHERS */}

      <section className="leadership-section">

        <div className="container">

          <div className="leadership-heading">

            <BookOpen size={40}/>

            <div>

              <h2>Teachers</h2>

              <p>
                Passionate educators committed to inspiring
                every learner.
              </p>

            </div>

          </div>

          <div className="leadership-grid">

            <div className="leader-card">
              <GraduationCap size={36}/>
              <h4>Qualified</h4>
              <p>
                Professionally trained educators.
              </p>
            </div>

            <div className="leader-card">
              <HeartHandshake size={36}/>
              <h4>Dedicated</h4>
              <p>
                Committed to every learner's success.
              </p>
            </div>

            <div className="leader-card">
              <Star size={36}/>
              <h4>Innovative</h4>
              <p>
                Modern teaching methods and ICT integration.
              </p>
            </div>

            <div className="leader-card">
              <Users size={36}/>
              <h4>Supportive</h4>
              <p>
                Mentoring learners academically and socially.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* STUDENT LEADERS */}

      <section className="leadership-section light">

        <div className="container">

          <div className="leadership-heading">

            <Star size={40}/>

            <div>

              <h2>Student Leaders</h2>

              <p>
                Empowering learners to lead with confidence,
                responsibility and integrity.
              </p>

            </div>

          </div>

          <div className="leadership-grid">

            <div className="leader-card">

              <Users size={36}/>

              <h4>Prefects</h4>

              <p>
                Maintain discipline and represent learners.
              </p>

            </div>

            <div className="leader-card">

              <UserRound size={36}/>

              <h4>Class Representatives</h4>

              <p>
                Voice learner concerns and encourage teamwork.
              </p>

            </div>

            <div className="leader-card">

              <Award size={36}/>

              <h4>Club Captains</h4>

              <p>
                Lead clubs, sports and school activities.
              </p>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Leadership;