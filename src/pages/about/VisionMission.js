import React from "react";
import "../../styles/visionmission.css";

import {
  Eye,
  Target,
  ShieldCheck,
  HeartHandshake,
  Lightbulb,
  Trophy
} from "lucide-react";

function VisionMission() {
  return (
    <>
      {/* HEADER */}

      <section className="vm-header">

        <div className="container">

          <span className="vm-tag">
            OUR IDENTITY
          </span>

          <h1>
            Vision, Mission & Core Values
          </h1>

          <p>
            Our vision, mission and values guide every
            decision we make and inspire our learners to
            pursue excellence while becoming responsible
            citizens of tomorrow.
          </p>

        </div>

      </section>

      {/* VISION & MISSION */}

      <section className="vm-section">

        <div className="container">

          <div className="vm-grid">

            <div className="vm-card">

              <div className="vm-icon">
                <Eye size={40}/>
              </div>

              <h2>Our Vision</h2>

              <p>
                To be a leading centre of academic
                excellence that nurtures innovative,
                responsible and globally competitive
                learners equipped with knowledge,
                integrity and life skills.
              </p>

            </div>

            <div className="vm-card">

              <div className="vm-icon">
                <Target size={40}/>
              </div>

              <h2>Our Mission</h2>

              <p>
                To provide quality learner-centred
                education through professionalism,
                discipline, innovation and modern
                teaching practices that develop the
                whole child.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CORE VALUES */}

      <section className="values-wrapper">

        <div className="container">

          <div className="vm-heading">

            <span>CORE VALUES</span>

            <h2>
              Principles That Define Us
            </h2>

          </div>

          <div className="values-grid">

            <div className="value-box">

              <ShieldCheck size={40}/>

              <h4>Integrity</h4>

              <p>
                We uphold honesty, transparency and
                accountability in everything we do.
              </p>

            </div>

            <div className="value-box">

              <Trophy size={40}/>

              <h4>Excellence</h4>

              <p>
                We strive for the highest standards
                in academics and personal growth.
              </p>

            </div>

            <div className="value-box">

              <HeartHandshake size={40}/>

              <h4>Respect</h4>

              <p>
                We value diversity, teamwork and
                mutual respect among learners,
                parents and staff.
              </p>

            </div>

            <div className="value-box">

              <Lightbulb size={40}/>

              <h4>Innovation</h4>

              <p>
                We encourage creativity, critical
                thinking and technology-driven
                learning.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* SCHOOL MOTTO */}

      <section className="motto-section">

        <div className="container">

          <div className="motto-card">

            <span>OUR MOTTO</span>

            <h2>
              "Knowledge • Discipline • Excellence"
            </h2>

            <p>
              Every learner is encouraged to acquire
              knowledge, practice discipline and
              pursue excellence in academics,
              leadership and life.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default VisionMission;