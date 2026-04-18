import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SkeletonCard from '../components/SkeletonCard';
import colleges from '../data/colleges.json';
import './CollegesPage.css';

export default function CollegesPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [stream, setStream] = useState('');
  const [maxFee, setMaxFee] = useState(1500000);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const locations = [...new Set(colleges.map(c => c.location.split(', ')[1] || c.location))];
  const streams = [...new Set(colleges.map(c => c.stream))];

  const filtered = useMemo(() => {
    return colleges.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      const matchLocation = !location || c.location.includes(location);
      const matchStream = !stream || c.stream === stream;
      const matchFee = c.feesNum <= maxFee;
      return matchSearch && matchLocation && matchStream && matchFee;
    });
  }, [search, location, stream, maxFee]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? '' : 'star--empty'}`}>★</span>
    ));
  };

  return (
    <div className="colleges-page">
      {/* Header */}
      <section className="colleges-hero">
        <div className="container">
          <h1 className="headline-lg colleges-hero__title">Explore Colleges</h1>
          <p className="body-lg colleges-hero__subtitle">
            Discover the perfect institution for your academic journey
          </p>
          <div className="colleges-hero__search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              type="text"
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              id="college-search"
            />
          </div>
        </div>
      </section>

      <div className="container colleges-layout">
        {/* Sidebar Filters */}
        <aside className="filters">
          <div className="filters__header">
            <h3 className="title-lg">Filters</h3>
            <button
              className="filters__reset"
              onClick={() => { setLocation(''); setStream(''); setMaxFee(1500000); }}
              id="reset-filters"
            >
              Reset
            </button>
          </div>

          <div className="filters__group">
            <label className="form-label">Location</label>
            <select
              className="form-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              id="filter-location"
            >
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div className="filters__group">
            <label className="form-label">Course / Stream</label>
            <select
              className="form-select"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              id="filter-stream"
            >
              <option value="">All Streams</option>
              {streams.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="filters__group">
            <label className="form-label">
              Max Annual Fee: <strong>₹{(maxFee / 100000).toFixed(1)} L</strong>
            </label>
            <input
              type="range"
              className="range-slider"
              min="0"
              max="1500000"
              step="50000"
              value={maxFee}
              onChange={(e) => setMaxFee(Number(e.target.value))}
              id="filter-fee"
            />
            <div className="filters__range-labels">
              <span className="body-sm">₹0</span>
              <span className="body-sm">₹15L</span>
            </div>
          </div>

          <div className="filters__count">
            <span className="badge badge--primary">{filtered.length} colleges found</span>
          </div>
        </aside>

        {/* Main Content */}
        <main className="colleges-main">
          <div className="colleges-toolbar">
            <p className="body-md" style={{ color: 'var(--on-surface-variant)' }}>
              Showing <strong>{filtered.length}</strong> of {colleges.length} colleges
            </p>
            <div className="colleges-toolbar__views">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'view-btn--active' : ''}`}
                onClick={() => setViewMode('grid')}
                id="view-grid"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'view-btn--active' : ''}`}
                onClick={() => setViewMode('list')}
                id="view-list"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
          </div>

          <div className={`colleges-grid ${viewMode === 'list' ? 'colleges-grid--list' : ''}`}>
            {loading ? (
              <SkeletonCard count={6} />
            ) : filtered.length === 0 ? (
              <div className="colleges-empty">
                <span className="colleges-empty__icon">🔍</span>
                <h3 className="title-lg">No colleges found</h3>
                <p className="body-md">Try adjusting your filters</p>
              </div>
            ) : (
              filtered.map(college => (
                <Link
                  to={`/colleges/${college.id}`}
                  key={college.id}
                  className={`college-card ${viewMode === 'list' ? 'college-card--list' : ''}`}
                  id={`college-${college.id}`}
                >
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
                    {viewMode === 'list' && (
                      <p className="body-sm college-card__desc">{college.description}</p>
                    )}
                    <div className="college-card__meta">
                      <span className="college-card__fees">₹{college.fees}/yr</span>
                      <div className="college-card__rating">
                        <div className="stars">{renderStars(college.rating)}</div>
                        <span className="body-sm">{college.rating}</span>
                      </div>
                    </div>
                    <div className="college-card__tags">
                      <span className="badge badge--info">{college.stream}</span>
                      <span className="badge badge--success">{college.courses} Courses</span>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
