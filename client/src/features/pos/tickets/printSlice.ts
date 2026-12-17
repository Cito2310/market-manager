// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Dispatch } from "@reduxjs/toolkit";
import type { TicketCreate } from "@shared/sales/ticket.schema";
import type { ShiftReportData } from "@/features/shifts/print/shiftReportData";

type PrintState = { ticket: TicketCreate | null; change: number; shiftReport: ShiftReportData | null };

const initialState: PrintState = { ticket: null, change: 0, shiftReport: null };

export const printSlice = createSlice({
    name: "print",
    initialState,
    reducers: {
        printPrepared: (_state, action: PayloadAction<PrintState>) => action.payload
    }
});

const { printPrepared } = printSlice.actions;

const printSoon = () => setTimeout(() => window.print(), 50);

export const printTicket =
    (ticket: TicketCreate, change = 0) =>
    (dispatch: Dispatch) => {
        dispatch(printPrepared({ ticket, change, shiftReport: null }));
        printSoon();
    };

export const printShiftReport = (shiftReport: ShiftReportData) => (dispatch: Dispatch) => {
    dispatch(printPrepared({ ticket: null, change: 0, shiftReport }));
    printSoon();
};
