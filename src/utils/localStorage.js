export const saveBookmark = (article) => {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  if (!bookmarks.find(a => a.url === article.url)) {
    bookmarks.push(article);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }
};

export const removeBookmark = (url) => {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks.filter(a => a.url !== url)));
};

export const getBookmarks = () => JSON.parse(localStorage.getItem("bookmarks")) || [];

export const saveDarkMode = (value) => localStorage.setItem("darkMode", JSON.stringify(value));
export const getDarkMode = () => JSON.parse(localStorage.getItem("darkMode")) || false;
