import NewsCard from "../components/NewsCard";

export default function Bookmarks({
  bookmarks,
  onToggleBookmark,
}) {
  return (
    <section>
      <div className="page-header">
        <h1>Your Bookmarks</h1>
      </div>

      {bookmarks.length === 0 ? (
        <p className="status-msg">
          No bookmarked articles yet.
        </p>
      ) : (
        <div className="news-grid">
          {bookmarks.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              isBookmarked={true}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  );
}