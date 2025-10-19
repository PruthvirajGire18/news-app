import React from "react";

const FeaturedNews = ({ article }) => {
  if (!article) return null;

  return (
    <div className="bg-gradient-to-r from-yellow-100 to-yellow-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl p-6 mb-8 shadow-2xl flex flex-col md:flex-row items-center transition transform hover:scale-105 duration-300">
      {article.urlToImage ? (
        <img
          src={article.urlToImage}
          alt={article.title || "No title available"}
          className="rounded-xl mb-4 md:mb-0 md:mr-6 w-full md:w-1/3 h-56 object-cover shadow-md"
        />
      ) : (
        <div className="rounded-xl mb-4 md:mb-0 md:mr-6 w-full md:w-1/3 h-56 bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-500">
          No image available
        </div>
      )}

      <div className="flex-1">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{article.title || "No title available"}</h2>
        <p className="text-gray-800 dark:text-gray-200 mb-4 line-clamp-4">{article.description || "No description available."}</p>
        <div className="flex space-x-4">
          <a href={article.url || "#"} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-700 dark:hover:bg-blue-600 transition">Read more</a>
          <a href={`https://twitter.com/intent/tweet?url=${article.url || ""}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-400 text-white font-semibold rounded-lg shadow hover:bg-blue-500 transition">Twitter</a>
          <a href={`https://api.whatsapp.com/send?text=${article.url || ""}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-400 text-white font-semibold rounded-lg shadow hover:bg-green-500 transition">WhatsApp</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${article.url || ""}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-800 text-white font-semibold rounded-lg shadow hover:bg-blue-900 transition">Facebook</a>
        </div>
      </div>
    </div>
  );
};

export default FeaturedNews;
