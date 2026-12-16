import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Dispatch } from "@reduxjs/toolkit";

export type ToastTone = "info" | "success" | "error" | "warning";

export type Toast = { id: number; tone: ToastTone; message: string };

type ToastState = { toasts: Toast[] };

const initialState: ToastState = { toasts: [] };

export const toastSlice = createSlice({
    name: "toast",
    initialState,
    reducers: {
        toastAdded: (state, action: PayloadAction<Toast>) => {
            state.toasts = [...state.toasts.slice(-3), action.payload];
        },
        toastDismissed: (state, action: PayloadAction<number>) => {
            state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
        }
    }
});

const { toastAdded } = toastSlice.actions;

export const { toastDismissed } = toastSlice.actions;

let nextId = 1;

export const showToast = (tone: ToastTone, message: string) => (dispatch: Dispatch) => {
    const id = nextId++;
    dispatch(toastAdded({ id, tone, message }));
    setTimeout(() => dispatch(toastDismissed(id)), tone === "error" ? 6000 : 3200);
};
