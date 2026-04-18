import { useState } from 'react';
import './LoansPage.css';

export default function LoansPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', course: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loanAmount, setLoanAmount] = useState(500000);

  const benefits = [
    { icon: '📉', title: 'Low Interest Rates', desc: 'Starting from just 7.5% p.a. with flexible options' },
    { icon: '⚡', title: 'Quick Approval', desc: 'Get approved within 48 hours of application' },
    { icon: '🔓', title: 'No Collateral', desc: 'Up to ₹7.5 Lakhs without any security deposit' },
    { icon: '📅', title: 'Flexible Repayment', desc: 'EMI starts after course completion + 6 months' },
  ];

  const steps = [
    { num: '01', title: 'Apply Online', desc: 'Fill the simple application form' },
    { num: '02', title: 'Document Review', desc: 'Upload required documents for verification' },
    { num: '03', title: 'Get Approved', desc: 'Receive approval within 48 hours' },
    { num: '04', title: 'Disbursement', desc: 'Funds transferred to your college account' },
  ];

  const partners = ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'PNB', 'Credila'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="loans-page">
      {/* Hero */}
      <section className="loans-hero">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
        </div>
        <div className="container loans-hero__content">
          <span className="hero__badge">💰 Trusted by 20,000+ students</span>
          <h1 className="display-lg loans-hero__title">
            Education Loan<br />
            <span className="hero__title-accent">Assistance</span>
          </h1>
          <p className="body-lg loans-hero__subtitle">
            Don't let finances stop your education. Get hassle-free education loans
            with the lowest interest rates and quickest approvals.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section loans-benefits">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">Why Choose Us</span>
            <h2 className="headline-lg">Loan Benefits</h2>
          </div>
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card card" id={`benefit-${i}`}>
                <span className="benefit-card__icon">{b.icon}</span>
                <h3 className="title-lg">{b.title}</h3>
                <p className="body-md" style={{ color: 'var(--on-surface-variant)' }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section--alt loans-steps">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">Process</span>
            <h2 className="headline-lg">How It Works</h2>
          </div>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className="step-card" id={`step-${i}`}>
                <span className="step-card__num">{step.num}</span>
                <h3 className="title-lg">{step.title}</h3>
                <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>{step.desc}</p>
                {i < steps.length - 1 && <div className="step-card__arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section loans-partners">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">Partners</span>
            <h2 className="headline-lg">Our Banking Partners</h2>
          </div>
          <div className="partners-grid">
            {partners.map((p, i) => (
              <div key={i} className="partner-card card">
                <span className="partner-card__name">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section section--alt loans-form-section">
        <div className="container">
          <div className="loans-form-layout">
            <div className="loans-form-info">
              <span className="label-sm featured__label">Apply Now</span>
              <h2 className="headline-lg">Get Started Today</h2>
              <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: '16px' }}>
                Fill out the form and our loan experts will get in touch with you within 24 hours
                to guide you through the process.
              </p>
              <div className="loans-form-features">
                <div className="loans-form-feature">
                  <span>✅</span> Zero processing fee
                </div>
                <div className="loans-form-feature">
                  <span>✅</span> 100% online process
                </div>
                <div className="loans-form-feature">
                  <span>✅</span> Coverage up to 100%
                </div>
                <div className="loans-form-feature">
                  <span>✅</span> Tax benefits under 80E
                </div>
              </div>
            </div>

            <form className="loans-form card" onSubmit={handleSubmit} id="loan-form">
              <h3 className="title-lg" style={{ marginBottom: 'var(--space-xl)' }}>Loan Application</h3>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Course / Program</label>
                <select
                  className="form-select"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  required
                >
                  <option value="">Select your course</option>
                  <option value="btech">B.Tech / B.E.</option>
                  <option value="mba">MBA / PGDM</option>
                  <option value="mbbs">MBBS / MD</option>
                  <option value="bsc">B.Sc / M.Sc</option>
                  <option value="law">LLB / LLM</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Loan Amount: <strong>₹{(loanAmount / 100000).toFixed(1)} Lakhs</strong>
                </label>
                <input
                  type="range"
                  className="range-slider"
                  min="100000"
                  max="5000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                />
                <div className="filters__range-labels">
                  <span className="body-sm">₹1L</span>
                  <span className="body-sm">₹50L</span>
                </div>
              </div>
              <button type="submit" className="btn btn--primary btn--full btn--lg" id="loan-submit">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Toast */}
      {submitted && (
        <div className="toast toast--success">
          <div className="toast__icon toast__icon--success">✓</div>
          <div>
            <p className="title-sm">Application Submitted!</p>
            <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>
              Our team will contact you within 24 hours.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
