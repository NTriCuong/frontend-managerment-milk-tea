import { createSlice } from "@reduxjs/toolkit";

const dataTableSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
  },
  reducers: {
    setDataTable: (state, action) => {
      state.data = action.payload;
    },
    removeDataTable: (state, action) => {
      const { field, value } = action.payload; // field: "Product_code" | "Staff_code" | ...
      state.data = state.data.filter((row) => row?.[field] !== value);
    },
  },
});

export const { setDataTable, removeDataTable } = dataTableSlice.actions;
export default dataTableSlice.reducer;
