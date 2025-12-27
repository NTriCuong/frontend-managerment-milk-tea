import { createSlice } from "@reduxjs/toolkit";

const statusFormSlice = createSlice({
  name: "statusForm",
  initialState: {
    status: 'add',
    openForm: false // dùng cho branch và category
  },
  reducers: {
    setStatusForm: (state, action) => {
      state.status = action.payload
    },
    setOpenForm: (state, action) => {
      state.openForm = action.payload
    },
  }
});

export const { setStatusForm, setOpenForm} = statusFormSlice.actions;
export default statusFormSlice.reducer;