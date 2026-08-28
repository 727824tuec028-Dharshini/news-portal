import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Headlines from "./pages/Headlines";
import CategoryExplorer from "./pages/CategoryExplorer";
import ArticleDetail from "./pages/ArticleDetail";
import Bookmarks from "./pages/Bookmarks";

const STORAGE_KEY = "news-portal-bookmarks";

function App() {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const handleToggleBookmark = (article) => {
    setBookmarks((prev) =>
      prev.some((b) => b.id === article.id)
        ? prev.filter((b) => b.id !== article.id)
        : [...prev, article]
    );
  };

  return (
    <BrowserRouter>
      <Navbar bookmarkCount={bookmarks.length} />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <Headlines
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
              />
            }
          />

          <Route
            path="/categories"
            element={
              <CategoryExplorer
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
              />
            }
          />

          <Route
            path="/article/:id"
            element={
              <ArticleDetail
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
              />
            }
          />

          <Route
            path="/bookmarks"
            element={
              <Bookmarks
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;












