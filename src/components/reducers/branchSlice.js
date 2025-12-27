import { createSlice } from "@reduxjs/toolkit";
const branchSlice = createSlice({
  name: "branch",
  initialState: {
    data: [],
  },
  reducers: {
  setBranch: (state, action) => {
    state.data = Array.isArray(action.payload) ? action.payload : [];
  },

  // ADD: thêm 1 branch mới vào đầu (hoặc cuối tuỳ bạn)
  addBranch: (state, action) => {
    const newBranch = action.payload;
    state.data.push(newBranch); // hoặc push(newBranch)
  },

  // REMOVE: xoá theo Branch_id
  removeBranch: (state, action) => {
    const id = action.payload?.value ?? action.payload; // hỗ trợ cả (id) và ({value:id})
  const arr = Array.isArray(state.data) ? state.data : [];

  // nhận diện dựa trên key của phần tử
  const isBranchList =
    arr.length === 0 ? false : arr.some(x => x && x.Branch_id != null);

  const isCategoryList =
    arr.length === 0 ? false : arr.some(x => x && (x.Category_id != null || x.id != null));

  if (isBranchList) {
    state.data = arr.filter(b => Number(b.Branch_id) !== Number(id));
    return;
  }

  if (isCategoryList) {
    state.data = arr.filter(c => Number(c.Category_id ?? c.id) !== Number(id));
    return;
  }
  },

  // UPDATE: cập nhật theo Branch_id
  updateBranch: (state, action) => {
   const updated = action.payload;
  if (!updated) return;

  const updatedId = updated.Branch_id ?? updated.Category_id ?? updated.id;

  state.data = (state.data || []).map((item) => {
    if (!item) return item;

    const itemId = item.Branch_id ?? item.Category_id ?? item.id;

    if (Number(itemId) === Number(updatedId)) {
      // merge để khỏi mất field khác
      return { ...item, ...updated };
    }

    return item; // ✅ bắt buộc
  });
  },
},

});

export const { setBranch, addBranch, removeBranch, updateBranch} = branchSlice.actions;
export default branchSlice.reducer;