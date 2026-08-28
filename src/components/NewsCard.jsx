import { useNavigate } from "react-router-dom";

export default function NewsCard({
  article,
  isBookmarked,
  onToggleBookmark,
}) {
  const navigate = useNavigate();

  const handleOpen = () => {
    navigate(`/article/${article.id}`, {
      state: { article },
    });
  };

  return (
    <article className="news-card">
      <div className="news-card__image-wrap" onClick={handleOpen}>
        <img
          src={article.urlToImage || "https://picsum.photos/600/400"}
          alt={article.title}
          className="news-card__image"
          onError={(e) => {
            e.currentTarget.src = "https://picsum.photos/600/400";
          }}
        />

        <span className="news-card__category" style={{margin:16 ,color: "#7c9eff",textTransform: "uppercase",fontWeight:"600" ,fontSize:"1rem"}}>
          {article.category}
        </span>
      </div>
  <div className="news-card__body">
        <h3
          className="news-card__title"
          onClick={handleOpen}
        >
          {article.title}
        </h3>

        <p className="news-card__desc">
          {article.description}
        </p>

        <div className="news-card__footer">
          <span className="news-card__source">
            {article.source?.name}
          </span>

          <button
            className={`bookmark-btn ${
              isBookmarked
                ? "bookmark-btn--active"
                : ""
            }`}
            onClick={() => onToggleBookmark(article)}
          >
            {isBookmarked ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}