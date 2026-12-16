import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ConfirmRequest = {
    id: number;
    title: string;
    message: string;
    confirmLabel?: string;
    danger?: boolean;
};

type ConfirmState = { request: ConfirmRequest | null };

const initialState: ConfirmState = { request: null };

export const confirmSlice = createSlice({
    name: "confirm",
    initialState,
    reducers: {
        confirmOpened: (state, action: PayloadAction<ConfirmRequest>) => {
            state.request = action.payload;
        },
        confirmClosed: (state) => {
            state.request = null;
        }
    }
});

export const { confirmOpened, confirmClosed } = confirmSlice.actions;
