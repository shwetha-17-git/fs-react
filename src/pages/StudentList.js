import { useState } from 'react';
import students from '../data/students';
import { useStudents } from '../context/StudentContext';

const DEPT_COLORS = {
  'Computer Science': '#6366f1',
  'Electronics':      '#f59e0b',
  'Mechanical':       '#10b981',
  'Info Technology':  '#ec4899',
};

function StudentList() {
  const { addToFavourite, isFavourite } = useStudents();
  const [search, setSearch] = useState('');
  const [flashIds, setFlashIds] = useState([]);

  // Filter students by search input
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (student) => {
    addToFavourite(student);
    // Flash animation for feedback
    setFlashIds((prev) => [...prev, student.id]);
    setTimeout(() => {
      setFlashIds((prev) => prev.filter((id) => id !== student.id));
    }, 1200);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Student Directory</h1>
        <p className="page-subtitle">{students.length} students enrolled</p>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, roll number or department…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <p>No students match your search.</p>
        </div>
      ) : (
        <div className="card-grid">
          {filtered.map((student) => {
            const fav       = isFavourite(student.id);
            const justAdded = flashIds.includes(student.id);
            const accent    = DEPT_COLORS[student.dept] || '#6366f1';

            return (
              <div
                key={student.id}
                className={`student-card ${fav ? 'is-favourite' : ''}`}
                style={{ '--accent': accent }}
              >
                {/* Card Top */}
                <div className="card-top">
                  <div className="avatar" style={{ background: accent }}>
                    {student.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="card-info">
                    <h3 className="student-name">{student.name}</h3>
                    <span className="roll-badge">{student.roll}</span>
                  </div>
                  {fav && <span className="fav-star">★</span>}
                </div>

                {/* Card Meta */}
                <div className="card-meta">
                  <span
                    className="dept-tag"
                    style={{ background: accent + '22', color: accent }}
                  >
                    {student.dept}
                  </span>
                  <span className="gpa-tag">GPA {student.gpa}</span>
                </div>

                {/* Add Button */}
                <button
                  className={`add-btn ${fav ? 'added' : ''} ${justAdded ? 'pulse' : ''}`}
                  onClick={() => handleAdd(student)}
                  disabled={fav}
                >
                  {justAdded ? '✓ Added!' : fav ? '★ In Favourites' : '+ Add to Favourite'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StudentList;
