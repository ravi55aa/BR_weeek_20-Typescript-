import { createSlice,PayloadAction,current } from "@reduxjs/toolkit";
import { stateValues } from "@/Pages/Admin/Admin.Dashboard.Page";

interface UsersState {
    allUsers: stateValues[];
    visibleUsers: stateValues[];
}

const initialState: UsersState = {
    allUsers: [],
    visibleUsers: [],
};

const adminStoreUsers= createSlice({
    name:"adminForUsers",
    initialState,
    reducers:{
        adminActionStoreUsers:(state,action:PayloadAction<any>)=>{
            state.allUsers=action.payload;
            state.visibleUsers=action.payload;
        },
        consoleState:(state)=>{
            return state;
        },
        filterUsers: (state, action: PayloadAction<string>) => {
            const q = action.payload.trim();
            if (!q) {
                state.visibleUsers = state.allUsers;
            } else {
                const regex = new RegExp(q, "i");
                state.visibleUsers = state.allUsers.filter(
                (u) => regex.test(u.name) || regex.test(u.email)
                );
            }
        },
    }
})

export const {adminActionStoreUsers,consoleState,filterUsers}=adminStoreUsers.actions;
export default adminStoreUsers.reducer;