import React from "react";
import "../../styles/overview.css";
import {
  MapPin,
  CalendarDays,
  GraduationCap,
  School,
  BookOpen,
  Trophy,
  ShieldCheck,
  Users,
  Target,
  HeartHandshake
} from "lucide-react";

function Overview() {
  return (
    <>
      {/* PAGE HEADER */}

      <section className="overview-header">

        <div className="container">

          <span className="page-tag">
            ABOUT OUR SCHOOL
          </span>

          <h1>
            School Overview
          </h1>

          <p>
            Immortal School is committed to providing a
            holistic education that nurtures academic
            excellence, discipline, innovation and strong
            moral values. We strive to prepare learners
            for success in an ever-changing world.
          </p>

        </div>

      </section>

      {/* HISTORY */}

      <section className="overview-section">

        <div className="container">

          <div className="section-title">

            <span>OUR HISTORY</span>

            <h2>
              Brief History Of The School
            </h2>

          </div>

          <div className="history-card">

            <p>
              Immortal School was established in
              <strong> 2012 </strong>
              with a vision of providing quality,
              affordable and holistic education to
              learners within the community.
            </p>

            <p>
              Since its establishment, the school has
              grown steadily by embracing academic
              excellence, discipline, innovation and
              character development while creating a
              safe and supportive learning environment
              for every learner.
            </p>

            <p>
              Today, Immortal School continues to
              provide Competency Based Curriculum (CBC)
              education and equips learners with
              knowledge, practical skills and values
              necessary for future success.
            </p>

          </div>

        </div>

      </section>

      {/* SCHOOL PROFILE */}

      <section className="profile-section">

        <div className="container">

          <div className="section-title">

            <span>SCHOOL PROFILE</span>

            <h2>
              Basic Information
            </h2>

          </div>

          <div className="profile-grid">

            <div className="profile-item">
              <School size={28} />
              <div>
                <h5>School Name</h5>
                <p>Immortal School</p>
              </div>
            </div>

            <div className="profile-item">
              <CalendarDays size={28} />
              <div>
                <h5>Year Established</h5>
                <p>2010</p>
              </div>
            </div>

            <div className="profile-item">
              <MapPin size={28} />
              <div>
                <h5>Location</h5>
                <p>Nairobi, Kenya</p>
              </div>
            </div>

            <div className="profile-item">
              <GraduationCap size={28} />
              <div>
                <h5>Curriculum</h5>
                <p>Competency Based Curriculum (CBC)</p>
              </div>
            </div>

            <div className="profile-item">
              <Users size={28} />
              <div>
                <h5>School Type</h5>
                <p>Private Mixed Day School</p>
              </div>
            </div>

            <div className="profile-item">
              <BookOpen size={28} />
              <div>
                <h5>Levels Offered</h5>
                <p>O-Level</p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* MISSION VISION */}

      <section className="identity-section">

        <div className="container">

          <div className="identity-grid">

            <div className="identity-card">

              <Target size={45} />

              <h3>
                Our Mission
              </h3>

              <p>
                To provide quality education that
                nurtures academic excellence,
                discipline, innovation and responsible
                citizenship.
              </p>

            </div>

            <div className="identity-card">

              <Trophy size={45} />

              <h3>
                Our Vision
              </h3>

              <p>
                To become a leading centre of learning
                recognized for producing competent,
                confident and morally upright learners.
              </p>

            </div>

            <div className="identity-card">

              <HeartHandshake size={45} />

              <h3>
                Our Motto
              </h3>

              <p>
                Knowledge • Discipline • Excellence
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FACILITIES */}

      <section className="facilities-section">

        <div className="container">

          <div className="section-title">

            <span>OUR FACILITIES</span>

            <h2>
              A Conducive Learning Environment
            </h2>

          </div>

          <div className="facility-grid">

            <div className="facility-card">
              <BookOpen size={38}/>
              <h4>Library</h4>
              <p>
                Well stocked library promoting reading
                culture and research.
              </p>
            </div>

            <div className="facility-card">
              <GraduationCap size={38}/>
              <h4>ICT Laboratory</h4>
              <p>
                Modern computers supporting digital
                learning.
              </p>
            </div>

            <div className="facility-card">
              <ShieldCheck size={38}/>
              <h4>Safe Environment</h4>
              <p>
                Secure school compound with learner
                welfare as our priority.
              </p>
            </div>

            <div className="facility-card">
              <Trophy size={38}/>
              <h4>Sports</h4>
              <p>
                Learners participate in games, clubs
                and talent development.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="overview-stats">

        <div className="container">

          <div className="stats-grid">

            <div className="stat-box">
              <h2>500+</h2>
              <p>Learners</p>
            </div>

            <div className="stat-box">
              <h2>30+</h2>
              <p>Teachers</p>
            </div>

            <div className="stat-box">
              <h2>13+</h2>
              <p>Years Of Excellence</p>
            </div>

            <div className="stat-box">
              <h2>100%</h2>
              <p>Commitment</p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Overview;