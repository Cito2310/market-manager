import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Dispatch } from "@reduxjs/toolkit";
import type { User } from "@shared/auth/auth.schema";
import { showToast } from "@/shared/feedback/toast/toastSlice";

export type AuthState = { token: string | null; user: User | null };

export const authInitialState: AuthState = { token: null, user: null };

export const authSlice = createSlice({
    name: "auth",
    initialState: authInitialState,
    reducers: {
        loggedIn: (state, action: PayloadAction<{ token: string; user: User }>) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        loggedOut: () => authInitialState
    },
    selectors: {
        selectUser: (state) => state.user,
        selectToken: (state) => state.token,
        selectUserId: (state) => state.user?._id ?? "",
        selectIsAdmin: (state) => state.user?.role === "admin"
    }
});

export const { loggedIn, loggedOut } = authSlice.actions;

export const { selectUser, selectToken, selectUserId, selectIsAdmin } = authSlice.selectors;

export const logout = (reason?: string) => (dispatch: Dispatch) => {
    dispatch(loggedOut());
    if (reason) showToast("warning", reason)(dispatch);
};
