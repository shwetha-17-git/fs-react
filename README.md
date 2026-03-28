# 🎓 Favourite Student List — React App (Create React App)

> Built with **Create React App** · React Router v6 · useContext

---

## 📁 Folder Structure

```
favourite-students/
│
├── public/
│   ├── index.html          ← CRA HTML template
│   └── manifest.json
│
├── src/
│   ├── index.js            ← ReactDOM.createRoot entry point
│   ├── App.js              ← Routes + StudentProvider
│   ├── App.test.js         ← Basic test
│   ├── index.css           ← Global styles
│   │
│   ├── context/
│   │   └── StudentContext.js   ← createContext, useContext, Provider
│   │
│   ├── data/
│   │   └── students.js         ← 12 student objects
│   │
│   ├── components/
│   │   └── Navbar.js           ← <Link> navigation
│   │
│   └── pages/
│       ├── StudentList.js      ← All students + Add button
│       └── FavouriteStudents.js ← Favs list + Remove
│
├── package.json
└── README.md
```

---

## 🚀 How to Run

### Step 1 — Create the React app (do this once)
```bash
npx create-react-app favourite-students
cd favourite-students
```

### Step 2 — Install React Router
```bash
npm install react-router-dom
```

### Step 3 — Replace the generated files with project files
Copy all the files from this project into the `src/` and `public/` folders.

### Step 4 — Start the app
```bash
npm start
```

Open **http://localhost:3000** in your browser.

---

## ✅ Requirements Met

| Requirement | File |
|---|---|
| React functional components | All `.js` files in `src/` |
| React Router — 2 pages | `App.js` — `<Routes>` + `<Route>` |
| `<Link>` navigation | `Navbar.js` |
| `createContext()` | `StudentContext.js` |
| `useContext` hook | `StudentContext.js` → `useStudents()` |
| Students in array of objects | `students.js` |
| `map()` to render students | `StudentList.js`, `FavouriteStudents.js` |
| Add to Favourite button | `StudentList.js` |
| Duplicate prevention | `StudentContext.js` — `alreadyExists` check |
| Remove from favourites | `FavouriteStudents.js` |
| "No favourite students" message | `FavouriteStudents.js` — empty state |
| CSS styling | `index.css` |
