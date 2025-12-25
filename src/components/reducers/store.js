import { configureStore } from '@reduxjs/toolkit';
import authReducer  from './authSlice';
import infoUserReducer  from './infoUser';
const store = configureStore({
  reducer: {
    // nơi thêm các reducer vào store
    //folder features là nơi chứa các reducer mỗi reducer là 1 state
    // counter: counterReducer, // Thêm reducer vào store
    auth: authReducer,
    infoUser: infoUserReducer,
  }
});

// export const selecDataClient = (state)=>state.client?.email||''
export const selecAccessToken = (state)=>state.authSlice?.accessToken||'';
export const selecRefreshToken = (state)=>state.authSlice?.refreshToken||'';
export default store;