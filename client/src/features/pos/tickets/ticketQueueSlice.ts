// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TicketCreate } from "@shared/sales/ticket.schema";

type QueuedTicket = {
    ticket: TicketCreate;
    status: "pending" | "failed";
    error?: string;
};

export type TicketQueueState = { queue: QueuedTicket[]; syncing: boolean };

export const ticketQueueInitialState: TicketQueueState = { queue: [], syncing: false };

export const ticketQueueSlice = createSlice({
    name: "ticketQueue",
    initialState: ticketQueueInitialState,
    reducers: {
        ticketEnqueued: (state, action: PayloadAction<TicketCreate>) => {
            state.queue.push({ ticket: action.payload, status: "pending" });
        },
        ticketSynced: (state, action: PayloadAction<string>) => {
            state.queue = state.queue.filter((item) => item.ticket._id !== action.payload);
        },
        ticketFailed: (state, action: PayloadAction<{ id: string; error: string }>) => {
            const item = state.queue.find((queued) => queued.ticket._id === action.payload.id);
            if (!item) return;
            item.status = "failed";
            item.error = action.payload.error;
        },
        syncingSet: (state, action: PayloadAction<boolean>) => {
            state.syncing = action.payload;
        }
    }
});

export const { ticketEnqueued, ticketSynced, ticketFailed, syncingSet } = ticketQueueSlice.actions;
