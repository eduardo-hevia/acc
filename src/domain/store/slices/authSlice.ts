import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isLoggedIn: false, 
    user: '', 
};

export const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,
    reducers: {
        setLogin(state, action) {
            state.isLoggedIn = true;
            state.user = action.payload; 
        },
        setLogout(state) {
            state.isLoggedIn = false;
            state.user = '';
        },
    },
});

export const { setLogin, setLogout } = authSlice.actions;