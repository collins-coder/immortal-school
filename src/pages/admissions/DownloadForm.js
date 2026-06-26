import React from "react";
import "../../styles/downloadform.css";

import {
  Download,
  FileText,
  CheckCircle,
  ClipboardCheck,
  ShieldCheck
} from "lucide-react";

function DownloadForm() {
  return (
    <>
      {/* HERO */}

      <section className="download-hero">

        <div className="container">

          <span className="page-badge">
            ADMISSION FORM
          </span>

          <h1>
            Download Student Admission Form
          </h1>

          <p>
            Download the official Immortal School Admission
            Form, complete all the required sections and
            submit it physically together with the required
            supporting documents.
          </p>

          <a
            href="/documents/immortal-school-admission-form.pdf"
            download
            className="download-btn"
          >
            <Download size={20}/>
            Download Admission Form
          </a>

        </div>

      </section>

      {/* FORM CONTENT */}

      <section className="form-info">

        <div className="container">

          <div className="section-heading">

            <span>APPLICATION FORM CONTENTS</span>

            <h2>
              The Admission Form Contains
            </h2>

          </div>

          <div className="content-grid">

            <div className="content-card">
              <FileText size={45}/>
              <h4>Learner Information</h4>

              <ul>
                <li>Full Name</li>
                <li>Date of Birth</li>
                <li>Gender</li>
                <li>Birth Certificate No.</li>
                <li>Nationality</li>
                <li>Religion</li>
                <li>Home Address</li>
                <li>Previous School</li>
                <li>Class Applying For</li>
                <li>Passport Photo Space</li>
              </ul>

            </div>

            <div className="content-card">
              <ClipboardCheck size={45}/>
              <h4>Parent / Guardian Details</h4>

              <ul>
                <li>Father's Name</li>
                <li>Mother's Name</li>
                <li>Guardian Details</li>
                <li>Occupation</li>
                <li>Phone Number</li>
                <li>Email Address</li>
                <li>Postal Address</li>
                <li>Emergency Contact</li>
              </ul>

            </div>

            <div className="content-card">
              <ShieldCheck size={45}/>
              <h4>Medical & Office Use</h4>

              <ul>
                <li>Medical Conditions</li>
                <li>Allergies</li>
                <li>Special Needs</li>
                <li>Parent Declaration</li>
                <li>Student Declaration</li>
                <li>Office Verification</li>
                <li>Admission Approval</li>
                <li>School Stamp</li>
              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* CHECKLIST */}

      <section className="checklist-section">

        <div className="container">

          <div className="section-heading">

            <span>REQUIRED ATTACHMENTS</span>

            <h2>
              Documents To Attach
            </h2>

          </div>

          <div className="checklist">

            <div><CheckCircle size={20}/> Completed Admission Form</div>
            <div><CheckCircle size={20}/> Copy of Birth Certificate</div>
            <div><CheckCircle size={20}/> Two Passport Size Photographs</div>
            <div><CheckCircle size={20}/> Previous School Report Form</div>
            <div><CheckCircle size={20}/> Transfer Letter (If Applicable)</div>
            <div><CheckCircle size={20}/> Parent/Guardian National ID Copy</div>
            <div><CheckCircle size={20}/> Assessment Results (Where Applicable)</div>
            <div><CheckCircle size={20}/> Fee Deposit Slip (After Approval)</div>

          </div>

        </div>

      </section>

      {/* GUIDELINES */}

      <section className="guidelines-section">

        <div className="container">

          <div className="guidelines-box">

            <h2>
              Admission Guidelines
            </h2>

            <ol>

              <li>Complete every section of the application form.</li>

              <li>Write clearly using BLOCK LETTERS.</li>

              <li>Attach all the required supporting documents.</li>

              <li>Present original documents for verification.</li>

              <li>Incomplete applications will not be processed.</li>

              <li>Submission of the form does not guarantee admission.</li>

              <li>Admission depends on available vacancies.</li>

              <li>Successful applicants will be contacted by the school.</li>

            </ol>

          </div>

        </div>

      </section>

      {/* DOWNLOAD AGAIN */}

      <section className="download-bottom">

        <div className="container">

          <h2>
            Ready To Apply?
          </h2>

          <p>
            Download the admission form, complete it and
            submit it together with the required documents.
          </p>

          <a
            href="/documents/immortal-school-admission-form.pdf"
            download
            className="download-btn"
          >
            <Download size={20}/>
            Download Admission Form
          </a>

        </div>

      </section>

    </>
  );
}

export default DownloadForm;