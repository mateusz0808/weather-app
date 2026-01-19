function WeatherIcon({ condition }) {
  const icons = {
    sunny: "☀️",
    cloudy: "☁️",
    rain: "🌧️",
    windy: "💨"
  };

  return <span style={{ fontSize: "24px" }}>{icons[condition] || "❓"}</span>;
}

export default WeatherIcon;