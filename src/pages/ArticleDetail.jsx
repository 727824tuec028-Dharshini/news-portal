import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchArticleById } from "../api/newsApi";

export default function ArticleDetail({
  bookmarks,
  onToggleBookmark,
}) {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [article, setArticle] = useState(state?.article || null);
  const [loading, setLoading] = useState(!state?.article);

  useEffect(() => {
    if (!article) {
      fetchArticleById(id).then((data) => {
        setArticle(data);
        setLoading(false);
      });
    }
  }, [article, id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!article) {
    return <h2>Article Not Found</h2>;
  }

  const isBookmarked = bookmarks.some(
    (item) => item.id === article.id
  );

  return (
    <div className="article-detail">
      <button
        className="btn btn--ghost"
        onClick={() => navigate(-1)}
      >
        <h2>← Back</h2>
      </button>

      <img
        src={article.urlToImage}
        alt={article.title}
        className="article-detail__image"
      />

      <h1>{article.title}</h1>

      <p>
        <strong>Source:</strong> {article.source?.name}
      </p>

      <p>
        <strong>Published:</strong>{" "}
        {new Date(article.publishedAt).toLocaleString()}
      </p>

      <p>{article.description}</p>

      <p>{article.content}</p>

      <div className="article-detail__actions">
        <button
          className={`bookmark-btn ${
            isBookmarked ? "bookmark-btn--active" : ""
          }`}
          onClick={() => onToggleBookmark(article)}
        >
          {isBookmarked
            ? "★ Bookmarked"
            : "☆ Bookmark"}
        </button>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          Read Original →
        </a>
      </div>
    </div>
  );
}