import { createSlice } from "@reduxjs/toolkit";

const categoriesSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
  },
  reducers: {
    setCategories: (state, action) => {
      state.data = action.payload
    },
  }
});

export const { setCategories} = categoriesSlice.actions;
export default categoriesSlice.reducer;