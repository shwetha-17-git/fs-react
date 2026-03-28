import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';

const DEPT_COLORS = {
  'Computer Science': '#6366f1',
  'Electronics':      '#f59e0b',
  'Mechanical':       '#10b981',
  'Info Technology':  '#ec4899',
};

function FavouriteStudents() {
  const { favourites, removeFromFavourite } = useStudents();

  // Empty state
  if (favourites.length === 0) {
    return (
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Favourite Students</h1>
        </div>
        <div className="empty-state big">
          <span className="empty-icon">⭐</span>
          <h2>No favourite students added yet</h2>
          <p>Head over to the student list and star your top picks.</p>
          <Link to="/" className="go-back-btn">Browse Students →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Favourite Students</h1>
        <p className="page-subtitle">
          {favourites.length} student{favourites.length > 1 ? 's' : ''} in your list
        </p>
      </div>

      <div className="fav-list">
        {favourites.map((student, idx) => {
          const accent = DEPT_COLORS[student.dept] || '#6366f1';
          return (
            <div
              key={student.id}
              className="fav-row"
              style={{ '--accent': accent, animationDelay: `${idx * 60}ms` }}
            >
              <div className="fav-rank">#{idx + 1}</div>

              <div className="avatar sm" style={{ background: accent }}>
                {student.name.split(' ').map((n) => n[0]).join('')}
              </div>

              <div className="fav-info">
                <span className="student-name">{student.name}</span>
                <span className="fav-meta">
                  {student.roll} &nbsp;·&nbsp;
                  <span style={{ color: accent }}>{student.dept}</span>
                  &nbsp;·&nbsp; GPA {student.gpa}
                </span>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromFavourite(student.id)}
              >
                ✕ Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="fav-footer">
        <Link to="/" className="go-back-btn outline">← Back to All Students</Link>
      </div>
    </div>
  );
}

export default FavouriteStudents;
