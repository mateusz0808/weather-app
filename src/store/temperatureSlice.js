import { createSlice } from "@reduxjs/toolkit";

const temperatureSlice = createSlice({
  name: "temperature",
  initialState: {
    unit: "C"
  },
  reducers: {
    setUnit(state, action) {
      state.unit = action.payload;
    }
  }
});

export const { setUnit } = temperatureSlice.actions;
export default temperatureSlice.reducer;
