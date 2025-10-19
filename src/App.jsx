import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import NewsCard from "./components/NewsCard";
import FeaturedNews from "./components/FeaturedNews";
import Pagination from "./components/Pagination";
import SortBy from "./components/SortBy";
import Loader from "./components/Loader";
import { fetchTopHeadlines } from "./api/newsApi";
import debounce from "lodash/debounce";
import { getDarkMode, saveDarkMode } from "./utils/localStorage";
import "./App.css";

const App = () => {
  const [news, setNews] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [country, setCountry] = useState("us");
  const [category, setCategory] = useState("general");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("publishedAt");
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  const [darkMode, setDarkModeState] = useState(getDarkMode());

  const setDarkMode = (value) => {
    setDarkModeState(value);
    saveDarkMode(value);
  };

  const loadNews = useCallback(
    debounce(async (country, category, query, page, sortBy) => {
      setLoading(true);
      const { articles, totalResults } = await fetchTopHeadlines(
        country,
        category,
        query,
        page,
        9,
        sortBy
      );
      setNews(articles);
      setFeatured(articles[0] || null);
      setTotalResults(totalResults);
      setLoading(false);
    }, 500),
    []
  );

  useEffect(() => {
    setPage(1);
    loadNews(country, category, query, 1, sortBy);
  }, [country, category, query, sortBy, loadNews]);

  useEffect(() => {
    if (page > 1) loadNews(country, category, query, page, sortBy);
  }, [page, country, category, query, sortBy, loadNews]);

  return (
    <div
      className={`${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white"
          : "bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 text-black"
      } min-h-screen font-sans transition-colors duration-500`}
    >
      <Navbar
        country={country}
        setCountry={setCountry}
        category={category}
        setCategory={setCategory}
        setQuery={setQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          📰 Top Headlines ({country.toUpperCase()} - {category})
        </h1>

        <SortBy sortBy={sortBy} setSortBy={setSortBy} />

        {loading ? (
          <Loader />
        ) : (
          <>
            {featured && <FeaturedNews article={featured} />}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((article, idx) => (
                <NewsCard key={idx} article={article} />
              ))}
            </div>

            <Pagination
              page={page}
              setPage={setPage}
              totalResults={totalResults}
              pageSize={9}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
