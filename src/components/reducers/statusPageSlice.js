import { createSlice } from "@reduxjs/toolkit";

const statusPageSlice = createSlice({
  name: "statusPage",
  initialState: {
    status: 'Staffs',
  },
  reducers: {
    setStatusPage: (state, action) => {
      state.status = action.payload
    }
  }
});

export const { setStatusPage} = statusPageSlice.actions;
export default statusPageSlice.reducer;