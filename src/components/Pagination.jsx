import React from "react";

const Pagination = ({ page, setPage, totalResults, pageSize }) => {
  const maxPage = Math.ceil(totalResults / pageSize);

  return (
    <div className="flex justify-center mt-8 space-x-4">
      <button
        disabled={page === 1}
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        className={`px-4 py-2 rounded-lg font-semibold ${
          page === 1
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
        } transition`}
      >
        ← Prev
      </button>
      <span className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-semibold">
        Page {page} / {maxPage}
      </span>
      <button
        disabled={page >= maxPage}
        onClick={() => setPage((prev) => prev + 1)}
        className={`px-4 py-2 rounded-lg font-semibold ${
          page >= maxPage
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
        } transition`}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
