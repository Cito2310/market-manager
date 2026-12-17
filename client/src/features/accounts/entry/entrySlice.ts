// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";

type EntryState = { open: boolean; customerId: string; type: CustomerAccountType; session: number };

const initialState: EntryState = { open: false, customerId: "", type: "payment", session: 0 };

export const entrySlice = createSlice({
    name: "accountEntry",
    initialState,
    reducers: {
        entryOpened: (state, action: PayloadAction<{ customerId?: string; type?: CustomerAccountType }>) => {
            state.open = true;
            state.customerId = action.payload.customerId ?? "";
            state.type = action.payload.type ?? "payment";
            state.session += 1;
        },
        entryClosed: (state) => {
            state.open = false;
        }
    }
});

export const { entryOpened, entryClosed } = entrySlice.actions;
