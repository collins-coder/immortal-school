import React from "react";
import "../../styles/fees.css";

import {
  CreditCard,
  Wallet,
  Landmark,
  CircleDollarSign
} from "lucide-react";

function Fees() {
  return (
    <>
      {/* HERO */}

      <section className="fees-hero">

        <div className="container">

          <span className="page-badge">
            SCHOOL FEES
          </span>

          <h1>
            Fee Structure
          </h1>

          <p>
            Immortal School provides an affordable and
            transparent fee structure. Parents are advised
            to obtain the latest official fee schedule from
            the admissions office before making payments.
          </p>

        </div>

      </section>

      {/* FEE TABLE */}

      <section className="fees-section">

        <div className="container">

          <div className="section-header">

            <h2>
              School Fee Categories
            </h2>

            <p>
              The figures below are placeholders. Replace
              them with your official school fees.
            </p>

          </div>

          <div className="fees-table">

            <div className="table-header">

              <div>Programme</div>
              <div>Tuition</div>
              <div>Other Charges</div>
              <div>Total</div>

            </div>

            <div className="table-row">
              <div>Pre-Primary</div>
              <div>KSh 5,000</div>
              <div>KSh 1,000</div>
              <div>KSh 6,000</div>
            </div>

            <div className="table-row">
              <div>Primary School</div>
              <div>KSh 7,000</div>
              <div>KSh 1,000</div>
              <div>KSh 8,000</div>
            </div>

            <div className="table-row">
              <div>Junior Secondary</div>
              <div>KSh 9,000</div>
              <div>KSh 2,000</div>
              <div>KSh 11,000</div>
            </div>

          </div>

        </div>

      </section>

      {/* PAYMENT OPTIONS */}

      <section className="payment-section">

        <div className="container">

          <div className="section-header">

            <h2>
              Payment Options
            </h2>

          </div>

          <div className="payment-grid">

            <div className="payment-card">

              <Wallet size={42} />

              <h4>Cash Payment</h4>

              <p>
                Payments may be made directly at the school
                accounts office during working hours.
              </p>

            </div>

            <div className="payment-card">

              <Landmark size={42} />

              <h4>Bank Deposit</h4>

              <p>
                Deposit school fees into the official school
                bank account and submit the receipt.
              </p>

            </div>

            <div className="payment-card">

              <CreditCard size={42} />

              <h4>Mobile Money</h4>

              <p>
                Convenient fee payment through the school's
                approved mobile payment platform.
              </p>

            </div>

            <div className="payment-card">

              <CircleDollarSign size={42} />

              <h4>Flexible Payments</h4>

              <p>
                Parents may consult the administration for
                approved payment arrangements where
                applicable.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* NOTE */}

      <section className="fees-note">

        <div className="container">

          <div className="note-box">

            <h3>
              Important Notice
            </h3>

            <p>
              The fee structure may be reviewed from time to
              time by the school management. Kindly contact
              the Admissions Office for the latest official
              fee schedule, payment deadlines and available
              payment methods.
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default Fees;