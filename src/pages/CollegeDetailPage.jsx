import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import colleges from '../data/colleges.json';
import './CollegeDetailPage.css';

export default function CollegeDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [showApplyModal, setShowApplyModal] = useState(false);

  const college = colleges.find(c => c.id === Number(id));

  if (!college) {
    return (
      <div className="detail-notfound">
        <div className="container" style={{ textAlign: 'center', padding: '200px 0' }}>
          <h2 className="headline-lg">College not found</h2>
          <Link to="/colleges" className="btn btn--primary" style={{ marginTop: '24px' }}>
            Browse Colleges
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses & Fees' },
    { id: 'admission', label: 'Admission Info' },
    { id: 'placements', label: 'Placements' },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? '' : 'star--empty'}`}>★</span>
    ));
  };

  return (
    <div className="college-detail">
      {/* Hero Banner */}
      <section className="detail-hero">
        <div className="detail-hero__bg">
          <img src={college.image} alt={college.name} />
          <div className="detail-hero__overlay" />
        </div>
        <div className="container detail-hero__content">
          <Link to="/colleges" className="detail-hero__back">
            ← Back to Colleges
          </Link>
          <div className="detail-hero__info">
            <span className="badge badge--primary">{college.type}</span>
            <h1 className="headline-lg detail-hero__name">{college.name}</h1>
            <div className="detail-hero__meta">
              <span className="detail-hero__meta-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {college.location}
              </span>
              <span className="detail-hero__meta-item">
                🏛️ Est. {college.established}
              </span>
              <span className="detail-hero__meta-item">
                <div className="stars">{renderStars(college.rating)}</div>
                {college.rating}
              </span>
            </div>
          </div>
          <div className="detail-hero__actions">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => setShowApplyModal(true)}
              id="apply-now-btn"
            >
              Apply Now
            </button>
            <Link to="/loans" className="btn btn--success btn--lg">
              💰 Loan Assistance
            </Link>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="container">
        <div className="detail-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`detail-tab ${activeTab === tab.id ? 'detail-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              id={`tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="container detail-content">
        {activeTab === 'overview' && (
          <div className="detail-section fade-in">
            <p className="body-lg detail-desc">{college.description}</p>
            <div className="highlight-grid">
              {Object.entries(college.highlights).map(([key, value]) => (
                <div key={key} className="highlight-card card">
                  <span className="highlight-card__value">{value}</span>
                  <span className="highlight-card__label">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="detail-section fade-in">
            <h2 className="headline-md" style={{ marginBottom: 'var(--space-xl)' }}>Courses & Fees</h2>
            <div className="courses-table-wrapper">
              <table className="courses-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Duration</th>
                    <th>Annual Fee</th>
                    <th>Eligibility</th>
                  </tr>
                </thead>
                <tbody>
                  {college.coursesDetail.map((course, i) => (
                    <tr key={i}>
                      <td className="title-sm">{course.name}</td>
                      <td>{course.duration}</td>
                      <td className="course-fee">₹{course.fee}</td>
                      <td><span className="badge badge--info">{course.eligibility}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'admission' && (
          <div className="detail-section fade-in">
            <h2 className="headline-md" style={{ marginBottom: 'var(--space-xl)' }}>Admission Process</h2>
            <div className="admission-steps">
              {college.admissionSteps.map((step, i) => (
                <div key={i} className="admission-step">
                  <div className="admission-step__number">{i + 1}</div>
                  <div className="admission-step__line" />
                  <p className="title-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'placements' && (
          <div className="detail-section fade-in">
            <h2 className="headline-md" style={{ marginBottom: 'var(--space-xl)' }}>Placement Highlights</h2>
            <div className="placement-stats">
              <div className="placement-stat card">
                <span className="placement-stat__icon">📊</span>
                <span className="placement-stat__value">{college.placements.avgPackage}</span>
                <span className="placement-stat__label">Average Package</span>
              </div>
              <div className="placement-stat card">
                <span className="placement-stat__icon">🏆</span>
                <span className="placement-stat__value">{college.placements.highestPackage}</span>
                <span className="placement-stat__label">Highest Package</span>
              </div>
            </div>
            <div className="recruiters">
              <h3 className="title-lg" style={{ marginBottom: 'var(--space-lg)' }}>Top Recruiters</h3>
              <div className="recruiters__grid">
                {college.placements.topRecruiters.map((name, i) => (
                  <div key={i} className="recruiter card">
                    <span className="recruiter__name">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h3 className="headline-md">Apply to {college.name}</h3>
              <button className="modal__close" onClick={() => setShowApplyModal(false)}>✕</button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setShowApplyModal(false); alert('Application submitted successfully! (Demo)'); }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="Enter your name" required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="Enter your email" required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-input" placeholder="Enter your phone" required />
              </div>
              <div className="form-group">
                <label className="form-label">Course</label>
                <select className="form-select" required>
                  <option value="">Select a course</option>
                  {college.coursesDetail.map((c, i) => (
                    <option key={i} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn--primary btn--full btn--lg">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
