import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name:'authentication',
    initialState:{
        refreshToken:'',
        accessToken:'',
    },
    reducers:{
        setAccessToken:(state,actions)=>{
            state.accessToken=actions.payload
        },
        setRefreshToken:(state,actions)=>{
            state.refreshToken=actions.payload
        }
    }
})
export const {setAccessToken, setRefreshToken} = authSlice.actions
export default authSlice.reducer;