import { Routes, Route } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import Navbar from './components/Navbar';
import StudentList from './pages/StudentList';
import FavouriteStudents from './pages/FavouriteStudents';

function App() {
  return (
    <StudentProvider>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/favourites" element={<FavouriteStudents />} />
          </Routes>
        </main>
      </div>
    </StudentProvider>
  );
}

export default App;
