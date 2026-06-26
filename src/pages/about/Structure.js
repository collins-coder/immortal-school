import React from "react";
import "../../styles/structure.css";

import {
  Building2,
  Users,
  UserCog,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Trophy,
  BriefcaseBusiness
} from "lucide-react";

function Structure() {
  return (
    <>
      {/* HEADER */}

      <section className="structure-header">

        <div className="container">

          <span className="page-tag">
            SCHOOL ORGANIZATION
          </span>

          <h1>
            School Structure
          </h1>

          <p>
            Immortal School operates under a well-defined
            organizational structure that promotes effective
            leadership, accountability and quality education.
            Every department works together to provide an
            excellent learning environment.
          </p>

        </div>

      </section>

      {/* ORGANIZATIONAL STRUCTURE */}

      <section className="structure-section">

        <div className="container">

          <div className="section-title">

            <span>ORGANIZATION</span>

            <h2>
              Administrative Structure
            </h2>

          </div>

          <div className="structure-tree">

            <div className="structure-box top">
              <Building2 size={35}/>
              <h3>Board of Management</h3>
              <p>
                Provides policy direction, governance and
                strategic leadership for the school.
              </p>
            </div>

            <div className="structure-box">
              <UserCog size={35}/>
              <h3>Principal</h3>
              <p>
                Oversees academic, financial and
                administrative operations of the school.
              </p>
            </div>

            <div className="structure-box">
              <BriefcaseBusiness size={35}/>
              <h3>Deputy Principal</h3>
              <p>
                Coordinates curriculum implementation,
                discipline and daily school operations.
              </p>
            </div>

            <div className="structure-box">
              <BookOpen size={35}/>
              <h3>Heads of Departments</h3>
              <p>
                Coordinate subject departments, supervise
                teachers and monitor curriculum delivery.
              </p>
            </div>

            <div className="structure-box">
              <GraduationCap size={35}/>
              <h3>Teachers</h3>
              <p>
                Deliver quality teaching, mentorship and
                learner assessment.
              </p>
            </div>

            <div className="structure-box">
              <Users size={35}/>
              <h3>Student Council</h3>
              <p>
                Represents learners, promotes discipline,
                leadership and student participation.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* DEPARTMENTS */}

      <section className="departments-section">

        <div className="container">

          <div className="section-title">

            <span>DEPARTMENTS</span>

            <h2>
              Key School Departments
            </h2>

          </div>

          <div className="department-grid">

            <div className="department-card">

              <GraduationCap size={42}/>

              <h4>
                Academics
              </h4>

              <p>
                Curriculum implementation, examinations,
                learner progress and instructional quality.
              </p>

            </div>

            <div className="department-card">

              <ShieldCheck size={42}/>

              <h4>
                Guidance & Discipline
              </h4>

              <p>
                Promotes learner welfare, counselling,
                discipline and moral development.
              </p>

            </div>

            <div className="department-card">

              <BookOpen size={42}/>

              <h4>
                ICT Department
              </h4>

              <p>
                Integrates technology into teaching,
                learning and digital literacy.
              </p>

            </div>

            <div className="department-card">

              <Trophy size={42}/>

              <h4>
                Co-Curricular
              </h4>

              <p>
                Sports, clubs, music, drama and talent
                development programmes.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* RESPONSIBILITIES */}

      <section className="responsibility-section">

        <div className="container">

          <div className="section-title">

            <span>HOW WE WORK</span>

            <h2>
              Responsibilities Within The School
            </h2>

          </div>

          <div className="responsibility-grid">

            <div className="responsibility-item">

              <h4>
                Board of Management
              </h4>

              <ul>
                <li>Policy formulation</li>
                <li>Strategic planning</li>
                <li>Financial oversight</li>
                <li>School governance</li>
              </ul>

            </div>

            <div className="responsibility-item">

              <h4>
                Administration
              </h4>

              <ul>
                <li>Daily school management</li>
                <li>Staff supervision</li>
                <li>Academic leadership</li>
                <li>Parent engagement</li>
              </ul>

            </div>

            <div className="responsibility-item">

              <h4>
                Teachers
              </h4>

              <ul>
                <li>Teaching & assessment</li>
                <li>Mentorship</li>
                <li>Class management</li>
                <li>Learner development</li>
              </ul>

            </div>

            <div className="responsibility-item">

              <h4>
                Student Leaders
              </h4>

              <ul>
                <li>Represent learners</li>
                <li>Promote discipline</li>
                <li>Support school activities</li>
                <li>Encourage teamwork</li>
              </ul>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Structure;