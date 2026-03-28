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

