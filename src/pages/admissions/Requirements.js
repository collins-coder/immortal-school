import React from "react";
import "../../styles/requirements.css";

import {
  FileText,
  BadgeCheck,
  Camera,
  UserCheck,
  ClipboardList,
  ShieldCheck
} from "lucide-react";

function Requirements() {
  return (
    <>
      {/* HERO */}

      <section className="requirements-hero">

        <div className="container">

          <span className="page-badge">
            ADMISSIONS
          </span>

          <h1>
            Admission Requirements
          </h1>

          <p>
            Before admission, parents and guardians should
            ensure that all required documents are available
            for smooth processing and registration.
          </p>

        </div>

      </section>

      {/* DOCUMENTS */}

      <section className="documents-section">

        <div className="container">

          <div className="section-header">

            <h2>
              Required Documents
            </h2>

            <p>
              Submit the following documents during the
              admission process.
            </p>

          </div>

          <div className="requirements-grid">

            <div className="requirement-card">
              <FileText size={42}/>
              <h4>Application Form</h4>
              <p>
                Fully completed and signed admission form.
              </p>
            </div>

            <div className="requirement-card">
              <BadgeCheck size={42}/>
              <h4>Birth Certificate</h4>
              <p>
                Copy of the learner's birth certificate.
              </p>
            </div>

            <div className="requirement-card">
              <ClipboardList size={42}/>
              <h4>Academic Reports</h4>
              <p>
                Previous school report forms or assessment
                records.
              </p>
            </div>

            <div className="requirement-card">
              <Camera size={42}/>
              <h4>Passport Photos</h4>
              <p>
                Recent passport-size photographs of the
                learner.
              </p>
            </div>

            <div className="requirement-card">
              <UserCheck size={42}/>
              <h4>Parent Identification</h4>
              <p>
                Copy of Parent/Guardian National ID or
                Passport.
              </p>
            </div>

            <div className="requirement-card">
              <ShieldCheck size={42}/>
              <h4>Transfer Letter</h4>
              <p>
                Required only for learners transferring
                from another school.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* IMPORTANT */}

      <section className="important-section">

        <div className="container">

          <div className="important-box">

            <h2>
              Important Information
            </h2>

            <ul>

              <li>
                Original documents should be presented for
                verification during admission.
              </li>

              <li>
                Incomplete applications may delay the
                admission process.
              </li>

              <li>
                Admission is confirmed after successful
                document verification and fee payment.
              </li>

              <li>
                Parents are encouraged to apply early since
                available spaces are limited.
              </li>

            </ul>

          </div>

        </div>

      </section>

    </>
  );
}

export default Requirements;