// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CheckoutState = {
    open: boolean;
    autoPrint: boolean;
};

export const checkoutInitialState: CheckoutState = { open: false, autoPrint: false };

export const checkoutSlice = createSlice({
    name: "checkout",
    initialState: checkoutInitialState,
    reducers: {
        checkoutShown: (state) => {
            state.open = true;
        },
        checkoutHidden: (state) => {
            state.open = false;
        },
        autoPrintSet: (state, action: PayloadAction<boolean>) => {
            state.autoPrint = action.payload;
        }
    }
});

export const { checkoutShown, checkoutHidden, autoPrintSet } = checkoutSlice.actions;
