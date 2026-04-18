import { useState } from 'react';
import './CounselingPage.css';

export default function CounselingPage() {
  const [activeTab, setActiveTab] = useState('online');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', course: '' });
  const [showPayment, setShowPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const tabContent = {
    online: {
      title: 'Online Counseling',
      desc: 'Connect with expert counselors from the comfort of your home via video call. Flexible scheduling, personalized guidance.',
      features: ['1-on-1 Video Session', '45 mins duration', 'Screen sharing for college comparison', 'Follow-up email with recommendations'],
      price: '₹499',
    },
    offline: {
      title: 'Offline Counseling',
      desc: 'Visit our centers for in-person counseling sessions. Get hands-on guidance with document verification and application assistance.',
      features: ['In-person session at our center', '60 mins duration', 'Document verification included', 'Application assistance on-the-spot'],
      price: '₹799',
    },
  };

  const benefits = [
    { icon: '🎯', title: 'Personalized Guidance', desc: 'Tailored advice based on your academic profile and career goals' },
    { icon: '👨‍🏫', title: 'Expert Counselors', desc: '200+ certified counselors with 10+ years of experience' },
    { icon: '📅', title: 'Flexible Scheduling', desc: 'Book sessions at your convenience, 7 days a week' },
  ];

  const faqs = [
    { q: 'How long is each counseling session?', a: 'Online sessions are 45 minutes and offline sessions are 60 minutes. You can extend if needed.' },
    { q: 'Can I reschedule my session?', a: 'Yes, you can reschedule up to 24 hours before the session at no extra cost.' },
    { q: 'What if I\'m not satisfied?', a: 'We offer a 100% money-back guarantee if you\'re not satisfied with the session.' },
    { q: 'Do counselors help with applications?', a: 'Absolutely! Our counselors guide you through the entire application process including SOPs and essays.' },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const handlePayAndBook = (e) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const handlePaymentConfirm = () => {
    setShowPayment(false);
    setPaymentSuccess(true);
    setTimeout(() => setPaymentSuccess(false), 4000);
    setFormData({ name: '', phone: '', email: '', course: '' });
  };

  const current = tabContent[activeTab];

  return (
    <div className="counseling-page">
      {/* Hero */}
      <section className="counseling-hero">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
        </div>
        <div className="container counseling-hero__content">
          <span className="hero__badge">💬 20,000+ sessions conducted</span>
          <h1 className="display-lg">
            Expert Counseling<br />
            <span className="hero__title-accent">Services</span>
          </h1>
          <p className="body-lg" style={{ color: 'rgba(255,255,255,0.75)', marginTop: 'var(--space-md)' }}>
            Get personalized guidance from India's top education counselors
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section counseling-benefits">
        <div className="container">
          <div className="benefits-grid" style={{ maxWidth: '960px', margin: '0 auto' }}>
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card card">
                <span className="benefit-card__icon">{b.icon}</span>
                <h3 className="title-lg">{b.title}</h3>
                <p className="body-md" style={{ color: 'var(--on-surface-variant)' }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="section section--alt counseling-booking">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">Book a Session</span>
            <h2 className="headline-lg">Choose Your Counseling Mode</h2>
          </div>

          {/* Tabs */}
          <div className="tabs" style={{ maxWidth: '400px', margin: '0 auto var(--space-2xl)' }}>
            <button
              className={`tab ${activeTab === 'online' ? 'tab--active' : ''}`}
              onClick={() => setActiveTab('online')}
              id="tab-online"
            >
              🖥️ Online
            </button>
            <button
              className={`tab ${activeTab === 'offline' ? 'tab--active' : ''}`}
              onClick={() => setActiveTab('offline')}
              id="tab-offline"
            >
              🏢 Offline
            </button>
          </div>

          <div className="counseling-layout">
            {/* Info Card */}
            <div className="counseling-info card">
              <h3 className="headline-md">{current.title}</h3>
              <p className="body-md" style={{ color: 'var(--on-surface-variant)', marginTop: 'var(--space-md)' }}>
                {current.desc}
              </p>
              <ul className="counseling-features">
                {current.features.map((f, i) => (
                  <li key={i} className="counseling-feature">
                    <span className="counseling-feature__check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="counseling-price">
                <span className="counseling-price__amount">{current.price}</span>
                <span className="counseling-price__label">per session</span>
              </div>
            </div>

            {/* Booking Form */}
            <form className="counseling-form card" onSubmit={handlePayAndBook} id="counseling-form">
              <h3 className="title-lg" style={{ marginBottom: 'var(--space-xl)' }}>Book Your Session</h3>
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
                <label className="form-label">Preferred Course</label>
                <select
                  className="form-select"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  required
                >
                  <option value="">Select course</option>
                  <option value="engineering">Engineering</option>
                  <option value="medical">Medical</option>
                  <option value="management">Management</option>
                  <option value="arts">Arts & Humanities</option>
                  <option value="science">Pure Sciences</option>
                  <option value="law">Law</option>
                </select>
              </div>
              <button type="submit" className="btn btn--success btn--full btn--lg" id="pay-book-btn">
                💳 Pay & Book — {current.price}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section counseling-faq">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">FAQ</span>
            <h2 className="headline-lg">Common Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                id={`faq-${i}`}
              >
                <div className="faq-item__question">
                  <h4 className="title-md">{faq.q}</h4>
                  <span className="faq-item__toggle">{openFaq === i ? '−' : '+'}</span>
                </div>
                {openFaq === i && (
                  <p className="body-md faq-item__answer">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && (
        <div className="overlay" onClick={() => setShowPayment(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h3 className="headline-md">Confirm Payment</h3>
              <button className="modal__close" onClick={() => setShowPayment(false)}>✕</button>
            </div>
            <div className="payment-details">
              <div className="payment-row">
                <span>Session Type</span>
                <span className="title-sm">{current.title}</span>
              </div>
              <div className="payment-row">
                <span>Duration</span>
                <span className="title-sm">{activeTab === 'online' ? '45 mins' : '60 mins'}</span>
              </div>
              <div className="payment-row payment-row--total">
                <span className="title-lg">Total</span>
                <span className="title-lg" style={{ color: 'var(--primary)' }}>{current.price}</span>
              </div>
            </div>
            <div className="payment-methods">
              <p className="label-sm" style={{ marginBottom: 'var(--space-md)' }}>Payment Method</p>
              <div className="payment-method-options">
                <label className="payment-method">
                  <input type="radio" name="payment" defaultChecked /> UPI
                </label>
                <label className="payment-method">
                  <input type="radio" name="payment" /> Card
                </label>
                <label className="payment-method">
                  <input type="radio" name="payment" /> Net Banking
                </label>
              </div>
            </div>
            <button
              className="btn btn--success btn--full btn--lg"
              onClick={handlePaymentConfirm}
              id="confirm-payment"
            >
              ✓ Confirm Payment — {current.price}
            </button>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {paymentSuccess && (
        <div className="toast toast--success">
          <div className="toast__icon toast__icon--success">✓</div>
          <div>
            <p className="title-sm">Payment Successful!</p>
            <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>
              Your counseling session has been booked. Check your email for details.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
