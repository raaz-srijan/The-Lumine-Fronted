/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    id: string | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    role: string | null;
    token: string | null;
    refreshToken: string | null;
    isApproved: boolean;
    isVerified: boolean;
}

const initialState: UserState = {
    id: null,
    name: null,
    email: null,
    phone: null,
    role: null,
    token: null,
    refreshToken: null,
    isApproved: false,
    isVerified: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (_state, action: PayloadAction<any>) => {
            const rawRole = action.payload.role;
            const roleName = typeof rawRole === 'object' ? rawRole?.name : rawRole;

            return {
                id: action.payload.id,
                name: action.payload.name,
                email: action.payload.email,
                phone: action.payload.phone,
                role: roleName,
                token: action.payload.token,
                refreshToken: action.payload.refreshToken,
                isApproved: action.payload.isApproved,
                isVerified: action.payload.isVerified,
            }
        },
        
        logout: () => initialState,

        updateApprovalStatus: (state, action: PayloadAction<boolean>) => {
            state.isApproved = action.payload;
        },

        updateToken: (state, action: PayloadAction<{ token: string; refreshToken?: string }>) => {
            state.token = action.payload.token;
            if (action.payload.refreshToken) {
                state.refreshToken = action.payload.refreshToken;
            }
        },
    },
});

export const { setUser, logout, updateApprovalStatus, updateToken } = userSlice.actions;
export default userSlice.reducer;