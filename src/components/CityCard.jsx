import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import WeatherIcon from "./WeatherIcon";


function CityCard({ city }) {
  const navigate = useNavigate();

  const handleClick = useCallback(() => {
    navigate(`/city/${city.id}`);
  }, [navigate, city.id]);

  return (
    <div className="city-card" onClick={handleClick}>
      <h3>
        {city.city} <WeatherIcon condition={city.condition} />
        </h3>
      <p>Temperatura: {city.temperature} °C</p>
      <p>Warunki: {city.condition}</p>
    </div>
  );
}

export default CityCard;