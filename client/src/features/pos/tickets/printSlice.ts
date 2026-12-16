// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Dispatch } from "@reduxjs/toolkit";
import type { TicketCreate } from "@shared/sales/ticket.schema";

type PrintState = { ticket: TicketCreate | null; change: number };

const initialState: PrintState = { ticket: null, change: 0 };

export const printSlice = createSlice({
    name: "print",
    initialState,
    reducers: {
        printPrepared: (_state, action: PayloadAction<PrintState>) => action.payload
    }
});

const { printPrepared } = printSlice.actions;

export const printTicket =
    (ticket: TicketCreate, change = 0) =>
    (dispatch: Dispatch) => {
        dispatch(printPrepared({ ticket, change }));
        setTimeout(() => window.print(), 50);
    };
