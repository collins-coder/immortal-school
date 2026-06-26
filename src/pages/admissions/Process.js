import React from "react";
import "../../styles/process.css";

import {
  FileText,
  ClipboardCheck,
  FileCheck,
  CreditCard,
  CheckCircle2
} from "lucide-react";

function Process() {
  return (
    <>
      {/* HERO */}

      <section className="process-hero">

        <div className="container">

          <span className="page-badge">
            ADMISSIONS
          </span>

          <h1>
            Admission Process
          </h1>

          <p>
            We strive to make the admission process simple,
            transparent and convenient for every parent and
            guardian. Follow the steps below to enroll your
            child at Immortal School.
          </p>

        </div>

      </section>

      {/* STEPS */}

      <section className="process-section">

        <div className="container">

          <div className="section-header">

            <h2>
              How To Apply
            </h2>

            <p>
              Complete each step below to secure admission.
            </p>

          </div>

          <div className="process-grid">

            <div className="process-card">

              <FileText size={42} />

              <h4>Step 1</h4>

              <h3>Collect Application Form</h3>

              <p>
                Obtain the admission form from the school
                office or download it from the website.
              </p>

            </div>

            <div className="process-card">

              <ClipboardCheck size={42} />

              <h4>Step 2</h4>

              <h3>Complete The Form</h3>

              <p>
                Fill in all required learner and parent
                information accurately.
              </p>

            </div>

            <div className="process-card">

              <FileCheck size={42} />

              <h4>Step 3</h4>

              <h3>Submit Documents</h3>

              <p>
                Attach birth certificate, previous school
                reports, passport photos and any other
                required documents.
              </p>

            </div>

            <div className="process-card">

              <CreditCard size={42} />

              <h4>Step 4</h4>

              <h3>Admission Confirmation</h3>

              <p>
                Once approved, complete the registration and
                fee payment process to secure your child's
                place.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* REQUIREMENTS */}

      <section className="requirements-section">

        <div className="container">

          <div className="section-header">

            <h2>
              Required Documents
            </h2>

          </div>

          <div className="requirements-grid">

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Birth Certificate Copy
            </div>

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Previous School Report Forms
            </div>

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Passport Size Photographs
            </div>

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Parent/Guardian Identification
            </div>

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Filled Admission Form
            </div>

            <div className="requirement-item">
              <CheckCircle2 size={22} />
              Transfer Letter (Where Applicable)
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Process;