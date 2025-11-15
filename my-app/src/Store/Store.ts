import { configureStore } from '@reduxjs/toolkit';

import userReducer from './UserSlice'; 
import adminReducer from "./AdminSlice"
import adminUserReducer from "./AdminSliceUsers"

export const store = configureStore({
    reducer: {
        user: userReducer,
        admin: adminReducer,
        adminUser:adminUserReducer,
    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


