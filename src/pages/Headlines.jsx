import { useEffect, useState } from "react";
import { fetchArticles } from "../api/newsApi";
import NewsCard from "../components/NewsCard";
import SearchBar from "../components/SearchBar";

export default function Headlines({ bookmarks, onToggleBookmark }) {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadNews() {
      const data = await fetchArticles({ category: "general" });
      setArticles(data);
    }
    loadNews();
  }, []);

  const filtered = articles.filter(
    (article) =>
      article.title?.toLowerCase().includes(search.toLowerCase()) ||
      article.description?.toLowerCase().includes(search.toLowerCase())
  );

  const isBookmarked = (id) =>
    bookmarks.some((item) => item.id === id);

  return (
    <div>
      <div className="page-header">
        <h1>Top Headlines</h1>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search news..."
        />
      </div>

      <div className="news-grid">
        {filtered.map((article) => (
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