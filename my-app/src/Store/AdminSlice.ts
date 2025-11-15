import {createSlice,PayloadAction} from "@reduxjs/toolkit";
import { adminCredType } from "@/Bussiness/Interfaces";

const initialState:adminCredType ={
    email:null,
    password:null,
}


//for-cred-purpose;
const adminSlice=createSlice({
    name:"admin",
    initialState,
    reducers : {
        setAdminAction:(state,action:PayloadAction<adminCredType>)=>{
            state.email=action.payload.email
            state.password=action.payload.password
        }
    }
})

export const {setAdminAction}=adminSlice.actions;
export default adminSlice.reducer;