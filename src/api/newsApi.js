import axios from "axios";

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWS_API_BASE = "https://newsapi.org/v2";
const JSONPLACEHOLDER_BASE = "https://jsonplaceholder.typicode.com";

export const CATEGORIES = [
  "general",
  "business",
  "technology",
  "sports",
  "health",
  "science",
  "entertainment",
];

const FALLBACK_IMAGE = (id) =>
  `https://picsum.photos/seed/${id}/600/400`;

export const isNewsApiConfigured = Boolean(NEWS_API_KEY);

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function mapPlaceholder(post, category) {
  return {
    id: post.id,
    title: post.title,
    description: post.body.slice(0, 120),
    content: post.body,
    url: `https://jsonplaceholder.typicode.com/posts/${post.id}`,
    urlToImage: FALLBACK_IMAGE(post.id),
    publishedAt: new Date().toISOString(),
    source: {
      name: "JSONPlaceholder",
    },
    category,
  };
}

async function fetchFromNewsApi({ category, query }) {
  const { data } = await axios.get(
    `${NEWS_API_BASE}/top-headlines`,
    {
      params: {
        country: "us",
        category:
          category !== "general" ? category : undefined,
        q: query || undefined,
        apiKey: NEWS_API_KEY,
      },
    }
  );

  return data.articles.map((article, index) => ({
    ...article,
    id: article.url
      ? hashString(article.url)
      : index + 1,
    category,
  }));
}

async function fetchFromPlaceholder(category) {
  const { data } = await axios.get(
    `${JSONPLACEHOLDER_BASE}/posts?_limit=12`
  );

  return data.map((post) =>
    mapPlaceholder(post, category)
  );
}

export async function fetchArticles({
  category = "general",
  query = "",
} = {}) {
  if (isNewsApiConfigured) {
    try {
      return await fetchFromNewsApi({
        category,
        query,
      });
    } catch (error) {
      console.log(
        "News API failed. Using demo data..."
      );
    }
  }

  return fetchFromPlaceholder(category);
}

export async function fetchArticleById(id) {
  const articles = await fetchArticles({
    category: "general",
  });

  return (
    articles.find(
      (article) =>
        String(article.id) === String(id)
    ) || null
  );
}