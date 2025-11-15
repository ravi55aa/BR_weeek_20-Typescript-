import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { userCredentialsType } from '@/Bussiness/Interfaces';



const initialState: userCredentialsType = {
    email: null,
    token: null,
    name: null,
    profileImg:null,
};



const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUserAction: (state, action: PayloadAction<userCredentialsType>) => {
            state.email = action.payload.email;
            state.name = action.payload.name;
            state.token = action.payload.token;
            state.profileImg = action.payload?.profileImg || null;
        },

        clearUserAction: (state) => {
            state.email==null;
            state.name==null;
            state.token==null;
            state.profileImg==null;
        },

        setUserProfileImg:(state,
            action:PayloadAction<string>)=>{
                console.log("The action payload",action.payload,"\n");
                
            return {...state,profileImg:action.payload}
        },

        getUser:(state)=>{
            return state;
        },

        clearUser:()=>{
            return initialState;
        }
    },
});



export const { 
    setUserAction, 
    clearUserAction,
    setUserProfileImg,
    getUser,
    clearUser
} = userSlice.actions;

export default userSlice.reducer;
