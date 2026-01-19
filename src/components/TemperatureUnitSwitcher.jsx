import { useDispatch } from "react-redux";
import { setUnit } from "../store/temperatureSlice";

function TemperatureUnitSwitcher() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(setUnit("C"))}>°C</button>
      <button onClick={() => dispatch(setUnit("F"))}>°F</button>
      <button onClick={() => dispatch(setUnit("K"))}>K</button>
    </div>
  );
}

export default TemperatureUnitSwitcher;