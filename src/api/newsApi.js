import axios from "axios";

const API_BASE = "https://newsapi.org/v2";

export const fetchTopHeadlines = async (country, category, query, page, pageSize, sortBy) => {
    let URL = `${API_BASE}/top-headlines?country=${country}&category=${category}&page=${page}&pageSize=${pageSize}&apiKey=${import.meta.env.VITE_API_KEY}`;

    if (query && query.trim() !== "") {
        URL += `&q=${encodeURIComponent(query.trim())}`;
    }

    if (sortBy) {
        URL += `&sortBy=${sortBy}`;
    }

    const response = await axios.get(URL);
   return {
    articles: response.data.articles,
    totalResults: response.data.totalResults, // ✅ add totalResults
  };
};
