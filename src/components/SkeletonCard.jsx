import './SkeletonCard.css';

export default function SkeletonCard({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-img" />
          <div className="skeleton-card__body">
            <div className="skeleton skeleton-text skeleton-text--lg" />
            <div className="skeleton skeleton-text" style={{ width: '60%' }} />
            <div className="skeleton skeleton-text" style={{ width: '40%' }} />
            <div className="skeleton-card__footer">
              <div className="skeleton skeleton-text" style={{ width: '30%' }} />
              <div className="skeleton skeleton-text" style={{ width: '25%' }} />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
