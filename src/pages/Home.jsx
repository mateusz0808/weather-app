import { weatherData } from "../data/weatherData";
import CityCard from "../components/CityCard";

function Home() {
  return (
    <div>
      <h1>Lista miast</h1>

      {weatherData.map(city => (
        <CityCard key={city.id} city={city} />
      ))}
    </div>
  );
}

export default Home;