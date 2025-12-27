import { createSlice } from "@reduxjs/toolkit";

const dataGetAllFillterSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
  },
  reducers: {
    setDataGetAllFillter: (state, action) => {
      state.data = action.payload
    },
  }
});

export const { setDataGetAllFillter} = dataGetAllFillterSlice.actions;
export default dataGetAllFillterSlice.reducer;