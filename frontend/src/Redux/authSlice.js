import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
    name: 'auth',

    initialState: {
        user: null,
        isAuthenticated: false,
        loading: true
    },

    reducers: {
        loginUser: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = true
            state.loading = false
        },

        logoutUser: (state) => {
            state.user = null
            state.isAuthenticated = false
            state.loading = false
        },

        setAuthLoading: (state, action) => {
            state.loading = action.payload
        }
    }
})

export const { loginUser, logoutUser, setAuthLoading } = authSlice.actions

export default authSlice.reducer