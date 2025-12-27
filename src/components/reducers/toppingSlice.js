import { createSlice } from "@reduxjs/toolkit";

const toppingSlice = createSlice({
  name: "topping",
  initialState: {
    data: [],
  },
  reducers: {
    // SET: set danh sách topping
    setToppings: (state, action) => {
      state.data = Array.isArray(action.payload) ? action.payload : [];
    },

    // ADD: thêm 1 topping mới (push vào cuối)
    addTopping: (state, action) => {
      const newTopping = action.payload;
      if (!newTopping) return;
      state.data.push(newTopping);
    },

    // REMOVE: xoá theo Topping_id
    removeTopping: (state, action) => {
      const id = action.payload?.value ?? action.payload;
      const arr = Array.isArray(state.data) ? state.data : [];

      state.data = arr.filter(
        (t) => t && String(t.Topping_id) !== String(id)
      );
    },

    // UPDATE: cập nhật theo Topping_id (merge để không mất field)
    updateTopping: (state, action) => {
      const updated = action.payload;
      if (!updated || typeof updated !== "object") return;

      const updatedId = updated.Topping_id;
      if (updatedId == null) return;

      state.data = (state.data || []).map((item) => {
        if (!item) return item;

        if (String(item.Topping_id) === String(updatedId)) {
          return { ...item, ...updated };
        }

        return item;
      });
    },
  },
});

export const { setToppings, addTopping, removeTopping, updateTopping } =
  toppingSlice.actions;

export default toppingSlice.reducer;
