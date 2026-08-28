import { useEffect, useState } from "react";
import { fetchArticles, CATEGORIES } from "../api/newsApi";
import NewsCard from "../components/NewsCard";

export default function CategoryExplorer({
  bookmarks,
  onToggleBookmark,
}) {
  const [category, setCategory] = useState("technology");
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function loadCategory() {
      const data = await fetchArticles({ category });
      setArticles(data);
    }

    loadCategory();
  }, [category]);

  const isBookmarked = (id) =>
    bookmarks.some((item) => item.id === id);

  return (
    <div>
      <div className="page-header">
        <h1>Explore by Category</h1>
      </div>

      <div className="category-pills">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`pill ${
              category === cat ? "pill--active" : ""
            }`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="news-grid">
        {articles.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            isBookmarked={isBookmarked(article.id)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </div>
    </div>
  );
}