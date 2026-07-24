function WeatherCard({ weather }) {
  if (!weather) {
    return <h2 style={{ color: "white" }}>Search a city to see weather.</h2>;
  }

  const icon = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img src={iconUrl} alt="Weather Icon" />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <p style={{ textTransform: "capitalize" }}>
        {weather.weather[0].description}
      </p>

      <div className="details">
        <p>🌡 Feels Like: {Math.round(weather.main.feels_like)}°C</p>
        <p>💧 Humidity: {weather.main.humidity}%</p>
        <p>🌬 Wind: {weather.wind.speed} m/s</p>
        <p>👁 Visibility: {(weather.visibility / 1000).toFixed(1)} km</p>
        <p>📊 Pressure: {weather.main.pressure} hPa</p>

        <p>
          🌧 Rain (1h):{" "}
          {weather.rain?.["1h"] ? `${weather.rain["1h"]} mm` : "No Rain"}
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;