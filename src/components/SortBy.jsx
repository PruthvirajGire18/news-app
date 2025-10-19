import React from "react";

const SortBy = ({ sortBy, setSortBy }) => (
  <div className="flex items-center space-x-2 mb-4">
    <label className="font-semibold">Sort by:</label>
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700"
    >
      <option value="publishedAt">Latest</option>
      <option value="relevancy">Relevancy</option>
      <option value="popularity">Popularity</option>
    </select>
  </div>
);

export default SortBy;
