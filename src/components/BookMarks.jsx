import React, { useState, useEffect } from "react";

const BookMarks = () => {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarkedArticles")) || [];
    setBookmarks(saved);
  }, []);

  const removeBookmark = (url) => {
    const updated = bookmarks.filter((a) => a.url !== url);
    setBookmarks(updated);
    localStorage.setItem("bookmarkedArticles", JSON.stringify(updated));
  };

  if (bookmarks.length === 0)
    return <p className="text-center text-lg mt-6">No bookmarks yet.</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Bookmarked Articles</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {bookmarks.map((article, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md p-4">
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                className="rounded-md mb-3 w-full h-48 object-cover"
              />
            )}
            <h3 className="text-lg font-semibold">{article.title}</h3>
            <p className="text-gray-600 text-sm mt-2">
              {article.description || "No description available."}
            </p>
            <div className="flex justify-between mt-3">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold"
              >
                Read more →
              </a>
              <button
                onClick={() => removeBookmark(article.url)}
                className="text-red-500 font-semibold"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookMarks;
