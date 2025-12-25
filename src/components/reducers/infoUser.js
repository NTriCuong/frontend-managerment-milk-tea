import { createSlice } from "@reduxjs/toolkit";

export const infoSlice = createSlice({
    name:'information usser',
    initialState:{
        infoUser:{
            userName: '',
            staffCode: '',
            status: '',
            roleId: '',
            role: '',
        }
    },
    reducers:{
        setInfoUser:(state,actions)=>{
            state.infoUser=actions.payload
        },
    }
})
export const {setInfoUser} = infoSlice.actions
export default infoSlice.reducer;