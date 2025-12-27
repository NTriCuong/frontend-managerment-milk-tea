import { configureStore } from '@reduxjs/toolkit';
import dataTableReducers from './dataTableSlice';
import dataCategories from './categoriesSlice';
import dataUpdate from './dataUpdateSlice';
import statusForm from './statusFormSlice';
import statusPage from './statusPageSlice';
import branch from './branchSlice';
import dataFillter from './dataGetAllFillterSlice';
import dataTopping from'./toppingSlice';
const store = configureStore({
  reducer: {
    // nơi thêm các reducer vào store
    //folder features là nơi chứa các reducer mỗi reducer là 1 state
    // counter: counterReducer, // Thêm reducer vào store
    dataTable: dataTableReducers,
    categories: dataCategories,
    dataUpdate: dataUpdate,
    statusForm: statusForm,
    statusPage: statusPage,
    dataBranch: branch,
    dataFillter: dataFillter,
    dataTopping: dataTopping
  }
});

// export const selecDataClient = (state)=>state.client?.email||''
export const selectTopping = (state)=>state.dataTopping?.data ?? [];
export const selectDataBranch = (state)=>state.dataBranch?.data ?? [];
export const selectDataTable = (state)=>state.dataTable?.data ?? [];
export const selectCategories = (state)=>state.categories?.data ?? [];
export const selectDataUpdate = (state)=>state.dataUpdate?.data ?? null;
export const selectStatusForm = (state)=>state.statusForm?.status ?? 'add';
export const selectOpenForm = (state)=>state.statusForm?.openForm ?? false;
export const selectStatusPage = (state)=>state.statusPage?.status ?? 'Products';
export const selectDataFillter = (state)=>state.dataFillter?.data ?? [];


export default store;