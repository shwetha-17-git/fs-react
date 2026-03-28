import { createContext, useContext, useState } from 'react';

// 1. Create the context
const StudentContext = createContext();

// 2. Create the Provider component
export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  // Add student — prevent duplicates
  const addToFavourite = (student) => {
    const alreadyExists = favourites.some((s) => s.id === student.id);
    if (!alreadyExists) {
      setFavourites((prev) => [...prev, student]);
    }
  };

  // Remove student by ID
  const removeFromFavourite = (studentId) => {
    setFavourites((prev) => prev.filter((s) => s.id !== studentId));
  };

  // Check if a student is already a favourite
  const isFavourite = (studentId) => favourites.some((s) => s.id === studentId);

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite, isFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// 3. Custom hook for easy access
export function useStudents() {
  return useContext(StudentContext);
}
