import React, { useState, useEffect } from "react";
import { saveBookmark, removeBookmark, getBookmarks } from "../utils/localStorage";

const NewsCard = ({ article }) => {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const bookmarks = getBookmarks();
    setBookmarked(bookmarks.some((a) => a.url === article.url));
  }, [article.url]);

  const handleBookmark = () => {
    if (bookmarked) removeBookmark(article.url), setBookmarked(false);
    else saveBookmark(article), setBookmarked(true);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 duration-300 flex flex-col overflow-hidden">
      {article.urlToImage ? (
        <img
          src={article.urlToImage}
          alt={article.title || "No title"}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-500">
          No image available
        </div>
      )}

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-2">{article.title || "No title available"}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm flex-grow line-clamp-3">
          {article.description || "No description available."}
        </p>

        <div className="mt-3 flex justify-between items-center">
          <a
            href={article.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Read more →
          </a>
          <button
            onClick={handleBookmark}
            className={`px-3 py-1 rounded-lg font-semibold text-sm ${
              bookmarked ? "bg-yellow-400" : "bg-gray-200 dark:bg-gray-600"
            } hover:opacity-80 transition`}
          >
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
