import { useState, useMemo } from 'react';
import jobs from '../data/jobs.json';
import './JobsPage.css';

export default function JobsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applied, setApplied] = useState(false);

  const types = [...new Set(jobs.map(j => j.type))];
  const locations = [...new Set(jobs.map(j => j.location))];

  const filtered = useMemo(() => {
    return jobs.filter(j => {
      const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company.toLowerCase().includes(search.toLowerCase());
      const matchType = !typeFilter || j.type === typeFilter;
      const matchLocation = !locationFilter || j.location === locationFilter;
      return matchSearch && matchType && matchLocation;
    });
  }, [search, typeFilter, locationFilter]);

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    setShowApplyModal(false);
    setApplied(true);
    setTimeout(() => setApplied(false), 4000);
  };

  return (
    <div className="jobs-page">
      {/* Hero */}
      <section className="jobs-hero">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
        </div>
        <div className="container jobs-hero__content">
          <span className="hero__badge">💼 1000+ active openings</span>
          <h1 className="display-lg">
            Find Your<br />
            <span className="hero__title-accent">First Job</span>
          </h1>
          <p className="body-lg" style={{ color: 'rgba(255,255,255,0.75)', marginTop: 'var(--space-md)' }}>
            Discover career opportunities from top companies for freshers and students
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="section jobs-filter-section">
        <div className="container">
          <div className="jobs-filters">
            <div className="jobs-filter-search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="text"
                className="form-input"
                placeholder="Search jobs or companies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                id="job-search"
              />
            </div>
            <select
              className="form-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              id="filter-job-type"
            >
              <option value="">All Types</option>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              className="form-select"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              id="filter-job-location"
            >
              <option value="">All Locations</option>
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <p className="body-md jobs-count">
            Showing <strong>{filtered.length}</strong> of {jobs.length} jobs
          </p>

          {/* Jobs Grid */}
          <div className="jobs-grid">
            {filtered.length === 0 ? (
              <div className="colleges-empty">
                <span className="colleges-empty__icon">🔍</span>
                <h3 className="title-lg">No jobs found</h3>
                <p className="body-md">Try adjusting your filters</p>
              </div>
            ) : (
              filtered.map(job => (
                <div key={job.id} className="job-card card" id={`job-${job.id}`}>
                  <div className="job-card__header">
                    <div className="job-card__icon">{job.icon}</div>
                    <span className={`badge ${
                      job.type === 'Full-time' ? 'badge--primary' :
                      job.type === 'Part-time' ? 'badge--warning' :
                      'badge--success'
                    }`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="title-lg job-card__title">{job.title}</h3>
                  <p className="title-sm job-card__company">{job.company}</p>
                  <p className="body-sm job-card__desc">{job.description}</p>
                  <div className="job-card__details">
                    <span className="job-card__detail">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {job.location}
                    </span>
                    <span className="job-card__detail">
                      💰 {job.salary}
                    </span>
                  </div>
                  <div className="job-card__footer">
                    <span className="body-sm" style={{ color: 'var(--outline)' }}>{job.posted}</span>
                    <button
                      className="btn btn--primary btn--sm"
                      onClick={() => handleApply(job)}
                      id={`apply-job-${job.id}`}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {showApplyModal && selectedJob && (
        <div className="overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <div>
                <h3 className="headline-md">Apply for {selectedJob.title}</h3>
                <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>at {selectedJob.company}</p>
              </div>
              <button className="modal__close" onClick={() => setShowApplyModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmitApplication}>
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
                <label className="form-label">Why should we hire you?</label>
                <textarea
                  className="form-input"
                  rows="3"
                  placeholder="Tell us about yourself..."
                  style={{ resize: 'vertical', minHeight: '80px' }}
                />
              </div>
              <button type="submit" className="btn btn--primary btn--full btn--lg" id="submit-job-application">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {applied && (
        <div className="toast toast--success">
          <div className="toast__icon toast__icon--success">✓</div>
          <div>
            <p className="title-sm">Application Submitted!</p>
            <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>
              The employer will review your application shortly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
