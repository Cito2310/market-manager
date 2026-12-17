// No verificado por humano
import type { Ticket, TicketCreate } from "@shared/sales/ticket.schema";
import { baseApi } from "@/shared/api/baseApi";
import { wholeTicket } from "./wholeTicket";

export type TicketRange = { from?: string; to?: string };

export const ticketsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTickets: build.query<Ticket[], TicketRange>({
            query: (range) => ({ url: "/tickets", params: range }),
            providesTags: ["Tickets"]
        }),
        createTicket: build.mutation<Ticket, TicketCreate>({
            query: (body) => ({ url: "/tickets", method: "POST", body: wholeTicket(body) })
        })
    })
});

export const { useGetTicketsQuery } = ticketsApi;
