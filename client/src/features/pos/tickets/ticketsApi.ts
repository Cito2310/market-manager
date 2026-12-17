// No verificado por humano
import type { Ticket, TicketCreate } from "@shared/sales/ticket.schema";
import { baseApi } from "@/shared/api/baseApi";

export const ticketsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTickets: build.query<Ticket[], void>({
            query: () => ({ url: "/tickets" }),
            providesTags: ["Tickets"]
        }),
        createTicket: build.mutation<Ticket, TicketCreate>({
            query: (body) => ({ url: "/tickets", method: "POST", body })
        })
    })
});

export const { useGetTicketsQuery } = ticketsApi;
