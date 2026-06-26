import React from "react";
import "../../styles/activities.css";

import {
  Trophy,
  Music,
  Drama,
  Dumbbell,
  Users,
  HeartHandshake,
  Flag,
  Award
} from "lucide-react";

function Activities() {
  return (
    <>
      {/* HEADER */}

      <section className="activities-header">

        <div className="container">

          <span className="page-tag">
            CO-CURRICULAR PROGRAMME
          </span>

          <h1>
            Student Activities
          </h1>

          <p>
            At Immortal School, education extends beyond the
            classroom. We encourage every learner to discover
            their talents, build confidence and develop
            leadership skills through a wide range of
            co-curricular activities.
          </p>

        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="activities-section">

        <div className="container">

          <div className="section-title">

            <span>WHY ACTIVITIES MATTER</span>

            <h2>
              Developing Well-Rounded Learners
            </h2>

          </div>

          <div className="intro-card">

            <p>
              Our co-curricular programme complements classroom
              learning by helping students develop teamwork,
              communication, creativity, discipline and
              leadership skills. Every learner is encouraged to
              participate according to their interests and
              abilities.
            </p>

          </div>

        </div>

      </section>

      {/* ACTIVITIES */}

      <section className="activities-grid-section">

        <div className="container">

          <div className="section-title">

            <span>OUR PROGRAMMES</span>

            <h2>
              Activities Offered
            </h2>

          </div>

          <div className="activities-grid">

            <div className="activity-card">
              <Trophy size={45}/>
              <h4>Sports</h4>
              <p>
                Football, volleyball, athletics, basketball,
                netball and indoor games.
              </p>
            </div>

            <div className="activity-card">
              <Music size={45}/>
              <h4>Music & Choir</h4>
              <p>
                Vocal training, instruments, cultural music
                festivals and performances.
              </p>
            </div>

            <div className="activity-card">
              <Drama size={45}/>
              <h4>Drama & Arts</h4>
              <p>
                Drama festivals, public speaking, poetry and
                creative arts.
              </p>
            </div>

            <div className="activity-card">
              <Users size={45}/>
              <h4>School Clubs</h4>
              <p>
                Debate Club, Wildlife Club, Journalism,
                Science and Environment Clubs.
              </p>
            </div>

            <div className="activity-card">
              <Flag size={45}/>
              <h4>Leadership</h4>
              <p>
                Student council, prefect body and mentorship
                programmes.
              </p>
            </div>

            <div className="activity-card">
              <HeartHandshake size={45}/>
              <h4>Community Service</h4>
              <p>
                Outreach programmes, environmental activities
                and charity events.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* BENEFITS */}

      <section className="benefits-section">

        <div className="container">

          <div className="section-title">

            <span>BENEFITS</span>

            <h2>
              Skills Learners Develop
            </h2>

          </div>

          <div className="benefits-grid">

            <div className="benefit-box">
              <Award size={36}/>
              <h4>Leadership</h4>
              <p>
                Learners gain confidence and decision-making
                skills.
              </p>
            </div>

            <div className="benefit-box">
              <Users size={36}/>
              <h4>Teamwork</h4>
              <p>
                Working together towards common goals and
                respecting others.
              </p>
            </div>

            <div className="benefit-box">
              <Dumbbell size={36}/>
              <h4>Fitness</h4>
              <p>
                Promoting healthy lifestyles through sports
                and physical activities.
              </p>
            </div>

            <div className="benefit-box">
              <Music size={36}/>
              <h4>Creativity</h4>
              <p>
                Encouraging innovation, self-expression and
                artistic talent.
              </p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Activities;