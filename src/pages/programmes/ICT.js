import React from "react";
import "../../styles/ict.css";

import {
  Monitor,
  Laptop,
  Globe,
  ShieldCheck,
  Cpu,
  Lightbulb
} from "lucide-react";

function ICT() {
  return (
    <>
      {/* HERO */}

      <section className="ict-hero">

        <div className="container">

          <span className="page-badge">
            ICT PROGRAMME
          </span>

          <h1>
            Empowering Learners Through Technology
          </h1>

          <p>
            At Immortal School, technology is integrated into
            learning to equip students with practical digital
            skills, creativity and problem-solving abilities
            needed in today's world.
          </p>

        </div>

      </section>

      {/* INTRO */}

      <section className="ict-intro">

        <div className="container">

          <div className="section-header">

            <h2>About Our ICT Programme</h2>

            <p>
              Our ICT Programme introduces learners to modern
              technology through practical lessons, computer
              applications and responsible digital citizenship.
              Students develop confidence using technology both
              inside and outside the classroom.
            </p>

          </div>

          <div className="ict-grid">

            <div className="ict-card">
              <Laptop size={42} />
              <h4>Computer Literacy</h4>
              <p>
                Basic computer operations, typing skills and
                productivity software.
              </p>
            </div>

            <div className="ict-card">
              <Globe size={42} />
              <h4>Internet Research</h4>
              <p>
                Safe browsing, online research and digital
                communication skills.
              </p>
            </div>

            <div className="ict-card">
              <ShieldCheck size={42} />
              <h4>Online Safety</h4>
              <p>
                Responsible technology use and cyber safety
                awareness.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FACILITIES */}

      <section className="facilities-section">

        <div className="container">

          <div className="section-header">

            <h2>ICT Facilities</h2>

          </div>

          <div className="facility-grid">

            <div className="facility-item">
              <Monitor size={35} />
              Modern Computer Laboratory
            </div>

            <div className="facility-item">
              <Laptop size={35} />
              High-Speed Internet Access
            </div>

            <div className="facility-item">
              <Cpu size={35} />
              Multimedia Learning Resources
            </div>

            <div className="facility-item">
              <ShieldCheck size={35} />
              Secure Learning Environment
            </div>

          </div>

        </div>

      </section>

      {/* SKILLS */}

      <section className="skills-section">

        <div className="container">

          <div className="section-header">

            <h2>Skills Learners Develop</h2>

          </div>

          <div className="skills-grid">

            <div className="skill-card">
              <Lightbulb size={42} />
              <h4>Critical Thinking</h4>
              <p>
                Solving real-life challenges using technology.
              </p>
            </div>

            <div className="skill-card">
              <Cpu size={42} />
              <h4>Digital Skills</h4>
              <p>
                Competence in computer applications and digital
                tools.
              </p>
            </div>

            <div className="skill-card">
              <Globe size={42} />
              <h4>Innovation</h4>
              <p>
                Encouraging creativity through technology-based
                projects.
              </p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default ICT;