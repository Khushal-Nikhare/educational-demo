import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SkeletonCard from '../components/SkeletonCard';
import colleges from '../data/colleges.json';
import testimonials from '../data/testimonials.json';
import './HomePage.css';

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const featuredColleges = colleges.slice(0, 4);

  const quickActions = [
    { icon: '🎓', title: 'Find Colleges', desc: 'Explore 500+ top colleges across India', link: '/colleges', color: '#4f46e5' },
    { icon: '💰', title: 'Apply for Loan', desc: 'Hassle-free education loans with low interest', link: '/loans', color: '#10b981' },
    { icon: '💬', title: 'Book Counseling', desc: 'Get expert guidance from certified counselors', link: '/counseling', color: '#8a4cfc' },
    { icon: '💼', title: 'Find Jobs', desc: 'Discover career opportunities for freshers', link: '/jobs', color: '#f59e0b' },
  ];

  const stats = [
    { number: '500+', label: 'Partner Colleges' },
    { number: '50K+', label: 'Students Placed' },
    { number: '98%', label: 'Success Rate' },
    { number: '200+', label: 'Expert Counselors' },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? '' : 'star--empty'}`}>★</span>
    ));
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__orb hero__orb--3" />
        </div>
        <div className="container hero__content">
          <span className="hero__badge">🚀 Trusted by 50,000+ students across India</span>
          <h1 className="display-lg hero__title">
            Find Your<br />
            <span className="hero__title-accent">Dream College</span>
          </h1>
          <p className="body-lg hero__subtitle">
            Explore top colleges, compare programs, secure loans, and build your future
            — all in one place.
          </p>
          <div className="hero__search">
            <div className="hero__search-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input
              type="text"
              className="hero__search-input"
              placeholder="Search colleges, courses, or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="hero-search"
            />
            <button className="btn btn--primary hero__search-btn" id="hero-search-btn">
              Search
            </button>
          </div>
          <div className="hero__stats">
            {stats.map((stat, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-number">{stat.number}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section quick-actions">
        <div className="container">
          <div className="quick-actions__grid">
            {quickActions.map((action, i) => (
              <Link to={action.link} key={i} className="quick-action card" id={`quick-action-${i}`}>
                <div className="quick-action__icon" style={{ background: `${action.color}15` }}>
                  <span>{action.icon}</span>
                </div>
                <h3 className="title-lg quick-action__title">{action.title}</h3>
                <p className="body-sm quick-action__desc">{action.desc}</p>
                <span className="quick-action__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="section section--alt featured">
        <div className="container">
          <div className="section__header">
            <div>
              <span className="label-sm featured__label">Featured</span>
              <h2 className="headline-lg">Top Colleges</h2>
              <p className="body-md" style={{ color: 'var(--on-surface-variant)', marginTop: '8px' }}>
                Handpicked institutions with exceptional track records
              </p>
            </div>
            <Link to="/colleges" className="btn btn--outline">View All →</Link>
          </div>

          <div className="featured__grid">
            {loading ? (
              <SkeletonCard count={4} />
            ) : (
              featuredColleges.map(college => (
                <Link to={`/colleges/${college.id}`} key={college.id} className="college-card" id={`college-card-${college.id}`}>
                  <div className="college-card__img">
                    <img src={college.image} alt={college.name} loading="lazy" />
                    <span className="college-card__badge badge badge--primary">{college.type}</span>
                  </div>
                  <div className="college-card__body">
                    <h3 className="title-md college-card__name">{college.name}</h3>
                    <p className="body-sm college-card__location">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {college.location}
                    </p>
                    <div className="college-card__meta">
                      <span className="college-card__fees">₹{college.fees}/yr</span>
                      <div className="college-card__rating">
                        <div className="stars">{renderStars(college.rating)}</div>
                        <span className="body-sm">{college.rating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="section__header section__header--center">
            <span className="label-sm featured__label">Testimonials</span>
            <h2 className="headline-lg">What Our Students Say</h2>
            <p className="body-md" style={{ color: 'var(--on-surface-variant)', marginTop: '8px' }}>
              Real stories from students who transformed their careers with EduConnect
            </p>
          </div>

          <div className="testimonials__grid">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial card" id={`testimonial-${t.id}`}>
                <div className="testimonial__stars stars">
                  {renderStars(t.rating)}
                </div>
                <p className="body-md testimonial__text">"{t.text}"</p>
                <div className="testimonial__author">
                  <div className="testimonial__avatar">{t.avatar}</div>
                  <div>
                    <p className="title-sm">{t.name}</p>
                    <p className="body-sm" style={{ color: 'var(--on-surface-variant)' }}>{t.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta__bg">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
        </div>
        <div className="container cta__content">
          <h2 className="headline-lg cta__title">Start Your Journey Today</h2>
          <p className="body-lg cta__subtitle">
            Join 50,000+ students who found their perfect college through EduConnect.
            Your dream career is just a click away.
          </p>
          <div className="cta__buttons">
            <Link to="/colleges" className="btn btn--primary btn--lg">Get Started</Link>
            <Link to="/counseling" className="btn btn--outline btn--lg" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
              Talk to a Counselor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
