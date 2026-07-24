import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import "./styles/App.css";

function App() {
  const [city, setCity] = useState("Lahore");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (Number(data.cod) === 200) {
        setWeather(data);
        setError("");
      } else {
        setWeather(null);
        setError(data.message || "City not found!");
      }
    } catch (error) {
      console.error("Error:", error);
      setWeather(null);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1 className="title">Weather App</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        getWeather={getWeather}
      />

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <Loader />
      ) : (
        <WeatherCard weather={weather} />
      )}
    </div>
  );
}

export default App;