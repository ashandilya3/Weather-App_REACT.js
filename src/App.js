import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiStrongWind } from "react-icons/wi";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // Apna OpenWeather API key yaha daalna (jab active ho jaye)
  const API_KEY = "71c7a39cdac8827d104b3a233bb2a2e7";

  const getWeather = async () => {
    if (!city) {
      setError("⚠️ Please enter a city name!");
      setWeather(null);
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (response.data.cod === "404") {
        setError("❌ City not found!");
        setWeather(null);
      } else {
        setWeather(response.data);
        setError("");
      }
    } catch (err) {
      setError("⚡ Unable to fetch weather. Please try later.");
      setWeather(null);
    }
  };

  const renderIcon = (main) => {
    switch (main) {
      case "Clear":
        return <WiDaySunny className="weather-icon sunny" />;
      case "Clouds":
        return <WiCloudy className="weather-icon cloudy" />;
      case "Rain":
        return <WiRain className="weather-icon rain" />;
      case "Snow":
        return <WiSnow className="weather-icon snow" />;
      default:
        return <WiStrongWind className="weather-icon wind" />;
    }
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1>🌦 Weather App</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            {renderIcon(weather.weather[0].main)}
            <p className="temp">🌡 {weather.main.temp}°C</p>
            <p>Condition: {weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>🌬 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
