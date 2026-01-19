import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { weatherData } from "../data/weatherData";
import { useMemo } from "react";
import TemperatureUnitSwitcher from "../components/TemperatureUnitSwitcher";
import { useEffect } from "react";
import WeatherIcon from "../components/WeatherIcon";


function CityDetails() {
  const { id } = useParams();
  const unit = useSelector(state => state.temperature.unit);

  const city = weatherData.find(c => c.id === Number(id));

  useEffect(() => {
    console.log("Zmieniono miasto:", city.city);
  }, [city.city]);

  const convertedTemp = useMemo(() => {
    if (unit === "F") return city.temperature * 1.8 + 32;
    if (unit === "K") return city.temperature + 273.15;
    return city.temperature;
  }, [unit, city.temperature]);

  return (
    <div>
      <h1>
        {city.city} <WeatherIcon condition={city.condition} />
        </h1>

      <TemperatureUnitSwitcher />

      <p>Temperatura: {convertedTemp.toFixed(1)} °{unit}</p>
      <p>Warunki: {city.condition}</p>
      <p>Wiatr: {city.windSpeed} km/h ({city.windDirection})</p>
      <p>Zachmurzenie: {city.clouds}%</p>

      <h3>Opady</h3>
      <p>
        {city.precipitation.type}, {city.precipitation.probability}%,
        {city.precipitation.amount} mm
      </p>

      <h3>Prognoza 5-dniowa</h3>
      {city.forecast.map(day => (
        <div key={day.day} className="forecast-day">
          {day.day}: {day.temperature} °C ({day.condition})
        </div>
      ))}
    </div>
  );
}

export default CityDetails;