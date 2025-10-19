import React, { useState } from "react";

const Navbar = ({
  country,
  setCountry,
  category,
  setCategory,
  setQuery,
  darkMode,
  setDarkMode,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const countries = [
    { code: "us", name: "United States" },
    { code: "in", name: "India" },
    { code: "gb", name: "UK" },
    { code: "au", name: "Australia" },
  ];
  const categories = [
    "general",
    "business",
    "entertainment",
    "health",
    "science",
    "sports",
    "technology",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchInput);
  };

  return (
    <nav
      className={`${
        darkMode ? "bg-gray-800" : "bg-blue-600"
      } text-white shadow-md sticky top-0 z-10`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
        <h1 className="text-2xl font-bold">📰 NewsApp</h1>

        <form
          onSubmit={handleSearch}
          className="hidden md:flex items-center space-x-2"
        >
          <input
            type="text"
            placeholder="Search news..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className={`px-3 py-1 rounded-lg focus:outline-none ${
              darkMode ? "bg-gray-700 text-white" : "bg-white text-black"
            }`}
          />
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-3 py-1 rounded-lg"
          >
            Search
          </button>
        </form>

        <div className="flex space-x-3 items-center">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={`${
              darkMode ? "bg-gray-700" : "bg-blue-700"
            } text-white rounded-lg px-3 py-1`}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${
              darkMode ? "bg-gray-700" : "bg-blue-700"
            } text-white rounded-lg px-3 py-1`}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-2xl ml-2"
            title="Toggle theme"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="bg-blue-700 flex flex-col items-center pb-3 md:hidden space-y-2">
          <form onSubmit={handleSearch} className="flex space-x-2 mt-2">
            <input
              type="text"
              placeholder="Search news..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="px-3 py-1 rounded-lg text-black"
            />
            <button type="submit" className="bg-yellow-400 px-3 py-1 rounded-lg">
              Search
            </button>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
