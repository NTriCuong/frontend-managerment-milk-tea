import { createSlice } from "@reduxjs/toolkit";

const dataUpdateSlice = createSlice({
  name: "product",
  initialState: {
    data: {},
  },
  reducers: {
    setDataUpdate: (state, action) => {
      state.data = action.payload
    }
  }
});

export const { setDataUpdate} = dataUpdateSlice.actions;
export default dataUpdateSlice.reducer;