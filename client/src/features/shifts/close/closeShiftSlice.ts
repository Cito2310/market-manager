// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CloseShiftState = { shiftId: string | null };

const initialState: CloseShiftState = { shiftId: null };

export const closeShiftSlice = createSlice({
    name: "closeShift",
    initialState,
    reducers: {
        closeShiftRequested: (state, action: PayloadAction<string>) => {
            state.shiftId = action.payload;
        },
        closeShiftDismissed: (state) => {
            state.shiftId = null;
        }
    }
});

export const { closeShiftRequested, closeShiftDismissed } = closeShiftSlice.actions;
