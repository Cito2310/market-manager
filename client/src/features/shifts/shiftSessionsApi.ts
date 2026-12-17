// No verificado por humano
import type { ShiftSession, ShiftSessionClose, ShiftSessionOpen } from "@shared/sales/shiftSession.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, upsertById } from "@/shared/api/mutations";

type ShiftLifecycle = { dispatch: (action: unknown) => unknown; queryFulfilled: Promise<{ data: ShiftSession }> };

const saveShift = (api: ShiftLifecycle) =>
    onMutationDone(api, (shift) => {
        api.dispatch(
            shiftSessionsApi.util.updateQueryData("getShiftSessions", undefined, (list) => upsertById(list, shift))
        );
    });

const shiftSessionsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getShiftSessions: build.query<ShiftSession[], void>({
            query: () => ({ url: "/shift-sessions" }),
            providesTags: ["ShiftSessions"]
        }),
        openShiftSession: build.mutation<ShiftSession, ShiftSessionOpen>({
            query: (body) => ({ url: "/shift-sessions", method: "POST", body }),
            onQueryStarted: (_body, api) => saveShift(api),
            invalidatesTags: (_result, error) => (error?.status === 409 ? ["ShiftSessions"] : [])
        }),
        closeShiftSession: build.mutation<ShiftSession, { id: string; body: ShiftSessionClose }>({
            query: ({ id, body }) => ({ url: `/shift-sessions/${id}/close`, method: "POST", body }),
            onQueryStarted: (_args, api) => saveShift(api),
            invalidatesTags: (_result, error) => (error?.status === 409 ? ["ShiftSessions"] : [])
        })
    })
});

export const { useGetShiftSessionsQuery, useOpenShiftSessionMutation, useCloseShiftSessionMutation } = shiftSessionsApi;
