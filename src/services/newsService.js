import axios from "axios";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const getNews = async () => {
  const response = await axios.get(
    `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${API_KEY}`
  );

  return response.data.articles;
};
const cached = localStorage.getItem("newsData");

if (cached) {
  const parsed = JSON.parse(cached);

  const isValid = Date.now() - parsed.time < 15 * 60 * 1000;

  if (isValid) {
    setArticles(parsed.data);
    return;
  }
}
localStorage.setItem(
  "newsData",
  JSON.stringify({
    data: articles,
    time: Date.now(),
  })
);