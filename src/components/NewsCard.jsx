export default function NewsCard({ article }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img
        src={article.urlToImage}
        className="h-48 w-full object-cover rounded"
      />

      <h2 className="font-bold text-lg mt-3">
        {article.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {article.description}
      </p>

      <a
        href={article.url}
        target="_blank"
        className="bg-blue-500 text-white px-4 py-2 rounded mt-3 inline-block"
      >
        Read More
      </a>
    </div>
  );
}
const filtered = articles.filter((article) =>
  article.title.toLowerCase().includes(search.toLowerCase())
);
filtered.sort((a, b) =>
  new Date(b.publishedAt) - new Date(a.publishedAt)
);