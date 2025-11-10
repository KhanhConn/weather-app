import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [bgImage, setBgImage] = useState(""); // background image URL

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [darkMode]);

  // Cập nhật background image dựa vào thời tiết
  useEffect(() => {
    if (!weather) {
      setBgImage("https://imgs.search.brave.com/BImDKxo1z6CSrkISsf5fI4nMT0FhsoloGskUuZTuYTY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly92YXN0/cGhvdG9zLmNvbS9m/aWxlcy91cGxvYWRz/L3Bob3Rvcy8xMDk5/NC9wZWFjZWZ1bC1u/YXR1cmUtcGhvdG8t/bS5qcGc_dj0yMDIy/MDcxMjA0MzUyMQ"); // default sunny
      return;
    }

    const main = weather.weather[0].main.toLowerCase();
    switch (main) {
      case "clear":
        setBgImage("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80"); // nắng
        break;
      case "clouds":
        setBgImage("https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1470&q=80"); // mây
        break;
      case "rain":
      case "drizzle":
        setBgImage("https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=1470&q=80"); // mưa
        break;
      case "snow":
        setBgImage("https://images.unsplash.com/photo-1607509021964-26341736df15?auto=format&fit=crop&w=1470&q=80"); // tuyết
        break;
      case "thunderstorm":
        setBgImage("https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1470&q=80"); // giông
        break;
      default:
        setBgImage("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80");
    }
  }, [weather]);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_OPENWEATHER_KEY}&units=metric`);
      if (!res.ok) {
        if (res.status === 401) throw new Error("API key không hợp lệ");
        if (res.status === 404) throw new Error("Không tìm thấy thành phố");
        throw new Error("Lỗi khi gọi API");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen p-6 text-gray-900 dark:text-gray-100 transition-colors duration-500 flex flex-col items-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-md flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Weather App</h1>
        <button
          className="px-3 py-1 border rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <SearchBar onSearch={fetchWeather} loading={loading} clearOnSuccess={true} />

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {weather && (
        <div className="mt-6 w-full max-w-md">
          <WeatherCard weather={weather} />
        </div>
      )}
    </div>
  );
}