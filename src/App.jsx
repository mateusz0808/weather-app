import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CityDetails from "./pages/CityDetails";

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>Pogoda</h1>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:id" element={<CityDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
