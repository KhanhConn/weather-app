import React from 'react';

export default function WeatherCard({ weather }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transition">
      <h2 className="text-2xl font-bold mb-2">{weather.name}, {weather.sys.country}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} className="w-24 h-24" />
      <p className="text-4xl font-bold my-2">{Math.round(weather.main.temp)}°C</p>
      <p className="capitalize">{weather.weather[0].description}</p>
      <div className="flex gap-4 mt-4 text-sm">
        <p>🌡️ Cảm giác: {Math.round(weather.main.feels_like)}°C</p>
        <p>💧 Độ ẩm: {weather.main.humidity}%</p>
        <p>💨 Gió: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
}
